import React, { useState, useEffect } from 'react';

interface CalculatorInputProps {
  label: string;
  id: string;
  value: number;
  onChange: (value: number) => void;
  min: number;
  max: number;
  step: number;
  unit: string;
  type?: 'slider' | 'text';
}

const CalculatorInput: React.FC<CalculatorInputProps> = ({ 
  label, 
  id, 
  value, 
  onChange, 
  min, 
  max, 
  step, 
  unit,
  type = 'slider'
}) => {
  const [inputValue, setInputValue] = useState<string>(value.toString());
  const [inputType, setInputType] = useState<'slider' | 'text'>(type);

  // Update input value when prop value changes
  useEffect(() => {
    setInputValue(value.toString());
  }, [value]);

  const formatDisplayValue = () => {
    if (unit === '₹') {
      return `₹ ${new Intl.NumberFormat('en-IN').format(value)}`;
    }
    if (unit === '%') {
      // Show one decimal place for percentages
      return `${value.toFixed(1)} ${unit}`;
    }
    return `${value} ${unit}`;
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = e.target.value;
    setInputValue(newValue);
    
    // Only update the parent if the input is a valid number
    if (newValue !== '' && !isNaN(Number(newValue))) {
      const numValue = Number(newValue);
      if (numValue >= min && numValue <= max) {
        onChange(numValue);
      }
    }
  };

  const handleSliderChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = Number(e.target.value);
    onChange(newValue);
  };

  const handleInputBlur = () => {
    // Validate and correct the input value when user leaves the field
    let numValue = Number(inputValue);
    
    // If input is invalid or empty, reset to current value
    if (isNaN(numValue) || inputValue === '') {
      setInputValue(value.toString());
      return;
    }
    
    // Clamp value to min/max range
    if (numValue < min) {
      numValue = min;
    } else if (numValue > max) {
      numValue = max;
    }
    
    // Round to nearest step
    const roundedValue = Math.round(numValue / step) * step;
    onChange(roundedValue);
    setInputValue(roundedValue.toString());
  };

  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleInputBlur();
    }
  };

  const toggleInputType = () => {
    setInputType(inputType === 'slider' ? 'text' : 'slider');
  };

  // Calculate percentage for slider gradient
  const percentage = ((value - min) / (max - min)) * 100;

  return (
    <div className="mb-4">
      <div className="flex justify-between items-baseline mb-2">
        <label htmlFor={`${id}-${inputType}`} className="block text-sm font-medium text-text-secondary">
          {label}
        </label>
        <div className="flex items-center space-x-2">
          <div className="bg-white/10 border border-border rounded-lg px-3 py-1 text-center slider-value-display">
            <span className="font-mono font-bold text-text-primary text-sm">{formatDisplayValue()}</span>
          </div>
          <button 
            type="button"
            onClick={toggleInputType}
            className="text-xs bg-white/10 hover:bg-white/20 border border-border rounded px-2 py-1 text-text-secondary transition-colors"
            title={inputType === 'slider' ? 'Switch to text input' : 'Switch to slider'}
          >
            {inputType === 'slider' ? 'Text' : 'Slider'}
          </button>
        </div>
      </div>
      
      {inputType === 'slider' ? (
        <div className="relative pt-1">
          <div className="relative h-3 bg-white/10 rounded-full overflow-hidden">
            <div 
              className="absolute top-0 left-0 h-full bg-gradient-to-r from-accent to-accent-secondary rounded-full"
              style={{ width: `${percentage}%` }}
            ></div>
            <input
              type="range"
              id={`${id}-slider`}
              value={value}
              onChange={handleSliderChange}
              min={min}
              max={max}
              step={step}
              className="absolute top-0 left-0 w-full h-full opacity-0 cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:shadow-[0_0_10px_rgba(255,128,191,0.8)] [&::-webkit-slider-thumb]:cursor-pointer [&::-moz-range-thumb]:h-5 [&::-moz-range-thumb]:w-5 [&::-moz-range-thumb]:rounded-full [&::-moz-range-thumb]:bg-white [&::-moz-range-thumb]:border-0 [&::-moz-range-thumb]:cursor-pointer [&::-webkit-slider-thumb]:hover:scale-125 [&::-webkit-slider-thumb]:transition-transform"
            />
          </div>
          <div className="flex justify-between text-xs text-text-secondary mt-1">
            <span>{unit === '₹' ? `₹ ${new Intl.NumberFormat('en-IN').format(min)}` : `${min}${unit}`}</span>
            <span>{unit === '₹' ? `₹ ${new Intl.NumberFormat('en-IN').format(max)}` : `${max}${unit}`}</span>
          </div>
        </div>
      ) : (
        <input
          type="text"
          id={`${id}-text`}
          value={inputValue}
          onChange={handleInputChange}
          onBlur={handleInputBlur}
          onKeyDown={handleKeyPress}
          className="w-full bg-white/10 border border-border rounded-lg px-3 py-2 text-text-primary focus:ring-accent focus:border-accent outline-none"
          placeholder={`Enter value (${unit})`}
        />
      )}
    </div>
  );
};

export default CalculatorInput;