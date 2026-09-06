import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import type { LucideIcon } from 'lucide-react';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: LucideIcon;
  onClick?: () => void;
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md',
  icon: Icon,
  onClick,
  className,
  disabled = false,
  type = 'submit'
}: ButtonProps) {
  const baseStyles = 'font-medium rounded-lg transition-all duration-300 flex items-center gap-2';
  
  const variants = {
    primary: 'bg-primary-500 hover:bg-primary-600 text-white shadow-lg shadow-primary-500/50',
    secondary: 'bg-white/10 hover:bg-white/20 text-white border border-white/20',
    ghost: 'hover:bg-white/10 text-white'
  };

  const sizes = {
    sm: 'px-3 xs:px-4 py-1.5 xs:py-2 text-xs xs:text-sm',
    md: 'px-4 xs:px-6 py-2.5 xs:py-3 text-sm sm:text-base',
    lg: 'px-5 xs:px-6 sm:px-8 py-3 sm:py-4 text-sm xs:text-base sm:text-lg'
  };

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileHover={disabled ? undefined : { scale: 1.05 }}
      whileTap={disabled ? undefined : { scale: 0.95 }}
      onClick={onClick}
      className={cn(baseStyles, variants[variant], sizes[size], disabled && 'opacity-60 cursor-not-allowed', className)}
    >
      {Icon && <Icon className="w-5 h-5" />}
      {children}
    </motion.button>
  );
}
