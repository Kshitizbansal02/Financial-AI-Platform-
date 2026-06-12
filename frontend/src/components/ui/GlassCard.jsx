import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hover = true,
  glow = null,
  padding = 'p-8',
  onClick,
  ...props
}) {
  const glowStyles = {
    purple: 'hover:shadow-glow-purple hover:border-accent-purple/20',
    pink: 'hover:shadow-glow-pink hover:border-accent-pink/20',
    emerald: 'hover:shadow-glow-emerald hover:border-accent-emerald/20',
    orange: 'hover:shadow-glow-orange hover:border-accent-orange/20',
  };

  return (
    <motion.div
      whileHover={hover ? { y: -1 } : {}}
      transition={{ type: 'spring', stiffness: 400, damping: 30 }}
      className={`
        glass-card ${padding}
        transition-all duration-250 ease-out
        ${hover ? 'glass-card-hover cursor-pointer' : ''}
        ${glow ? glowStyles[glow] : ''}
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.div>
  );
}
