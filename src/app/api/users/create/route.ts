// src/app/api/users/create/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import crypto from 'crypto'
import dbConnect from '@/src/lib/mongodb'
import User from '@/src/models/User'
import { verifyToken } from '@/src/lib/auth'
import { sendPasswordEmail } from '@/src/lib/email'
import { logActivity } from '@/src/lib/logActivity'

const schema = z.object({
  username: z.string().min(1),
  email: z.string().email(),
})

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const currentUser = verifyToken(token)
    if (currentUser.role !== 'owner') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

    await dbConnect()
    const body = await req.json()
    const { username, email } = schema.parse(body)

    const exists = await User.findOne({ $or: [{ username }, { email }] })
    if (exists) return NextResponse.json({ error: 'User exists' }, { status: 400 })

    const setPasswordToken = crypto.randomBytes(32).toString('hex')
    await User.create({ username, email, role: 'manager' })

    await sendPasswordEmail(email, username, setPasswordToken)
    await logActivity(currentUser.id, 'created user', { username, email })

    return NextResponse.json({ message: 'User created, email sent' })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}