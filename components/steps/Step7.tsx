import React from 'react';
import type { FormData } from '../../types';
import FormTextarea from '../ui/FormTextarea';

interface Step7Props {
    data: FormData;
    handleChange: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}

const Step7: React.FC<Step7Props> = ({ data, handleChange }) => {
    return (
        <div id="step-7">
             <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 flex items-center">
                 Vos Objectifs
             </h2>
             <div className="space-y-6 mt-4">
                <FormTextarea label="Objectif principal (SMART)" id="main_goal" name="main_goal" value={data.main_goal} onChange={handleChange} rows={3} placeholder="Décrivez votre objectif Spécifique, Mesurable, Atteignable, Réaliste et Temporellement défini." data-required="true" />
                <FormTextarea label="Objectifs secondaires" id="secondary_goals" name="secondary_goals" value={data.secondary_goals} onChange={handleChange} rows={4} placeholder="Ex: Augmenter ma FTP, améliorer ma technique en natation..." />
             </div>
        </div>
    );
};

export default Step7;