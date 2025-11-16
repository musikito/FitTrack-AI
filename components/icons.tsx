
import React from 'react';

const iconProps = {
  className: "w-6 h-6",
  strokeWidth: "1.5",
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
};

export const HomeIcon: React.FC = () => (
  <svg {...iconProps}><path strokeLinecap="round" strokeLinejoin="round" d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h7.5" /></svg>
);

export const PlusCircleIcon: React.FC = () => (
  <svg {...iconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M12 9v6m3-3H9m12 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
);

export const ClockIcon: React.FC = () => (
  <svg {...iconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M12 6v6h4.5m4.5 0a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" /></svg>
);

export const ListBulletIcon: React.FC = () => (
  <svg {...iconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M3.75 12h16.5m-16.5 3.75h16.5M3.75 19.5h16.5M5.625 4.5h12.75a1.875 1.875 0 0 1 0 3.75H5.625a1.875 1.875 0 0 1 0-3.75Z" /></svg>
);

export const DumbbellIcon: React.FC = () => (
  <svg {...iconProps} viewBox="0 0 24 24" fill="currentColor"><path d="M7.5 3C8.32843 3 9 3.67157 9 4.5V5H15V4.5C15 3.67157 15.6716 3 16.5 3H19.5C20.3284 3 21 3.67157 21 4.5V19.5C21 20.3284 20.3284 21 19.5 21H16.5C15.6716 21 15 20.3284 15 19.5V19H9V19.5C9 20.3284 8.32843 21 7.5 21H4.5C3.67157 21 3 20.3284 3 19.5V4.5C3 3.67157 3.67157 3 4.5 3H7.5ZM5 5V19H7V5H5ZM17 5V19H19V5H17Z"></path></svg>
);

export const PlateIcon: React.FC = () => (
  <svg {...iconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.82m5.84-2.56a17.96 17.96 0 0 0-5.84 2.56m0 0H9.75m0 0c-.07.017-.14.032-.21.046a2.453 2.453 0 0 1-2.42 0a2.458 2.458 0 0 0-.21-.046H4.75m0 0v-4.82a6 6 0 0 1 5.84-7.38v5.82a17.96 17.96 0 0 0-5.84 2.56ZM17.25 4.5a.75.75 0 0 0-1.5 0v.185c.34.09.67.2.99.321a.75.75 0 0 0 .51-.978V4.5Z" /></svg>
);

export const MoodIcon: React.FC = () => (
  <svg {...iconProps}><path strokeLinecap="round" strokeLinejoin="round" d="M15.182 15.182a4.5 4.5 0 0 1-6.364 0M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9 9.75h.008v.008H9V9.75Zm6 0h.008v.008H15V9.75Z" /></svg>
);
