// // src/lib/fbr.ts
// export interface FBRInvoiceItem {
//   ItemCode: string;
//   ItemDescription: string;
//   Quantity: number;
//   UnitPrice: number;
//   TotalAmount: number;
// }

// export async function uploadInvoiceToFBR(invoice: any) {
//   const posId = process.env.FBR_POS_ID!;
//   const token = process.env.FBR_TOKEN!;

//   const payload = {
//     InvoiceNumber: invoice.invoiceNo,
//     POSID: posId,
//     BuyerNTN: "", // optional
//     BuyerName: invoice.clientName,
//     InvoiceDate: new Date().toISOString().split('T')[0],
//     InvoiceType: 1,
//     Items: invoice.items.map((i: any) => ({
//       ItemCode: i.material,
//       ItemDescription: `${i.material} - ${i.size}`,
//       Quantity: i.weight,
//       UnitPrice: i.rate,
//       TotalAmount: i.total,
//     })),
//     TotalInvoiceAmount: invoice.totalAmount,
//   };

//   const res = await fetch('https://gw.fbr.gov.pk/invoice/v1/submit', {
//     method: 'POST',
//     headers: {
//       'Authorization': `Bearer ${token}`,
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(payload),
//   });

//   const data = await res.json();

//   if (!res.ok) throw new Error(data.message || 'FBR upload failed');

//   return {
//     irn: data.InvoiceIRN,
//     qrCode: data.QRCode, // base64
//     status: 'success',
//   };
// }
export async function uploadInvoiceToFBR(invoice: any,
  //  posId: string, token: string
  ) {
  // Real FBR: Format as per FBR docs (e.g., { invoiceNo, items: [...], total, posId })
  // const response = await fetch('https://fbr.gov.pk/api/invoice', {
  //   method: 'POST',
  //   headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
  //   body: JSON.stringify(invoice),
  // });
  // return response.json(); // { irn, qrCode, status }

  // Mock for testing
  return {
    irn: `MOCK-IRN-${Date.now()}`,
    qrCode: 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8/5+hHgAHggJ/PchI7wAAAABJRU5ErkJggg==', // Tiny QR
    status: 'success',
  };
}