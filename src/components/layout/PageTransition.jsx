import { useLocation } from 'react-router-dom';

export default function PageTransition({ children }) {
  const location = useLocation();

  return (
    <div
      key={location.pathname}
      style={{ animation: 'fadeIn 0.5s cubic-bezier(0.22, 1, 0.36, 1) forwards' }}
    >
      {children}
    </div>
  );
}
