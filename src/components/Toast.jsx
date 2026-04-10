import React, { useEffect } from 'react';
import { CheckCircle, AlertTriangle, X } from 'lucide-react';

const Toast = ({ message, type = 'success', onClose, duration = 3000 }) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      onClose();
    }, duration);

    return () => clearTimeout(timer);
  }, [onClose, duration]);

  const styles = {
    success: 'bg-green-50 text-green-700 border-green-100',
    error: 'bg-red-50 text-red-700 border-red-100',
    warning: 'bg-yellow-50 text-yellow-700 border-yellow-100',
  };

  const Icons = {
    success: CheckCircle,
    error: AlertTriangle,
    warning: AlertTriangle,
  };

  const Icon = Icons[type];

  return (
    <div className="fixed top-24 left-1/2 -translate-x-1/2 z-[200] animate-slide-up">
      <div className={`flex items-center gap-3 px-4 py-3 rounded-2xl border shadow-xl ${styles[type]} min-w-[300px]`}>
        <Icon size={20} />
        <span className="font-bold text-sm flex-1">{message}</span>
        <button 
          onClick={onClose}
          className="p-1 hover:bg-black/5 rounded-lg transition-colors"
        >
          <X size={16} />
        </button>
      </div>
    </div>
  );
};

export default Toast;
