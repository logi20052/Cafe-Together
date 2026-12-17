import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { fetchOrderById } from '../api/api.js';
import { PrintIcon, DownloadIcon, ArrowLeftIcon, LogoIcon } from '../components/Icons.jsx';
import { jsPDF } from 'jspdf';
import 'jspdf-autotable';

const Invoice = () => {
  const { orderId } = useParams();
  const navigate = useNavigate();
  const { user } = useAuth();
  
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [printing, setPrinting] = useState(false);

  useEffect(() => {
    const loadOrder = async () => {
      try {
        const data = await fetchOrderById(orderId);
        setOrder(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Failed to load invoice');
      } finally {
        setLoading(false);
      }
    };
    loadOrder();
  }, [orderId]);

  const handlePrint = () => {
    setPrinting(true);
    window.print();
    setTimeout(() => setPrinting(false), 1000);
  };

  const handleDownloadPDF = () => {
    if (!order) return;

    const doc = new jsPDF();
    const pageWidth = doc.internal.pageSize.getWidth();
    
    // Colors
    const coffeeBrown = [99, 53, 31];
    const warmCaramel = [212, 158, 90];
    const cream = [255, 250, 245];

    // Header background
    doc.setFillColor(...coffeeBrown);
    doc.rect(0, 0, pageWidth, 50, 'F');
    
    // Logo/Title
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(28);
    doc.setFont('helvetica', 'bold');
    doc.text('CAFE TOGETHER', pageWidth / 2, 20, { align: 'center' });
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text('Premium Coffee & Delights', pageWidth / 2, 28, { align: 'center' });
    
    doc.setFontSize(8);
    doc.text('123 Coffee Street, Brew City, BC 12345 | +91 98765 43210 | hello@cafetogether.com', pageWidth / 2, 36, { align: 'center' });
    doc.text('GSTIN: 29AAAAA0000A1Z5 | CIN: U15490KA2020PTC123456', pageWidth / 2, 42, { align: 'center' });

    // Invoice title
    let y = 60;
    doc.setFillColor(...warmCaramel);
    doc.roundedRect(15, y, pageWidth - 30, 18, 3, 3, 'F');
    
    doc.setTextColor(255, 255, 255);
    doc.setFontSize(16);
    doc.setFont('helvetica', 'bold');
    doc.text('INVOICE', pageWidth / 2, y + 12, { align: 'center' });

    y += 28;
    
    // Invoice details
    doc.setTextColor(...coffeeBrown);
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    
    const invoiceNum = `INV-${order.orderId.replace('ORD', '')}`;
    doc.setFont('helvetica', 'bold');
    doc.text('Invoice No:', 20, y);
    doc.setFont('helvetica', 'normal');
    doc.text(invoiceNum, 70, y);
    
    doc.setFont('helvetica', 'bold');
    doc.text('Order ID:', pageWidth - 70, y, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.text(order.orderId, pageWidth - 20, y, { align: 'right' });
    
    y += 7;
    const orderDate = new Date(order.createdAt).toLocaleDateString('en-IN', {
      day: '2-digit', month: 'long', year: 'numeric'
    });
    doc.setFont('helvetica', 'bold');
    doc.text('Date:', 20, y);
    doc.setFont('helvetica', 'normal');
    doc.text(orderDate, 70, y);
    
    doc.setFont('helvetica', 'bold');
    doc.text('Time:', pageWidth - 70, y, { align: 'right' });
    doc.setFont('helvetica', 'normal');
    doc.text(new Date(order.createdAt).toLocaleTimeString('en-IN'), pageWidth - 20, y, { align: 'right' });

    y += 15;
    
    // Customer Details
    doc.setFillColor(...cream);
    doc.roundedRect(15, y, pageWidth - 30, 40, 3, 3, 'F');
    
    doc.setTextColor(...coffeeBrown);
    doc.setFontSize(11);
    doc.setFont('helvetica', 'bold');
    doc.text('BILL TO:', 20, y + 8);
    
    doc.setFontSize(10);
    doc.setFont('helvetica', 'normal');
    doc.text(order.fullName || order.user?.name || 'Customer', 20, y + 16);
    doc.text(order.email || order.user?.email || '', 20, y + 22);
    doc.text(order.phone || '', 20, y + 28);
    
    // Delivery Address
    doc.setFont('helvetica', 'bold');
    doc.text('DELIVERY TO:', pageWidth - 120, y + 8);
    doc.setFont('helvetica', 'normal');
    
    const addressLines = order.deliveryAddress ? order.deliveryAddress.split(', ') : [];
    let addrY = y + 16;
    addressLines.forEach(line => {
      doc.text(line.trim(), pageWidth - 120, addrY, { align: 'right' });
      addrY += 6;
    });
    if (order.deliveryInstructions) {
      doc.setFont('helvetica', 'italic');
      doc.setFontSize(8);
      doc.text(`Note: ${order.deliveryInstructions}`, pageWidth - 120, addrY, { align: 'right' });
    }

    y += 50;
    
    // Items Table
    const tableData = order.items.map((item, index) => [
      index + 1,
      item.name,
      item.quantity.toString(),
      `₹${item.price.toFixed(2)}`,
      `₹${(item.price * item.quantity).toFixed(2)}`
    ]);

    doc.autoTable({
      startY: y,
      head: [['#', 'Item', 'Qty', 'Unit Price', 'Total']],
      body: tableData,
      theme: 'striped',
      headStyles: {
        fillColor: coffeeBrown,
        textColor: [255, 255, 255],
        fontSize: 9,
        fontStyle: 'bold',
      },
      bodyStyles: {
        fontSize: 9,
        textColor: [60, 60, 60],
      },
      alternateRowStyles: {
        fillColor: [250, 248, 245],
      },
      columnStyles: {
        0: { cellWidth: 12, halign: 'center' },
        1: { cellWidth: 'auto' },
        2: { cellWidth: 18, halign: 'center' },
        3: { cellWidth: 30, halign: 'right' },
        4: { cellWidth: 30, halign: 'right' },
      },
      margin: { left: 15, right: 15 },
      didDrawPage: (data) => {
        // Footer on each page
        doc.setFontSize(8);
        doc.setTextColor(150, 150, 150);
        doc.text('Cafe Together - Premium Coffee & Delights | Thank you for your order!', pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });
      },
    });

    y = doc.lastAutoTable.finalY + 10;
    
    // Totals
    const subtotal = order.subtotal || order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const deliveryFee = order.deliveryFee || 40;
    const tax = order.tax || subtotal * 0.05;
    const grandTotal = order.totalAmount || order.grandTotal || subtotal + deliveryFee + tax;

    doc.setFontSize(10);
    doc.setTextColor(...coffeeBrown);
    
    const totals = [
      ['Subtotal', `₹${subtotal.toFixed(2)}`],
      ['Delivery Fee', `₹${deliveryFee.toFixed(2)}`],
      ['Tax (5%)', `₹${tax.toFixed(2)}`],
      ['GRAND TOTAL', `₹${grandTotal.toFixed(2)}`],
    ];
    
    doc.autoTable({
      startY: y,
      body: totals,
      theme: 'plain',
      bodyStyles: {
        fontSize: 10,
        textColor: [60, 60, 60],
      },
      columnStyles: {
        0: { cellWidth: pageWidth - 80, halign: 'right', fontStyle: 'normal' },
        1: { cellWidth: 50, halign: 'right', fontStyle: 'bold' },
      },
      margin: { left: 15, right: 15 },
      styles: { lineWidth: 0.1, lineColor: [200, 200, 200] },
      lastRowStyles: {
        fontSize: 12,
        fontStyle: 'bold',
        textColor: coffeeBrown,
        fillColor: warmCaramel,
        lineWidth: 0,
      },
    });

    y = doc.lastAutoTable.finalY + 10;
    
    // Payment Info
    doc.setFillColor(...cream);
    doc.roundedRect(15, y, pageWidth - 30, 30, 3, 3, 'F');
    
    doc.setFontSize(10);
    doc.setTextColor(...coffeeBrown);
    doc.setFont('helvetica', 'bold');
    doc.text('PAYMENT DETAILS', 20, y + 8);
    
    doc.setFont('helvetica', 'normal');
    const paymentMethod = order.paymentMethod === 'cod' ? 'Cash on Delivery' : 
                         order.paymentMethod === 'upi' ? 'Demo UPI' : 'Demo Card';
    const paymentStatus = order.paymentStatus === 'paid' ? 'Paid (Demo)' : 
                         order.paymentStatus === 'pending' ? 'Pending' : 'Failed';
    
    doc.text(`Method: ${paymentMethod}`, 20, y + 16);
    doc.text(`Status: ${paymentStatus}`, 20, y + 22);
    doc.text(`Transaction ID: ${order.paymentMethod !== 'cod' ? 'DEMO-' + order.orderId.replace('ORD', '') : 'N/A (Cash on Delivery)'}`, 20, y + 28);

    // Footer
    doc.setFontSize(8);
    doc.setTextColor(150, 150, 150);
    doc.text('This is a computer-generated invoice. No signature required.', pageWidth / 2, doc.internal.pageSize.getHeight() - 15, { align: 'center' });
    doc.text('Thank you for choosing Cafe Together ! Visit us again.', pageWidth / 2, doc.internal.pageSize.getHeight() - 8, { align: 'center' });

    doc.save(`Cafe_Together_Invoice_${order.orderId}.pdf`);
  };

  if (loading) {
    return (
      <div className="invoice-page">
        <div className="container">
          <div className="loading-invoice">
            <div className="spinner"></div>
            <p>Loading invoice...</p>
          </div>
        </div>
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="invoice-page">
        <div className="container">
          <div className="error-state">
            <h2>Invoice Not Found</h2>
            <p>{error || 'Unable to load invoice. The order may not exist.'}</p>
            <Link to="/my-orders" className="btn btn-primary">
              <ArrowLeftIcon size={16} /> Back to My Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const subtotal = order.subtotal || order.items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const deliveryFee = order.deliveryFee || 40;
  const tax = order.tax || subtotal * 0.05;
  const grandTotal = order.totalAmount || order.grandTotal || subtotal + deliveryFee + tax;
  
  const paymentMethod = order.paymentMethod === 'cod' ? 'Cash on Delivery' : 
                       order.paymentMethod === 'upi' ? 'Demo UPI' : 'Demo Card';
  const paymentStatus = order.paymentStatus === 'paid' ? 'Demo Payment Successful' : 
                       order.paymentStatus === 'pending' ? 'Payment Pending' : 'Payment Failed';

  return (
    <div className="invoice-page">
      <div className="container">
        <div className="invoice-header-actions">
          <Link to="/my-orders" className="btn btn-outline">
            <ArrowLeftIcon size={16} /> Back to Orders
          </Link>
          <div className="invoice-actions">
            <button className="btn btn-outline" onClick={handlePrint} disabled={printing}>
              <PrintIcon size={16} /> {printing ? 'Printing...' : 'Print Invoice'}
            </button>
            <button className="btn btn-primary" onClick={handleDownloadPDF}>
              <DownloadIcon size={16} /> Download PDF
            </button>
          </div>
        </div>

        <div className="invoice-card">
          <div className="invoice-header">
            <div className="logo-section">
              <LogoIcon size={48} />
              <div>
                <h1>CAFE TOGETHER</h1>
                <p>Premium Coffee & Delights</p>
              </div>
            </div>
            <div className="invoice-title">
              <span className="invoice-badge">INVOICE</span>
            </div>
          </div>

          <div className="invoice-meta">
            <div className="meta-row">
              <div className="meta-item">
                <span className="meta-label">Invoice No.</span>
                <span className="meta-value">INV-{order.orderId.replace('ORD', '')}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Order ID</span>
                <span className="meta-value">{order.orderId}</span>
              </div>
            </div>
            <div className="meta-row">
              <div className="meta-item">
                <span className="meta-label">Date</span>
                <span className="meta-value">{new Date(order.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
              </div>
              <div className="meta-item">
                <span className="meta-label">Time</span>
                <span className="meta-value">{new Date(order.createdAt).toLocaleTimeString('en-IN')}</span>
              </div>
            </div>
          </div>

          <div className="invoice-parties">
            <div className="party">
              <h3>Bill To</h3>
              <p className="name">{order.fullName || order.user?.name || 'Customer'}</p>
              <p>{order.email || order.user?.email || ''}</p>
              <p>{order.phone || ''}</p>
            </div>
            <div className="party">
              <h3>Delivery To</h3>
              <p className="name">{order.fullName || order.user?.name || 'Customer'}</p>
              <div className="address">{order.deliveryAddress?.replace(/, /g, '<br/>')}</div>
              {order.deliveryInstructions && (
                <p className="instructions"><strong>Instructions:</strong> {order.deliveryInstructions}</p>
              )}
            </div>
          </div>

          <div className="invoice-items">
            <table>
              <thead>
                <tr>
                  <th>#</th>
                  <th>Item</th>
                  <th className="text-center">Qty</th>
                  <th className="text-right">Unit Price</th>
                  <th className="text-right">Total</th>
                </tr>
              </thead>
              <tbody>
                {order.items.map((item, index) => (
                  <tr key={item._id || index}>
                    <td>{index + 1}</td>
                    <td>{item.name}</td>
                    <td className="text-center">{item.quantity}</td>
                    <td className="text-right">₹{item.price.toFixed(2)}</td>
                    <td className="text-right">₹{(item.price * item.quantity).toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="invoice-totals">
            <div className="totals-table">
              <div className="total-row">
                <span>Subtotal</span>
                <span>₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Delivery Fee</span>
                <span>₹{deliveryFee.toFixed(2)}</span>
              </div>
              <div className="total-row">
                <span>Tax (5%)</span>
                <span>₹{tax.toFixed(2)}</span>
              </div>
              <div className="total-row grand-total">
                <span>Grand Total</span>
                <span>₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <div className="invoice-payment">
            <h3>Payment Details</h3>
            <div className="payment-details">
              <div className="payment-row">
                <span>Payment Method:</span>
                <span>{paymentMethod}</span>
              </div>
              <div className="payment-row">
                <span>Payment Status:</span>
                <span className={`payment-status ${order.paymentStatus === 'paid' ? 'paid' : order.paymentStatus === 'pending' ? 'pending' : 'failed'}`}>
                  {paymentStatus}
                </span>
              </div>
              {order.paymentMethod !== 'cod' && (
                <div className="payment-row">
                  <span>Transaction ID:</span>
                  <span>DEMO-{order.orderId.replace('ORD', '')}</span>
                </div>
              )}
            </div>
          </div>

          <div className="invoice-footer">
            <p>This is a computer-generated invoice. No signature required.</p>
            <p>Thank you for choosing Cafe Together! Visit us again.</p>
            <p className="contact">123 Coffee Street, Brew City, BC 12345 | +91 98765 43210 | hello@cafetogether.com</p>
            <p className="legal">GSTIN: 29AAAAA0000A1Z5 | CIN: U15490KA2020PTC123456</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Invoice;