// src/app/api/auth/set-password/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import jwt from 'jsonwebtoken'
import dbConnect from '@/src/lib/mongodb'
import User from '@/src/models/User'
import { hashPassword } from '@/src/lib/auth'

const schema = z.object({
  token: z.string(),
  password: z.string().min(6),
})

export async function POST(req: NextRequest) {
  try {
    await dbConnect()
    const body = await req.json()
    const { token, password } = schema.parse(body)

    const payload = jwt.verify(token, process.env.JWT_SECRET!) as { email: string }
    const user = await User.findOne({ email: payload.email })
    if (!user || user.passwordSet) {
      return NextResponse.json({ error: 'Invalid token' }, { status: 400 })
    }

    user.password = await hashPassword(password)
    user.passwordSet = true
    await user.save()

    return NextResponse.json({ message: 'Password set' })
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 400 })
  }
}