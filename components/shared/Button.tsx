import React from 'react';
import { useTheme } from '../../context/themeContext';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger';
  children: React.ReactNode;
  className?: string;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = 'primary', 
  children, 
  className = '', 
  ...props 
}) => {
  const { theme } = useTheme();
  
  const baseClasses = "font-bold py-2 px-6 rounded-lg transition-all transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2";
  
  const variantClasses = {
    primary: `btn-primary text-white hover:bg-opacity-80 focus:ring-opacity-50`,
    secondary: `bg-accent-secondary text-white hover:bg-accent-secondary/80 focus:ring-accent-secondary/50`,
    danger: `bg-danger text-white hover:bg-danger/80 focus:ring-danger/50`
  };

  return (
    <button 
      className={`${baseClasses} ${variantClasses[variant]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;