import React from 'react';
import { CustomerId, ProductId } from '../types/game';

interface TitleStorefrontProps {
  className?: string;
}

/**
 * 320x180 16-bit pixel-art night exterior of EMOTION MART (2049)
 */
export const TitleStorefrontSVG: React.FC<TitleStorefrontProps> = ({
  className = 'w-full h-full',
}) => {
  return (
    <svg
      viewBox="0 0 320 180"
      shapeRendering="crispEdges"
      className={`pixelated ${className}`}
      aria-hidden="true"
    >
      {/* Night Sky */}
      <rect x="0" y="0" width="320" height="180" fill="#050816" />
      <rect x="0" y="75" width="320" height="65" fill="#091029" />
      <rect x="0" y="110" width="320" height="30" fill="#0E173A" />

      {/* Pixel Stars / Distant Drone Lights */}
      <rect x="24" y="14" width="2" height="2" fill="#00F0FF" />
      <rect x="68" y="22" width="1" height="1" fill="#FCD34D" />
      <rect x="115" y="10" width="2" height="2" fill="#A855F7" />
      <rect x="210" y="18" width="1" height="1" fill="#E2F1FF" />
      <rect x="255" y="12" width="2" height="2" fill="#00F0FF" />
      <rect x="292" y="26" width="1" height="1" fill="#FCD34D" />

      {/* Distant 2049 Skyscrapers */}
      <rect x="8" y="34" width="34" height="106" fill="#0B132E" />
      <rect x="14" y="42" width="4" height="4" fill="#1E2F66" />
      <rect x="22" y="42" width="4" height="4" fill="#00F0FF" />
      <rect x="14" y="52" width="4" height="4" fill="#A855F7" />
      <rect x="22" y="62" width="4" height="4" fill="#1E2F66" />
      <rect x="30" y="52" width="4" height="4" fill="#FCD34D" />

      <rect x="46" y="20" width="42" height="120" fill="#080F26" />
      <rect x="64" y="8" width="2" height="12" fill="#00F0FF" />
      <rect x="64" y="6" width="2" height="2" fill="#FCD34D" />
      <rect x="54" y="30" width="26" height="4" fill="#A855F7" />
      <rect x="54" y="42" width="6" height="4" fill="#1B2B5C" />
      <rect x="64" y="42" width="6" height="4" fill="#00F0FF" />
      <rect x="74" y="42" width="6" height="4" fill="#1B2B5C" />
      <rect x="54" y="54" width="6" height="4" fill="#FCD34D" />
      <rect x="64" y="54" width="6" height="4" fill="#1B2B5C" />

      <rect x="234" y="24" width="38" height="116" fill="#080F26" />
      <rect x="242" y="34" width="22" height="3" fill="#00F0FF" />
      <rect x="242" y="44" width="6" height="4" fill="#A855F7" />
      <rect x="252" y="44" width="6" height="4" fill="#1B2B5C" />
      <rect x="242" y="54" width="6" height="4" fill="#1B2B5C" />
      <rect x="252" y="54" width="6" height="4" fill="#FCD34D" />

      <rect x="276" y="40" width="38" height="100" fill="#0B132E" />
      <rect x="284" y="50" width="22" height="3" fill="#FCD34D" />
      <rect x="284" y="62" width="5" height="5" fill="#00F0FF" />
      <rect x="294" y="62" width="5" height="5" fill="#A855F7" />

      {/* Storefront Building Shell */}
      <rect x="62" y="46" width="196" height="94" fill="#101B3D" />
      <rect x="62" y="46" width="196" height="4" fill="#233773" />
      {/* Roof Signboard */}
      <rect x="78" y="48" width="164" height="22" fill="#070B19" />
      <rect x="78" y="48" width="164" height="2" fill="#00F0FF" />
      <rect x="78" y="68" width="164" height="2" fill="#A855F7" />
      {/* Signboard Neon Bars */}
      <rect x="86" y="54" width="18" height="10" fill="#00F0FF" />
      <rect x="89" y="57" width="12" height="4" fill="#070B19" />
      <rect x="110" y="55" width="102" height="3" fill="#00F0FF" />
      <rect x="110" y="60" width="74" height="3" fill="#FCD34D" />
      <rect x="218" y="54" width="16" height="10" fill="#A855F7" />
      <rect x="221" y="57" width="10" height="4" fill="#FCD34D" />

      {/* Glowing Convenience Store Interior seen through glass */}
      <rect x="72" y="74" width="176" height="62" fill="#132352" />
      {/* Interior Ceiling Lights */}
      <rect x="80" y="76" width="44" height="3" fill="#E0FBFF" />
      <rect x="138" y="76" width="44" height="3" fill="#FCD34D" />
      <rect x="196" y="76" width="44" height="3" fill="#E0FBFF" />

      {/* Interior Shelves */}
      <rect x="76" y="84" width="54" height="46" fill="#0B1430" />
      <rect x="78" y="92" width="50" height="2" fill="#00F0FF" />
      <rect x="78" y="104" width="50" height="2" fill="#A855F7" />
      <rect x="78" y="116" width="50" height="2" fill="#FCD34D" />
      {/* Glowing Bottles */}
      <rect x="81" y="87" width="4" height="5" fill="#00F0FF" />
      <rect x="88" y="87" width="4" height="5" fill="#FCD34D" />
      <rect x="95" y="87" width="4" height="5" fill="#A855F7" />
      <rect x="104" y="87" width="4" height="5" fill="#00F0FF" />
      <rect x="112" y="87" width="4" height="5" fill="#FCD34D" />
      <rect x="82" y="99" width="4" height="5" fill="#A855F7" />
      <rect x="90" y="99" width="4" height="5" fill="#00F0FF" />
      <rect x="98" y="99" width="4" height="5" fill="#FCD34D" />
      <rect x="108" y="99" width="4" height="5" fill="#A855F7" />

      {/* Center Automatic Sliding Door */}
      <rect x="136" y="82" width="48" height="54" fill="#09112A" />
      <rect x="138" y="84" width="21" height="50" fill="#18336E" />
      <rect x="161" y="84" width="21" height="50" fill="#18336E" />
      <rect x="159" y="84" width="2" height="50" fill="#00F0FF" />
      <rect x="142" y="106" width="13" height="2" fill="#00F0FF" />
      <rect x="165" y="106" width="13" height="2" fill="#00F0FF" />

      {/* Right Counter Window */}
      <rect x="190" y="84" width="54" height="46" fill="#0B1430" />
      <rect x="192" y="114" width="50" height="16" fill="#1E2F66" />
      <rect x="192" y="112" width="50" height="2" fill="#FCD34D" />
      {/* Pixel Clerk Silhouette */}
      <rect x="212" y="96" width="10" height="10" fill="#FCD34D" />
      <rect x="210" y="106" width="14" height="8" fill="#00F0FF" />

      {/* Window Mullions */}
      <rect x="70" y="74" width="2" height="62" fill="#294085" />
      <rect x="132" y="74" width="2" height="62" fill="#294085" />
      <rect x="186" y="74" width="2" height="62" fill="#294085" />
      <rect x="248" y="74" width="2" height="62" fill="#294085" />

      {/* Wet 2049 Sidewalk & Neon Reflections */}
      <rect x="0" y="140" width="320" height="40" fill="#070C1E" />
      <rect x="0" y="140" width="320" height="2" fill="#233773" />
      <rect x="82" y="146" width="38" height="2" fill="#00F0FF" opacity="0.45" />
      <rect x="140" y="150" width="40" height="3" fill="#00F0FF" opacity="0.35" />
      <rect x="196" y="147" width="44" height="2" fill="#FCD34D" opacity="0.4" />
      <rect x="104" y="158" width="28" height="2" fill="#A855F7" opacity="0.35" />
      <rect x="210" y="162" width="36" height="2" fill="#A855F7" opacity="0.3" />
    </svg>
  );
};

