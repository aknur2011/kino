import React from 'react';
import './Button.css';

export default function Button({ variant = 'primary', size = 'md', className = '', ...props }) {
  const classes = ['btnBase', variant, size, className].filter(Boolean).join(' ');
  return <button {...props} className={classes} />;
}

