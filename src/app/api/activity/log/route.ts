// src/app/api/activity/log/route.ts
import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/src/lib/mongodb'
import Activity from '@/src/models/Activity'
import { verifyToken } from '@/src/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = verifyToken(token)
    if (user.role !== 'owner') return NextResponse.json({ error: 'Forbidden' }, { status: 403 })

    await dbConnect()
    const logs = await Activity.find()
      .populate('userId', 'username')
      .sort({ timestamp: -1 })

    return NextResponse.json(logs)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}