interface StoreInteriorProps {
  doorOpen?: boolean;
  glitchMode?: boolean;
  className?: string;
}

/**
 * 320x180 16-bit Pixel Art Interior of EMOTION MART
 */
export const StoreInteriorSVG: React.FC<StoreInteriorProps> = ({
  doorOpen = false,
  glitchMode = false,
  className = 'w-full h-full',
}) => {
  return (
    <svg
      viewBox="0 0 320 180"
      shapeRendering="crispEdges"
      className={`pixelated ${className}`}
      aria-hidden="true"
    >
      {/* Back Wall */}
      <rect x="0" y="0" width="320" height="132" fill="#0A1128" />
      {/* Ceiling Beam & LED Strips */}
      <rect x="0" y="0" width="320" height="16" fill="#060A18" />
      <rect x="0" y="16" width="320" height="2" fill="#1C2C5E" />
      <rect x="24" y="7" width="60" height="3" fill={glitchMode ? '#FF2E63' : '#00F0FF'} />
      <rect x="128" y="7" width="64" height="3" fill="#FCD34D" />
      <rect x="232" y="7" width="64" height="3" fill={glitchMode ? '#FF2E63' : '#A855F7'} />

      {/* Left Night Window & Automatic Sliding Door */}
      <rect x="10" y="24" width="64" height="92" fill="#050816" />
      <rect x="10" y="24" width="64" height="2" fill="#2A4080" />
      <rect x="10" y="24" width="2" height="92" fill="#2A4080" />
      <rect x="72" y="24" width="2" height="92" fill="#2A4080" />
      {/* Cityscape visible outside */}
      <rect x="14" y="48" width="16" height="68" fill="#0D1635" />
      <rect x="18" y="56" width="3" height="3" fill="#00F0FF" />
      <rect x="23" y="64" width="3" height="3" fill="#FCD34D" />
      <rect x="34" y="38" width="20" height="78" fill="#091029" />
      <rect x="39" y="46" width="4" height="3" fill="#A855F7" />
      <rect x="46" y="56" width="4" height="3" fill="#00F0FF" />
      <rect x="56" y="54" width="14" height="62" fill="#0D1635" />
      {/* Sliding glass doors */}
      <rect
        x={doorOpen ? '12' : '12'}
        y="26"
        width={doorOpen ? '12' : '30'}
        height="90"
        fill="#132757"
        opacity="0.72"
      />
      <rect
        x={doorOpen ? '60' : '42'}
        y="26"
        width={doorOpen ? '12' : '30'}
        height="90"
        fill="#132757"
        opacity="0.72"
      />
      {/* Neon OPEN sign in window */}
      <rect x="18" y="30" width="24" height="9" fill="#070B19" />
      <rect x="19" y="31" width="22" height="7" fill="none" stroke="#00F0FF" strokeWidth="1" />
      <rect x="22" y="34" width="16" height="2" fill="#FCD34D" />

      {/* Center-Left Refrigerated Emotion Cooler */}
      <rect x="82" y="24" width="124" height="92" fill="#070D21" />
      <rect x="82" y="24" width="124" height="4" fill="#233773" />
      <rect x="82" y="24" width="3" height="92" fill="#233773" />
      <rect x="203" y="24" width="3" height="92" fill="#233773" />
      <rect x="142" y="28" width="3" height="88" fill="#1D2E61" />

      {/* Cooler Top Neon Strip */}
      <rect x="87" y="29" width="53" height="3" fill="#00F0FF" />
      <rect x="147" y="29" width="54" height="3" fill="#A855F7" />

      {/* Shelf 1 */}
      <rect x="86" y="50" width="55" height="2" fill="#3B5998" />
      <rect x="146" y="50" width="55" height="2" fill="#3B5998" />
      {/* Cyan & Yellow Emotion Bottles Row 1 */}
      <rect x="90" y="39" width="6" height="11" fill="#00F0FF" />
      <rect x="91" y="37" width="4" height="2" fill="#E2F1FF" />
      <rect x="99" y="39" width="6" height="11" fill="#00F0FF" />
      <rect x="100" y="37" width="4" height="2" fill="#E2F1FF" />
      <rect x="110" y="38" width="7" height="12" fill="#FCD34D" />
      <rect x="112" y="36" width="3" height="2" fill="#FFFBEB" />
      <rect x="120" y="38" width="7" height="12" fill="#FCD34D" />
      <rect x="122" y="36" width="3" height="2" fill="#FFFBEB" />
      <rect x="130" y="40" width="6" height="10" fill="#A855F7" />

      <rect x="150" y="39" width="7" height="11" fill="#A855F7" />
      <rect x="160" y="39" width="7" height="11" fill="#A855F7" />
      <rect x="171" y="38" width="6" height="12" fill="#00F0FF" />
      <rect x="180" y="38" width="6" height="12" fill="#00F0FF" />
      <rect x="190" y="39" width="7" height="11" fill="#FCD34D" />

      {/* Shelf 2 */}
      <rect x="86" y="72" width="55" height="2" fill="#3B5998" />
      <rect x="146" y="72" width="55" height="2" fill="#3B5998" />
      <rect x="90" y="61" width="8" height="11" fill="#A855F7" />
      <rect x="101" y="61" width="8" height="11" fill="#A855F7" />
      <rect x="113" y="60" width="6" height="12" fill="#00F0FF" />
      <rect x="122" y="60" width="6" height="12" fill="#00F0FF" />
      <rect x="131" y="62" width="7" height="10" fill="#FCD34D" />

      <rect x="150" y="61" width="6" height="11" fill="#FCD34D" />
      <rect x="159" y="61" width="6" height="11" fill="#FCD34D" />
      <rect x="169" y="60" width="8" height="12" fill="#A855F7" />
      <rect x="180" y="60" width="8" height="12" fill="#A855F7" />
      <rect x="191" y="61" width="6" height="11" fill="#00F0FF" />

      {/* Shelf 3 */}
      <rect x="86" y="94" width="55" height="2" fill="#3B5998" />
      <rect x="146" y="94" width="55" height="2" fill="#3B5998" />
      <rect x="91" y="83" width="6" height="11" fill="#FCD34D" />
      <rect x="101" y="83" width="6" height="11" fill="#00F0FF" />
      <rect x="111" y="83" width="6" height="11" fill="#A855F7" />
      <rect x="121" y="83" width="6" height="11" fill="#FCD34D" />
      <rect x="131" y="83" width="6" height="11" fill="#00F0FF" />

      <rect x="151" y="83" width="6" height="11" fill="#00F0FF" />
      <rect x="161" y="83" width="6" height="11" fill="#FCD34D" />
      <rect x="171" y="83" width="6" height="11" fill="#A855F7" />
      <rect x="181" y="83" width="6" height="11" fill="#00F0FF" />
      <rect x="191" y="83" width="6" height="11" fill="#FCD34D" />

      {/* Right Wall: Holographic Store Menu & Neural Storage Bay */}
      <rect x="214" y="24" width="96" height="44" fill="#070B19" />
      <rect x="214" y="24" width="96" height="2" fill="#A855F7" />
      <rect x="214" y="66" width="96" height="2" fill="#00F0FF" />
      <rect x="220" y="31" width="38" height="4" fill="#00F0FF" />
      <rect x="220" y="38" width="54" height="3" fill="#FCD34D" />
      <rect x="220" y="45" width="44" height="3" fill="#A855F7" />
      <rect x="220" y="52" width="62" height="3" fill="#5271B8" />
      <rect x="284" y="31" width="18" height="24" fill="#101E47" />
      <rect x="287" y="34" width="12" height="12" fill="#00F0FF" />
      <rect x="287" y="49" width="12" height="3" fill="#FCD34D" />

      {/* Store Floor (perspective tiled grid) */}
      <rect x="0" y="116" width="320" height="64" fill="#0C1636" />
      <rect x="0" y="116" width="320" height="2" fill="#00F0FF" />
      <rect x="0" y="132" width="320" height="1" fill="#172759" />
      <rect x="0" y="150" width="320" height="1" fill="#172759" />

      {/* Clerk Character Standing Behind Right Counter */}
      <g className="animate-breathe">
        {/* Hair */}
        <rect x="252" y="72" width="16" height="6" fill="#1E1B4B" />
        <rect x="250" y="76" width="20" height="4" fill="#312E81" />
        {/* Head */}
        <rect x="253" y="78" width="14" height="12" fill="#F3D0B6" />
        {/* Visor / Glasses */}
        <rect x="254" y="82" width="12" height="3" fill="#00F0FF" />
        <rect x="256" y="83" width="3" height="1" fill="#070B19" />
        <rect x="261" y="83" width="3" height="1" fill="#070B19" />
        {/* Uniform */}
        <rect x="249" y="90" width="22" height="22" fill="#1B2E68" />
        <rect x="256" y="90" width="8" height="22" fill="#00F0FF" />
        <rect x="250" y="94" width="4" height="3" fill="#FCD34D" />
      </g>

      {/* Foreground Checkout Counter */}
      <rect x="0" y="110" width="320" height="70" fill="#111C42" />
      {/* Counter Top Surface */}
      <rect x="0" y="106" width="320" height="6" fill="#243875" />
      <rect x="0" y="106" width="320" height="2" fill="#00F0FF" />
      {/* Counter Front Panel & Neon Trim */}
      <rect x="16" y="118" width="190" height="48" fill="#0A122B" />
      <rect x="16" y="118" width="190" height="2" fill="#A855F7" />
      {/* Counter Register Terminal (Right side) */}
      <rect x="220" y="88" width="32" height="20" fill="#070B19" />
      <rect x="222" y="90" width="28" height="14" fill="#0E294B" />
      <rect x="224" y="92" width="16" height="3" fill="#00F0FF" />
      <rect x="224" y="97" width="22" height="3" fill="#FCD34D" />
      <rect x="231" y="108" width="10" height="4" fill="#1D2E61" />

      {/* Biometric / Emotion Scanner Pad on Counter */}
      <rect x="122" y="102" width="44" height="6" fill="#070B19" />
      <rect x="126" y="103" width="36" height="2" fill={glitchMode ? '#FF2E63' : '#00F0FF'} />
    </svg>
  );
};

