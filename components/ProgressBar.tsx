import React from 'react';

interface ProgressBarProps {
    currentStep: number;
    totalSteps: number;
}

const ProgressBar: React.FC<ProgressBarProps> = ({ currentStep, totalSteps }) => {
    const progress = ((currentStep + 1) / totalSteps) * 100;

    return (
        <div className="mb-8 px-2">
            <div className="flex justify-between mb-1">
                <span className="text-base font-medium text-[--primary-color]">Étape {currentStep + 1} sur {totalSteps}</span>
                <span className="text-sm font-medium text-[--primary-color]">{Math.round(progress)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2.5">
                <div className="bg-[--primary-color] h-2.5 rounded-full transition-all duration-500 ease-out" style={{ width: `${progress}%` }}></div>
            </div>
        </div>
    );
};

export default ProgressBar;