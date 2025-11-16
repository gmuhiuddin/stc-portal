// src/app/api/invoices/create/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import dbConnect from '@/src/lib/mongodb'
import Invoice from '@/src/models/Invoice'
import { verifyToken } from '@/src/lib/auth'
import { logActivity } from '@/src/lib/logActivity'

const schema = z.object({
  invoiceNo: z.string(),
  clientName: z.string(),
  items: z.array(z.object({
    material: z.string(),
    size: z.string(),
    weight: z.number(),
    rate: z.number(),
    total: z.number(),
  })),
  totalAmount: z.number(),
})

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = verifyToken(token)
    await dbConnect()
    const body = await req.json()
    const data = schema.parse(body)

    const invoice = await Invoice.create({
      ...data,
      createdBy: user.id,
    })

    await logActivity(user.id, 'created invoice', { invoiceNo: data.invoiceNo })

    return NextResponse.json(invoice)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}