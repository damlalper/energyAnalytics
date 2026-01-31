'use client';

import { useState } from 'react';
import styles from './SkipToContent.module.scss';

export default function SkipToContent() {
  const [focused, setFocused] = useState(false);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const mainContent = document.getElementById('main-content');
    if (mainContent) {
      mainContent.focus();
      mainContent.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <a
      href="#main-content"
      className={`${styles.skipLink} ${focused ? styles.focused : ''}`}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      onClick={handleClick}
    >
      Skip to main content
    </a>
  );
}
