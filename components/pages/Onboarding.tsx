import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useData } from '../../context';
import { useTheme } from '../../context/themeContext';
import Card from '../shared/Card';
import type { UserProfile } from '../../types';

// Define a type for goals with target amounts
interface GoalWithTarget {
  name: string;
  targetAmount: number;
}

const Onboarding: React.FC = () => {
  const { dispatch } = useData();
  const { theme, themeConfig, setTheme } = useTheme();
  const navigate = useNavigate();
  
  const [step, setStep] = useState(1);
  const totalSteps = 5;
  
  const [formData, setFormData] = useState<UserProfile>({
    hasCompletedOnboarding: false,
    monthlyIncome: 0,
    financialGoals: '',
    riskTolerance: 'medium',
    investmentExperience: 'beginner',
    primaryFinancialConcern: ''
  });
  
  // Separate state for managing multiple goals with target amounts
  const [goals, setGoals] = useState<GoalWithTarget[]>([{ name: '', targetAmount: 100000 }]);
  
  // Validation errors
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Add themes data
  const themes = [
    { 
      id: 'default', 
      name: 'Default Theme', 
      description: 'Purple and pink gradient theme'
    },
    { 
      id: 'morning-haze', 
      name: 'Morning Haze', 
      description: 'Yellow and pink radial gradients'
    },
    { 
      id: 'warm-orange', 
      name: 'Warm Orange Glow', 
      description: 'Orange radial gradient in top right'
    },
    { 
      id: 'amber-glow', 
      name: 'Amber Glow', 
      description: 'Amber radial gradient theme'
    },
    { 
      id: 'grid-fade', 
      name: 'Grid Fade', 
      description: 'Dashed grid pattern with fade effect'
    },
    { 
      id: 'diagonal-grid', 
      name: 'Diagonal Grid', 
      description: 'Diagonal grid pattern with light background'
    },
  ];

  // Add function to handle theme selection
  const handleThemeSelect = (selectedTheme: string) => {
    setTheme(selectedTheme as any);
  };

  // Add function to get theme preview style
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'monthlyIncome' ? Number(value) : value
    }));
    
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[name];
        return newErrors;
      });
    }
  };
  
  // Handle goal name changes
  const handleGoalNameChange = (index: number, value: string) => {
    const newGoals = [...goals];
    newGoals[index].name = value;
    setGoals(newGoals);
    
    // Clear error when user starts typing
    if (errors[`goal-${index}`]) {
      setErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[`goal-${index}`];
        return newErrors;
      });
    }
  };
  
  // Handle goal target amount changes
  const handleGoalTargetChange = (index: number, value: number) => {
    const newGoals = [...goals];
    // Handle NaN or invalid values
    if (isNaN(value) || value === null || value === undefined) {
      newGoals[index].targetAmount = 0;
    } else {
      newGoals[index].targetAmount = value;
    }
    setGoals(newGoals);
  };
  
  // Add a new goal input field
  const addGoal = () => {
    setGoals([...goals, { name: '', targetAmount: 0 }]);
  };
  
  // Remove a goal input field
  const removeGoal = (index: number) => {
    if (goals.length > 1) {
      const newGoals = [...goals];
      newGoals.splice(index, 1);
      setGoals(newGoals);
    }
  };
  
  // Validate current step before proceeding
  const validateStep = () => {
    const newErrors: Record<string, string> = {};
    
    switch (step) {
      case 1:
        // No validation needed for step 1 (welcome + theme selection)
        break;
      case 2:
        // Validate monthly income
        if (!formData.monthlyIncome || formData.monthlyIncome <= 0) {
          newErrors.monthlyIncome = 'Please enter a valid monthly income';
        }
        break;
      case 3:
        // Validate goals - at least one goal with a name is required
        let hasValidGoal = false;
        goals.forEach((goal, index) => {
          if (goal.name.trim() !== '') {
            hasValidGoal = true;
          } else {
            newErrors[`goal-${index}`] = 'Please enter a goal name';
          }
          
          // Only validate target amount if the goal name is filled
          if (goal.name.trim() !== '' && goal.targetAmount <= 0) {
            newErrors[`goal-target-${index}`] = 'Please enter a valid target amount';
          }
        });
        
        if (!hasValidGoal && goals.length > 0) {
          newErrors.general = 'Please enter at least one financial goal';
        }
        break;
      case 4:
        // Risk tolerance and investment experience are required but have defaults
        break;
      case 5:
        // Primary financial concern is optional
        break;
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Modify nextStep to prevent bypassing by validating the current step
  const nextStep = () => {
    if (validateStep()) {
      if (step < totalSteps) {
        setStep(step + 1);
        // Clear errors when moving to next step
        setErrors({});
      }
    }
  };

  const prevStep = () => {
    if (step > 1) {
      setStep(step - 1);
      // Clear errors when going back
      setErrors({});
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Final validation
    if (!validateStep()) {
      return;
    }
    
    // Combine all goals into a single string for the user profile
    const combinedGoals = goals
      .filter(goal => goal.name.trim() !== '')
      .map(goal => `${goal.name} (₹${goal.targetAmount.toLocaleString('en-IN')})`)
      .join(', ');
    
    const updatedFormData = {
      ...formData,
      financialGoals: combinedGoals
    };
    
    // Dispatch the onboarding completion
    dispatch({ type: 'COMPLETE_ONBOARDING', payload: updatedFormData });
    
    // Create savings goals with specified target amounts
    const nonEmptyGoals = goals.filter(goal => goal.name.trim() !== '');
    nonEmptyGoals.forEach((goal, index) => {
      // Create a savings goal for each financial goal
      const savingsGoal = {
        id: `goal-${Date.now()}-${index}`,
        name: goal.name.trim(),
        targetAmount: goal.targetAmount,
        currentAmount: 0
      };
      
      // Dispatch action to add the savings goal
      dispatch({ type: 'ADD_SAVINGS_GOAL', payload: savingsGoal });
    });
    
    navigate('/dashboard');
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Welcome to FinTrack Pro!</h2>
              <p className="text-text-secondary max-w-md mx-auto">
                Let's get to know you better so we can provide personalized financial insights.
              </p>
            </div>
            
            {/* Add Theme Selection Section */}
            <div className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
              <h3 className="font-bold text-lg text-text-primary mb-4">Choose Your Theme</h3>
              <p className="text-text-secondary text-sm mb-4">
                Select a theme that suits your style. You can change this anytime in the Themes section.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
                {themes.map((themeOption) => (
                  <div
                    key={themeOption.id}
                    onClick={() => handleThemeSelect(themeOption.id)}
                    className={`cursor-pointer rounded-lg border-2 p-3 transition-all ${
                      theme === themeOption.id
                        ? 'border-accent ring-2 ring-accent/30'
                        : 'border-border hover:border-accent/50'
                    }`}
                  >
                    <div 
                      className="h-20 rounded-md mb-2 border border-border"
                      style={getThemePreviewStyle(themeOption.id)}
                    />
                    <h4 className="font-medium text-text-primary text-sm">{themeOption.name}</h4>
                    <p className="text-xs text-text-secondary mt-1">{themeOption.description}</p>
                    {theme === themeOption.id && (
                      <div className="text-accent text-xs font-medium mt-1 flex items-center">
                        <svg className="w-3 h-3 mr-1" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        Selected
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            
            <div className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="font-bold text-lg text-text-primary mb-1">Why This Matters</h3>
                  <p className="text-text-secondary">
                    Your responses help us tailor the app to your specific financial situation and goals.
                    All information is kept private and secure.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Your Financial Profile</h2>
              <p className="text-text-secondary max-w-md mx-auto">
                Understanding your income helps us provide better financial recommendations.
              </p>
            </div>
            <div className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
              <div className="space-y-4">
                <div>
                  <label htmlFor="monthlyIncome" className="block text-sm font-medium text-text-secondary mb-2">
                    What's your approximate monthly income? (₹)
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                      <span className="text-text-secondary">₹</span>
                    </div>
                    <input
                      id="monthlyIncome"
                      name="monthlyIncome"
                      type="number"
                      value={formData.monthlyIncome || ''}
                      onChange={handleInputChange}
                      placeholder="e.g., 50000"
                      min="0"
                      className="w-full bg-white/10 border border-border rounded-lg pl-8 pr-4 py-3 text-text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                    />
                  </div>
                  {errors.monthlyIncome && <p className="text-danger text-sm mt-1">{errors.monthlyIncome}</p>}
                </div>
              </div>
            </div>
          </div>
        );
      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Your Financial Goals</h2>
              <p className="text-text-secondary max-w-md mx-auto">
                What are you saving for? Set your financial targets.
              </p>
            </div>
            <div className="space-y-4">
              {errors.general && <p className="text-danger text-sm bg-danger/10 p-3 rounded-lg">{errors.general}</p>}
              <div className="space-y-4">
                {goals.map((goal, index) => (
                  <div key={index} className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
                    <div className="flex justify-between items-start mb-4">
                      <h3 className="font-bold text-lg text-text-primary">Goal {index + 1}</h3>
                      {goals.length > 1 && (
                        <button
                          type="button"
                          onClick={() => removeGoal(index)}
                          className="text-danger hover:text-danger/80 font-bold text-lg w-8 h-8 flex items-center justify-center rounded-full hover:bg-danger/10 transition-colors"
                        >
                          ×
                        </button>
                      )}
                    </div>
                    <div className="space-y-4">
                      <div>
                        <label htmlFor={`goal-name-${index}`} className="block text-sm font-medium text-text-secondary mb-2">
                          Goal Name
                        </label>
                        <input
                          id={`goal-name-${index}`}
                          type="text"
                          value={goal.name}
                          onChange={(e) => handleGoalNameChange(index, e.target.value)}
                          placeholder="e.g., Save for a house"
                          className="w-full bg-white/10 border border-border rounded-lg px-4 py-3 text-text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                        />
                        {errors[`goal-${index}`] && <p className="text-danger text-sm mt-1">{errors[`goal-${index}`]}</p>}
                      </div>
                      <div>
                        <label htmlFor={`goal-target-${index}`} className="block text-sm font-medium text-text-secondary mb-2">
                          Target Amount (₹)
                        </label>
                        <div className="relative">
                          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                            <span className="text-text-secondary">₹</span>
                          </div>
                          <input
                            id={`goal-target-${index}`}
                            type="number"
                            value={goal.targetAmount || ''}
                            onChange={(e) => handleGoalTargetChange(index, e.target.value === '' ? 0 : Number(e.target.value))}
                            placeholder="e.g., 500000"
                            min="0"
                            className="w-full bg-white/10 border border-border rounded-lg pl-8 pr-4 py-3 text-text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                          />
                        </div>
                        {errors[`goal-target-${index}`] && <p className="text-danger text-sm mt-1">{errors[`goal-target-${index}`]}</p>}
                      </div>
                    </div>
                  </div>
                ))}
                <button
                  type="button"
                  onClick={addGoal}
                  className="w-full flex items-center justify-center gap-2 py-3 border-2 border-dashed border-accent/50 rounded-xl text-accent hover:border-accent hover:bg-accent/5 transition-all"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Add another goal
                </button>
              </div>
            </div>
          </div>
        );
      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Investment Preferences</h2>
              <p className="text-text-secondary max-w-md mx-auto">
                Understanding your investment style helps us provide better recommendations.
              </p>
            </div>
            <div className="space-y-6">
              <div className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
                <h3 className="font-bold text-lg text-text-primary mb-4">What's your risk tolerance for investments?</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {([
                    { value: 'low', label: 'Conservative', desc: 'Prefer steady, predictable growth with minimal risk' },
                    { value: 'medium', label: 'Moderate', desc: 'Seek balanced growth with moderate risk' },
                    { value: 'high', label: 'Aggressive', desc: 'Aim for maximum growth, willing to accept higher risk' }
                  ] as const).map((option) => (
                    <label 
                      key={option.value} 
                      className={`flex flex-col p-4 border rounded-xl cursor-pointer transition-all ${
                        formData.riskTolerance === option.value 
                          ? 'bg-accent/20 border-accent ring-2 ring-accent/30' 
                          : 'bg-white/10 border-border hover:bg-white/20'
                      }`}
                    >
                      <input
                        type="radio"
                        name="riskTolerance"
                        value={option.value}
                        checked={formData.riskTolerance === option.value}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <span className="font-medium text-lg">{option.label}</span>
                      <span className="text-sm text-text-secondary mt-1">{option.desc}</span>
                      <div className="mt-3 text-xs">
                        {option.value === 'low' && (
                          <div className="flex items-center text-success">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                            Lower returns, stable investments
                          </div>
                        )}
                        {option.value === 'medium' && (
                          <div className="flex items-center text-warning">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                            </svg>
                            Balanced returns and risk
                          </div>
                        )}
                        {option.value === 'high' && (
                          <div className="flex items-center text-danger">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
                            </svg>
                            Higher potential returns, more volatile
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
                <h3 className="font-bold text-lg text-text-primary mb-4">How would you describe your investment experience?</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {([
                    { value: 'beginner', label: 'Beginner', desc: 'New to investing, learning the basics' },
                    { value: 'intermediate', label: 'Intermediate', desc: 'Some experience with various investments' },
                    { value: 'expert', label: 'Expert', desc: 'Extensive knowledge and experience' }
                  ] as const).map((option) => (
                    <label 
                      key={option.value} 
                      className={`flex flex-col p-4 border rounded-xl cursor-pointer transition-all ${
                        formData.investmentExperience === option.value 
                          ? 'bg-accent/20 border-accent ring-2 ring-accent/30' 
                          : 'bg-white/10 border-border hover:bg-white/20'
                      }`}
                    >
                      <input
                        type="radio"
                        name="investmentExperience"
                        value={option.value}
                        checked={formData.investmentExperience === option.value}
                        onChange={handleInputChange}
                        className="sr-only"
                      />
                      <span className="font-medium text-lg">{option.label}</span>
                      <span className="text-sm text-text-secondary mt-1">{option.desc}</span>
                      <div className="mt-3 text-xs">
                        {option.value === 'beginner' && (
                          <div className="flex items-center text-info">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                            </svg>
                            Need guidance on investment basics
                          </div>
                        )}
                        {option.value === 'intermediate' && (
                          <div className="flex items-center text-accent">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                            </svg>
                            Comfortable with diversified portfolio
                          </div>
                        )}
                        {option.value === 'expert' && (
                          <div className="flex items-center text-purple-500">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 4l-2-1-2 1M4 7l2-1M4 7l2 1M4 7v2.5M12 21l-2-1m2 1l2-1m-2 1v-2.5M6 18l-2-1v-2.5M18 18l2-1v-2.5" />
                            </svg>
                            Experienced with complex strategies
                          </div>
                        )}
                      </div>
                    </label>
                  ))}
                </div>
              </div>
              <div className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
                <div className="flex items-start">
                  <div className="flex-shrink-0">
                    <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                      <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    </div>
                  </div>
                  <div className="ml-4">
                    <h3 className="font-bold text-lg text-text-primary mb-1">Why This Matters</h3>
                    <p className="text-text-secondary text-sm">
                      Your risk tolerance and experience help us recommend investments that match your comfort level and goals. 
                      We'll never recommend investments that exceed your stated risk tolerance.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        );
      case 5:
        return (
          <div className="space-y-6">
            <div className="text-center">
              <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center mx-auto mb-4">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h2 className="text-3xl font-bold text-text-primary mb-2">Final Question</h2>
              <p className="text-text-secondary max-w-md mx-auto">
                One last thing to help us understand your priorities.
              </p>
            </div>
            <div className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
              <div>
                <label htmlFor="primaryFinancialConcern" className="block text-sm font-medium text-text-secondary mb-2">
                  What's your primary financial concern right now?
                </label>
                <textarea
                  id="primaryFinancialConcern"
                  name="primaryFinancialConcern"
                  value={formData.primaryFinancialConcern}
                  onChange={handleInputChange}
                  placeholder="e.g., Managing debt, saving for retirement, budgeting..."
                  rows={4}
                  className="w-full bg-white/10 border border-border rounded-lg px-4 py-3 text-text-primary focus:ring-2 focus:ring-accent focus:border-accent outline-none transition-all"
                />
              </div>
            </div>
            <div className="bg-glass backdrop-blur-md rounded-xl p-6 border border-border shadow-lg">
              <div className="flex items-start">
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14.828 14.828a4 4 0 01-5.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                </div>
                <div className="ml-4">
                  <h3 className="font-bold text-lg text-text-primary mb-1">Ready to Get Started?</h3>
                  <p className="text-text-secondary">
                    By completing this survey, you're taking the first step toward better financial health. 
                    We'll use your responses to provide personalized recommendations and insights.
                  </p>
                </div>
              </div>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen w-full relative text-text-primary flex items-center justify-center p-4">
      {/* Theme-specific Background */}
      <div
        className="absolute inset-0 z-0"
        style={{
          ...themeConfig.backgroundStyle,
          backgroundAttachment: 'fixed', // Ensure background doesn't scroll
          backgroundRepeat: 'no-repeat',
          backgroundSize: 'cover'
        }}
      />
      <div className="relative z-10 w-full max-w-2xl animate-fade-in-up">
        <h1 className="text-4xl font-bold text-center mb-2 text-text-primary">FinTrack Pro</h1>
        <p className="text-center text-text-secondary mb-8">Getting Started</p>
        <Card className="bg-white/50 backdrop-blur-xl p-6 sm:p-8 space-y-8 border border-white/30 shadow-2xl">
          <div className="flex justify-between items-center">
            <div>
              <h2 className="text-2xl sm:text-3xl font-bold text-text-primary">Onboarding Survey</h2>
              <p className="text-text-secondary text-sm mt-1">Step {step} of {totalSteps}</p>
            </div>
            <div className="flex items-center">
              {[...Array(totalSteps)].map((_, i) => (
                <div 
                  key={i} 
                  className={`w-3 h-3 rounded-full mx-1 transition-all ${
                    i + 1 === step 
                      ? 'bg-accent w-6' 
                      : i + 1 < step 
                        ? 'bg-accent/70' 
                        : 'bg-white/20'
                  }`}
                />
              ))}
            </div>
          </div>
          <form onSubmit={handleSubmit} className="space-y-8">
            {renderStep()}
            <div className="flex justify-between items-center pt-4">
              <button
                type="button"
                onClick={prevStep}
                disabled={step === 1}
                className={`px-5 py-2 rounded-lg font-medium transition-all ${
                  step === 1 
                    ? 'text-text-secondary/50 cursor-not-allowed' 
                    : 'text-accent hover:text-accent/80 hover:bg-accent/10'
                }`}
              >
                Previous
              </button>
              <button
                type={step === totalSteps ? 'submit' : 'button'}
                onClick={nextStep}
                className="bg-accent hover:bg-accent/90 text-white font-medium px-6 py-2.5 rounded-lg transition-all shadow-lg hover:shadow-accent/20 hover:shadow-md"
              >
                {step === totalSteps ? 'Complete Setup' : 'Continue'}
              </button>
            </div>
          </form>
        </Card>
      </div>
    </div>
  );
};

export default Onboarding;