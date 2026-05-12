import React from 'react';

export default function SkeletonRow({ count = 5 }) {
  return (
    <>
      {Array(count).fill(0).map((_, i) => (
        <tr key={i} style={{ borderBottom: '1px solid var(--border-subtle)' }}>
          {[40, 130, 180, 90, 80, 90].map((w, j) => (
            <td key={j} style={{ padding: '16px 20px' }}>
              <div style={{
                width: w, height: 13, borderRadius: 6,
                background: 'linear-gradient(90deg, var(--surface-2) 25%, var(--border) 50%, var(--surface-2) 75%)',
                backgroundSize: '200% 100%',
                animation: 'shimmer 1.4s infinite',
              }} />
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