interface CustomerSpriteProps {
  customerId: CustomerId;
  mood?: 'default' | 'relieved' | 'confident' | 'numb' | 'warm';
  className?: string;
}

/**
 * 48x64 crisp 16-bit Pixel Art Portrait/Sprite for Customer 001 and Customer 002
 */
export const CustomerSprite: React.FC<CustomerSpriteProps> = ({
  customerId,
  mood = 'default',
  className = 'w-48 h-64',
}) => {
  if (customerId === 'CUSTOMER 001') {
    const isHappy = mood === 'relieved' || mood === 'confident';
    return (
      <svg
        viewBox="0 0 48 64"
        shapeRendering="crispEdges"
        className={`pixelated animate-breathe ${className}`}
        aria-label="CUSTOMER 001 像素立繪"
      >
        {/* Hair */}
        <rect x="14" y="6" width="20" height="6" fill="#18203E" />
        <rect x="12" y="10" width="24" height="6" fill="#232E59" />
        <rect x="11" y="14" width="4" height="8" fill="#18203E" />
        <rect x="33" y="14" width="4" height="8" fill="#18203E" />
        <rect x="16" y="8" width="6" height="2" fill="#3C4E8E" />

        {/* Face */}
        <rect x="14" y="14" width="20" height="17" fill="#F2C9AC" />
        <rect x="12" y="19" width="2" height="5" fill="#E0B192" />
        <rect x="34" y="19" width="2" height="5" fill="#E0B192" />

        {/* Eyebrows & Eyes */}
        {isHappy ? (
          <>
            <rect x="17" y="18" width="4" height="1" fill="#18203E" />
            <rect x="27" y="18" width="4" height="1" fill="#18203E" />
            <rect x="18" y="21" width="3" height="3" fill="#0B1021" />
            <rect x="27" y="21" width="3" height="3" fill="#0B1021" />
            <rect x="18" y="21" width="1" height="1" fill="#00F0FF" />
            <rect x="27" y="21" width="1" height="1" fill="#00F0FF" />
          </>
        ) : (
          <>
            {/* Worried slanted brows + dark under-eye bags */}
            <rect x="17" y="19" width="4" height="1" fill="#18203E" />
            <rect x="27" y="19" width="4" height="1" fill="#18203E" />
            <rect x="18" y="21" width="3" height="3" fill="#0B1021" />
            <rect x="27" y="21" width="3" height="3" fill="#0B1021" />
            <rect x="17" y="24" width="4" height="1" fill="#9E7BB5" />
            <rect x="27" y="24" width="4" height="1" fill="#9E7BB5" />
            {/* Sweat drop */}
            <rect x="31" y="16" width="2" height="3" fill="#00F0FF" />
            <rect x="31" y="19" width="2" height="1" fill="#E2F1FF" />
          </>
        )}

        {/* Mouth */}
        {isHappy ? (
          <>
            <rect x="21" y="27" width="6" height="1" fill="#994E4E" />
            <rect x="20" y="26" width="1" height="1" fill="#994E4E" />
            <rect x="27" y="26" width="1" height="1" fill="#994E4E" />
          </>
        ) : (
          <>
            <rect x="21" y="27" width="6" height="1" fill="#8C4848" />
            <rect x="20" y="28" width="2" height="1" fill="#8C4848" />
          </>
        )}

        {/* Neck & Shirt Collar */}
        <rect x="20" y="31" width="8" height="4" fill="#E0B192" />
        <rect x="18" y="34" width="12" height="14" fill="#E2F1FF" />

        {/* Loosened Tie */}
        <rect x="22" y="35" width="4" height="3" fill="#FCD34D" />
        <rect x="23" y="38" width="2" height="10" fill="#F59E0B" />

        {/* Office Suit Jacket */}
        <rect x="10" y="35" width="10" height="27" fill="#13214B" />
        <rect x="28" y="35" width="10" height="27" fill="#13214B" />
        <rect x="14" y="48" width="20" height="14" fill="#13214B" />
        {/* Lapel Highlights */}
        <rect x="17" y="36" width="3" height="10" fill="#233A7A" />
        <rect x="28" y="36" width="3" height="10" fill="#233A7A" />
        {/* Employee Cyber ID Badge */}
        <rect x="30" y="43" width="5" height="6" fill="#00F0FF" />
        <rect x="31" y="44" width="3" height="2" fill="#070B19" />
      </svg>
    );
  }

  // CUSTOMER 002: 22yo University Student
  const isWarm = mood === 'warm';
  const isNumb = mood === 'numb';
  return (
    <svg
      viewBox="0 0 48 64"
      shapeRendering="crispEdges"
      className={`pixelated animate-breathe ${className}`}
      aria-label="CUSTOMER 002 像素立繪"
    >
      {/* Layered Hair */}
      <rect x="13" y="6" width="22" height="7" fill="#1E143B" />
      <rect x="11" y="10" width="26" height="8" fill="#2B1D54" />
      <rect x="10" y="15" width="4" height="15" fill="#1E143B" />
      <rect x="34" y="15" width="4" height="15" fill="#1E143B" />
      <rect x="16" y="9" width="8" height="2" fill="#6D28D9" />

      {/* Face */}
      <rect x="14" y="15" width="20" height="16" fill="#F0D0BE" />

      {/* Eyes */}
      <rect x="18" y="21" width="3" height="3" fill="#0B1021" />
      <rect x="27" y="21" width="3" height="3" fill="#0B1021" />

      {mood === 'default' && (
        <>
          {/* Sad brow + tear */}
          <rect x="17" y="19" width="4" height="1" fill="#2B1D54" />
          <rect x="27" y="19" width="4" height="1" fill="#2B1D54" />
          <rect x="19" y="24" width="2" height="3" fill="#00F0FF" />
          <rect x="19" y="26" width="2" height="1" fill="#E2F1FF" />
          <rect x="21" y="27" width="6" height="1" fill="#8C4848" />
        </>
      )}

      {isNumb && (
        <>
          {/* Blank, eerily calm expression */}
          <rect x="18" y="19" width="3" height="1" fill="#2B1D54" />
          <rect x="27" y="19" width="3" height="1" fill="#2B1D54" />
          <rect x="21" y="27" width="6" height="1" fill="#8C4848" />
        </>
      )}

      {isWarm && (
        <>
          {/* Gentle hopeful eyes & soft smile */}
          <rect x="18" y="21" width="1" height="1" fill="#FCD34D" />
          <rect x="27" y="21" width="1" height="1" fill="#FCD34D" />
          <rect x="21" y="27" width="6" height="1" fill="#994E4E" />
          <rect x="20" y="26" width="1" height="1" fill="#994E4E" />
          <rect x="27" y="26" width="1" height="1" fill="#994E4E" />
        </>
      )}

      {/* Oversized Purple/Cyan University Hoodie */}
      <rect x="11" y="32" width="26" height="6" fill="#4C1D95" />
      <rect x="8" y="37" width="32" height="25" fill="#2E1065" />
      <rect x="13" y="38" width="22" height="24" fill="#3B157A" />
      {/* Cyan Jacket Trim & Drawstrings */}
      <rect x="13" y="38" width="2" height="24" fill="#00F0FF" />
      <rect x="33" y="38" width="2" height="24" fill="#00F0FF" />
      <rect x="20" y="37" width="1" height="9" fill="#FCD34D" />
      <rect x="27" y="37" width="1" height="9" fill="#FCD34D" />
      {/* Inner Shirt */}
      <rect x="19" y="32" width="10" height="7" fill="#0F172A" />
    </svg>
  );
};

