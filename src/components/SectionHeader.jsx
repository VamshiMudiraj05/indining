import React from 'react';
import { motion } from 'motion/react';

export default function SectionHeader({
  badge,
  badgeVariant = 'amber', // 'amber' | 'crimson' | 'neutral'
  title,
  subtitle,
  center = true,
  className = '',
}) {
  const badgeStyles = {
    amber: 'bg-[#F5A800]/10 text-[#F5A800] border-[#F5A800]/30 shadow-[0_0_15px_rgba(245,168,0,0.15)]',
    crimson: 'bg-[#CF1010]/15 text-[#FF7A7A] border-[#CF1010]/35 shadow-[0_0_15px_rgba(207,16,16,0.15)]',
    neutral: 'bg-[#142115] text-[#EDD1BD] border-[#35221A]',
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      className={`max-w-3xl ${center ? 'mx-auto text-center' : ''} ${className}`}
    >
      {badge && (
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="inline-flex items-center gap-2 mb-4"
        >
          <span
            className={`px-3.5 py-1 text-xs uppercase tracking-widest font-semibold font-feature rounded-full border transition-all ${badgeStyles[badgeVariant] || badgeStyles.amber}`}
          >
            {badge}
          </span>
        </motion.div>
      )}

      {title && (
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-3xl sm:text-4xl lg:text-5xl font-normal text-[#FCF3ED] font-headline tracking-tight leading-[1.14] mb-5"
        >
          {title}
        </motion.h2>
      )}

      {subtitle && (
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="text-base sm:text-lg text-[#EDD1BD]/90 leading-relaxed font-normal"
        >
          {subtitle}
        </motion.p>
      )}
    </motion.div>
  );
}
