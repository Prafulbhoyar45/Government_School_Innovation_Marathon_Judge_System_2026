import { useState, useEffect } from 'react';

export function useTheme() {
  const [theme, setTheme] = useState<'theme-young' | 'theme-executive'>('theme-executive');

  useEffect(() => {
    const ageStr = localStorage.getItem('judgeAge');
    if (ageStr) {
      const age = parseInt(ageStr, 10);
      setTheme(age < 30 ? 'theme-young' : 'theme-executive');
    } else {
      setTheme('theme-executive');
    }
  }, []);

  return theme;
}
