import React from 'react';
import Button from './ui/Button';

interface NavigationProps {
    currentStep: number;
    totalSteps: number;
    onPrev: () => void;
    onNext: () => void;
    onSubmit: () => void;
    isSubmitting: boolean;
}

const Navigation: React.FC<NavigationProps> = ({ currentStep, totalSteps, onPrev, onNext, onSubmit, isSubmitting }) => {
    const isFirstStep = currentStep === 0;
    const isLastFormStep = currentStep === totalSteps - 1;

    return (
        <div className="mt-10 flex justify-between border-t border-gray-200 pt-6">
            {!isFirstStep && (
                <Button type="button" variant="secondary" onClick={onPrev}>
                    Précédent
                </Button>
            )}
            
            {isLastFormStep ? (
                 <Button type="submit" variant="primary" onClick={onSubmit} isLoading={isSubmitting} className="ml-auto">
                    Soumettre et Créer mon Profil
                 </Button>
            ) : (
                <Button type="button" variant="primary" onClick={onNext} className="ml-auto">
                    Suivant
                </Button>
            )}
        </div>
    );
};

export default Navigation;