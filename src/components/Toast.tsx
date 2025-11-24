import type { FC } from 'react';

interface ToastProps {
  message: string;
}

const Toast: FC<ToastProps> = ({ message }) => {
  return (
    <div className="fixed bottom-4 right-4 z-50 rounded-2xl bg-slate-950/90 px-4 py-2 text-sm text-cyan-100 shadow-lg shadow-cyan-500/40 border border-cyan-500/70">
      {message}
    </div>
  );
};

export default Toast;
