import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';

type Theme = 'default' | 'morning-haze' | 'warm-orange' | 'amber-glow' | 'grid-fade' | 'diagonal-grid';

interface ThemeConfig {
  name: string;
  accentColor: string;
  secondaryAccentColor: string;
  progressBarColor: string;
  cardHoverEffect: string;
  backgroundStyle: React.CSSProperties; // Add background style property
}

interface ThemeContextType {
  theme: Theme;
  themeConfig: ThemeConfig;
  setTheme: (theme: Theme) => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<Theme>('default');

  // Theme configurations with background styles (for actual application use)
  const themeConfigs: Record<Theme, ThemeConfig> = {
    'default': {
      name: 'Default Theme',
      accentColor: '#ff80bf',
      secondaryAccentColor: '#7a52cc',
      progressBarColor: '#ff80bf',
      cardHoverEffect: 'hover:shadow-[0_0_15px_rgba(255,128,191,0.5)]',
      backgroundStyle: {
        backgroundImage: `
          linear-gradient(180deg, 
            rgba(245,245,220,1) 0%, 
            rgba(255,223,186,0.8) 25%, 
            rgba(255,182,193,0.6) 50%, 
            rgba(147,112,219,0.7) 75%, 
            rgba(72,61,139,0.9) 100%
          ),
          radial-gradient(circle at 30% 20%, rgba(255,255,224,0.4) 0%, transparent 50%),
          radial-gradient(circle at 70% 80%, rgba(72,61,139,0.6) 0%, transparent 70%),
          radial-gradient(circle at 50% 60%, rgba(147,112,219,0.3) 0%, transparent 60%)
        `,
      }
    },
    'morning-haze': {
      name: 'Morning Haze',
      accentColor: '#f472b6', // pink from the theme
      secondaryAccentColor: '#fbbf24', // yellow from the theme
      progressBarColor: '#f472b6',
      cardHoverEffect: 'hover:shadow-[0_0_15px_rgba(244,114,182,0.5)]',
      backgroundStyle: {
        backgroundImage: `
          radial-gradient(circle at 50% 100%, rgba(253, 224, 71, 0.4) 0%, rgba(251, 191, 36, 0.4) 40%, rgba(244, 114, 182, 0.5) 70%)
        `,
      }
    },
    'warm-orange': {
      name: 'Warm Orange Glow',
      accentColor: '#ff8c3c', // orange from the theme
      secondaryAccentColor: '#f59e0b', // amber from the theme
      progressBarColor: '#ff8c3c',
      cardHoverEffect: 'hover:shadow-[0_0_15px_rgba(255,140,60,0.5)]',
      backgroundStyle: {
        backgroundImage: `
          radial-gradient(circle at top right, rgba(255, 140, 60, 0.5), transparent 70%)
        `,
        filter: 'blur(40px)',
      }
    },
    'amber-glow': {
      name: 'Amber Glow',
      accentColor: '#f59e0b', // amber from the theme
      secondaryAccentColor: '#fbbf24', // lighter amber
      progressBarColor: '#f59e0b',
      cardHoverEffect: 'hover:shadow-[0_0_15px_rgba(245,158,11,0.5)]',
      backgroundStyle: {
        backgroundImage: `
          radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #f59e0b 100%)
        `,
      }
    },
    'grid-fade': {
      name: 'Grid Fade',
      accentColor: '#94a3b8', // slate gray to match the grid
      secondaryAccentColor: '#64748b', // darker slate
      progressBarColor: '#94a3b8',
      cardHoverEffect: 'hover:shadow-[0_0_15px_rgba(148,163,184,0.5)]',
      backgroundStyle: {
        // Subtle grid pattern background
        backgroundImage: `
          linear-gradient(to right, rgba(224, 224, 224, 0.3) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(224, 224, 224, 0.3) 1px, transparent 1px)
        `,
        backgroundSize: '20px 20px',
      }
    },
    'diagonal-grid': {
      name: 'Diagonal Grid',
      accentColor: '#94a3b8', // slate gray to match the grid
      secondaryAccentColor: '#64748b', // darker slate
      progressBarColor: '#94a3b8',
      cardHoverEffect: 'hover:shadow-[0_0_15px_rgba(148,163,184,0.5)]',
      backgroundStyle: {
        // Subtle diagonal grid pattern background
        backgroundColor: '#fafafa',
        backgroundImage: `
          repeating-linear-gradient(45deg, rgba(200, 200, 200, 0.2) 0, rgba(200, 200, 200, 0.2) 1px, transparent 1px, transparent 20px),
          repeating-linear-gradient(-45deg, rgba(200, 200, 200, 0.2) 0, rgba(200, 200, 200, 0.2) 1px, transparent 1px, transparent 20px)
        `,
        backgroundSize: '40px 40px',
      }
    }
  };

  // Load theme from localStorage on initial render
  useEffect(() => {
    const savedTheme = localStorage.getItem('fintrack-theme') as Theme | null;
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  // Save theme to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('fintrack-theme', theme);
    
    // Apply theme to document body
    document.body.classList.remove('default-theme', 'morning-haze-theme', 'warm-orange-theme', 'amber-glow-theme', 'grid-fade-theme', 'diagonal-grid-theme');
    
    if (theme === 'morning-haze') {
      document.body.classList.add('morning-haze-theme');
    } else if (theme === 'warm-orange') {
      document.body.classList.add('warm-orange-theme');
    } else if (theme === 'amber-glow') {
      document.body.classList.add('amber-glow-theme');
    } else if (theme === 'grid-fade') {
      document.body.classList.add('grid-fade-theme');
    } else if (theme === 'diagonal-grid') {
      document.body.classList.add('diagonal-grid-theme');
    } else {
      document.body.classList.add('default-theme');
    }
  }, [theme]);

  return (
    <ThemeContext.Provider value={{ theme, themeConfig: themeConfigs[theme], setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (context === undefined) {
    throw new Error('useTheme must be used within a ThemeProvider');
  }
  return context;
};