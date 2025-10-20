import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useTheme } from '../../context/themeContext';
import Card from '../shared/Card';
import Button from '../shared/Button';

const ThemeSelection: React.FC = () => {
  const { theme, setTheme } = useTheme();
  const navigate = useNavigate();

  const themes = [
    { 
      id: 'default', 
      name: 'Default Theme', 
      description: 'Purple and pink gradient theme',
      features: ['Vibrant pink accents', 'Purple gradient background', 'Classic FinTrack look']
    },
    { 
      id: 'morning-haze', 
      name: 'Morning Haze', 
      description: 'Yellow and pink radial gradients',
      features: ['Soft yellow tones', 'Pink highlights', 'Radial gradient background']
    },
    { 
      id: 'warm-orange', 
      name: 'Warm Orange Glow', 
      description: 'Orange radial gradient in top right',
      features: ['Warm orange accents', 'Soft glow effect', 'Light background']
    },
    { 
      id: 'amber-glow', 
      name: 'Amber Glow', 
      description: 'Amber radial gradient theme',
      features: ['Amber color scheme', 'Bright highlights', 'Clean appearance']
    },
    { 
      id: 'grid-fade', 
      name: 'Grid Fade', 
      description: 'Dashed grid pattern with fade effect',
      features: ['Subtle grid pattern', 'Professional look', 'Fade effect background']
    },
    { 
      id: 'diagonal-grid', 
      name: 'Diagonal Grid', 
      description: 'Diagonal grid pattern with light background',
      features: ['Diagonal grid lines', 'Minimalist design', 'Light workspace theme']
    },
  ];

  const handleThemeSelect = (selectedTheme: string) => {
    setTheme(selectedTheme as any);
  };

  const getThemePreviewStyle = (themeId: string) => {
    switch (themeId) {
      case 'default':
        return {
          background: 'linear-gradient(180deg, #f5f5dc 0%, #ffdfba 25%, #ffb6c1 50%, #9370db 75%, #483d8b 100%)',
        };
      case 'morning-haze':
        return {
          background: 'radial-gradient(circle at 50% 100%, rgba(253, 224, 71, 0.4) 0%, rgba(251, 191, 36, 0.4) 40%, rgba(244, 114, 182, 0.5) 70%)',
        };
      case 'warm-orange':
        return {
          background: 'radial-gradient(circle at top right, rgba(255, 140, 60, 0.5), transparent 70%)',
          filter: 'blur(40px)',
        };
      case 'amber-glow':
        return {
          background: 'radial-gradient(125% 125% at 50% 10%, #ffffff 40%, #f59e0b 100%)',
        };
      case 'grid-fade':
        return {
          backgroundImage: `
            linear-gradient(to right, #e7e5e4 1px, transparent 1px),
            linear-gradient(to bottom, #e7e5e4 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px',
          maskImage: `
            repeating-linear-gradient(to right, black 0px, black 3px, transparent 3px, transparent 8px),
            repeating-linear-gradient(to bottom, black 0px, black 3px, transparent 3px, transparent 8px),
            radial-gradient(ellipse 80% 80% at 100% 100%, #000 50%, transparent 90%)
          `,
          maskComposite: 'intersect',
        };
      case 'diagonal-grid':
        return {
          backgroundColor: '#fafafa',
          backgroundImage: `
            repeating-linear-gradient(45deg, rgba(0, 0, 0, 0.1) 0, rgba(0, 0, 0, 0.1) 1px, transparent 1px, transparent 20px),
            repeating-linear-gradient(-45deg, rgba(0, 0, 0, 0.1) 0, rgba(0, 0, 0, 0.1) 1px, transparent 1px, transparent 20px)
          `,
          backgroundSize: '40px 40px',
        };
      default:
        return {};
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">Theme Selection</h1>
          <p className="text-text-secondary">Choose a theme for your FinTrack Pro experience</p>
        </div>
        <Button onClick={() => navigate('/dashboard')}>Back to Dashboard</Button>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {themes.map((themeOption) => (
          <Card 
            key={themeOption.id} 
            className={`cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-xl ${
              theme === themeOption.id ? 'ring-2 ring-accent ring-offset-2' : ''
            }`}
            onClick={() => handleThemeSelect(themeOption.id)}
          >
            <div className="space-y-4">
              <div 
                className="h-32 rounded-lg border border-border"
                style={getThemePreviewStyle(themeOption.id)}
              />
              <div>
                <h3 className="text-lg font-bold text-text-primary">{themeOption.name}</h3>
                <p className="text-sm text-text-secondary mb-2">{themeOption.description}</p>
                <ul className="text-xs text-text-secondary space-y-1">
                  {themeOption.features.map((feature, index) => (
                    <li key={index} className="flex items-start">
                      <span className="text-accent mr-1">•</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {theme === themeOption.id && (
                <div className="text-accent font-medium text-sm flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                  </svg>
                  Currently Selected
                </div>
              )}
            </div>
          </Card>
        ))}
      </div>
      
      <div className="bg-glass backdrop-blur-xl rounded-xl p-6 border border-border">
        <h2 className="text-xl font-bold text-text-primary mb-2">Theme Customization</h2>
        <p className="text-text-secondary mb-3">
          Each theme provides a unique visual experience with customized colors, backgrounds, and interactive elements.
          Buttons, progress bars, and cards will adapt their appearance based on your selected theme.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
          <div className="bg-white/10 p-3 rounded-lg">
            <h3 className="font-bold text-text-primary mb-1">Buttons</h3>
            <p className="text-sm text-text-secondary">Theme-specific colors and hover effects</p>
          </div>
          <div className="bg-white/10 p-3 rounded-lg">
            <h3 className="font-bold text-text-primary mb-1">Progress Bars</h3>
            <p className="text-sm text-text-secondary">Color-coded to match the theme</p>
          </div>
          <div className="bg-white/10 p-3 rounded-lg">
            <h3 className="font-bold text-text-primary mb-1">Cards</h3>
            <p className="text-sm text-text-secondary">Custom hover effects per theme</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ThemeSelection;