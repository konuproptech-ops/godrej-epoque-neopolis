import type {FloorplanVariant} from '../data/epoqueData';

interface ArchitecturalFloorPlanProps {
  variant: FloorplanVariant;
  className?: string;
  onClick?: () => void;
}

export function ArchitecturalFloorPlan({
  variant,
  className = '',
  onClick,
}: ArchitecturalFloorPlanProps) {
  const is4Bhk = variant === '4bhk-a' || variant === '4bhk-b';
  const title =
    variant === '3bhk'
      ? '3 BHK GRANDE · 2,704.42 SQ. FT.'
      : variant === '4bhk-a'
        ? '4 BHK GRANDE (PLAN A) · 3,208.13 SQ. FT.'
        : '4 BHK GRANDE (PLAN B) · 3,227.97 SQ. FT.';

  const subtitle =
    variant === '3bhk'
      ? 'RERA CARPET: 1,646.59 SQ. FT. | BALCONY: 144.79 SQ. FT.'
      : variant === '4bhk-a'
        ? 'RERA CARPET: 1,954.10 SQ. FT. | BALCONY: 182.45 SQ. FT.'
        : 'RERA CARPET: 1,968.30 SQ. FT. | BALCONY: 186.10 SQ. FT.';

  return (
    <div
      onClick={onClick}
      className={`bg-[#140E0B] border border-[#C79F52]/40 rounded-sm overflow-hidden flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 820 460"
        className="w-full h-full select-none"
        role="img"
        aria-label={`Architectural schematic floor plan for ${title}`}
      >
        <defs>
          <pattern id={`grid-${variant}`} width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M 20 0 L 0 0 0 20" fill="none" stroke="#E2BF73" strokeOpacity="0.11" strokeWidth="0.7" />
          </pattern>
        </defs>

        <rect width="820" height="460" fill="#140E0B" />
        <rect width="820" height="460" fill={`url(#grid-${variant})`} />

        {/* Architectural Border */}
        <rect x="20" y="20" width="780" height="420" fill="none" stroke="#E2BF73" strokeOpacity="0.52" strokeWidth="1" />
        <rect x="26" y="26" width="768" height="408" fill="none" stroke="#C79F52" strokeOpacity="0.32" strokeWidth="0.75" />

        {/* Floorplan Header Stamp */}
        <text x="44" y="54" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="11" letterSpacing="2">
          GODREJ EPOQUE · NEOPOLIS
        </text>
        <text x="44" y="76" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="22" fontWeight="600">
          {title}
        </text>
        <text x="44" y="94" fill="#DFC8A6" fontFamily="Spline Sans Mono" fontSize="10" opacity="0.92">
          {subtitle}
        </text>

        {/* Compass Rose */}
        <g transform="translate(752, 62)">
          <circle cx="0" cy="0" r="18" fill="none" stroke="#C79F52" strokeOpacity="0.7" strokeWidth="1" />
          <polygon points="0,-13 3.5,0 0,-3 -3.5,0" fill="#E2BF73" />
          <polygon points="0,13 3.5,0 0,3 -3.5,0" fill="#7C5A37" />
          <text x="-3" y="-21" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="9">
            N
          </text>
        </g>

        {/* Main Plan Blueprint */}
        {!is4Bhk ? (
          <g transform="translate(65, 118)">
            {/* Living & Dining Core */}
            <rect x="210" y="10" width="270" height="190" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="345" y="96" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="17">
              Grand Living &amp; Dining
            </text>
            <text x="345" y="114" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              18&apos;0&quot; × 26&apos;6&quot;
            </text>

            {/* Balcony Deck */}
            <rect x="210" y="200" width="270" height="62" fill="#2B1C14" fillOpacity="0.9" stroke="#BD7F48" strokeDasharray="4 3" strokeWidth="1.2" />
            <text x="345" y="229" textAnchor="middle" fill="#F5EAD5" fontFamily="Manrope" fontSize="11">
              Wrap-Around Sky Deck Balcony
            </text>
            <text x="345" y="245" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="9.5">
              144.79 SQ. FT.
            </text>

            {/* Master Suite (Left) */}
            <rect x="20" y="10" width="190" height="160" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="115" y="84" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="16">
              Master Suite
            </text>
            <text x="115" y="102" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              14&apos;6&quot; × 17&apos;0&quot;
            </text>

            {/* Walk-in & Bath */}
            <rect x="20" y="170" width="190" height="92" fill="#18110D" fillOpacity="0.92" stroke="#C79F52" strokeWidth="1.4" />
            <text x="115" y="218" textAnchor="middle" fill="#DFC8A6" fontFamily="Manrope" fontSize="11">
              Dressing &amp; Master Bath
            </text>

            {/* Bedroom 2 */}
            <rect x="480" y="10" width="205" height="125" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="582" y="68" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="15">
              Bedroom 02 + Ensuite
            </text>
            <text x="582" y="86" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              12&apos;6&quot; × 14&apos;0&quot;
            </text>

            {/* Bedroom 3 */}
            <rect x="480" y="135" width="205" height="127" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="582" y="196" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="15">
              Bedroom 03 + Ensuite
            </text>
            <text x="582" y="214" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              12&apos;0&quot; × 13&apos;6&quot;
            </text>

            {/* Kitchen & Utility */}
            <rect x="480" y="262" width="205" height="32" fill="#2B1C14" fillOpacity="0.9" stroke="#BD7F48" strokeWidth="1.2" />
            <text x="582" y="282" textAnchor="middle" fill="#F5EAD5" fontFamily="Spline Sans Mono" fontSize="10">
              KITCHEN + UTILITY (60.97 SQ. FT.)
            </text>

            {/* Foyer */}
            <rect x="210" y="262" width="135" height="32" fill="#18110D" fillOpacity="0.92" stroke="#C79F52" strokeWidth="1.2" />
            <text x="277" y="282" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              PRIVATE FOYER
            </text>
          </g>
        ) : (
          <g transform="translate(50, 114)">
            {/* Left Wing: Master Suite & Bedroom 4 */}
            <rect x="10" y="10" width="190" height="145" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="105" y="76" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="16">
              Master Suite
            </text>
            <text x="105" y="94" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              {variant === '4bhk-a' ? '15\'6" × 18\'0"' : '16\'0" × 18\'6"'}
            </text>

            <rect x="10" y="155" width="190" height="115" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="105" y="208" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="15">
              Bedroom 04 / Study
            </text>
            <text x="105" y="226" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              12&apos;0&quot; × 13&apos;6&quot;
            </text>

            {/* Center Wing: Grand Salon + Deck */}
            <rect x="200" y="10" width="310" height="190" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="355" y="96" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="18">
              Grand Living &amp; Formal Dining
            </text>
            <text x="355" y="116" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              {variant === '4bhk-a' ? '22\'0" × 28\'0"' : '22\'6" × 28\'6"'}
            </text>

            <rect x="200" y="200" width="310" height="70" fill="#2B1C14" fillOpacity="0.9" stroke="#BD7F48" strokeDasharray="4 3" strokeWidth="1.2" />
            <text x="355" y="232" textAnchor="middle" fill="#F5EAD5" fontFamily="Manrope" fontSize="11">
              Panoramic Corner Deck
            </text>
            <text x="355" y="249" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="9.5">
              {variant === '4bhk-a' ? '182.45 SQ. FT.' : '186.10 SQ. FT.'}
            </text>

            {/* Right Wing: Bedrooms 2 & 3 */}
            <rect x="510" y="10" width="200" height="130" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="610" y="70" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="15">
              Bedroom 02 + Ensuite
            </text>
            <text x="610" y="88" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              13&apos;0&quot; × 15&apos;0&quot;
            </text>

            <rect x="510" y="140" width="200" height="130" fill="#211610" fillOpacity="0.9" stroke="#C79F52" strokeWidth="1.8" />
            <text x="610" y="200" textAnchor="middle" fill="#F5EAD5" fontFamily="Cormorant Garamond" fontSize="15">
              Bedroom 03 + Ensuite
            </text>
            <text x="610" y="218" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="10">
              12&apos;6&quot; × 14&apos;0&quot;
            </text>

            {/* Bottom Utility + Foyer + Maid */}
            <rect x="10" y="270" width="190" height="34" fill="#18110D" fillOpacity="0.92" stroke="#C79F52" strokeWidth="1.2" />
            <text x="105" y="291" textAnchor="middle" fill="#E2BF73" fontFamily="Spline Sans Mono" fontSize="9.5">
              PRIVATE ARRIVAL FOYER
            </text>

            <rect x="200" y="270" width="210" height="34" fill="#18110D" fillOpacity="0.92" stroke="#C79F52" strokeWidth="1.2" />
            <text x="305" y="291" textAnchor="middle" fill="#F5EAD5" fontFamily="Spline Sans Mono" fontSize="9.5">
              SHOW KITCHEN + STAFF SUITE
            </text>

            <rect x="410" y="270" width="300" height="34" fill="#2B1C14" fillOpacity="0.9" stroke="#BD7F48" strokeWidth="1.2" />
            <text x="560" y="291" textAnchor="middle" fill="#F5EAD5" fontFamily="Spline Sans Mono" fontSize="9.5">
              {variant === '4bhk-a' ? 'UTILITY DECK (68.20 SQ. FT.)' : 'UTILITY DECK (69.40 SQ. FT.)'}
            </text>
          </g>
        )}

        {/* Footer Scale Bar */}
        <text x="44" y="424" fill="#DFC8A6" fillOpacity="0.85" fontFamily="Spline Sans Mono" fontSize="9">
          INDICATIVE ARCHITECTURAL UNIT SCHEMATIC · RERA REG. P02400011291
        </text>
      </svg>
    </div>
  );
}
