import { motion } from 'framer-motion';

export function GradientButton({
  children,
  variant = 'purple',
  size = 'md',
  className = '',
  onClick,
  disabled = false,
  ...props
}) {
  const gradients = {
    purple: 'from-accent-purple to-accent-pink',
    emerald: 'from-accent-emerald to-cyan-500',
    orange: 'from-accent-orange to-red-500',
    ghost: 'from-transparent to-transparent',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-sm',
    lg: 'px-8 py-3 text-base',
  };

  if (variant === 'ghost') {
    return (
      <motion.button
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        className={`
          ${sizes[size]}
          rounded-xl font-medium tracking-[-0.01em]
          border border-border-default
          hover:border-border-strong hover:bg-surface-hover
          text-text-secondary hover:text-text-primary
          transition-all duration-200
          disabled:opacity-40 disabled:cursor-not-allowed
          ${className}
        `}
        onClick={onClick}
        disabled={disabled}
        {...props}
      >
        {children}
      </motion.button>
    );
  }

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className={`
        ${sizes[size]}
        bg-gradient-to-r ${gradients[variant]}
        rounded-xl font-semibold text-white tracking-[-0.01em]
        transition-all duration-200
        disabled:opacity-40 disabled:cursor-not-allowed
        ${className}
      `}
      onClick={onClick}
      disabled={disabled}
      {...props}
    >
      {children}
    </motion.button>
  );
}

export function IconButton({ children, className = '', onClick, ...props }) {
  return (
    <motion.button
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      className={`
        p-2.5 rounded-xl
        bg-surface hover:bg-surface-hover
        border border-border-subtle hover:border-border-default
        text-text-secondary hover:text-text-primary
        transition-all duration-200
        ${className}
      `}
      onClick={onClick}
      {...props}
    >
      {children}
    </motion.button>
  );
}
