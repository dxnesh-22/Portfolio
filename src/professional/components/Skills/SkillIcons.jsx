import React from 'react';

/**
 * High-precision, authentic SVGs for all technical skills & platforms
 */

export function IconC({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      <circle cx="16" cy="16" r="14" fill="#00599C" fillOpacity="0.15" stroke="#00599C" strokeWidth="1.5" />
      <path
        d="M21.5 11.2C20.2 9.8 18.2 9 16 9C12.1 9 9 12.1 9 16C9 19.9 12.1 23 16 23C18.2 23 20.2 22.2 21.5 20.8"
        stroke="#2980B9"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
      <circle cx="21" cy="11.2" r="1.2" fill="#67B8E3" />
      <circle cx="21" cy="20.8" r="1.2" fill="#67B8E3" />
    </svg>
  );
}

export function IconCpp({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      <circle cx="16" cy="16" r="14" fill="#004482" fillOpacity="0.15" stroke="#00599C" strokeWidth="1.5" />
      <path
        d="M16 11.2C15 10 13.5 9.4 11.8 9.4C8.6 9.4 6 12.3 6 16C6 19.7 8.6 22.6 11.8 22.6C13.5 22.6 15 22 16 20.8"
        stroke="#00599C"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Plus 1 */}
      <path d="M19.5 14V18M17.5 16H21.5" stroke="#008CFF" strokeWidth="2" strokeLinecap="round" />
      {/* Plus 2 */}
      <path d="M25 14V18M23 16H27" stroke="#00A3FF" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function IconJava({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Steam lines */}
      <path
        d="M13.5 6C13.5 6 15 7.5 13 9.5C11.5 11 12 12.5 13.5 13.5"
        stroke="#E76F00"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <path
        d="M17.5 5C17.5 5 19.5 7 17 9.5C15 11.5 16 13 17.5 14"
        stroke="#EA2D2E"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Cup shape */}
      <path
        d="M8 18C8 22 11.5 23.5 16 23.5C20.5 23.5 24 22 24 18H8Z"
        fill="#5382A1"
        fillOpacity="0.2"
        stroke="#5382A1"
        strokeWidth="1.6"
      />
      {/* Handle */}
      <path
        d="M23.5 19C25.5 19 26.5 20 26.5 21C26.5 22.5 24.5 23 23 23"
        stroke="#5382A1"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      {/* Saucer */}
      <path
        d="M7 26C11 27.5 21 27.5 25 26"
        stroke="#E76F00"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconPython({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Blue snake */}
      <path
        d="M15.8 5C10.5 5 10.8 7.3 10.8 7.3L10.8 9.7H16V10.9H8.6C6.3 10.9 5 12.4 5 15.1C5 17.8 7 17.5 7 17.5H8.5V15.5C8.5 13.2 10.4 13.2 10.4 13.2H15.9C18.2 13.2 18.2 11.2 18.2 11.2V7.4C18.2 5.1 15.8 5 15.8 5Z"
        fill="#3776AB"
      />
      <circle cx="13" cy="7.2" r="1.1" fill="#FFFFFF" />
      {/* Yellow snake */}
      <path
        d="M16.2 27C21.5 27 21.2 24.7 21.2 24.7L21.2 22.3H16V21.1H23.4C25.7 21.1 27 19.6 27 16.9C27 14.2 25 14.5 25 14.5H23.5V16.5C23.5 18.8 21.6 18.8 21.6 18.8H16.1C13.8 18.8 13.8 20.8 13.8 20.8V24.6C13.8 26.9 16.2 27 16.2 27Z"
        fill="#FFD43B"
      />
      <circle cx="19" cy="24.8" r="1.1" fill="#000000" />
    </svg>
  );
}

