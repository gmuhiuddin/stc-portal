// src/app/api/stock/add/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import dbConnect from '@/src/lib/mongodb'
import Stock from '@/src/models/Stock'
import { verifyToken } from '@/src/lib/auth'
import { logActivity } from '@/src/lib/logActivity'

const schema = z.object({
  materialName: z.string(),
  size: z.string(),
  weight: z.number(),
  quantity: z.number(),
})

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = verifyToken(token)
    await dbConnect()
    const body = await req.json()
    const data = schema.parse(body)

    const stock = await Stock.create(data)
    await logActivity(user.id, 'added stock', data)

    return NextResponse.json(stock)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}