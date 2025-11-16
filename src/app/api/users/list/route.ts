// src/app/api/users/list/route.ts
import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/src/lib/mongodb'
import User from '@/src/models/User'
import { verifyToken } from '@/src/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = verifyToken(token)
    if (user.role !== 'owner') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

    await dbConnect()
    const users = await User.find().select('username email role')

    return NextResponse.json(users)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}