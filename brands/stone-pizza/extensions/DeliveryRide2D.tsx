'use client';

/** A compact, illustrated delivery ride; all motion stays on transform-only layers. */
export function DeliveryRide2D({ animated, progress }: { readonly animated: boolean; readonly progress: number }) {
  return (
    <div aria-hidden="true" className="delivery-illustration pointer-events-none absolute inset-x-0 bottom-[7vh] z-[3] overflow-hidden">
      <svg viewBox="0 35 1200 390" preserveAspectRatio="xMidYMax slice" className="block h-[46vh] min-h-[260px] w-full">
        <defs>
          <pattern id="delivery-buildings" width="400" height="170" patternUnits="userSpaceOnUse" patternTransform={`translate(${-progress * 700} 93)`}>
            <path d="M0 170V91h70V66h85v104h12V49h100v121h13V95h90v75z" fill="#362a29" />
            <path d="M24 112h14v24H24zm38 0h14v24H62zm132-43h16v25h-16zm36 0h16v25h-16zm80 45h14v24h-14z" fill="#f7bd79" opacity=".45" />
          </pattern>
        </defs>
        <path d="M0 263h1200v197H0z" fill="#25201e" />
        <path d="M0 263h1200" stroke="#d79873" strokeOpacity=".45" strokeWidth="3" />
        <rect x="0" y="93" width="1200" height="170" fill="url(#delivery-buildings)" />
        <path d="M0 344h1200" stroke="#b3a08e" strokeOpacity=".18" strokeWidth="2" />
        <g transform={`translate(${-((progress * 800) % 200)} 0)`} stroke="#e2b588" strokeOpacity=".5" strokeWidth="4" strokeLinecap="round">
          <path d="M-100 390h100m100 0h100m100 0h100m100 0h100m100 0h100m100 0h100m100 0h100m100 0h100m100 0h100m100 0h100m100 0h100m100 0h100m100 0h100" />
        </g>
        <g transform={`translate(${405 + (progress - 0.5) * 40} 65)`}>
          <ellipse cx="192" cy="276" rx="172" ry="15" fill="#120f10" opacity=".4" />
          <g className={animated ? 'delivery-bike' : undefined}>
            <g fill="#1a1919" stroke="#a39080" strokeWidth="5"><circle cx="82" cy="245" r="43"/><circle cx="304" cy="245" r="43"/></g>
            <g transform={`rotate(${progress * 2160} 82 245)`}><circle cx="82" cy="245" r="25" fill="#b5a89b"/><path d="M82 221v48m-24-24h48" stroke="#544e49" strokeWidth="3"/></g>
            <g transform={`rotate(${progress * 2160} 304 245)`}><circle cx="304" cy="245" r="25" fill="#b5a89b"/><path d="M304 221v48m-24-24h48" stroke="#544e49" strokeWidth="3"/></g>
            <path d="M68 204h76l37 38h91l-30-59h-64l-23-24H98q-32 0-39 24z" fill="#bc4d2e" stroke="#642d24" strokeWidth="5" strokeLinejoin="round" />
            <path d="M171 183h71l28 58h-75q-19-4-24-20z" fill="#e27745" /><path d="M188 194h43" stroke="#f0aa78" strokeWidth="3" strokeLinecap="round" opacity=".8" />
            <path d="M240 181l24-46h20l20 110" fill="none" stroke="#342b28" strokeWidth="9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M259 135h31m-18 0-7-12" stroke="#292322" strokeWidth="7" strokeLinecap="round" />
            <path d="M92 158h70" stroke="#272322" strokeWidth="12" strokeLinecap="round" />
            <rect x="20" y="100" width="73" height="64" rx="7" fill="#d8b894" stroke="#694a39" strokeWidth="4" />
            <path d="M20 119h73M34 137h45" stroke="#9a6a4b" strokeWidth="3" />
            <path d="M119 155l-10-50 38-16 32 40-18 28" fill="#3a4340" stroke="#242b29" strokeWidth="5" strokeLinejoin="round" />
            <path d="M146 99l36 27 75 9" fill="none" stroke="#3a4340" strokeWidth="15" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M151 104l23 16" stroke="#bdc7bb" strokeWidth="3" strokeLinecap="round" opacity=".65" /><circle cx="257" cy="135" r="6" fill="#252927" /><path d="M146 152l26 34-21 36" fill="none" stroke="#292b29" strokeWidth="16" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M151 222h-22" stroke="#242321" strokeWidth="9" strokeLinecap="round" />
            <path d="M103 80q0-31 30-31 27 0 30 31l-12 13h-37z" fill="#df7849" stroke="#713f31" strokeWidth="4" />
            <path d="M130 64q22-1 29 12h-28z" fill="#343a39" />
            <circle cx="283" cy="162" r="9" fill="#ffdfaa" />
          </g>
        </g>
      </svg>
    </div>
  );
}




