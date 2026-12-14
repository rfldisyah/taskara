import { motion, useReducedMotion } from 'motion/react';
import { cn } from '@/lib/cn';

export function CloverBuddy({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 140 140"
      className={cn('h-28 w-28 select-none', className)}
      fill="none"
      aria-hidden="true"
      animate={reduced ? undefined : { y: [0, -5, 0] }}
      transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
    >
      {/* Left waving arm */}
      <motion.path
        d="M36 68 C22 64, 16 52, 20 42"
        stroke="#18181B"
        strokeWidth="3.5"
        strokeLinecap="round"
        animate={reduced ? undefined : { rotate: [0, -8, 0] }}
        style={{ transformOrigin: '36px 68px' }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
      />
      {/* Right arm */}
      <path
        d="M104 68 C118 62, 122 50, 116 42"
        stroke="#18181B"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Legs */}
      <path d="M56 104 L54 126 L44 126" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M84 104 L86 126 L96 126" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* 4-leaf clover body */}
      <circle cx="52" cy="52" r="24" fill="#94A3FF" />
      <circle cx="88" cy="52" r="24" fill="#94A3FF" />
      <circle cx="52" cy="84" r="24" fill="#94A3FF" />
      <circle cx="88" cy="84" r="24" fill="#94A3FF" />
      <circle cx="70" cy="68" r="22" fill="#94A3FF" />

      {/* Eyes */}
      <path d="M55 64 Q60 58 65 64" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
      <path d="M75 64 Q80 58 85 64" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />

      {/* Smile & rosy cheeks */}
      <circle cx="53" cy="72" r="3.5" fill="#F7A8D8" opacity="0.8" />
      <circle cx="87" cy="72" r="3.5" fill="#F7A8D8" opacity="0.8" />
      <path d="M63 74 Q70 81 77 74" stroke="#18181B" strokeWidth="3" strokeLinecap="round" />
    </motion.svg>
  );
}

export function PeekBuddy({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 80 64"
      className={cn('h-12 w-16 select-none', className)}
      fill="none"
      aria-hidden="true"
      animate={reduced ? undefined : { y: [0, -3, 0] }}
      transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
    >
      <path
        d="M16 58 V30 C16 14, 64 14, 64 30 V58 Z"
        fill="#94A3FF"
      />
      <circle cx="32" cy="34" r="4.5" fill="#FFFFFF" />
      <circle cx="48" cy="34" r="4.5" fill="#FFFFFF" />
      <circle cx="33" cy="34" r="2.2" fill="#18181B" />
      <circle cx="49" cy="34" r="2.2" fill="#18181B" />
      <path d="M35 44 Q40 48 45 44" stroke="#18181B" strokeWidth="2.5" strokeLinecap="round" />
      {/* Little hands */}
      <circle cx="22" cy="56" r="5" fill="#94A3FF" stroke="#18181B" strokeWidth="2" />
      <circle cx="58" cy="56" r="5" fill="#94A3FF" stroke="#18181B" strokeWidth="2" />
    </motion.svg>
  );
}

export function FloralDoodle({
  className,
  color = '#C5F16D',
}: {
  className?: string;
  color?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.svg
      viewBox="0 0 100 100"
      className={cn('h-20 w-20 select-none', className)}
      fill="none"
      aria-hidden="true"
      animate={reduced ? undefined : { rotate: [0, 8, 0] }}
      transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
    >
      {[0, 45, 90, 135, 180, 225, 270, 315].map((angle) => (
        <ellipse
          key={angle}
          cx="50"
          cy="22"
          rx="8"
          ry="18"
          fill={color}
          transform={`rotate(${angle} 50 50)`}
        />
      ))}
      <circle cx="50" cy="50" r="10" fill="#2541B2" />
    </motion.svg>
  );
}