interface ProductPixelIconProps {
  productId: ProductId;
  className?: string;
}

/**
 * 24x24 Pixel Art Product Sprites
 */
export const ProductPixelIcon: React.FC<ProductPixelIconProps> = ({
  productId,
  className = 'w-14 h-14',
}) => {
  switch (productId) {
    case 'CALM_DOWN':
      return (
        <svg
          viewBox="0 0 24 24"
          shapeRendering="crispEdges"
          className={`pixelated ${className}`}
          aria-hidden="true"
        >
          {/* Futuristic chilled cyan beverage can */}
          <rect x="7" y="3" width="10" height="2" fill="#94A3B8" />
          <rect x="6" y="5" width="12" height="15" fill="#0891B2" />
          <rect x="7" y="6" width="10" height="13" fill="#00F0FF" />
          <rect x="7" y="10" width="10" height="5" fill="#06122B" />
          <rect x="9" y="12" width="6" height="1" fill="#FCD34D" />
          <rect x="9" y="7" width="2" height="2" fill="#E0FBFF" />
          <rect x="7" y="20" width="10" height="2" fill="#475569" />
        </svg>
      );

    case 'BRAVE_EXE':
      return (
        <svg
          viewBox="0 0 24 24"
          shapeRendering="crispEdges"
          className={`pixelated ${className}`}
          aria-hidden="true"
        >
          {/* Neural cartridge / cybernetic chip */}
          <rect x="4" y="4" width="16" height="16" fill="#2E1065" />
          <rect x="5" y="5" width="14" height="14" fill="#6B21A8" />
          <rect x="7" y="7" width="10" height="8" fill="#060B1A" />
          {/* Golden Lightning / Courage Core */}
          <rect x="11" y="8" width="3" height="2" fill="#FCD34D" />
          <rect x="10" y="10" width="4" height="2" fill="#FCD34D" />
          <rect x="11" y="12" width="2" height="2" fill="#FEF08A" />
          {/* Gold Connector Pins */}
          <rect x="7" y="19" width="2" height="3" fill="#FCD34D" />
          <rect x="11" y="19" width="2" height="3" fill="#FCD34D" />
          <rect x="15" y="19" width="2" height="3" fill="#FCD34D" />
        </svg>
      );

    case 'MEMORY_CLEANER':
      return (
        <svg
          viewBox="0 0 24 24"
          shapeRendering="crispEdges"
          className={`pixelated ${className}`}
          aria-hidden="true"
        >
          {/* Neural memory-wipe ampoule */}
          <rect x="9" y="2" width="6" height="3" fill="#CBD5E1" />
          <rect x="11" y="5" width="2" height="2" fill="#94A3B8" />
          <rect x="7" y="7" width="10" height="13" fill="#4C1D95" />
          <rect x="8" y="8" width="8" height="11" fill="#A855F7" />
          <rect x="8" y="13" width="8" height="6" fill="#00F0FF" />
          <rect x="9" y="9" width="2" height="7" fill="#F5D0FE" />
          <rect x="7" y="20" width="10" height="2" fill="#1E293B" />
        </svg>
      );

    case 'FEEL_AGAIN':
      return (
        <svg
          viewBox="0 0 24 24"
          shapeRendering="crispEdges"
          className={`pixelated ${className}`}
          aria-hidden="true"
        >
          {/* Warm golden-cyan heart elixir bottle */}
          <rect x="10" y="2" width="4" height="3" fill="#FCD34D" />
          <rect x="9" y="5" width="6" height="2" fill="#E2F1FF" />
          <rect x="6" y="7" width="12" height="13" fill="#15244F" />
          <rect x="7" y="8" width="10" height="11" fill="#00F0FF" />
          <rect x="7" y="12" width="10" height="7" fill="#FCD34D" />
          {/* Pixel Heart Emblem */}
          <rect x="9" y="11" width="2" height="2" fill="#FFFBEB" />
          <rect x="13" y="11" width="2" height="2" fill="#FFFBEB" />
          <rect x="10" y="13" width="4" height="2" fill="#FFFBEB" />
          <rect x="11" y="15" width="2" height="1" fill="#FFFBEB" />
          <rect x="6" y="20" width="12" height="2" fill="#243875" />
        </svg>
      );
  }
};

