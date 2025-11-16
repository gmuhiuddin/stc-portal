// src/app/api/stock/update/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import dbConnect from '@/src/lib/mongodb'
import Stock from '@/src/models/Stock'
import { verifyToken } from '@/src/lib/auth'
import { logActivity } from '@/src/lib/logActivity'

const schema = z.object({
  id: z.string(),
  materialName: z.string(),
  size: z.string(),
  weight: z.number(),
  quantity: z.number(),
})

export async function PUT(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = verifyToken(token)
    await dbConnect()
    const body = await req.json()
    const { id, ...data } = schema.parse(body)

    const stock = await Stock.findByIdAndUpdate(id, data, { new: true })
    if (!stock) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    await logActivity(user.id, 'updated stock', { id, ...data })

    return NextResponse.json(stock)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}