export function IconHTML({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Orange shield */}
      <path d="M6 5L8.2 25.5L16 27.8L23.8 25.5L26 5H6Z" fill="#E34F26" />
      <path d="M16 7V25.8L22.2 23.9L24.1 7H16Z" fill="#EF652A" />
      {/* 5 Emblem */}
      <path
        d="M16 11.5H10.5L10.9 15.5H16V11.5ZM16 18.5H12.8L13.1 21.8L16 22.6V18.5ZM21.5 11.5H16V15.5H19.2L18.9 18.5H16V22.6L18.9 21.8L20.8 14.5H21.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function IconCSS({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Blue shield */}
      <path d="M6 5L8.2 25.5L16 27.8L23.8 25.5L26 5H6Z" fill="#1572B6" />
      <path d="M16 7V25.8L22.2 23.9L24.1 7H16Z" fill="#33A9DC" />
      {/* 3 Emblem */}
      <path
        d="M10.8 11.5H21.2L20.8 15.5H16V16.5H20.4L19.9 21.8L16 22.8L12.1 21.8L11.8 19H14.2L14.4 20.3L16 20.8L17.6 20.3L17.8 18.5H10.8V11.5Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function IconJS({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      <rect x="4" y="4" width="24" height="24" rx="4" fill="#F7DF1E" />
      {/* J */}
      <path
        d="M13.2 12V20.2C13.2 22.2 12 23 10.2 23C8.6 23 7.6 22 7.2 20.8L9.2 19.6C9.5 20.3 10 20.8 10.8 20.8C11.5 20.8 11.9 20.4 11.9 19.5V12H13.2Z"
        fill="#000000"
      />
      {/* S */}
      <path
        d="M16.5 19.6C16.8 20.5 17.6 21 18.7 21C19.8 21 20.5 20.4 20.5 19.6C20.5 18.8 19.9 18.3 18.5 17.7C16.8 17 15.4 16.2 15.4 14.3C15.4 12.6 16.8 11.4 18.7 11.4C20.2 11.4 21.4 12.2 21.9 13.4L20.1 14.5C19.8 13.8 19.3 13.4 18.5 13.4C17.7 13.4 17.2 13.8 17.2 14.4C17.2 15.1 17.8 15.4 19.1 16C21 16.8 22.3 17.5 22.3 19.6C22.3 21.6 20.7 22.8 18.6 22.8C16.7 22.8 15.3 21.7 14.8 20.4L16.5 19.6Z"
        fill="#000000"
      />
    </svg>
  );
}

export function IconFlask({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      <path
        d="M13.5 5H18.5M14.5 5V12L8.5 23C7.5 24.8 8.8 27 10.8 27H21.2C23.2 27 24.5 24.8 23.5 23L17.5 12V5"
        stroke="#E2E8F0"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.2 20.5C11.5 19.5 14 21 16 20C18 19 20.5 20.5 21.8 20"
        stroke="#00A3FF"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="14" cy="23.5" r="1.2" fill="#00A3FF" />
      <circle cx="18" cy="24" r="1" fill="#00A3FF" />
    </svg>
  );
}

export function IconReact({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      <ellipse cx="16" cy="16" rx="3.2" ry="3.2" fill="#61DAFB" />
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="4.5"
        stroke="#61DAFB"
        strokeWidth="1.6"
        transform="rotate(0 16 16)"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="4.5"
        stroke="#61DAFB"
        strokeWidth="1.6"
        transform="rotate(60 16 16)"
      />
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="4.5"
        stroke="#61DAFB"
        strokeWidth="1.6"
        transform="rotate(120 16 16)"
      />
    </svg>
  );
}

export function IconNumPy({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* 3D Isometric blue Cube */}
      <path d="M16 4.5L25.5 10V21.5L16 27L6.5 21.5V10L16 4.5Z" fill="#4DABCF" fillOpacity="0.2" stroke="#4DABCF" strokeWidth="1.6" />
      <path d="M16 4.5V16L25.5 21.5" stroke="#4DABCF" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M16 16L6.5 21.5" stroke="#4DABCF" strokeWidth="1.6" strokeLinejoin="round" />
      {/* Top face accents */}
      <path d="M16 4.5L21 7.5L16 10.5L11 7.5L16 4.5Z" fill="#013243" fillOpacity="0.6" stroke="#4DABCF" strokeWidth="1.2" />
      <circle cx="16" cy="16" r="2" fill="#00A3FF" />
    </svg>
  );
}

export function IconPandas({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Pandas Vertical Colored Bar Strips */}
      <rect x="8" y="14" width="3.2" height="11" rx="1.6" fill="#150458" stroke="#7B61FF" strokeWidth="1.2" />
      <rect x="14.4" y="7" width="3.2" height="18" rx="1.6" fill="#E70488" />
      <rect x="20.8" y="11" width="3.2" height="14" rx="1.6" fill="#FFD43B" />
      <circle cx="9.6" cy="10.5" r="1.6" fill="#7B61FF" />
    </svg>
  );
}

export function IconMySQL({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* MySQL Leaping Dolphin Silhouette */}
      <path
        d="M26.5 14C23 11 18 10 13 12C9 13.5 6 17 5 21C5.5 20.2 6.8 19.5 8 19.2C10 18.8 12.5 19.5 14 21C15 22 15.5 23.5 15.5 25C17.5 24 19 22.5 20 20C21.5 20.5 23 20 24 19C25 18 26 16.5 26.5 14Z"
        fill="#00758F"
        fillOpacity="0.25"
        stroke="#00758F"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="21" cy="13.5" r="1" fill="#F29111" />
      <path d="M23 17C24.5 17 26 15.5 26 15" stroke="#F29111" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  );
}

