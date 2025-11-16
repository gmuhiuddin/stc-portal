// src/app/api/auth/verify-token/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { verifyToken } from '@/src/lib/auth'

export async function GET(req: NextRequest) {
  const token = req.cookies.get('token')?.value
  if (!token) return NextResponse.json({ error: 'No token' }, { status: 401 })

  try {
    const user = verifyToken(token)
    return NextResponse.json({ user })
  } catch {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 })
  }
}