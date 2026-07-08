"use client";

type Props = {
  color: string;
  colorDark: string;
  className?: string;
};

/**
 * Themed wheelie-bin illustration. Colors are driven by the container
 * data so the same drawing works for every page/card.
 */
export default function ContainerIllustration({
  color,
  colorDark,
  className,
}: Props) {
  return (
    <svg
      viewBox="0 0 220 260"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* ground shadow */}
      <ellipse cx="110" cy="246" rx="78" ry="10" fill="#000" opacity="0.35" />

      {/* wheels */}
      <circle cx="70" cy="232" r="12" fill="#0F172A" />
      <circle cx="70" cy="232" r="5" fill="#334155" />
      <circle cx="150" cy="232" r="12" fill="#0F172A" />
      <circle cx="150" cy="232" r="5" fill="#334155" />

      {/* lid handle */}
      <rect x="92" y="34" width="36" height="14" rx="7" fill={colorDark} />

      {/* lid */}
      <path
        d="M38 66c0-8 6-14 14-14h116c8 0 14 6 14 14v8H38v-8Z"
        fill={colorDark}
      />
      <rect x="38" y="70" width="144" height="6" rx="3" fill="#000" opacity="0.25" />

      {/* body */}
      <path
        d="M46 84h128l-9 132c-.6 8-7.2 14-15.2 14H70.2c-8 0-14.6-6-15.2-14L46 84Z"
        fill={color}
      />
      {/* body sheen */}
      <path
        d="M46 84h128l-2 30H48l-2-30Z"
        fill="#fff"
        opacity="0.14"
      />
      {/* ribs */}
      <path d="M78 96l6 118" stroke="#000" opacity="0.18" strokeWidth="5" strokeLinecap="round" />
      <path d="M110 96v118" stroke="#000" opacity="0.18" strokeWidth="5" strokeLinecap="round" />
      <path d="M142 96l-6 118" stroke="#000" opacity="0.18" strokeWidth="5" strokeLinecap="round" />

      {/* recycle badge */}
      <circle cx="110" cy="160" r="26" fill="#0B1220" opacity="0.55" />
      <g
        stroke="#fff"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        opacity="0.95"
      >
        <path d="M101 168a11 11 0 0 1 3-19" />
        <path d="M113 145a11 11 0 0 1 8 13" />
        <path d="M116 170a11 11 0 0 1-12 2" />
        <path d="M104 145l4-4-4-4" transform="translate(0 8)" />
      </g>
    </svg>
  );
}
