import React from 'react';
import { useNavigate } from 'react-router-dom';
import posterImg from '../../Assets/Home.jpeg';
import logoImg from '../../Assets/Main.jpeg';
import '../ArjiForm/ArjiForm.css';

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="ss-page">
      <img src={logoImg} alt="Shree Shyam Mandir Logo" className="ss-logo" />

      <div className="ss-home-card">
        <img src={posterImg} alt="Shree Shyam Mandir Poster" style={{ width: '100%', display: 'block', objectFit: 'cover' }} />

        <div className="ss-home-body">
          {/* Temple name */}
          <h1 style={{ fontSize: 17, fontWeight: 800, color: '#1a1a1a', marginBottom: 2, textAlign: 'center', lineHeight: 1.4 }}>
            Shree Shyam Ji Mandir, Kantabanj
          </h1>
          <p style={{ fontSize: 15, fontWeight: 600, color: '#e07b20', textAlign: 'center', marginBottom: 16, fontFamily: 'serif', letterSpacing: 0.5 }}>
            श्री श्याम जी मंदिर, कांटाबांजी
          </p>

          {/* Decorative divider */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(to right, transparent, #fcd68a)' }} />
            <span style={{ color: '#e07b20', fontSize: 18 }}>🙏</span>
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(to left, transparent, #fcd68a)' }} />
          </div>

          {/* Event banner */}
          <div className="ss-event-banner">
            <div style={{ fontWeight: 700, color: '#c2570c', fontSize: 13, marginBottom: 4 }}>
              📅 14th July 2026 — Special Darshan Event
            </div>
            <div>Param Pujya Mahant Ji is visiting Shree Shyam Mandir, Kantabanj.</div>
            <div style={{ fontSize: 11.5, color: '#a16207', marginTop: 3 }}>
              परम पूज्य महंत जी श्री श्याम मंदिर, कांटाबांजी पधार रहे हैं।
            </div>
          </div>

          {/* Description */}
          <p style={{ fontSize: 12.5, color: '#6b7280', lineHeight: 1.75, textAlign: 'center', marginBottom: 22 }}>
            Register for darshan, submit an Arji, or make a donation.<br />
            <span style={{ fontSize: 12, color: '#9ca3af' }}>दर्शन पंजीकरण, अर्जी या दान के लिए नीचे क्लिक करें।</span>
          </p>

          <button id="home-enter-form-btn" className="ss-btn"
            style={{ background: 'linear-gradient(90deg, #e07b20 0%, #f5a623 100%)', boxShadow: '0 4px 18px rgba(224,123,32,0.3)', color: '#fff' }}
            onClick={() => navigate('/arji')}>
            Enter Arji / Donation Form →
          </button>
        </div>
      </div>
    </div>
  );
}
