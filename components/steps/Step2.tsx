import React from 'react';
import type { FormData } from '../../types';
import { config } from '../../constants';
import FormSelect from '../ui/FormSelect';
import FormInput from '../ui/FormInput';
import FormTextarea from '../ui/FormTextarea';

interface Step2Props {
    data: FormData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

const Step2: React.FC<Step2Props> = ({ data, handleChange }) => {
    return (
        <div id="step-2">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 flex items-center">
                Profil Sportif
            </h2>
            <div className="space-y-6 mt-4">
                <div>
                    <label className="font-semibold text-gray-800">Discipline(s) principale(s)</label>
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
                        {config.disciplines.map(d => (
                            <label key={d} className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-100 cursor-pointer has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 has-[:checked]:text-orange-900 transition-all">
                                <input type="checkbox" name="cycling_discipline" value={d} className="h-4 w-4 rounded" checked={data.cycling_discipline.includes(d)} onChange={handleChange} />
                                <span className="ml-2 text-sm font-medium">{d}</span>
                            </label>
                        ))}
                    </div>
                </div>
                <FormSelect label="Niveau de pratique actuel" id="cycling_level" name="cycling_level" value={data.cycling_level} onChange={handleChange} options={config.cyclingLevels} />
                <FormInput label="Années de pratique régulière (tous sports)" id="cycling_experience_years" name="cycling_experience_years" type="number" min="0" value={data.cycling_experience_years} onChange={handleChange} />
                <FormSelect label="Volume d'entraînement hebd. moyen" id="weekly_training_volume" name="weekly_training_volume" value={data.weekly_training_volume} onChange={handleChange} options={config.trainingVolumes} />
                <div>
                     <label className="font-semibold text-gray-800">Historique de coaching</label>
                    <div className="flex items-center space-x-4 mt-2">
                         <label><input type="radio" name="coaching_history_bool" value="true" className="mr-1 h-4 w-4" checked={data.coaching_history_bool === 'true'} onChange={handleChange} /> Oui</label>
                         <label><input type="radio" name="coaching_history_bool" value="false" className="mr-1 h-4 w-4" checked={data.coaching_history_bool === 'false'} onChange={handleChange} /> Non</label>
                    </div>
                    {data.coaching_history_bool === 'true' && (
                        <FormTextarea id="coaching_history" name="coaching_history" className="mt-2" label="" value={data.coaching_history} onChange={handleChange} placeholder="Qu'avez-vous particulièrement apprécié et moins apprécié ?" />
                    )}
                </div>
            </div>
        </div>
    );
};

export default Step2;