const P = {
  bag: <><path d="M6 8h12l-1 12H7L6 8z" /><path d="M9 8V6.500a3 3 0 0 1 6 0V8" /></>,
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6L6 18" />,
  plus: <path d="M12 5v14M5 12h14" />,
  check: <path d="M5 12.500l4.500 4.500L19 7.500" />,
  checkc: <><circle cx="12" cy="12" r="8.500" /><path d="M8.500 12.200l2.400 2.400 4.600-4.800" /></>,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  chevD: <path d="M6 9.500l6 6 6-6" />,
  up: <path d="M12 19V5M6 11l6-6 6 6" />,
  sun: <><circle cx="12" cy="12" r="3.800" /><path d="M12 2.500v2.500M12 19v2.500M2.500 12H5M19 12h2.500M5.200 5.200L7 7M17 17l1.800 1.800M5.200 18.800L7 17M17 7l1.800-1.800" /></>,
  chat: <><path d="M4 4.500h16v12H8.500L4 20.500z" /><path d="M8 9h8M8 12.500h5" /></>,
  mail: <><rect x="3" y="5.500" width="18" height="13" rx="2.500" /><path d="M3.500 7l8.500 6.500L20.500 7" /></>,
  trash: <path d="M5 7h14M10 7V4.500h4V7M7 7l1 13h8l1-13" />,
  arch: <><path d="M6 20V10.500a6 6 0 0 1 12 0V20z" /><circle cx="12" cy="11.500" r="1.700" /></>,
  diamond: <><path d="M12 3l9 9-9 9-9-9z" /><path d="M12 8l4 4-4 4-4-4z" /></>,
  moon: <><circle cx="12" cy="12" r="8.500" /><path d="M13.500 7.500a5 5 0 0 1 0 9" /></>,
  spark: <path d="M12 2.500c.9 5.500 3.500 8.100 9 9-5.500.9-8.100 3.500-9 9-.9-5.500-3.500-8.100-9-9 5.500-.9 8.100-3.500 9-9z" fill="currentColor" />,
  chevrons: <><path d="M3.500 7l8.500 10.500L20.500 7" /><path d="M8 7l4 5 4-5" /></>,
  award: <><circle cx="12" cy="9" r="5.200" /><path d="M9 13.500L8 21l4-2 4 2-1-7.500" /></>,
  layers: <><path d="M12 3.500l9 5-9 5-9-5z" /><path d="M3 13.500l9 5 9-5" /></>,
  bolt: <path d="M13 3L5 14h6l-1 7 8-11h-6z" />,
  palette: <><path d="M12 3.500a8.500 8.500 0 1 0 0 17c1.500 0 2-1 1.500-2-.6-1.200 0-2.500 1.500-2.500h2a4 4 0 0 0 4-4c0-4.500-4-8.500-9-8.500z" /><circle cx="8" cy="11" r=".9" fill="currentColor" /><circle cx="11" cy="7.500" r=".9" fill="currentColor" /><circle cx="15.500" cy="8.500" r=".9" fill="currentColor" /></>,
  grid: <><rect x="4" y="4" width="6.500" height="6.500" rx="1.500" /><rect x="13.500" y="4" width="6.500" height="6.500" rx="1.500" /><rect x="4" y="13.500" width="6.500" height="6.500" rx="1.500" /><rect x="13.500" y="13.500" width="6.500" height="6.500" rx="1.500" /></>,
  camera: <><path d="M4 8h3l1.500-2h7L17 8h3v11H4z" /><circle cx="12" cy="13" r="3.500" /></>,
  sparkle: <><path d="M10 4c.8 4.200 2.800 6.200 7 7-4.200.8-6.200 2.800-7 7-.8-4.200-2.800-6.200-7-7 4.200-.8 6.200-2.800 7-7z" /><path d="M18.500 3v4M16.500 5h4" /></>,
  cart: <><path d="M3 5h2l2.200 10.500h10.600L20 8H7" /><circle cx="9.500" cy="19.500" r="1.200" /><circle cx="16.500" cy="19.500" r="1.200" /></>,
  user: <><circle cx="12" cy="8" r="3.800" /><path d="M5 20.500a7 7 0 0 1 14 0" /></>,
  copy: <><rect x="8.500" y="8.500" width="11.500" height="11.500" rx="2" /><path d="M15.500 8.500V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v7.500a2 2 0 0 0 2 2h2.500" /></>,
  chatv: <><path d="M4 4.500h16v12H8.500L4 20.500z" /><path d="M9 10.500l2 2 4-4" /></>,
};

export default function Icon({ n, className = "h-5 w-5" }) {
  if (n === "play") return <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden="true"><path d="M8 5.500v13l11-6.500z" /></svg>;
  return <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.700" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{P[n]}</svg>;
}
