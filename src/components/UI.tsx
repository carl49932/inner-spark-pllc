import React from 'react';
import { motion } from 'motion/react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', children, className = '', ...props }) => {
  const baseStyles = "px-8 py-3 rounded-full font-medium transition-all duration-300 transform shadow-sm hover:shadow-md relative overflow-hidden group";
  
  const variants = {
    primary: "bg-[#D8B4FE] text-logo-navy hover:bg-[#C084FC]",
    secondary: "bg-white text-deep-purple hover:bg-lavender",
    outline: "border-2 border-[#D8B4FE] text-logo-navy hover:bg-[#D8B4FE]"
  };

  return (
    <motion.button
      whileHover={{ 
        y: -3,
        scale: 1.02,
        transition: { type: "spring", stiffness: 400, damping: 10 }
      }}
      whileTap={{ scale: 0.97 }}
      className={`${baseStyles} ${variants[variant]} ${className}`}
      {...props}
    >
      <span className="relative z-10">{children}</span>
      <motion.div 
        className="absolute inset-0 bg-white/20 opacity-0 group-hover:opacity-100 transition-opacity"
        initial={false}
      />
    </motion.button>
  );
};

export const FadeIn: React.FC<{ children: React.ReactNode; delay?: number; direction?: 'up' | 'down' | 'left' | 'right' }> = ({ 
  children, 
  delay = 0, 
  direction = 'up' 
}) => {
  const directions = {
    up: { y: 20 },
    down: { y: -20 },
    left: { x: 20 },
    right: { x: -20 }
  };

  return (
    <motion.div
      initial={{ opacity: 0, ...directions[direction] }}
      whileInView={{ opacity: 1, x: 0, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ 
        duration: 0.8, 
        delay, 
        ease: [0.21, 0.47, 0.32, 0.98] 
      }}
    >
      {children}
    </motion.div>
  );
};

export const Section: React.FC<{ children: React.ReactNode; className?: string; id?: string; noFade?: boolean }> = ({ 
  children, 
  className = '', 
  id,
  noFade = false
}) => {
  const content = (
    <div className="max-w-7xl mx-auto relative z-10">
      {children}
    </div>
  );

  return (
    <section id={id} className={`py-24 px-6 md:px-12 lg:px-24 relative ${className}`}>
      {noFade ? content : <FadeIn>{content}</FadeIn>}
    </section>
  );
};

export const Card: React.FC<{ children: React.ReactNode; className?: string; delay?: number }> = ({ 
  children, 
  className = '',
  delay = 0
}) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.8, delay, ease: "easeOut" }}
    whileHover={{ y: -5, transition: { duration: 0.2 } }}
    className={`bg-white/80 backdrop-blur-sm p-8 rounded-2xl shadow-sm border border-warm-pink hover:shadow-xl transition-all duration-300 ${className}`}
  >
    {children}
  </motion.div>
);
