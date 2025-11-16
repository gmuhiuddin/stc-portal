// src/app/api/invoices/list/route.ts
import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/src/lib/mongodb'
import Invoice from '@/src/models/Invoice'
import { verifyToken } from '@/src/lib/auth'

export async function GET(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    verifyToken(token) // Just validate
    await dbConnect()

    const invoices = await Invoice.find()
      .populate('createdBy', 'username')
      .sort({ createdAt: -1 })

    return NextResponse.json(invoices)
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}