// src/app/api/invoices/pdf/[id]/route.ts
import { NextRequest, NextResponse } from 'next/server'
import dbConnect from '@/src/lib/mongodb'
import Invoice from '@/src/models/Invoice'
import { generateInvoicePDF } from '@/src/lib/pdf'
import { verifyToken } from '@/src/lib/auth'

export async function GET(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const token = req.cookies.get('token')?.value
    if (!token) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

    verifyToken(token)
    await dbConnect()

    const invoice = await Invoice.findById(params.id)
    if (!invoice) return NextResponse.json({ error: 'Not found' }, { status: 404 })

    const pdfBuffer = await generateInvoicePDF({
      invoiceNo: invoice.invoiceNo,
      clientName: invoice.clientName,
      items: invoice.items,
      totalAmount: invoice.totalAmount,
      fbrStatus: invoice.fbrStatus,
      fbrResponse: invoice.fbrResponse,
      createdAt: invoice.createdAt,
    })

    return new NextResponse(pdfBuffer, {
      headers: {
        'Content-Type': 'application/pdf',
        'Content-Disposition': `attachment; filename="invoice-${invoice.invoiceNo}.pdf"`,
      },
    })
  } catch (err: any) {
    return NextResponse.json({ error: err.message }, { status: 400 })
  }
}