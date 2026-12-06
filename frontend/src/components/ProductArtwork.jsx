import React from 'react';

/**
 * Renders studio-styled vector product illustrations that respond dynamically
 * to variant color palettes so every product and variant swatch looks sharp.
 */
export function ProductArtwork({ imageKey, variant, className = '' }) {
  const body = variant?.bodyColor || '#F4F5F8';
  const shade = variant?.shadeColor || '#DCE0E8';
  const trim = variant?.trimColor || '#1C2029';
  const isDark = body.toLowerCase().startsWith('#2') || body.toLowerCase().startsWith('#1');
  const stroke = isDark ? '#3D4250' : '#CFD5E0';

  switch (imageKey) {
    case 'wyze-cam-v4':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="103" rx="28" ry="6" fill="#E5E8F0" />
          {/* Stand */}
          <path d="M40 99 L80 99 L74 91 L46 91 Z" fill={shade} stroke={stroke} strokeWidth="1.5" />
          <rect x="55" y="79" width="10" height="14" rx="2" fill={shade} stroke={stroke} strokeWidth="1.5" />
          {/* Cube camera body */}
          <rect x="33" y="26" width="54" height="54" rx="11" fill={body} stroke={stroke} strokeWidth="1.8" />
          <rect x="36" y="29" width="48" height="48" rx="9" fill="none" stroke={isDark ? '#353946' : '#FFFFFF'} strokeWidth="1.5" opacity="0.7" />
          {/* Camera face & lens */}
          <circle cx="60" cy="51" r="19" fill={trim} />
          <circle cx="60" cy="51" r="13.5" fill="#10131A" stroke="#2F3645" strokeWidth="1.5" />
          <circle cx="60" cy="51" r="7.5" fill="#1B253A" />
          <circle cx="57" cy="48" r="2.5" fill="#7094FF" opacity="0.75" />
          {/* Status LED & mic */}
          <circle cx="60" cy="73" r="1.8" fill="#4E32D6" />
          <rect x="52" y="34" width="16" height="3" rx="1.5" fill="#5A6170" opacity="0.55" />
        </svg>
      );

    case 'wyze-cam-pan-v3':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="105" rx="28" ry="5.5" fill="#E5E8F0" />
          {/* Rotating cylindrical base */}
          <path d="M38 82 H82 V96 C82 99 79 101 75 101 H45 C41 101 38 99 38 96 Z" fill={body} stroke={stroke} strokeWidth="1.6" />
          <rect x="38" y="80" width="44" height="5" rx="2.5" fill={shade} stroke={stroke} strokeWidth="1.2" />
          {/* Curved pan indicator */}
          <path d="M35 101 C46 107 74 107 85 101" fill="none" stroke="#9AA3B5" strokeWidth="1.4" strokeDasharray="3 2" />
          {/* Neck */}
          <rect x="52" y="69" width="16" height="12" rx="2" fill={shade} stroke={stroke} strokeWidth="1.2" />
          {/* Camera head */}
          <rect x="37" y="21" width="46" height="49" rx="9" fill={body} stroke={stroke} strokeWidth="1.8" />
          <rect x="44" y="27" width="32" height="29" rx="7" fill={trim} />
          <circle cx="60" cy="41.5" r="10.5" fill="#11141C" stroke="#363D4E" strokeWidth="1.4" />
          <circle cx="60" cy="41.5" r="5.5" fill="#1D2A44" />
          <circle cx="57.5" cy="39" r="2" fill="#82A2FF" opacity="0.8" />
          <circle cx="60" cy="63" r="1.8" fill="#10B981" />
        </svg>
      );

    case 'wyze-cam-floodlight-v2':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="104" rx="30" ry="5.5" fill="#E5E8F0" />
          {/* Central mount */}
          <circle cx="60" cy="60" r="16" fill={shade} stroke={stroke} strokeWidth="1.6" />
          {/* Left LED panel */}
          <g transform="rotate(-14 34 45)">
            <rect x="14" y="29" width="38" height="26" rx="5" fill={body} stroke={stroke} strokeWidth="1.6" />
            <rect x="18" y="33" width="30" height="18" rx="3" fill="#FFFDF5" stroke="#E2E6EF" strokeWidth="1" />
          </g>
          {/* Right LED panel */}
          <g transform="rotate(14 86 45)">
            <rect x="68" y="29" width="38" height="26" rx="5" fill={body} stroke={stroke} strokeWidth="1.6" />
            <rect x="72" y="33" width="30" height="18" rx="3" fill="#FFFDF5" stroke="#E2E6EF" strokeWidth="1" />
          </g>
          {/* Bottom PIR & camera */}
          <rect x="54" y="54" width="12" height="14" rx="4" fill={body} stroke={stroke} strokeWidth="1.4" />
          <rect x="46" y="67" width="28" height="28" rx="6" fill={body} stroke={stroke} strokeWidth="1.6" />
          <circle cx="60" cy="81" r="9.5" fill={trim} />
          <circle cx="60" cy="81" r="5" fill="#1B253A" />
          <circle cx="58.5" cy="79.5" r="1.6" fill="#7FA0FF" />
        </svg>
      );

    case 'wyze-duo-cam-doorbell':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="106" rx="30" ry="5" fill="#E5E8F0" />
          {/* Chime behind */}
          <rect x="66" y="45" width="32" height="52" rx="6" fill="#23262F" stroke="#393F4D" strokeWidth="1.5" />
          <circle cx="82" cy="60" r="3" fill="#3B82F6" opacity="0.7" />
          <g fill="#383E4C">
            <rect x="74" y="72" width="16" height="2" rx="1" />
            <rect x="74" y="77" width="16" height="2" rx="1" />
            <rect x="74" y="82" width="16" height="2" rx="1" />
          </g>
          {/* Main doorbell */}
          <rect x="28" y="16" width="44" height="86" rx="9" fill="#1E2129" stroke="#3C4250" strokeWidth="1.8" />
          {/* Top lens */}
          <circle cx="50" cy="34" r="10.5" fill="#0F1116" stroke="#343A47" strokeWidth="1.4" />
          <circle cx="50" cy="34" r="5.2" fill="#1F2E4A" />
          <circle cx="48" cy="32" r="1.6" fill="#7BA0FF" />
          {/* Lower package lens */}
          <circle cx="50" cy="56" r="7" fill="#0F1116" stroke="#343A47" strokeWidth="1.2" />
          <circle cx="50" cy="56" r="3.5" fill="#1F2E4A" />
          {/* Illuminated ring button */}
          <circle cx="50" cy="81" r="10.5" fill="#171920" stroke="#5335E5" strokeWidth="2.4" />
          <circle cx="50" cy="81" r="3" fill="#5335E5" opacity="0.45" />
        </svg>
      );

    case 'wyze-battery-cam-pro':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="58" cy="103" rx="28" ry="5.5" fill="#E5E8F0" />
          {/* Rear mount arm */}
          <path d="M68 58 L91 58 C95 58 97 62 95 66 L85 88 L76 85 L84 65 L68 65 Z" fill={shade} stroke={stroke} strokeWidth="1.4" />
          {/* Angled capsule body */}
          <g transform="rotate(-8 54 58)">
            <rect x="31" y="24" width="46" height="68" rx="11" fill={body} stroke={stroke} strokeWidth="1.8" />
            <rect x="39" y="30" width="30" height="52" rx="8" fill={trim} />
            {/* Spotlight bar */}
            <rect x="44" y="35" width="20" height="5" rx="2.5" fill="#F8FAFC" opacity="0.9" />
            {/* Main lens */}
            <circle cx="54" cy="55" r="10.5" fill="#10131A" stroke="#394152" strokeWidth="1.4" />
            <circle cx="54" cy="55" r="5.5" fill="#1F2D49" />
            <circle cx="52" cy="53" r="1.8" fill="#82A2FF" />
            {/* PIR sensor */}
            <circle cx="54" cy="73" r="4" fill="#2A2F3B" />
          </g>
        </svg>
      );

    case 'cam-unlimited':
    case 'cam-plus':
    case 'home-monitoring': {
      const accent = imageKey === 'cam-unlimited' ? '#5335E5' : imageKey === 'home-monitoring' ? '#10B981' : '#3B82F6';
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <circle cx="60" cy="60" r="42" fill="#EEF1FD" />
          <path
            d="M60 22 L90 34 V58 C90 77 77 92 60 99 C43 92 30 77 30 58 V34 Z"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="3.5"
            strokeLinejoin="round"
          />
          <path
            d="M60 30 L82 39 V57 C82 72 72 84 60 90 C48 84 38 72 38 57 V39 Z"
            fill={accent}
            opacity="0.12"
          />
          <path
            d="M49 60 L57 68 L73 51"
            fill="none"
            stroke={accent}
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    case 'wyze-sense-motion-sensor':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="100" rx="26" ry="5" fill="#E5E8F0" />
          <rect x="33" y="25" width="54" height="68" rx="14" fill="#F8F9FB" stroke="#D1D6E2" strokeWidth="2" />
          <rect x="39" y="31" width="42" height="56" rx="10" fill="#FFFFFF" stroke="#E8ECF3" strokeWidth="1.5" />
          <circle cx="60" cy="57" r="14" fill="#F1F4F9" stroke="#DCE2EC" strokeWidth="1.5" />
          <circle cx="60" cy="57" r="7" fill="#E5EAF3" />
          <circle cx="60" cy="77" r="2" fill="#9CA3AF" />
        </svg>
      );

    case 'wyze-sense-hub':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="99" rx="34" ry="6" fill="#E5E8F0" />
          {/* Antennae */}
          <rect x="33" y="28" width="5" height="36" rx="2.5" fill="#E5E8F0" stroke="#C8CFDC" strokeWidth="1.2" />
          <rect x="82" y="28" width="5" height="36" rx="2.5" fill="#E5E8F0" stroke="#C8CFDC" strokeWidth="1.2" />
          {/* Hub top */}
          <path d="M24 64 L44 50 H96 L76 64 Z" fill="#F8F9FC" stroke="#CFD5E1" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Hub front */}
          <path d="M24 64 H76 V84 C76 86 74 88 71 88 H29 C26 88 24 86 24 84 Z" fill="#EAECEF" stroke="#CFD5E1" strokeWidth="1.5" />
          {/* Hub right */}
          <path d="M76 64 L96 50 V70 L76 88 Z" fill="#DCE1EA" stroke="#CFD5E1" strokeWidth="1.5" strokeLinejoin="round" />
          {/* Status LEDs */}
          <circle cx="44" cy="76" r="2" fill="#5335E5" />
          <circle cx="51" cy="76" r="2" fill="#5335E5" />
          <circle cx="58" cy="76" r="2" fill="#5335E5" />
        </svg>
      );

    case 'wyze-sense-entry':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="101" rx="28" ry="5" fill="#E5E8F0" />
          <rect x="32" y="26" width="32" height="68" rx="9" fill="#F8F9FB" stroke="#CFD5E1" strokeWidth="1.8" />
          <rect x="70" y="38" width="18" height="44" rx="6" fill="#F1F4F8" stroke="#CFD5E1" strokeWidth="1.8" />
          <circle cx="48" cy="40" r="2.2" fill="#5335E5" />
          <path d="M59 56 H73" stroke="#9AA3B5" strokeWidth="1.5" strokeDasharray="2 2" />
        </svg>
      );

    case 'wyze-sense-leak':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="99" rx="28" ry="5" fill="#E5E8F0" />
          <circle cx="60" cy="58" r="30" fill="#F8F9FB" stroke="#CFD5E1" strokeWidth="2" />
          <circle cx="60" cy="58" r="21" fill="#FFFFFF" stroke="#E4E8F1" strokeWidth="1.5" />
          <path d="M60 44 C60 44 50 56 50 62 C50 67.5 54.5 72 60 72 C65.5 72 70 67.5 70 62 C70 56 60 44 60 44 Z" fill="#3B82F6" opacity="0.22" stroke="#3B82F6" strokeWidth="1.8" />
        </svg>
      );

    case 'wyze-microsd-256':
    case 'wyze-microsd-128': {
      const cap = imageKey === 'wyze-microsd-256' ? '256GB' : '128GB';
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="101" rx="26" ry="5" fill="#E5E8F0" />
          <path
            d="M36 22 H79 C82 22 84 24 84 27 V46 L78 52 V60 L84 64 V91 C84 94 82 96 79 96 H36 C33 96 31 94 31 91 V27 C31 24 33 22 36 22 Z"
            fill="#1D2028"
            stroke="#363B48"
            strokeWidth="1.8"
          />
          <rect x="38" y="31" width="38" height="22" rx="3" fill="#FFFFFF" />
          <text x="57" y="42" textAnchor="middle" fontSize="8.5" fontWeight="800" fill="#1D2028" fontFamily="sans-serif">WYZE</text>
          <text x="57" y="50" textAnchor="middle" fontSize="7" fontWeight="700" fill="#5335E5" fontFamily="sans-serif">{cap}</text>
          <rect x="38" y="64" width="34" height="10" rx="2" fill="#2D323E" />
          <text x="55" y="71.5" textAnchor="middle" fontSize="6.5" fontWeight="700" fill="#D1D5DB" fontFamily="sans-serif">microSDXC</text>
        </svg>
      );
    }

    case 'wyze-solar-panel':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="103" rx="28" ry="5" fill="#E5E8F0" />
          <rect x="56" y="75" width="8" height="22" rx="2" fill="#3B404C" />
          <rect x="44" y="95" width="32" height="5" rx="2.5" fill="#2A2E38" />
          <g transform="rotate(-12 60 52)">
            <rect x="22" y="28" width="76" height="48" rx="6" fill="#1E2430" stroke="#475063" strokeWidth="2" />
            <rect x="27" y="33" width="66" height="38" rx="3" fill="#1E3A5F" />
            <path d="M49 33 V71 M71 33 V71 M27 46 H93 M27 59 H93" stroke="#60A5FA" strokeWidth="1.2" opacity="0.55" />
          </g>
        </svg>
      );

    case 'wyze-chime-pro':
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <ellipse cx="60" cy="102" rx="24" ry="5" fill="#E5E8F0" />
          <rect x="38" y="24" width="44" height="72" rx="11" fill="#F7F8FB" stroke="#CFD5E1" strokeWidth="2" />
          <circle cx="60" cy="43" r="4" fill="#5335E5" />
          <g fill="#B8C0CF">
            <rect x="46" y="58" width="28" height="3" rx="1.5" />
            <rect x="46" y="65" width="28" height="3" rx="1.5" />
            <rect x="46" y="72" width="28" height="3" rx="1.5" />
            <rect x="46" y="79" width="28" height="3" rx="1.5" />
          </g>
        </svg>
      );

    default:
      return (
        <svg viewBox="0 0 120 120" className={className} aria-hidden="true">
          <rect x="25" y="25" width="70" height="70" rx="14" fill="#EEF1FD" stroke="#5335E5" strokeWidth="2" />
        </svg>
      );
  }
}

