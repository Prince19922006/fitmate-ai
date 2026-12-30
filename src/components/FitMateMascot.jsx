import React from 'react';

/**
 * Original FitMate Mascot SVG (PRD Section 7.1)
 * Rounded green sprout with one leaf on its head and large friendly eyes.
 * Expressions: 'happy' | 'thinking' | 'celebrating' | 'encouraging' | 'concerned'
 */
export default function FitMateMascot({
  expression = 'happy',
  size = 76,
  animate = true,
  decorative = false,
}) {
  const isConcerned = expression === 'concerned';
  const isCelebrating = expression === 'celebrating';
  const isThinking = expression === 'thinking';
  const isEncouraging = expression === 'encouraging';

  const bodyFill = isConcerned ? '#1B8B57' : '#157F4C';
  const leafFill = isCelebrating ? '#F59E0B' : '#34D399';

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 120 120"
      className={animate ? 'mascot-animated' : ''}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? 'true' : undefined}
      aria-label={decorative ? undefined : `FitMate sprout mascot looking ${expression}`}
    >
      {/* Subtle celebratory sparkles */}
      {isCelebrating && (
        <g fill="#F59E0B">
          <circle cx="20" cy="28" r="4" />
          <circle cx="100" cy="24" r="5" />
          <circle cx="104" cy="54" r="3" />
        </g>
      )}

      {/* Thinking dots */}
      {isThinking && (
        <g fill="#4F46E5" opacity="0.85">
          <circle cx="94" cy="28" r="3.5" />
          <circle cx="103" cy="20" r="5" />
        </g>
      )}

      {/* Stem & Single Leaf */}
      <path d="M60 36 L60 22" stroke="#10673D" strokeWidth="5" strokeLinecap="round" />
      <path
        d="M60 28 C60 12, 74 6, 90 10 C86 24, 74 31, 60 28 Z"
        fill={leafFill}
        stroke="#10673D"
        strokeWidth="2.5"
      />

      {/* Rounded Sprout Body */}
      <ellipse cx="60" cy="74" rx="40" ry="36" fill={bodyFill} />
      <ellipse cx="48" cy="60" rx="14" ry="8" fill="#FFFFFF" opacity="0.14" />

      {/* Cheeks */}
      <ellipse cx="36" cy="80" rx="6" ry="3.5" fill="#F59E0B" opacity={isConcerned ? 0.15 : 0.35} />
      <ellipse cx="84" cy="80" rx="6" ry="3.5" fill="#F59E0B" opacity={isConcerned ? 0.15 : 0.35} />

      {/* Large Friendly Eyes */}
      <circle cx="46" cy="70" r="8.5" fill="#FFFFFF" />
      <circle cx="74" cy="70" r="8.5" fill="#FFFFFF" />
      <circle cx={isThinking ? 48 : 47} cy={isThinking ? 68 : 70} r="4.8" fill="#1F2937" />
      <circle cx={isThinking ? 76 : 75} cy={isThinking ? 68 : 70} r="4.8" fill="#1F2937" />
      <circle cx="49" cy="68" r="1.8" fill="#FFFFFF" />
      <circle cx="77" cy="68" r="1.8" fill="#FFFFFF" />

      {/* Eyebrows for Concerned / Encouraging */}
      {isConcerned && (
        <g stroke="#FEF3C7" strokeWidth="3" strokeLinecap="round">
          <path d="M38 58 L52 61" />
          <path d="M82 58 L68 61" />
        </g>
      )}

      {/* Mouth per Expression */}
      {isConcerned ? (
        <path d="M51 89 Q60 84 69 89" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
      ) : isThinking ? (
        <path d="M53 86 Q60 88 68 85" fill="none" stroke="#FFFFFF" strokeWidth="3.8" strokeLinecap="round" />
      ) : isCelebrating ? (
        <path d="M47 82 Q60 98 73 82 Z" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="2.5" />
      ) : isEncouraging ? (
        <path d="M49 84 Q60 92 71 84" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      ) : (
        <path d="M48 83 Q60 94 72 83" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" />
      )}
    </svg>
  );
}
