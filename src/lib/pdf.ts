// src/lib/pdf.ts
import pdfMake from 'pdfmake/build/pdfmake';
import pdfFonts from 'pdfmake/build/vfs_fonts';

// This line now works — no TS error
(pdfMake as any).vfs = pdfFonts.pdfMake.vfs;

export interface InvoicePDFData {
  invoiceNo: string;
  clientName: string;
  items: Array<{
    material: string;
    size: string;
    weight: number;
    rate: number;
    total: number;
  }>;
  totalAmount: number;
  fbrStatus: string;
  fbrResponse?: { irn: string; qrCode: string };
  createdAt: string;
}

export async function generateInvoicePDF(data: InvoicePDFData): Promise<Buffer> {
  const {
    invoiceNo,
    clientName,
    items,
    totalAmount,
    fbrStatus,
    fbrResponse,
    createdAt,
  } = data;

  const docDefinition: any = {
    pageSize: 'A4',
    pageMargins: [40, 60, 40, 60],
    header: {
      columns: [
        { text: 'Steel Trading Co.', style: 'header' },
        {
          text: `NTN: ${process.env.FBR_SELLER_NTN}\nSTN: ${process.env.FBR_SELLER_STN}`,
          alignment: 'right',
          style: 'header',
        },
      ],
      margin: [40, 20],
    },
    content: [
      { text: 'TAX INVOICE', style: 'title', alignment: 'center', margin: [0, 20] },
      {
        columns: [
          { text: `Invoice #: ${invoiceNo}`, width: '*' },
          { text: `Date: ${new Date(createdAt).toLocaleDateString('en-GB')}`, alignment: 'right', width: '*' },
        ],
      },
      { text: `Client: ${clientName}`, margin: [0, 10, 0, 5] },
      {
        table: {
          headerRows: 1,
          widths: ['*', '*', 'auto', 'auto', 'auto'],
          body: [
            ['Material', 'Size', 'Weight (kg)', 'Rate', 'Total'],
            ...items.map((i) => [
              i.material,
              i.size,
              i.weight.toFixed(2),
              i.rate.toFixed(2),
              i.total.toFixed(2),
            ]),
            [
              { text: 'Total Amount', colSpan: 4, alignment: 'right' },
              {},
              {},
              {},
              totalAmount.toFixed(2),
            ],
          ],
        },
        layout: 'lightHorizontalLines',
      },
      fbrStatus === 'success' && fbrResponse
        ? {
            columns: [
              { text: `IRN: ${fbrResponse.irn}`, margin: [0, 20, 0, 0] },
              { image: fbrResponse.qrCode, width: 100, alignment: 'right' },
            ],
          }
        : { text: `FBR Status: ${fbrStatus}`, margin: [0, 20] },
    ],
    styles: {
      header: { fontSize: 14, bold: true },
      title: { fontSize: 18, bold: true },
    },
    defaultStyle: { fontSize: 12 },
  };

  const pdfDoc = pdfMake.createPdf(docDefinition);

  return new Promise<Buffer>((resolve, reject) => {
    const chunks: Buffer[] = [];

    pdfDoc.getBuffer((buffer: Buffer) => {
      chunks.push(buffer);
    });

    pdfDoc.end();

    pdfDoc.on('end', () => {
      resolve(Buffer.concat(chunks));
    });

    pdfDoc.on('error', (err) => {
      reject(err);
    });
  });
}