import React from 'react';

export default function EmptyState({ title, message, actionLabel, onAction }) {
  return (
    <tr>
      <td colSpan={6}>
        <div style={{ padding: '80px 32px', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, textAlign: 'center' }}>
          <div style={{ fontSize: 64, marginBottom: 8 }}>📭</div>
          <div style={{ fontSize: 20, fontWeight: 700, color: 'var(--text-primary)' }}>
            {title || "No orders found"}
          </div>
          <div style={{ color: 'var(--text-secondary)', maxWidth: 360, lineHeight: 1.6, fontSize: 14 }}>
            {message || "It looks like you haven't processed any orders yet. Once a customer makes a purchase, it will appear here."}
          </div>
          {actionLabel && onAction && (
            <button 
              onClick={onAction} 
              style={{
                marginTop: 12,
                padding: '12px 28px',
                background: 'var(--accent)',
                border: 'none',
                borderRadius: 'var(--radius)',
                color: '#000',
                fontSize: 14, fontWeight: 600, cursor: 'pointer',
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)'
              }}
            >
              {actionLabel}
            </button>
          )}
        </div>
      </td>
    </tr>
  );
}
