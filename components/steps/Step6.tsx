import React from 'react';
import type { FormData } from '../../types';
import { config } from '../../constants';
import FormTextarea from '../ui/FormTextarea';

interface Step6Props {
    data: FormData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => void;
}

const Step6: React.FC<Step6Props> = ({ data, handleChange }) => {
    return (
        <div id="step-6">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 flex items-center">
                État d'Esprit ("Mindset")
            </h2>
            <div className="space-y-6 mt-4">
                <FormTextarea label="Source principale de motivation" id="motivation_source" name="motivation_source" value={data.motivation_source} onChange={handleChange} rows={3} />
                <div>
                    <label className="font-semibold text-gray-800">Sur une échelle de 1 (Pas d'accord) à 5 (Tout à fait d'accord)</label>
                    <div className="space-y-4 mt-2">
                        {config.mindsetQuestions.map(q => (
                            <div key={q.id} className="p-3 border border-gray-200 rounded-lg bg-gray-50/50">
                                <p className="text-gray-700 mb-2">{q.text}</p>
                                <div className="flex justify-around">
                                    {[1, 2, 3, 4, 5].map(v => (
                                        <label key={v} className="flex flex-col items-center text-sm text-gray-500 cursor-pointer">
                                            <input type="radio" name={q.id} value={v.toString()} className="h-4 w-4" checked={data[q.id] === v.toString()} onChange={handleChange} data-required="true" />
                                            <span className="mt-1">{v}</span>
                                        </label>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Step6;