export function IconMachineLearning({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Technical Brain Circuit / Neural Network */}
      <path
        d="M16 6C11 6 7 10 7 15C7 18 8.8 20.6 11.5 22V25C11.5 25.6 12 26 12.5 26H19.5C20 26 20.5 25.6 20.5 25V22C23.2 20.6 25 18 25 15C25 10 21 6 16 6Z"
        stroke="#00D2FF"
        strokeWidth="1.6"
        fill="#00D2FF"
        fillOpacity="0.08"
      />
      {/* Neural Core nodes */}
      <circle cx="16" cy="14" r="2.2" fill="#00D2FF" />
      <circle cx="11.5" cy="13" r="1.5" fill="#00A3FF" />
      <circle cx="20.5" cy="13" r="1.5" fill="#00A3FF" />
      <circle cx="16" cy="19.5" r="1.5" fill="#00E5FF" />
      {/* Connectors */}
      <path d="M11.5 13L16 14L20.5 13M16 14V19.5" stroke="#00E5FF" strokeWidth="1.2" />
    </svg>
  );
}

export function IconGit({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Git Orange Rotated Diamond */}
      <rect x="16" y="2" width="19.5" height="19.5" rx="3.5" transform="rotate(45 16 2)" fill="#F05032" />
      {/* Branch lines and nodes */}
      <circle cx="12" cy="16" r="2.2" fill="#FFFFFF" />
      <circle cx="20" cy="12" r="2.2" fill="#FFFFFF" />
      <circle cx="20" cy="20" r="2.2" fill="#FFFFFF" />
      <path d="M12 16H16.5C18.5 16 20 14.5 20 12" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 16L20 20" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconGitHub({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M16 4C9.37 4 4 9.37 4 16C4 21.3 7.44 25.8 12.21 27.39C12.81 27.5 13.03 27.13 13.03 26.81C13.03 26.52 13.02 25.56 13.01 24.53C9.67 25.26 8.97 23.09 8.97 23.09C8.42 21.71 7.64 21.34 7.64 21.34C6.55 20.6 7.72 20.61 7.72 20.61C8.93 20.7 9.56 21.85 9.56 21.85C10.63 23.68 12.37 23.16 13.05 22.85C13.16 22.08 13.47 21.55 13.81 21.25C11.14 20.95 8.34 19.92 8.34 15.31C8.34 13.99 8.81 12.92 9.58 12.08C9.46 11.78 9.04 10.55 9.7 8.9C9.7 8.9 10.71 8.58 13.02 10.14C13.98 9.87 15 9.74 16.02 9.74C17.04 9.74 18.06 9.87 19.02 10.14C21.33 8.58 22.34 8.9 22.34 8.9C23 10.55 22.58 11.78 22.46 12.08C23.23 12.92 23.7 13.99 23.7 15.31C23.7 19.93 20.89 20.94 18.21 21.24C18.64 21.61 19.03 22.35 19.03 23.49C19.03 25.13 19.01 26.45 19.01 26.81C19.01 27.13 19.23 27.51 19.84 27.39C24.61 25.79 28.04 21.3 28.04 16C28.04 9.37 22.67 4 16 4Z"
        fill="#FFFFFF"
      />
    </svg>
  );
}

export function IconVSCode({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      <path d="M22.5 4.5L14 12.5L8.5 8L5 10L10.5 15.5L5 21.5L8.5 23.5L14 19L22.5 27L26.5 25V6.5L22.5 4.5Z" fill="#007ACC" fillOpacity="0.2" />
      <path d="M22.5 4.5L14 12.5L8.5 8L5 10L10.5 15.5L5 21.5L8.5 23.5L14 19L22.5 27L26.5 25V6.5L22.5 4.5Z" stroke="#007ACC" strokeWidth="1.6" strokeLinejoin="round" />
      <path d="M22.5 4.5V27L26.5 25V6.5L22.5 4.5Z" fill="#1F9CF0" />
      <path d="M22.5 4.5L13.5 13L10.5 15.5L13.5 18.5L22.5 27" stroke="#007ACC" strokeWidth="1.6" />
    </svg>
  );
}

export function IconLinux({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Tux Penguin Body */}
      <ellipse cx="16" cy="17" rx="8" ry="9.5" fill="#1A1A1A" stroke="#FFFFFF" strokeWidth="0.8" />
      {/* White belly */}
      <ellipse cx="16" cy="18.5" rx="5" ry="6.5" fill="#FFFFFF" />
      {/* Eyes */}
      <circle cx="13.8" cy="11.5" r="1.2" fill="#FFFFFF" />
      <circle cx="18.2" cy="11.5" r="1.2" fill="#FFFFFF" />
      <circle cx="14" cy="11.5" r="0.6" fill="#000000" />
      <circle cx="18" cy="11.5" r="0.6" fill="#000000" />
      {/* Yellow Beak */}
      <path d="M14 13.5L16 16L18 13.5Z" fill="#F5A623" />
      {/* Yellow Feet */}
      <ellipse cx="12" cy="26" rx="3.5" ry="1.5" fill="#F5A623" />
      <ellipse cx="20" cy="26" rx="3.5" ry="1.5" fill="#F5A623" />
    </svg>
  );
}

