import React from 'react';

export const CartIcon = ({ filled = false, size = 24 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill={filled ? "currentColor" : "none"}
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M5 8h14l1 13H4L5 8Z" />
    <path d="M9 8V6a3 3 0 0 1 6 0v2" />
  </svg>
);

export const HeartIcon = ({ filled = false, size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 0C.84 6.81.84 8.92 2.76 10.83L12 19.86l9.24-9.03c1.91-1.91 1.91-4.02 0-5.93Z"></path>
  </svg>
);

export const StarIcon = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="#f5a623" stroke="#f5a623" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 15 11 22 11 17 17 20 26 12 20 4 26 7 11"></polygon>
  </svg>
);

export const SearchIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8"></circle>
    <line x1="21" y1="21" x2="16" y2="16"></line>
  </svg>
);

export const CloseIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18"></line>
    <line x1="6" y1="6" x2="18" y2="18"></line>
  </svg>
);

export const TrashIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="3 6 9 12 3 18"></polyline>
    <path d="M15 6h6"></path>
    <path d="M15 18h6"></path>
    <path d="M9 10l6 6"></path>
    <path d="M9 18l6-6"></path>
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2"></rect>
  </svg>
);

export const LocationIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
    <circle cx="12" cy="10" r="3"></circle>
  </svg>
);

export const FacebookIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M22.675 0h-21.35C.6 0 0 .6 0 1.326v21.348C0 23.4.6 24 1.326 24h11.495v-9.294H9.692V11.01h3.129V8.414c0-3.1 1.894-4.788 4.66-4.788 1.34 0 2.48.102 2.795.15V6h2.788c.726 0 1.262-1.04.862-1.73C19.685 2.654 18.024 1.7 16.427 1.7c-2.959 0-5.184 2.233-5.184 5.08v3.545h-3.11l-.04 4.28H6.11v9.294H1.326C.6 23.4 0 23.4 0 22.674V1.326C0 .6.6 0 1.326 0h21.348C23.4-.001 24 .599 24 1.326v21.348c0 .726-.6 1.326-1.325 1.326"></path>
  </svg>
);

export const InstagramIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 0C8.74 0 8.33 0.01 7.05 0.07c-1.31.06-2.03.26-2.74.52-.71.26-1.29.59-1.91 1.2-.62.62-.95 1.2-1.2 1.91C1.26 5.02 1.06 5.74 1.01 7.05.94 8.34.93 8.75.93 12s.01 3.66.07 4.95c.06 1.31.26 2.03.52 2.74.26.71.59 1.29 1.2 1.91.62.62 1.2 1.2 1.91 1.2.7.48 1.42.68 2.74.73C7.66 23.99 8.34 24 12 24s3.34-.01 4.95-.07c1.31-.06 2.03-.26 2.74-.52.71-.26 1.29-.59 1.91-1.2.62-.62.95-1.2 1.2-1.91.48-.7.68-1.42.73-2.74.06-1.31.07-1.99.07-4.95s-.01-3.66-.07-4.95c-.06-1.31-.26-2.03-.52-2.74-.26-.71-.59-1.29-1.2-1.91-.62-.62-1.2-1.2-1.91-1.2-.7-.48-1.42-.68-2.74-.73C16.34.01 15.66 0 12 0zm0 3.84A8.16 8.16 0 0112 20.16 8.16 8.16 0 013.84 12 8.16 8.16 0 0112 3.84zM12 16a4 4 0 100-8 4 4 0 000 8zm5.91-10.56a1.44 1.44 0 11-2.88 0 1.44 1.44 0 012.88 0z"></path>
  </svg>
);

export const TwitterIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <path d="M18.244 2.25h3.308l-7.54 8.53V22H10.7V11.57L4.15 2.25H0l8.5 11.71L0 22h2.59l7.26-8.86L17.55 22H22l-8.4-11.56 8.64-10.19z"></path>
  </svg>
);

export const CardIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
    <line x1="2" y1="10" x2="22" y2="10"></line>
    <line x1="2" y1="14" x2="22" y2="14"></line>
  </svg>
);

export const UpiIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
    <path d="M2 10h20M2 14h20"></path>
    <path d="M8 6v2M16 6v2"></path>
    <circle cx="12" cy="18" r="2"></circle>
  </svg>
);

export const CashIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path>
  </svg>
);

export const SpinnerIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="spin">
    <circle cx="12" cy="12" r="10" strokeOpacity="0.25"></circle>
    <path d="M12 2a10 10 0 0 1 10 10"></path>
  </svg>
);

export const CheckCircleIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="16 12 10 16 6 12"></polyline>
  </svg>
);

export const XCircleIcon = ({ size = 24 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <line x1="15" y1="9" x2="9" y2="15"></line>
    <line x1="9" y1="9" x2="15" y2="15"></line>
  </svg>
);

export const ArrowRightIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

export const PrintIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="6 9 6 2 18 2 18 9"></polyline>
    <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"></path>
    <rect x="6" y="14" width="12" height="8"></rect>
  </svg>
);

export const DownloadIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
    <polyline points="7 10 12 15 17 10"></polyline>
    <line x1="12" y1="15" x2="12" y2="3"></line>
  </svg>
);

export const LogoIcon = ({ size = 32 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor">
    <circle cx="12" cy="12" r="10" fill="#63351F"></circle>
    <path d="M12 6c-2.5 0-4.5 1.5-4.5 3.5S11 14 12 14s4.5-1.5 4.5-3.5S14.5 6 12 6zm0 10c-3 0-5.5-1.5-5.5-3.5S9 9 12 9s5.5 1.5 5.5 3.5S15 16 12 16z" fill="#FFFAF5"></path>
    <circle cx="12" cy="10" r="2" fill="#63351F"></circle>
  </svg>
);

export const ClockIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10"></circle>
    <polyline points="12 6 12 12 16 14"></polyline>
  </svg>
);

export const TruckIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14"></path>
    <path d="M5 12a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-6a2 2 0 0 0-2-2"></path>
    <circle cx="14" cy="18" r="2"></circle>
    <circle cx="6" cy="18" r="2"></circle>
  </svg>
);

export const CreditCardIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="4" width="20" height="16" rx="2" ry="2"></rect>
    <line x1="2" y1="10" x2="22" y2="10"></line>
    <line x1="2" y1="14" x2="22" y2="14"></line>
  </svg>
);

export const HomeIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
    <polyline points="9 22 9 12 15 12 15 22"></polyline>
  </svg>
);

export const ShoppingBagIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
    <line x1="3" y1="6" x2="21" y2="6"></line>
    <path d="M16 10a4 4 0 0 1-8 0"></path>
  </svg>
);

export const ArrowLeftIcon = ({ size = 20 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="19" y1="12" x2="5" y2="12"></line>
    <polyline points="12 19 5 12 12 5"></polyline>
  </svg>
);