interface ExtractionTankProps {
  label: string;
  color: 'yellow' | 'purple' | 'cyan';
  amount: string;
}

/**
 * Pixel Containment Tank for the Truth Reveal scene
 */
export const ExtractionTankSVG: React.FC<ExtractionTankProps> = ({
  label,
  color,
  amount,
}) => {
  const liquidColor =
    color === 'yellow'
      ? '#FCD34D'
      : color === 'purple'
        ? '#A855F7'
        : '#00F0FF';

  return (
    <div className="flex flex-col items-center gap-2">
      <svg
        viewBox="0 0 32 44"
        shapeRendering="crispEdges"
        className="w-20 h-28 pixelated"
        aria-hidden="true"
      >
        {/* Top & Bottom Metal Caps */}
        <rect x="6" y="2" width="20" height="5" fill="#243875" />
        <rect x="8" y="3" width="16" height="2" fill="#00F0FF" />
        <rect x="6" y="37" width="20" height="5" fill="#243875" />
        {/* Glass Tube */}
        <rect x="8" y="7" width="16" height="30" fill="#070D21" />
        {/* Harvested Emotion Liquid */}
        <rect x="9" y="14" width="14" height="22" fill={liquidColor} opacity="0.85" />
        {/* Floating Pixel Bubbles */}
        <rect x="12" y="18" width="3" height="3" fill="#FFFFFF" />
        <rect x="17" y="24" width="2" height="2" fill="#FFFFFF" />
        <rect x="13" y="29" width="2" height="2" fill="#FFFFFF" />
        {/* Glass Shine */}
        <rect x="10" y="9" width="2" height="26" fill="#E2F1FF" opacity="0.4" />
      </svg>
      <div className="text-center">
        <div className="font-pixel-en text-xs tracking-wider text-[#00F0FF]">
          {label}
        </div>
        <div className="font-pixel-en text-xs text-[#FCD34D] tabular-nums">
          {amount}
        </div>
      </div>
    </div>
  );
};
