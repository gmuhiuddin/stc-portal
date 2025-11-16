// src/app/api/invoices/upload/route.ts
import { NextRequest, NextResponse } from 'next/server'
import { z } from 'zod'
import dbConnect from '@/src/lib/mongodb'
import Invoice from '@/src/models/Invoice'
import { uploadInvoiceToFBR } from '@/src/lib/fbr'
import { verifyToken } from '@/src/lib/auth'
import { logActivity } from '@/src/lib/logActivity'

const schema = z.object({
  id: z.string(),
})

export async function POST(req: NextRequest) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    const user = verifyToken(token)
    await dbConnect()
    const body = await req.json()
    const { id } = schema.parse(body)

    const invoice = await Invoice.findById(id)
    if (!invoice) return NextResponse.json({ error: 'Invoice not found' }, { status: 404 })

    const fbrRes = await uploadInvoiceToFBR(invoice)

    invoice.fbrStatus = 'success'
    invoice.fbrResponse = fbrRes
    await invoice.save()

    await logActivity(user.id, 'uploaded invoice to FBR', { invoiceNo: invoice.invoiceNo, irn: fbrRes.irn })

    return NextResponse.json({ success: true, fbr: fbrRes })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 500 })
  }
}