export function MoimoiSquad({ className }: { className?: string }) {
  const reduced = useReducedMotion();

  return (
    <div
      className={cn(
        'relative mx-auto h-56 w-full max-w-sm overflow-hidden rounded-3xl bg-gradient-to-b from-[#E8F4FF] via-[#F4F2FF] to-[#FFF9EB]',
        className,
      )}
      aria-hidden="true"
    >
      {/* Pink tiny buddy top-center */}
      <motion.div
        className="absolute left-1/3 top-4"
        animate={reduced ? undefined : { y: [0, -6, 0] }}
        transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 60 60" className="h-12 w-12">
          <circle cx="30" cy="30" r="22" fill="#F7A8D8" />
          <circle cx="24" cy="27" r="3" fill="#18181B" />
          <circle cx="36" cy="27" r="3" fill="#18181B" />
        </svg>
      </motion.div>

      {/* Lime buddy top-left */}
      <motion.div
        className="absolute -left-5 top-6"
        animate={reduced ? undefined : { y: [0, 5, 0], rotate: [-2, 2, -2] }}
        transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
      >
        <svg viewBox="0 0 110 110" className="h-24 w-24">
          <circle cx="55" cy="55" r="46" fill="#C5F16D" />
          <path d="M36 46 Q45 38 54 46" stroke="#18181B" strokeWidth="4" strokeLinecap="round" fill="none" />
          <circle cx="70" cy="46" r="6" fill="#FFFFFF" />
          <circle cx="71" cy="46" r="3.5" fill="#18181B" />
          <path d="M46 66 Q58 76 70 64" stroke="#18181B" strokeWidth="4" strokeLinecap="round" fill="none" />
        </svg>
      </motion.div>

      {/* Coral/Peach buddy top-right */}
      <motion.div
        className="absolute -right-4 top-8"
        animate={reduced ? undefined : { y: [0, -6, 0], rotate: [2, -2, 2] }}
        transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut', delay: 0.3 }}
      >
        <svg viewBox="0 0 110 110" className="h-24 w-24">
          <circle cx="55" cy="55" r="46" fill="#FDA4AF" />
          <circle cx="42" cy="46" r="6.5" fill="#FFFFFF" />
          <circle cx="58" cy="46" r="6.5" fill="#FFFFFF" />
          <circle cx="41" cy="46" r="3.5" fill="#18181B" />
          <circle cx="57" cy="46" r="3.5" fill="#18181B" />
          <path d="M44 62 Q52 74 62 62 Z" fill="#18181B" />
          <path d="M50 18 C58 6, 72 16, 62 24" stroke="#18181B" strokeWidth="3.5" strokeLinecap="round" fill="none" />
        </svg>
      </motion.div>

      {/* Blue/Sky buddy bottom-left */}
      <motion.div
        className="absolute -bottom-6 -left-6"
        animate={reduced ? undefined : { y: [0, -5, 0] }}
        transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut', delay: 0.2 }}
      >
        <svg viewBox="0 0 130 130" className="h-32 w-32">
          <circle cx="65" cy="65" r="56" fill="#94A3FF" />
          <circle cx="58" cy="54" r="7" fill="#FFFFFF" />
          <circle cx="76" cy="54" r="7" fill="#FFFFFF" />
          <circle cx="60" cy="54" r="3.8" fill="#18181B" />
          <circle cx="78" cy="54" r="3.8" fill="#18181B" />
          <path d="M46 38 L86 42" stroke="#18181B" strokeWidth="5" strokeLinecap="round" />
          <path d="M56 76 Q68 86 80 74" stroke="#18181B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </svg>
      </motion.div>

      {/* Butter Yellow buddy bottom-right */}
      <motion.div
        className="absolute -bottom-6 -right-4"
        animate={reduced ? undefined : { y: [0, 5, 0] }}
        transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
      >
        <svg viewBox="0 0 130 130" className="h-32 w-32">
          <circle cx="65" cy="65" r="54" fill="#FDE68A" />
          <circle cx="48" cy="56" r="7" fill="#FFFFFF" />
          <circle cx="47" cy="56" r="3.8" fill="#18181B" />
          <path d="M62 56 Q70 48 76 56" stroke="#18181B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          <path d="M46 76 Q60 88 74 74" stroke="#18181B" strokeWidth="4.5" strokeLinecap="round" fill="none" />
        </svg>
      </motion.div>

      {/* Speech Bubble "Halo~" */}
      <motion.div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#18181B] px-5 py-2 font-display text-sm font-bold text-white shadow-hard"
        animate={reduced ? undefined : { scale: [1, 1.05, 1], rotate: [-2, 2, -2] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        Halo~
      </motion.div>
    </div>
  );
}
