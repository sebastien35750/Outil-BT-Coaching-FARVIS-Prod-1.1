import React from 'react';
import type { FormData } from '../../types';
import { config } from '../../constants';
import FormTextarea from '../ui/FormTextarea';
import FormInput from '../ui/FormInput';
import FormSelect from '../ui/FormSelect';

interface Step5Props {
    data: FormData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

const Step5: React.FC<Step5Props> = ({ data, handleChange }) => {
    return (
        <div id="step-5">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 flex items-center">
                Habitudes Nutritionnelles
            </h2>
            <div className="space-y-6 mt-4">
                <FormTextarea label="Journée alimentaire type en semaine" id="food_diary_weekday" name="food_diary_weekday" value={data.food_diary_weekday} onChange={handleChange} rows={4} placeholder="Petit-déjeuner, déjeuner, dîner, collations..." />
                <FormInput label="Hydratation par jour (litres)" id="daily_hydration" name="daily_hydration" type="number" step="0.25" min="0" value={data.daily_hydration} onChange={handleChange} />
                <FormSelect label="Régime alimentaire spécifique" id="diet_specifics" name="diet_specifics" value={data.diet_specifics} onChange={handleChange} options={config.dietSpecifics} />
            </div>
        </div>
    );
};

export default Step5;