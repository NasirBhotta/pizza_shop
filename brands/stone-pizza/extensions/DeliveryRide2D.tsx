'use client';

export function DeliveryRide2D({ progress }: { readonly progress: number }) {
  // Travel from one 4vw margin to the other, subtracting the actual bike width.
  const travel = `calc(${4 + 92 * progress}vw - ${100 * progress}%)`;
  const wheelAngle = progress * 6 * 360;
  const suspension = Math.sin(progress * Math.PI * 16) * 2;
  return (
    <div aria-hidden="true" className="delivery-illustration pointer-events-none absolute inset-x-0 bottom-0 z-[3] h-[50svh] overflow-hidden">
      <svg viewBox="0 0 1200 500" preserveAspectRatio="none" className="block h-full w-full min-w-[115svh]">
        <defs>
          <pattern id="delivery-buildings" width="490" height="280" patternUnits="userSpaceOnUse">
            <path d="M0 263V185h70v-25h85v103h12V142h100v121h13v-75h90v75h16V121h78v142z" fill="#362a29" />
            <path d="M90 160v-12h34v12m76-18v-20h33v20m181-21V99h20v22" fill="#362a29" />
            <path d="M24 204h14v24H24zm66-25h14v24H90zm104-17h16v25h-16zm36 0h16v25h-16zm80 45h14v24h-14zm98-64h30v18h-30zm0 53h12v20h-12z" fill="#f7bd79" opacity=".54" />
          </pattern>
        </defs>
        <path d="M0 263h1200v237H0z" fill="#25201e" />
        <path d="M0 263h1200" stroke="#d79873" strokeOpacity=".45" strokeWidth="3" />
        <rect width="1900" height="263" fill="url(#delivery-buildings)" transform={`translate(${-progress * 700} 0)`} />
        <path d="M0 344h1200" stroke="#b3a08e" strokeOpacity=".18" strokeWidth="2" />
        <path d="M0 390h1200" stroke="#e2b588" strokeOpacity=".5" strokeWidth="4"
          strokeLinecap="round" strokeDasharray="100 100" strokeDashoffset={progress * 1100} />
      </svg>
      <svg
        viewBox="0 28 370 280"
        className="delivery-bike absolute bottom-[32%] left-0 h-auto w-[min(60vw,48svh,480px)]"
        style={{ transform: `translate3d(${travel}, 0, 0)` }}
      >
        <ellipse cx="186" cy="290" rx="172" ry="10" fill="#120f10" opacity=".55" />
        {[82, 304].map((x) => (
          <g key={x} transform={`translate(${x} 245) rotate(${wheelAngle})`}>
            <circle r="43" fill="#1a1919" stroke="#a39080" strokeWidth="5" />
            <circle r="27" fill="#48413d" stroke="#dfc8ac" strokeWidth="4" />
            <path d="M0-25v50m-22-38 44 26m-44 0 44-26" stroke="#c6b19b" strokeWidth="4" />
            <circle r="9" fill="#292322" stroke="#efbe8b" strokeWidth="3" />
            <path d="M0-35a35 35 0 0 1 24 10" stroke="#817266" strokeWidth="3" fill="none" />
          </g>
        ))}
        <g transform={`translate(0 ${suspension})`}>
          <path d="M68 204h76l37 38h91l-30-59h-64l-23-24H98q-32 0-39 24z" fill="#bc4d2e" stroke="#642d24" strokeWidth="5" strokeLinejoin="round" />
          <path d="M171 183h71l28 58h-75q-19-4-24-20z" fill="#e27745" />
          <path d="M188 194h43" stroke="#f0aa78" strokeWidth="3" strokeLinecap="round" opacity=".8" />
          <path d="M240 181l24-46h20l20 110" fill="none" stroke="#342b28" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M259 135h31m-18 0-7-12" stroke="#292322" strokeWidth="7" strokeLinecap="round" />
          <path d="M92 158h70" stroke="#272322" strokeWidth="12" strokeLinecap="round" />
          <rect x="20" y="100" width="73" height="64" rx="7" fill="#d8b894" stroke="#694a39" strokeWidth="4" />
          <path d="M20 116h73" stroke="#9a6a4b" strokeWidth="3" />
          <path d="M41 126q15-8 31 0l-16 28z" fill="#ae4122" />
          <path d="M41 126q15-8 31 0" fill="none" stroke="#fef1d7" strokeWidth="5" strokeLinecap="round" />
          <circle cx="55" cy="134" r="3" fill="#fef1d7" />
          <path d="M119 155l-10-50 38-16 32 40-18 28" fill="#3a4340" stroke="#242b29" strokeWidth="5" strokeLinejoin="round" />
          <path d="M146 99l36 27 75 9" fill="none" stroke="#3a4340" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M151 104l23 16" stroke="#bdc7bb" strokeWidth="3" strokeLinecap="round" opacity=".65" />
          <circle cx="257" cy="135" r="6" fill="#252927" />
          <path d="M146 152l26 34-21 36" fill="none" stroke="#292b29" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M151 222h-22" stroke="#242321" strokeWidth="9" strokeLinecap="round" />
          <path d="M103 80q0-31 30-31 27 0 30 31l-12 13h-37z" fill="#df7849" stroke="#713f31" strokeWidth="4" />
          <path d="M130 64q22-1 29 12h-28z" fill="#343a39" />
          <circle cx="283" cy="162" r="9" fill="#ffdfaa" />
        </g>
      </svg>
    </div>
  );
}
