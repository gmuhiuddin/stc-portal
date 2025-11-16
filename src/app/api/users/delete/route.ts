// src/app/api/users/delete/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import dbConnect from '@/src/lib/mongodb'
import User from '@/src/models/User'
import { verifyToken } from '@/src/lib/auth'
import { logActivity } from '@/src/lib/logActivity'

const schema = z.object({
  id: z.string(),
})

export async function DELETE(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const currentUser = verifyToken(token)
    if (currentUser.role !== 'owner') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

    await dbConnect()
    const body = await req.json()
    const { id } = schema.parse(body)

    const user = await User.findById(id)
    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 })

    await User.findByIdAndDelete(id)
    await logActivity(currentUser.id, 'deleted user', { username: user.username })

    return NextResponse.json({ message: 'User deleted' })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}