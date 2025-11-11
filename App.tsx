import React, { useState, useEffect, useCallback } from 'react';
import type { FormData, ApiStatus, DbResult } from './types';
import { TOTAL_FORM_STEPS, initialFormData } from './constants';
import { generateSyntheticProfile } from './services/geminiService';
import { sendToGoogleSheets } from './services/googleSheetsService';
import { checkApiStatus as checkGeminiApiStatus } from './services/apiStatusService';
import Header from './components/Header';
import ProgressBar from './components/ProgressBar';
import Navigation from './components/Navigation';
import Step1 from './components/steps/Step1';
import Step2 from './components/steps/Step2';
import Step3 from './components/steps/Step3';
import Step4 from './components/steps/Step4';
import Step5 from './components/steps/Step5';
import Step6 from './components/steps/Step6';
import Step7 from './components/steps/Step7';
import Summary from './components/Summary';
import LandingPage from './components/LandingPage';
import Dashboard from './components/dashboard/Dashboard';

type AppView = 'landing' | 'form' | 'dashboard';

const App: React.FC = () => {
    const [currentView, setCurrentView] = useState<AppView>('landing');
    const [currentStep, setCurrentStep] = useState(0);
    const [formData, setFormData] = useState<FormData>(initialFormData);
    const [apiStatus, setApiStatus] = useState<ApiStatus>('checking');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [dbResult, setDbResult] = useState<DbResult | null>(null);
    const [validationError, setValidationError] = useState<string | null>(null);

    useEffect(() => {
        checkGeminiApiStatus().then(setApiStatus);
    }, []);

    const handleStartForm = () => {
        setCurrentView('form');
        setCurrentStep(0);
        setFormData(initialFormData);
        setDbResult(null);
        setValidationError(null);
        window.scrollTo(0, 0);
    };

    const handleGoToDashboard = () => {
        setCurrentView('dashboard');
        window.scrollTo(0, 0);
    };

    const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value, type } = e.target;
        
        if (type === 'checkbox') {
            const { checked } = e.target as HTMLInputElement;
            setFormData(prev => {
                const currentValues = prev[name as keyof FormData];
                if (Array.isArray(currentValues)) {
                    if (checked) {
                        return { ...prev, [name]: [...currentValues, value] };
                    } else {
                        return { ...prev, [name]: currentValues.filter(item => item !== value) };
                    }
                }
                return { ...prev, [name]: checked };
            });
        } else {
            setFormData(prev => ({ ...prev, [name]: value }));
        }
    }, []);

    const updateFormData = useCallback((field: keyof FormData, value: any) => {
        setFormData(prev => ({ ...prev, [field]: value }));
    }, []);

    const validateStep = () => {
        const stepElement = document.getElementById(`step-${currentStep + 1}`);
        if (!stepElement) return true;

        const inputs = stepElement.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('[data-required="true"]');
        for (const input of inputs) {
            if (input.type === 'checkbox') {
                if (!(input as HTMLInputElement).checked) return false;
            } else if (input.value.trim() === '') {
                return false;
            }
        }
        return true;
    };

    const handleNext = () => {
        if (validateStep()) {
            setValidationError(null);
            if (currentStep < TOTAL_FORM_STEPS) {
                setCurrentStep(prev => prev + 1);
                window.scrollTo(0, 0);
            }
        } else {
            setValidationError('Veuillez remplir tous les champs obligatoires avant de continuer.');
        }
    };

    const handlePrev = () => {
        setValidationError(null);
        if (currentStep > 0) {
            setCurrentStep(prev => prev - 1);
            window.scrollTo(0, 0);
        }
    };

    const handleSubmit = async () => {
        if (!validateStep()) {
             setValidationError('Veuillez remplir tous les champs obligatoires avant de continuer.');
            return;
        }
        setIsSubmitting(true);
        setValidationError(null);

        try {
            const profileText = await generateSyntheticProfile(formData);
            const finalData = { ...formData, generated_profile: profileText };
            setFormData(finalData);

            const result = await sendToGoogleSheets(finalData);
            setDbResult(result);
            
            setCurrentStep(TOTAL_FORM_STEPS); // Go to summary
        } catch (error) {
            console.error("Submission failed:", error);
            setValidationError("Une erreur est survenue lors de la soumission. Veuillez réessayer.");
            const errorResult: DbResult = { success: false, message: (error as Error).message };
            setDbResult(errorResult);
        } finally {
            setIsSubmitting(false);
            window.scrollTo(0, 0);
        }
    };

    const renderStep = () => {
        const props = { data: formData, handleChange, updateFormData };
        switch (currentStep) {
            case 0: return <Step1 {...props} />;
            case 1: return <Step2 {...props} />;
            case 2: return <Step3 {...props} />;
            case 3: return <Step4 {...props} />;
            case 4: return <Step5 {...props} />;
            case 5: return <Step6 {...props} />;
            case 6: return <Step7 {...props} />;
            case TOTAL_FORM_STEPS: return <Summary data={formData} dbStatus={dbResult} />;
            default: return null;
        }
    };

    if (currentView === 'landing') {
        return <LandingPage onStart={handleStartForm} onGoToDashboard={handleGoToDashboard} />;
    }

    if (currentView === 'dashboard') {
        return <Dashboard onNavigateToForm={handleStartForm} />;
    }

    const isSummaryStep = currentStep === TOTAL_FORM_STEPS;

    return (
        <div className="min-h-screen">
            <div className="max-w-4xl mx-auto my-8">
                <div className="bg-white rounded-xl shadow-2xl overflow-hidden">
                    <Header apiStatus={apiStatus} />
                    <div className="p-6 sm:p-8">
                        {!isSummaryStep && <ProgressBar currentStep={currentStep} totalSteps={TOTAL_FORM_STEPS} />}
                        
                        <form id="onboardingForm" onSubmit={(e) => e.preventDefault()}>
                            {renderStep()}
                        </form>

                        {validationError && (
                            <div className="text-center text-red-600 mt-4 font-semibold">
                                {validationError}
                            </div>
                        )}
                        
                        {!isSummaryStep && (
                            <Navigation
                                currentStep={currentStep}
                                totalSteps={TOTAL_FORM_STEPS}
                                onPrev={handlePrev}
                                onNext={handleNext}
                                onSubmit={handleSubmit}
                                isSubmitting={isSubmitting}
                            />
                        )}
                    </div>
                </div>
            </div>
             <footer className="text-center py-8">
                <div className="flex justify-center items-center space-x-2">
                    <span className="text-sm text-gray-500">2025 - Site Design par Sébastien DONVAL BSP<sup>&reg;</sup></span>
                    <img src="https://i.imgur.com/lOBtyig.png" alt="Logo BSP" className="h-6" />
                </div>
            </footer>
        </div>
    );
};

export default App;