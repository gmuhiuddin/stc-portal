// src/app/api/stock/list/route.ts
import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/src/lib/mongodb'
import Stock from '@/src/models/Stock'
import { verifyToken } from '@/src/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    verifyToken(token)
    await dbConnect()

    const stocks = await Stock.find().sort({ updatedAt: -1 })
    return NextResponse.json(stocks)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}