export function IconOOP({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* 3D Stacked Layers */}
      <path d="M16 5L26 10L16 15L6 10L16 5Z" fill="#00A3FF" fillOpacity="0.25" stroke="#00A3FF" strokeWidth="1.8" />
      <path d="M6 14.5L16 19.5L26 14.5" stroke="#008CFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M6 19L16 24L26 19" stroke="#00E5FF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function IconComputerNetworks({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Network Nodes Topology */}
      <circle cx="16" cy="9" r="3.2" fill="#00A3FF" fillOpacity="0.2" stroke="#00A3FF" strokeWidth="1.8" />
      <circle cx="9" cy="23" r="3.2" fill="#00E5FF" fillOpacity="0.2" stroke="#00E5FF" strokeWidth="1.8" />
      <circle cx="23" cy="23" r="3.2" fill="#00E5FF" fillOpacity="0.2" stroke="#00E5FF" strokeWidth="1.8" />
      <path d="M14 11.5L10.8 20.5M18 11.5L21.2 20.5M12.5 23H19.5" stroke="#008CFF" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx="16" cy="9" r="1.2" fill="#FFFFFF" />
      <circle cx="9" cy="23" r="1.2" fill="#FFFFFF" />
      <circle cx="23" cy="23" r="1.2" fill="#FFFFFF" />
    </svg>
  );
}

export function IconDataAnalysis({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Rising Column Chart with Trendline */}
      <rect x="7" y="18" width="3.5" height="8" rx="1" fill="#008CFF" />
      <rect x="14.2" y="13" width="3.5" height="13" rx="1" fill="#00A3FF" />
      <rect x="21.5" y="8" width="3.5" height="18" rx="1" fill="#00E5FF" />
      {/* Upward line */}
      <path d="M6 17L12 12L18 13L25 6" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="25" cy="6" r="1.6" fill="#00E5FF" stroke="#FFFFFF" strokeWidth="1" />
    </svg>
  );
}

export function IconDSA({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 32 32" fill="none" width="28" height="28">
      {/* Binary Tree / Hierarchy Graph */}
      <circle cx="16" cy="8" r="2.8" stroke="#00E5FF" strokeWidth="1.8" fill="#00E5FF" fillOpacity="0.2" />
      <circle cx="10" cy="17" r="2.4" stroke="#00A3FF" strokeWidth="1.8" fill="#00A3FF" fillOpacity="0.2" />
      <circle cx="22" cy="17" r="2.4" stroke="#00A3FF" strokeWidth="1.8" fill="#00A3FF" fillOpacity="0.2" />
      <circle cx="7" cy="25" r="2.2" stroke="#008CFF" strokeWidth="1.6" fill="#008CFF" fillOpacity="0.2" />
      <circle cx="13" cy="25" r="2.2" stroke="#008CFF" strokeWidth="1.6" fill="#008CFF" fillOpacity="0.2" />
      {/* Edges */}
      <path d="M14.5 10.2L11.5 14.8M17.5 10.2L20.5 14.8M8.8 19.2L7.6 22.8M11.2 19.2L12.4 22.8" stroke="#718096" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  );
}

export function IconSkillRack({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" width="34" height="34">
      {/* SkillRack Blue Hexagon with 'S' */}
      <path
        d="M18 3L31 10.5V25.5L18 33L5 25.5V10.5L18 3Z"
        fill="#0052CC"
        stroke="#008CFF"
        strokeWidth="1.8"
      />
      {/* Stylized S */}
      <path
        d="M22 12H15.5C14.1 12 13 13.1 13 14.5C13 15.9 14.1 17 15.5 17H20.5C21.9 17 23 18.1 23 19.5C23 20.9 21.9 22 20.5 22H14"
        stroke="#FFFFFF"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function IconLeetCode({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 36 36" fill="none" width="34" height="34">
      {/* LeetCode official bracket logo */}
      <path
        d="M24 10.5L14.5 18L24 25.5"
        stroke="#FFA116"
        strokeWidth="3.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M19 13.5L16 11.2C13.5 9.2 9.8 9.5 7.8 12C5.8 14.5 6.1 18.2 8.6 20.2L16.5 26.5"
        stroke="#FFFFFF"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M18 18H28"
        stroke="#FFA116"
        strokeWidth="3"
        strokeLinecap="round"
      />
    </svg>
  );
}
