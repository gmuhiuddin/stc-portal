// src/app/api/auth/login/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import dbConnect from '@/src/lib/mongodb'
import User from '@/src/models/User'
import { comparePassword, signToken } from '@/src/lib/auth'

const schema = z.object({
  username: z.string().min(1),
  password: z.string().min(6),
})

export async function POST(req: NextRequest) {
  try {
    await dbConnect()
    const body = await req.json()
    const { username, password } = schema.parse(body)

    const user = await User.findOne({ username })
    
    if (!user || !user.passwordSet || !(await comparePassword(password, user.password!))) {
      return NextResponse.json({ error: 'Invalid credentials' }, { status: 401 })
    }

    const token = signToken({ id: user._id.toString(), role: user.role, username: user.username })
    const res = NextResponse.json({ message: 'Logged in' })
    res.cookies.set('token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      maxAge: 7 * 24 * 60 * 60,
      path: '/',
    })
    return res
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}