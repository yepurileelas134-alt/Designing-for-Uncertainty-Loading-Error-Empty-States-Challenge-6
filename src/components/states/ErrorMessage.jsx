import React from 'react';

export default function ErrorMessage({ message, onRetry }) {
  return (
    <tr>
      <td colSpan={6}>
        <div style={{ padding: '80px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 48 }}>⚠️</div>
          <div style={{ fontSize: 18, fontWeight: 600, color: 'var(--text-primary)' }}>Something went wrong</div>
          <div style={{ color: 'var(--text-secondary)', maxWidth: 340, fontSize: 14, fontFamily: 'var(--mono)', lineHeight: 1.6 }}>
            {message || "We hit a snag loading your orders. This usually happens due to a temporary connection blip."}
          </div>
          {onRetry && (
            <button 
              onClick={onRetry} 
              style={{
                marginTop: 8,
                padding: '10px 24px',
                background: 'var(--accent)',
                border: 'none',
                borderRadius: 'var(--radius)',
                color: '#000',
                fontSize: 14, fontWeight: 600, cursor: 'pointer',
                display: 'flex', alignItems: 'center', gap: 8,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            >
              <span>↻</span> Retry Request
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
