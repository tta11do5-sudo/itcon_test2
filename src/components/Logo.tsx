import React from 'react';

interface LogoProps {
  className?: string;
  primaryColor?: string;
  lightMode?: boolean; // to handle dark background in Footer (white text)
}

export default function Logo({ className = '', primaryColor = '#7C3AED', lightMode = true }: LogoProps) {
  // Let's use the exact styling of the uploaded image
  // 'IT CON' in deep blue/violet (from theme or deep blue)
  // 'Information Technology Convergence' in grey below it
  
  const mainColor = primaryColor; // Matches the customized primary color beautifully!
  const conColor = lightMode ? '#1e293b' : '#ffffff'; // slate-800 for navbar, white for dark footer
  const subColor = lightMode ? '#64748b' : '#94a3b8'; // slate-500 or slate-400

  return (
    <div className={`flex flex-col items-start ${className}`}>
      <div className="flex items-baseline">
        <span 
          className="font-sans text-3xl font-extrabold tracking-tight transition-colors duration-300"
          style={{ color: mainColor }}
        >
          IT
        </span>
        <span 
          className="font-sans text-3xl font-extrabold tracking-tight ml-2.5 transition-colors duration-300"
          style={{ color: conColor }}
        >
          CON
        </span>
      </div>
      <span 
        className="text-[9.5px] font-medium tracking-widest uppercase mt-1.5 font-sans whitespace-nowrap transition-colors duration-300"
        style={{ color: subColor }}
      >
        Information Technology Convergence
      </span>
    </div>
  );
}
