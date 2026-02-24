import React from 'react';
import { useNotification } from '../hooks/useNotification.jsx';
import './Toaster.css';

const Toaster = () => {
  const { toasts, remove } = useNotification();

  return (
    <div className="toaster-root" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast ${t.type}`} onClick={() => remove(t.id)}>
          <div className="toast-message">{t.message}</div>
        </div>
      ))}
    </div>
  );
};

export default Toaster;
