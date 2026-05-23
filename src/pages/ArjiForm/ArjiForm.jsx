import React, { useState, useEffect, useRef } from 'react';
import { QRCodeSVG, QRCodeCanvas } from 'qrcode.react';
import logoImg from '../../Assets/Main.jpeg';
import './ArjiForm.css';

// ─── Constants ───────────────────────────────────────────────────────────────
const DONATION_OPTIONS = [
  { label: '₹ 1,100', value: 1100 },
  { label: '₹ 2,100', value: 2100 },
  { label: '₹ 5,100', value: 5100 },
  { label: '₹ 11,000', value: 11000 },
  { label: '₹ 21,000', value: 21000 },
  { label: '₹ 31,000', value: 31000 },
];

const MEET_MAHANT_PRICE = 2100;

// ─── Inline Styles ───────────────────────────────────────────────────────────
const styles = {
  pageWrapper: {
    minHeight: '100vh',
    background: '#fdf3e3',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    padding: '24px 16px 48px',
    fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  logo: {
    width: 64,
    height: 64,
    borderRadius: '12px',
    objectFit: 'cover',
    marginBottom: 20,
    boxShadow: '0 4px 16px rgba(0,0,0,0.18)',
    border: '3px solid #e07b20',
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    boxShadow: '0 4px 32px rgba(0,0,0,0.10)',
    padding: '32px 28px 28px',
    width: '100%',
    maxWidth: 500,
  },
  fieldGroup: {
    marginBottom: 18,
  },
  label: {
    display: 'block',
    fontWeight: 600,
    fontSize: 13,
    color: '#333',
    marginBottom: 6,
  },
  required: {
    color: '#e63946',
    marginLeft: 2,
  },
  inputWrapper: {
    display: 'flex',
    alignItems: 'center',
    border: '1.5px solid #d1d5db',
    borderRadius: 8,
    background: '#fff',
    transition: 'border-color 0.2s',
    overflow: 'hidden',
  },
  inputWrapperFocus: {
    borderColor: '#e07b20',
    boxShadow: '0 0 0 3px rgba(224,123,32,0.12)',
  },
  inputIcon: {
    padding: '0 10px',
    color: '#9ca3af',
    fontSize: 15,
    userSelect: 'none',
  },
  input: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: 13,
    color: '#1f2937',
    padding: '9px 10px 9px 0',
    background: 'transparent',
    width: '100%',
  },
  textarea: {
    flex: 1,
    border: 'none',
    outline: 'none',
    fontSize: 13,
    color: '#1f2937',
    padding: '9px 10px 9px 0',
    background: 'transparent',
    width: '100%',
    resize: 'none',
    minHeight: 72,
  },
  phonePrefix: {
    display: 'flex',
    alignItems: 'center',
    gap: 4,
    padding: '0 10px',
    fontSize: 13,
    color: '#374151',
    borderRight: '1px solid #e5e7eb',
    whiteSpace: 'nowrap',
  },
  charCount: {
    textAlign: 'right',
    fontSize: 11,
    color: '#9ca3af',
    marginTop: 2,
  },
  sectionLabel: {
    fontWeight: 700,
    fontSize: 13,
    color: '#333',
    marginBottom: 12,
  },
  donationGrid: {
    display: 'grid',
    gridTemplateColumns: '1fr 1fr 1fr',
    gap: '10px',
    marginBottom: 10,
  },
  donationOption: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    padding: '9px 12px',
    border: '1.5px solid #d1d5db',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 13,
    color: '#374151',
    background: '#fff',
    transition: 'all 0.18s',
  },
  donationOptionSelected: {
    borderColor: '#e07b20',
    background: '#fff8f0',
    color: '#e07b20',
    fontWeight: 700,
  },
  radioCircle: {
    width: 15,
    height: 15,
    borderRadius: '50%',
    border: '2px solid #d1d5db',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flexShrink: 0,
    transition: 'border-color 0.2s',
  },
  radioCircleSelected: {
    border: '2px solid #e07b20',
  },
  radioDot: {
    width: 7,
    height: 7,
    borderRadius: '50%',
    background: '#e07b20',
  },
  customAmountRow: {
    display: 'flex',
    alignItems: 'center',
    gap: 7,
    padding: '9px 12px',
    border: '1.5px solid #d1d5db',
    borderRadius: 8,
    cursor: 'pointer',
    fontSize: 13,
    color: '#374151',
    marginBottom: 18,
    background: '#fff',
    transition: 'all 0.18s',
  },
  customAmountRowSelected: {
    borderColor: '#e07b20',
    background: '#fff8f0',
  },
  customInput: {
    border: 'none',
    outline: 'none',
    fontSize: 13,
    color: '#1f2937',
    background: 'transparent',
    flex: 1,
    minWidth: 0,
  },
  selectWrapper: {
    border: '1.5px solid #d1d5db',
    borderRadius: 8,
    overflow: 'hidden',
    background: '#fff',
  },
  select: {
    width: '100%',
    border: 'none',
    outline: 'none',
    fontSize: 13,
    color: '#1f2937',
    padding: '10px 12px',
    background: 'transparent',
    cursor: 'pointer',
    appearance: 'auto',
  },
  totalBox: {
    background: '#f9fafb',
    border: '1px solid #e5e7eb',
    borderRadius: 8,
    padding: '10px 14px',
    fontSize: 22,
    fontWeight: 700,
    color: '#e07b20',
  },
  submitBtn: {
    width: '100%',
    padding: '13px',
    background: 'linear-gradient(90deg, #e07b20 0%, #f5a623 100%)',
    color: '#fff',
    border: 'none',
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 700,
    cursor: 'pointer',
    marginTop: 22,
    letterSpacing: 0.3,
    boxShadow: '0 4px 18px rgba(224,123,32,0.28)',
    transition: 'transform 0.15s, box-shadow 0.15s',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 8,
  },
  divider: {
    border: 'none',
    borderTop: '1px solid #f1f5f9',
    margin: '20px 0',
  },
};

