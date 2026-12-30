import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { SITE_DEFAULTS } from '@/lib/siteConfig';

export const generateInvoice = (order, storeSettings = SITE_DEFAULTS) => {
  const doc = new jsPDF();
  const storeName = (storeSettings?.storeName || SITE_DEFAULTS.storeName).toUpperCase();
  const address = storeSettings?.address || SITE_DEFAULTS.address;
  const phone = storeSettings?.phone || SITE_DEFAULTS.phone;
  const customerName = order?.userId?.name || order?.shippingAddress?.name || 'Valued Customer';
  const shippingFee = Number(order?.shippingFee ?? SITE_DEFAULTS.shippingFee);
  const subtotal = Number(order?.totalPrice || 0);
  const discount = Number(order?.discount || 0);
  const finalPrice = Number(order?.finalPrice || 0);

  // Header
  doc.setFont('times', 'bold');
  doc.setFontSize(22);
  doc.setTextColor(74, 55, 40);
  doc.text(storeName, 105, 20, { align: 'center' });

  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(99, 85, 74);
  doc.text('Artisanal Breads, Pastries & Cakes', 105, 26, { align: 'center' });
  doc.text(`${address} | ${phone}`, 105, 31, { align: 'center' });

  // Title
  doc.setFontSize(16);
  doc.setFont('helvetica', 'bold');
  doc.setTextColor(74, 55, 40);
  doc.text('INVOICE', 20, 48);

  // Details
  doc.setFontSize(10);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(74, 55, 40);
  doc.text(`Invoice No: #${order?.trackingId || 'N/A'}`, 20, 58);
  doc.text(`Date: ${order?.createdAt ? new Date(order.createdAt).toLocaleDateString() : '-'}`, 20, 64);
  doc.text(`Customer: ${customerName}`, 20, 70);
  doc.text(`Payment: ${order?.paymentMethod || '-'} (${order?.paymentStatus || 'Pending'})`, 20, 76);
  if (order?.fulfillmentType) {
    doc.text(`Fulfillment: ${order.fulfillmentType === 'pickup' ? 'In-Store Pickup' : 'Home Delivery'}`, 20, 82);
  }

  // Items
  const tableColumn = ['Product', 'Unit Price (BDT)', 'Qty', 'Total (BDT)'];
  const tableRows = (order?.products || []).map((item) => [
    item.name || 'Bakery Item',
    Number(item.price || 0).toFixed(2),
    item.quantity || 1,
    (Number(item.price || 0) * Number(item.quantity || 1)).toFixed(2),
  ]);

  autoTable(doc, {
    head: [tableColumn],
    body: tableRows,
    startY: 90,
    theme: 'striped',
    headStyles: { fillColor: [85, 99, 50] }, // --sage-strong
    styles: { font: 'helvetica', textColor: [74, 55, 40] },
  });

  // Totals
  let y = (doc.lastAutoTable?.finalY || 120) + 12;
  doc.text(`Subtotal: BDT ${subtotal.toFixed(2)}`, 190, y, { align: 'right' });
  y += 6;
  if (discount > 0) {
    const label = order?.couponCode ? `Discount (${order.couponCode}):` : 'Discount:';
    doc.text(`${label} -BDT ${discount.toFixed(2)}`, 190, y, { align: 'right' });
    y += 6;
  }
  doc.text(`Shipping: BDT ${shippingFee.toFixed(2)}`, 190, y, { align: 'right' });
  y += 9;

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(12);
  doc.text(`Final Total: BDT ${finalPrice.toFixed(2)}`, 190, y, { align: 'right' });

  // Footer
  doc.setFontSize(9);
  doc.setFont('helvetica', 'normal');
  doc.setTextColor(99, 85, 74);
  doc.text('Thank you for choosing Bakery & Co. Freshly baked with care.', 105, y + 24, { align: 'center' });

  doc.save(`Invoice_${order?.trackingId || 'order'}.pdf`);
};