/**
 * Pixel-faithful vector reproduction of the 100% Wyze satisfaction guarantee seal.
 */
export function GuaranteeSeal({ className = '' }) {
  // Generate a smooth 12-lobe wavy scalloped seal path centered at (110, 110)
  const lobes = 12;
  const points = 180;
  const baseR = 94;
  const amp = 7.5;
  let d = '';
  for (let i = 0; i <= points; i++) {
    const theta = (i / points) * Math.PI * 2;
    const r = baseR + amp * Math.cos(lobes * theta);
    const x = 110 + r * Math.cos(theta);
    const y = 110 + r * Math.sin(theta);
    d += `${i === 0 ? 'M' : 'L'} ${x.toFixed(2)} ${y.toFixed(2)} `;
  }
  d += 'Z';

  return (
    <svg viewBox="0 0 220 220" className={className} role="img" aria-label="100% Wyze satisfaction guarantee - Try worry-free for 30 days">
      <defs>
        <path id="guarantee-ring-path" d="M 110, 110 m -74, 0 a 74,74 0 1,1 148,0 a 74,74 0 1,1 -148,0" />
      </defs>
      <path d={d} fill="#4D2FE0" />
      <g transform="rotate(-14 110 110)">
        <text
          fill="#FFFFFF"
          fontSize="12.2"
          fontWeight="600"
          letterSpacing="1.1"
          fontFamily="'DM Sans', system-ui, sans-serif"
        >
          <textPath href="#guarantee-ring-path" startOffset="2%">
            Try worry-free for 30 days  ~  Try worry-free for 30 days  ~
          </textPath>
        </text>
        <text
          x="110"
          y="87"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="37"
          fontWeight="700"
          fontFamily="'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif"
        >
          100%
        </text>
        <line x1="65" y1="97" x2="155" y2="97" stroke="#FFFFFF" strokeWidth="1.8" opacity="0.9" />
        <text
          x="110"
          y="120"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="21"
          fontWeight="600"
          fontFamily="'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif"
        >
          Wyze
        </text>
        <text
          x="110"
          y="141"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="18.5"
          fontWeight="600"
          fontFamily="'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif"
        >
          satisfaction
        </text>
        <text
          x="110"
          y="162"
          textAnchor="middle"
          fill="#FFFFFF"
          fontSize="18.5"
          fontWeight="600"
          fontFamily="'Plus Jakarta Sans', 'DM Sans', system-ui, sans-serif"
        >
          guarantee
        </text>
      </g>
    </svg>
  );
}
