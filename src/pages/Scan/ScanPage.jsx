import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';

export default function ScanPage() {
  const { orderId } = useParams();
  const [state, setState] = useState('loading'); // loading | ok | duplicate | error
  const [data, setData] = useState(null);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:5001';
    fetch(`${apiUrl}/api/payments/scan/${orderId}`)
      .then((r) => r.json())
      .then((json) => {
        if (!json.success) throw new Error(json.error || 'Scan failed');
        setData(json.data);
        setState(json.data.alreadyScanned ? 'duplicate' : 'ok');
      })
      .catch((err) => {
        setErrorMsg(err.message);
        setState('error');
      });
  }, [orderId]);

  if (state === 'loading') {
    return (
      <div style={styles.page}>
        <div style={styles.card}>
          <div style={styles.spinner} />
          <p style={{ color: '#6b7280', marginTop: 16 }}>Verifying…</p>
        </div>
      </div>
    );
  }

  if (state === 'error') {
    return (
      <div style={styles.page}>
        <div style={{ ...styles.card, borderTop: '4px solid #ef4444' }}>
          <div style={{ ...styles.badge, background: '#fef2f2', color: '#dc2626', border: '1px solid #fecaca' }}>
            ✗ Invalid QR Code
          </div>
          <p style={{ color: '#6b7280', fontSize: 14, marginTop: 12 }}>{errorMsg}</p>
        </div>
      </div>
    );
  }

  const { customer, payment } = data;
  const isOk = state === 'ok';

  return (
    <div style={styles.page}>
      <div style={{ ...styles.card, borderTop: `4px solid ${isOk ? '#22c55e' : '#f59e0b'}` }}>

        {/* Status badge */}
        <div style={{
          ...styles.badge,
          background: isOk ? '#f0fdf4' : '#fffbeb',
          color: isOk ? '#16a34a' : '#b45309',
          border: `1px solid ${isOk ? '#bbf7d0' : '#fde68a'}`,
          fontSize: 18,
          padding: '10px 24px',
          marginBottom: 24,
        }}>
          {isOk ? '✓ Entry Granted' : '⚠ Already Scanned'}
        </div>

        {!isOk && (
          <p style={{ fontSize: 13, color: '#b45309', background: '#fffbeb', border: '1px solid #fde68a', borderRadius: 8, padding: '8px 14px', marginBottom: 20 }}>
            This QR code has already been used for entry.
          </p>
        )}

        {/* Customer details */}
        <div style={styles.section}>
          <div style={styles.sectionTitle}>Devotee Details</div>
          <Row label="Name" value={customer?.name} />
          <Row label="Phone" value={customer?.phone_no ? `+91 ${customer.phone_no}` : '—'} />
          <Row label="Address" value={customer?.address || '—'} />
          {customer?.illness && <Row label="Illness" value={customer.illness} />}
        </div>

        <div style={styles.section}>
          <div style={styles.sectionTitle}>Payment Details</div>
          <Row label="Amount Paid" value={`₹${((payment?.amount || 0) / 100).toLocaleString('en-IN')}`} />
          <Row label="Meet Mahant Ji" value={customer?.meet_mahant_ji ? 'Yes' : 'No'} />
          <Row label="Order ID" value={payment?.razorpay_order_id} mono />
        </div>

      </div>
    </div>
  );
}

function Row({ label, value, mono }) {
  return (
    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', padding: '8px 0', borderBottom: '1px solid #f3f4f6', gap: 12 }}>
      <span style={{ fontSize: 12, color: '#6b7280', fontWeight: 600, textTransform: 'uppercase', letterSpacing: 0.5, flexShrink: 0 }}>{label}</span>
      <span style={{ fontSize: 13, color: '#111827', fontWeight: 500, textAlign: 'right', fontFamily: mono ? 'monospace' : 'inherit', wordBreak: 'break-all' }}>{value || '—'}</span>
    </div>
  );
}

const styles = {
  page: {
    minHeight: '100vh',
    background: '#f9fafb',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    padding: '24px 16px',
    fontFamily: "'DM Sans', system-ui, sans-serif",
  },
  card: {
    background: '#fff',
    borderRadius: 16,
    boxShadow: '0 4px 32px rgba(0,0,0,0.08)',
    padding: '32px 24px',
    width: '100%',
    maxWidth: 420,
    textAlign: 'center',
  },
  badge: {
    display: 'inline-block',
    borderRadius: 999,
    fontWeight: 700,
    fontSize: 15,
    padding: '8px 20px',
    letterSpacing: 0.3,
  },
  section: {
    textAlign: 'left',
    marginBottom: 20,
  },
  sectionTitle: {
    fontSize: 10.5,
    fontWeight: 700,
    color: '#E07B20',
    textTransform: 'uppercase',
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 20,
  },
  spinner: {
    width: 36,
    height: 36,
    border: '3px solid #e5e7eb',
    borderTop: '3px solid #E07B20',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    margin: '0 auto',
  },
};