// ─── Helper: Field with icon ──────────────────────────────────────────────────
function InputField({ label, required, icon, children, charCount, maxLength }) {
  return (
    <div style={styles.fieldGroup}>
      <label className="ss-label">
        {label}
        {required && <span style={styles.required}> *</span>}
      </label>
      <div className="ss-input-wrap">
        {icon && <span style={styles.inputIcon}>{icon}</span>}
        {children}
      </div>
      {maxLength !== undefined && (
        <div style={styles.charCount}>{charCount}/{maxLength}</div>
      )}
    </div>
  );
}

// ─── Razorpay Script Loader ───────────────────────────────────────────────────
function loadRazorpayScript() {
  return new Promise((resolve) => {
    if (window.Razorpay) return resolve(true);
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
}

// ─── Main Form Component ──────────────────────────────────────────────────────
export default function ArjiForm() {
  const [form, setForm] = useState({
    name: '',
    address: '',
    phone: '',
    aadharNo: '',
    illness: '',
    arji: '',
  });
  const [selectedDonation, setSelectedDonation] = useState(null); // value or 'custom'
  const [customAmount, setCustomAmount] = useState('');
  const [meetMahant, setMeetMahant] = useState('yes');
  const [focusedField, setFocusedField] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [registrationDate, setRegistrationDate] = useState('');
  const [orderId, setOrderId] = useState('');
  const qrCanvasRef = useRef(null);

  // ── Compute total ────────────────────────────────────────────────────────
  const donationAmount =
    selectedDonation === 'custom'
      ? parseFloat(customAmount) || 0
      : selectedDonation || 0;

  const meetCharge = meetMahant === 'yes' ? MEET_MAHANT_PRICE : 0;
  const total = donationAmount + meetCharge;

  // ── Handlers ─────────────────────────────────────────────────────────────
  const handleChange = (field) => (e) =>
    setForm((prev) => ({ ...prev, [field]: e.target.value }));

  const handleDonationSelect = (value) => {
    setSelectedDonation(value);
    if (value !== 'custom') setCustomAmount('');
  };

  // ── Print Receipt ────────────────────────────────────────────────────────
  const printReceipt = () => {
    const now = new Date();
    const fullDateTime =
      now.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) +
      ' at ' +
      now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true });

    const qrDataUrl = qrCanvasRef.current?.toDataURL('image/png') || '';

    const html = `<!DOCTYPE html><html><head>
  <meta charset="UTF-8">
  <title>Receipt - ${registrationNumber}</title>
  <style>
    @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700;800&display=swap');
    * { margin:0; padding:0; box-sizing:border-box; }
    body { font-family:'DM Sans',Arial,sans-serif; color:#1a0a00; background:#fff; font-size:13px; }
    .page { max-width:720px; margin:0 auto; padding:36px 44px; }
    .header { display:flex; justify-content:space-between; align-items:flex-start; padding-bottom:20px; margin-bottom:20px; border-bottom:2.5px solid #e07b20; }
    .header-left { flex:1; }
    .trust-name { font-size:18px; font-weight:800; color:#e07b20; margin-bottom:2px; }
    .trust-sub { font-size:11.5px; color:#666; line-height:1.6; }
    .reg-wrap { margin-top:14px; }
    .reg-label { font-size:9.5px; font-weight:700; color:#a07040; text-transform:uppercase; letter-spacing:1px; }
    .reg-num { font-size:30px; font-weight:800; color:#1a0a00; letter-spacing:4px; margin-top:2px; }
    .header-right { text-align:center; flex-shrink:0; margin-left:24px; }
    .qr-border { border:1.5px solid #fcd68a; border-radius:10px; padding:8px; background:#fffdf8; display:inline-block; }
    .qr-caption { font-size:9px; color:#a07040; text-transform:uppercase; letter-spacing:0.6px; margin-top:5px; font-weight:600; }
    .status-bar { display:flex; gap:12px; margin-bottom:22px; }
    .pill { flex:1; background:#f9f5ef; border:1px solid #fcd68a; border-radius:8px; padding:10px 14px; }
    .pill-label { font-size:9px; font-weight:700; color:#a07040; text-transform:uppercase; letter-spacing:0.8px; margin-bottom:3px; }
    .pill-value { font-size:13px; font-weight:700; color:#1a0a00; }
    .paid-badge { display:inline-block; background:#16a34a; color:#fff; font-size:11px; font-weight:700; padding:2px 10px; border-radius:20px; }
    .section { margin-bottom:22px; }
    .section-title { font-size:10px; font-weight:800; color:#e07b20; text-transform:uppercase; letter-spacing:1.2px; border-bottom:1.5px solid #fcd68a; padding-bottom:6px; margin-bottom:12px; }
    .grid { display:grid; grid-template-columns:1fr 1fr; gap:10px 24px; }
    .grid-lbl { font-size:9.5px; font-weight:700; color:#a07040; text-transform:uppercase; letter-spacing:0.5px; margin-bottom:2px; }
    .grid-val { font-size:13px; color:#1a0a00; font-weight:500; line-height:1.4; }
    table { width:100%; border-collapse:collapse; }
    th { background:#fff8f0; color:#e07b20; font-weight:700; text-align:left; padding:9px 14px; border:1px solid #fcd68a; font-size:11px; text-transform:uppercase; letter-spacing:0.4px; }
    td { padding:9px 14px; border:1px solid #e5e7eb; color:#1a0a00; }
    .total-row td { font-weight:800; background:#fdf3e3; color:#e07b20; font-size:14px; border-color:#fcd68a; }
    .notes ol { padding-left:18px; }
    .notes li { font-size:11.5px; color:#555; margin-bottom:5px; line-height:1.65; }
    .footer { display:flex; justify-content:space-between; align-items:center; border-top:2px solid #e07b20; padding-top:14px; margin-top:22px; }
    .footer-trust { font-size:14px; font-weight:800; color:#e07b20; }
    .footer-contact { font-size:11.5px; color:#666; text-align:right; line-height:1.7; }
    .watermark { position:fixed; top:50%; left:50%; transform:translate(-50%,-50%) rotate(-28deg); font-size:72px; font-weight:900; color:#f5dfc0; opacity:0.09; pointer-events:none; z-index:0; white-space:nowrap; }
    @media print { body { -webkit-print-color-adjust:exact; print-color-adjust:exact; } }
  </style>
</head><body>
  <div class="watermark">JAI SHREE SHYAM</div>
  <div class="page">

    <div class="header">
      <div class="header-left">
        <div class="trust-name">Shree Shyamji Mandir Trust</div>
        <div class="trust-sub">Kantabanji-767039, Balangir, Odisha</div>
        <div class="trust-sub">Ph: 9937021255 | 9853076485</div>
        <div class="reg-wrap">
          <div class="reg-label">Registration Number</div>
          <div class="reg-num">${registrationNumber}</div>
        </div>
      </div>
      ${qrDataUrl ? `<div class="header-right"><div class="qr-border"><img src="${qrDataUrl}" width="120" height="120" style="display:block"/></div><div class="qr-caption">Scan at entry gate</div></div>` : ''}
    </div>

    <div class="status-bar">
      <div class="pill"><div class="pill-label">Generated On</div><div class="pill-value">${fullDateTime}</div></div>
      <div class="pill"><div class="pill-label">Event Date</div><div class="pill-value">14th July 2026</div></div>
      <div class="pill"><div class="pill-label">Payment</div><div class="pill-value"><span class="paid-badge">Paid</span></div></div>
    </div>

    <div class="section">
      <div class="section-title">Event Details</div>
      <div class="grid">
        <div><div class="grid-lbl">Occasion</div><div class="grid-val">Shri Amrendra Ji Maharaj Darshan (Manona Dham)</div></div>
        <div><div class="grid-lbl">Venue</div><div class="grid-val">Shree Shyamji Mandir, Kantabanji-767039, Odisha</div></div>
        <div><div class="grid-lbl">Date</div><div class="grid-val">14th July 2026</div></div>
        <div><div class="grid-lbl">Timings</div><div class="grid-val">9:00 AM to 6:00 PM</div></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Devotee Details</div>
      <div class="grid">
        <div><div class="grid-lbl">Full Name</div><div class="grid-val">${form.name}</div></div>
        <div><div class="grid-lbl">Mobile</div><div class="grid-val">+91 ${form.phone}</div></div>
        <div><div class="grid-lbl">Address</div><div class="grid-val">${form.address || '—'}</div></div>
        <div><div class="grid-lbl">Aadhar No</div><div class="grid-val">${form.aadharNo || '—'}</div></div>
        ${form.illness ? `<div><div class="grid-lbl">Illness</div><div class="grid-val">${form.illness}</div></div>` : ''}
        <div><div class="grid-lbl">Meet Mahant Ji</div><div class="grid-val">${meetMahant === 'yes' ? 'Yes (+Rs.2,100)' : 'No'}</div></div>
      </div>
    </div>

    <div class="section">
      <div class="section-title">Payment Breakdown</div>
      <table>
        <thead><tr><th>Particulars</th><th style="text-align:right">Amount (Rs.)</th></tr></thead>
        <tbody>
          <tr><td>Maharaj Ji Meeting / Darshan Fee</td><td style="text-align:right">${meetCharge > 0 ? meetCharge.toLocaleString('en-IN') : '0'}</td></tr>
          <tr><td>Voluntary Donation</td><td style="text-align:right">${donationAmount > 0 ? donationAmount.toLocaleString('en-IN') : '0'}</td></tr>
          <tr class="total-row"><td><strong>Total Paid</strong></td><td style="text-align:right"><strong>Rs. ${total.toLocaleString('en-IN')}</strong></td></tr>
        </tbody>
      </table>
    </div>

    <div class="section notes">
      <div class="section-title">Important Notes</div>
      <ol>
        <li>Carry this receipt and show the QR code at the entry gate.</li>
        <li>The QR code is unique and can only be used <strong>once</strong> for entry.</li>
        <li>Registration number is mandatory for darshan entry.</li>
        <li>Donation amount is voluntary and non-refundable.</li>
        <li>Organizers reserve the right to manage schedules for smooth darshan.</li>
      </ol>
    </div>

    <div class="footer">
      <div><div class="footer-trust">Shree Shyamji Mandir Trust</div><div style="font-size:11px;color:#888;margin-top:2px">Kantabanji-767039, Balangir, Odisha</div></div>
      <div class="footer-contact">Ph: 9937021255<br/>9853076485</div>
    </div>

  </div>
  <script>window.onload = function() { window.print(); }<\/script>
</body></html>`;

    const win = window.open('', '_blank', 'width=780,height=960');
    if (win) { win.document.write(html); win.document.close(); }
  };
  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.name.trim()) return alert('कृपया नाम भरें / Please enter your name');
    if (!form.phone.trim() || form.phone.length < 10)
      return alert('कृपया सही मोबाइल नंबर भरें / Please enter a valid phone number');
    if (!form.address.trim()) return alert('कृपया पता भरें / Please enter your address');

    setSubmitting(true);
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001';

    try {
      // 1. Save customer record
      const customerRes = await fetch(`${apiUrl}/api/customers`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name,
          phone_no: form.phone,
          address: form.address,
          aadhaar_no: form.aadharNo || null,
          illness: form.illness || null,
          remarks: form.arji || '',
          donation_amount: donationAmount,
          meet_mahant_ji: meetMahant === 'yes',
          total_amount: total,
          mahant_meeting_amount: meetCharge,
        }),
      });
      const customerJson = await customerRes.json();
      if (!customerRes.ok) throw new Error(customerJson.error || 'Submission failed');
      const customerId = customerJson.data.id;

      // 2. Create Razorpay order on backend
      const orderRes = await fetch(`${apiUrl}/api/payments/create-order`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ customer_id: customerId, total_amount: total }),
      });
      const orderJson = await orderRes.json();
      if (!orderRes.ok) throw new Error(orderJson.error || 'Order creation failed');
      const { order, key_id } = orderJson.data;

      // 3. Load Razorpay checkout.js
      const loaded = await loadRazorpayScript();
      if (!loaded) throw new Error('Failed to load Razorpay. Check your internet connection.');

      // 4. Open Razorpay modal
      await new Promise((resolve, reject) => {
        const options = {
          key: key_id,
          amount: order.amount,
          currency: order.currency,
          name: 'Shree Shyam Mandir Trust',
          description: 'Darshan Registration & Donation',
          image: logoImg,
          order_id: order.id,
          prefill: {
            name: form.name,
            contact: `+91${form.phone}`,
          },
          theme: { color: '#e07b20' },
          handler: async (response) => {
            try {
              // 5. Verify payment signature on backend
              const verifyRes = await fetch(`${apiUrl}/api/payments/verify`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                  razorpay_order_id: response.razorpay_order_id,
                  razorpay_payment_id: response.razorpay_payment_id,
                  razorpay_signature: response.razorpay_signature,
                }),
              });
              const verifyJson = await verifyRes.json();
              if (!verifyRes.ok) throw new Error(verifyJson.error || 'Payment verification failed');

              const regNum = '#' + String(Math.floor(1 + Math.random() * 9999)).padStart(4, '0');
              const now = new Date();
              setRegistrationNumber(regNum);
              setRegistrationDate(
                now.toLocaleDateString('en-IN', { day: '2-digit', month: 'long', year: 'numeric' }) +
                  ' at ' +
                  now.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true })
              );
              setOrderId(response.razorpay_order_id);
              setSubmitted(true);
              setSubmitting(false);
              resolve();
            } catch (err) {
              setSubmitting(false);
              alert(err.message || 'Payment verification failed. Please contact support.');
              reject(err);
            }
          },
          modal: {
            ondismiss: () => {
              setSubmitting(false);
              resolve();
            },
          },
        };

        const rzp = new window.Razorpay(options);
        rzp.on('payment.failed', (response) => {
          setSubmitting(false);
          alert(`Payment failed: ${response.error.description}`);
          resolve();
        });
        rzp.open();
      });
    } catch (err) {
      alert(err.message || 'Something went wrong. Please try again.');
      setSubmitting(false);
    }
  };

  if (submitted) {
    return (
      <div className="ss-page">
        <img src={logoImg} alt="Shree Shyam Mandir" className="ss-logo" />

        <div className="ss-success-card">
          {/* Animated checkmark */}
          <div className="ss-success-icon">✓</div>

          <div style={{ fontSize: 22, fontWeight: 700, color: '#1C0800', marginBottom: 4, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
            🙏 Thank You / धन्यवाद
          </div>
          <div style={{ fontSize: 16, fontWeight: 600, color: '#E07B20', marginBottom: 20, fontFamily: "'Cormorant Garamond', Georgia, serif", fontStyle: 'italic' }}>
            {form.name} जी
          </div>

          {/* Registration number box */}
          <div className="ss-reg-box">
            <div style={{ fontSize: 10.5, color: '#9ca3af', textTransform: 'uppercase', letterSpacing: 1.2, marginBottom: 6 }}>
              Registration No. / पंजीकरण नंबर
            </div>
            <div style={{ fontSize: 32, fontWeight: 700, color: '#1C0800', letterSpacing: 5, fontFamily: "'Cormorant Garamond', Georgia, serif" }}>
              {registrationNumber}
            </div>
          </div>

          {/* Hidden canvas — lets printReceipt extract the QR as a PNG data URL */}
          <div style={{ position: 'absolute', left: -9999, top: -9999, opacity: 0, pointerEvents: 'none' }}>
            <QRCodeCanvas ref={qrCanvasRef} value={`${window.location.origin}/scan/${orderId}`} size={200} level="M" />
          </div>

          {/* QR Code for gate entry */}
          <div style={{ margin: '4px auto 6px', padding: '14px', background: '#fff', borderRadius: 14, display: 'inline-block', boxShadow: '0 2px 16px rgba(0,0,0,0.09)', border: '1.5px solid rgba(224,123,32,0.15)' }}>
            <QRCodeSVG
              value={`${window.location.origin}/scan/${orderId}`}
              size={160}
              fgColor="#1C0800"
              bgColor="#ffffff"
              level="M"
            />
          </div>
          <p style={{ fontSize: 11.5, color: '#9ca3af', marginBottom: 18, letterSpacing: 0.3 }}>
            Show this QR code at the entry gate
          </p>

          <p style={{ fontSize: 13, color: '#555', lineHeight: 1.8, marginBottom: 6 }}>
            Your submission has been received successfully.
          </p>
          <p style={{ fontSize: 12, color: '#9ca3af', lineHeight: 1.7, marginBottom: 20 }}>
            हमें आपका सबमिशन सफलतापूर्वक प्राप्त हो गया है।
          </p>
          <p style={{ fontSize: 12.5, color: '#555', lineHeight: 1.7, marginBottom: 26 }}>
            Please be present at{' '}
            <strong style={{ color: '#e07b20' }}>Shyam Mandir, Kantabanj</strong>{' '}
            on <strong style={{ color: '#e07b20' }}>14th July 2026</strong>.<br />
            <span style={{ fontSize: 12, color: '#9ca3af' }}>आपसे अनुरोध है कि 14 जुलाई को श्याम मंदिर में उपस्थित रहें।</span>
          </p>

          <button id="arji-download-pdf-btn" onClick={printReceipt} className="ss-btn"
            style={{ marginTop: 0, background: 'linear-gradient(90deg, #1a73e8 0%, #4395f5 100%)', boxShadow: '0 4px 18px rgba(26,115,232,0.28)', color: '#fff' }}>
            ⬇ Download PDF Receipt / Print
          </button>

          <button id="arji-new-submission-btn" className="ss-btn"
            style={{ marginTop: 10, background: '#f3f4f6', color: '#374151', boxShadow: 'none' }}
            onClick={() => {
              setSubmitted(false);
              setForm({ name: '', address: '', phone: '', aadharNo: '', illness: '', arji: '' });
              setSelectedDonation(null); setCustomAmount(''); setMeetMahant('yes');
              setRegistrationNumber(''); setRegistrationDate('');
            }}>
            Submit Another / नई अर्जी भरें
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="ss-page">
      <img src={logoImg} alt="Shree Shyam Mandir" className="ss-logo" />

      <form className="ss-card" onSubmit={handleSubmit} noValidate>
        {/* Event banner */}
        <div className="ss-event-banner">
          <div style={{ fontWeight: 700, color: '#c2570c', fontSize: 13, marginBottom: 3 }}>
            📅 14 July 2026 · Shree Shyam Mandir, Kantabanj
          </div>
          <div>Param Pujya Mahant Ji Darshan &amp; Donation Registration</div>
          <div style={{ fontSize: 11.5, color: '#a16207', marginTop: 2 }}>परम पूज्य महंत जी दर्शन एवं दान पंजीकरण</div>
        </div>

        <div className="ss-form-cols">
          <div className="ss-form-col-left">
            <div className="ss-form-section-header">Personal Details / व्यक्तिगत जानकारी</div>

            <InputField label="Name / नाम" required>
              <input id="arji-name" type="text" placeholder="Enter your Full Name"
                value={form.name} onChange={handleChange('name')}
                onFocus={() => setFocusedField('name')} onBlur={() => setFocusedField(null)}
                className="ss-input" maxLength={100} />
            </InputField>

            {/* ── Address / पता ── */}
            <InputField label="Address / पता" required charCount={form.address.length} maxLength={300}>
              <textarea id="arji-address" placeholder="Enter your residential address"
                value={form.address} onChange={handleChange('address')}
                onFocus={() => setFocusedField('address')} onBlur={() => setFocusedField(null)}
                className="ss-textarea" maxLength={300} rows={3} />
            </InputField>

            {/* ── Phone Number / मोबाइल नंबर ── */}
            <div style={styles.fieldGroup}>
              <label className="ss-label">
                Phone Number / मोबाइल नंबर <span style={styles.required}>*</span>
              </label>
              <div className="ss-input-wrap">
                <div style={styles.phonePrefix}>
                  <span>🇮🇳</span><span>+91</span>
                </div>
                <input id="arji-phone" type="tel" placeholder="81234 56789"
                  value={form.phone}
                  onChange={(e) => { const val = e.target.value.replace(/\D/g, '').slice(0, 10); setForm((prev) => ({ ...prev, phone: val })); }}
                  onFocus={() => setFocusedField('phone')} onBlur={() => setFocusedField(null)}
                  className="ss-input" style={{ paddingLeft: 10 }} maxLength={10} inputMode="numeric" />
              </div>
            </div>

            {/* ── Aadhar No ── */}
            <InputField label="Aadhar No / आधार नंबर">
              <input id="arji-aadhar" type="text" placeholder="XXXX XXXX XXXX"
                value={form.aadharNo}
                onChange={(e) => { const digits = e.target.value.replace(/\D/g, '').slice(0, 12); const formatted = digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim(); setForm((prev) => ({ ...prev, aadharNo: formatted })); }}
                onFocus={() => setFocusedField('aadhar')} onBlur={() => setFocusedField(null)}
                className="ss-input" inputMode="numeric" maxLength={14} />
            </InputField>

            {/* ── Illness / बीमारी ── */}
            <InputField label="Illness / बीमारी" required>
              <input id="arji-illness" type="text" placeholder="Mention your illness/symptoms"
                value={form.illness} onChange={handleChange('illness')}
                onFocus={() => setFocusedField('illness')} onBlur={() => setFocusedField(null)}
                className="ss-input" maxLength={200} />
            </InputField>

            {/* ── Arji / अर्जी ── */}
            <InputField label="Arji / अर्जी" charCount={form.arji.length} maxLength={500}>
              <textarea id="arji-message" placeholder="Enter your message here..."
                value={form.arji} onChange={handleChange('arji')}
                onFocus={() => setFocusedField('arji')} onBlur={() => setFocusedField(null)}
                className="ss-textarea" maxLength={500} rows={3} />
            </InputField>

          </div>

          <div className="ss-form-col-right">
            <div className="ss-form-section-header">Donation / दान</div>

            {/* ── Select Donation Amount / दान राशि ── */}
            <div style={styles.fieldGroup}>
              <div className="ss-section-label">Select Donation Amount / दान राशि चुनें</div>
              <div className="ss-donation-grid">
                {DONATION_OPTIONS.map((opt) => {
                  const isSelected = selectedDonation === opt.value;
                  return (
                    <div key={opt.value} id={`donation-${opt.value}`}
                      className={`ss-donation-pill${isSelected ? ' active' : ''}`}
                      onClick={() => handleDonationSelect(opt.value)}
                      role="radio" aria-checked={isSelected} tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && handleDonationSelect(opt.value)}>
                      <div style={{ ...styles.radioCircle, ...(isSelected ? styles.radioCircleSelected : {}) }}>
                        {isSelected && <div style={styles.radioDot} />}
                      </div>
                      <span>{opt.label}</span>
                    </div>
                  );
                })}
              </div>

              {/* Custom Amount */}
              <div
                id="donation-custom"
                style={{
                  ...styles.customAmountRow,
                  ...(selectedDonation === 'custom' ? styles.customAmountRowSelected : {}),
                }}
                onClick={() => handleDonationSelect('custom')}
                role="radio"
                aria-checked={selectedDonation === 'custom'}
                tabIndex={0}
                onKeyDown={(e) => e.key === 'Enter' && handleDonationSelect('custom')}
              >
                <div
                  style={{
                    ...styles.radioCircle,
                    ...(selectedDonation === 'custom' ? styles.radioCircleSelected : {}),
                  }}
                >
                  {selectedDonation === 'custom' && <div style={styles.radioDot} />}
                </div>
                <span style={{ color: selectedDonation === 'custom' ? '#e07b20' : '#374151', fontWeight: selectedDonation === 'custom' ? 700 : 400 }}>
                  Custom Amount
                </span>
                {selectedDonation === 'custom' && (
                  <input
                    id="arji-custom-amount"
                    type="number"
                    placeholder="Enter amount (₹)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    style={{ ...styles.customInput, marginLeft: 8 }}
                    min={1}
                    autoFocus
                  />
                )}
              </div>
            </div>

            {/* ── Meet Mahant Ji ── */}
            <div style={styles.fieldGroup}>
              <label className="ss-label">
                Do you want to meet Mahant Ji? / क्या आप महंत जी से मिलना चाहते हैं?
                <span style={{ color: '#9ca3af', fontWeight: 400, fontSize: 11 }}> (Price ₹2,100 / मूल्य ₹2,100)</span>
                <span style={styles.required}> *</span>
              </label>
              <div className="ss-meet-row">
                <div id="meet-mahant-yes" role="radio" aria-checked={meetMahant === 'yes'}
                  tabIndex={0} onClick={() => setMeetMahant('yes')}
                  onKeyDown={(e) => e.key === 'Enter' && setMeetMahant('yes')}
                  className="ss-meet-btn"
                  style={{ border: meetMahant === 'yes' ? '2px solid #e07b20' : '1.5px solid #d1d5db', background: meetMahant === 'yes' ? '#fff8f0' : '#fff' }}>
                  <div style={{ width:20,height:20,borderRadius:6,border:meetMahant==='yes'?'2px solid #e07b20':'2px solid #d1d5db',background:meetMahant==='yes'?'#e07b20':'#fff',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,transition:'all 0.18s' }}>
                    {meetMahant === 'yes' && (<svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4L4 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)}
                  </div>
                  <div>
                    <div style={{ fontWeight:700,fontSize:13,color:meetMahant==='yes'?'#e07b20':'#1f2937' }}>Yes / हाँ</div>
                    <div style={{ fontSize:11,color:'#9ca3af',marginTop:1 }}>+₹2,100</div>
                  </div>
                </div>

                <div id="meet-mahant-no" role="radio" aria-checked={meetMahant === 'no'}
                  tabIndex={0} onClick={() => setMeetMahant('no')}
                  onKeyDown={(e) => e.key === 'Enter' && setMeetMahant('no')}
                  className="ss-meet-btn"
                  style={{ border: meetMahant === 'no' ? '2px solid #e07b20' : '1.5px solid #d1d5db', background: meetMahant === 'no' ? '#fff8f0' : '#fff' }}>
                  <div style={{ width:20,height:20,borderRadius:6,border:meetMahant==='no'?'2px solid #e07b20':'2px solid #d1d5db',background:meetMahant==='no'?'#e07b20':'#fff',display:'flex',alignItems:'center',justifyContent:'center',flexShrink:0,transition:'all 0.18s' }}>
                    {meetMahant === 'no' && (<svg width="11" height="9" viewBox="0 0 11 9" fill="none"><path d="M1 4L4 7.5L10 1" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/></svg>)}
                  </div>
                  <div>
                    <div style={{ fontWeight:700,fontSize:13,color:meetMahant==='no'?'#e07b20':'#1f2937' }}>No / नहीं</div>
                    <div style={{ fontSize:11,color:'#9ca3af',marginTop:1 }}>No extra charge</div>
                  </div>
                </div>
              </div>
            </div>

            <hr style={styles.divider} className="ss-desktop-divider-hide" />
            <div className="ss-form-section-header">Summary / सारांश</div>

            {/* ── Total Amount ── */}
            <div style={styles.fieldGroup}>
              <label className="ss-label">Total amount (₹) / कुल राशि</label>
              <div className="ss-total-box">
                {total > 0 ? `₹ ${total.toLocaleString('en-IN')}` : '0'}
              </div>
            </div>

            <button id="arji-submit-btn" type="submit" disabled={submitting} className="ss-btn"
              style={{ marginTop: 22, background: 'linear-gradient(135deg, #C4600A 0%, #E07B20 45%, #F5A020 100%)', boxShadow: '0 6px 26px rgba(160,70,10,0.38), 0 2px 8px rgba(224,123,32,0.20)', opacity: submitting ? 0.75 : 1 }}>
              {submitting ? (<><span style={{ display:'inline-block',animation:'spin 0.8s linear infinite' }}>⏳</span> Submitting... / सबमिट हो रहा है</>) : (<>Donate / अर्जी ❤️</>)}
            </button>
          </div>
        </div>

        <style>{`
          @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
          button:hover:not(:disabled) { transform: translateY(-1px); box-shadow: 0 6px 24px rgba(224,123,32,0.36) !important; }
        `}</style>
      </form>
    </div>
  );
}
