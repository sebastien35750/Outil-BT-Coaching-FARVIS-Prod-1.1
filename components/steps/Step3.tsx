import React, { useEffect, useMemo } from 'react';
import type { FormData, Injury } from '../../types';
import { config } from '../../constants';
import FormInput from '../ui/FormInput';
import FormTextarea from '../ui/FormTextarea';
import FormSelect from '../ui/FormSelect';
import Button from '../ui/Button';

interface Step3Props {
    data: FormData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
    updateFormData: (field: keyof FormData, value: any) => void;
}

const InjuryItem: React.FC<{ injury: Injury, index: number, onUpdate: (index: number, field: keyof Injury, value: string) => void, onRemove: (index: number) => void }> = ({ injury, index, onUpdate, onRemove }) => {
    return (
        <div className="p-4 border border-gray-200 rounded-lg grid grid-cols-1 md:grid-cols-4 gap-4 items-end bg-gray-50/50">
            <div>
                <label className="text-sm font-medium text-gray-500">Type</label>
                <input type="text" value={injury.type} onChange={(e) => onUpdate(index, 'type', e.target.value)} className="form-input text-sm mt-1 w-full rounded-md border-gray-300 bg-white" placeholder="Ex: tendinite" />
            </div>
            <div>
                <label className="text-sm font-medium text-gray-500">Zone</label>
                <input type="text" value={injury.area} onChange={(e) => onUpdate(index, 'area', e.target.value)} className="form-input text-sm mt-1 w-full rounded-md border-gray-300 bg-white" placeholder="Ex: genou droit" />
            </div>
            <div>
                 <label className="text-sm font-medium text-gray-500">Statut</label>
                <select value={injury.status} onChange={(e) => onUpdate(index, 'status', e.target.value)} className="form-select text-sm mt-1 w-full rounded-md border-gray-300 bg-white">
                    {config.injuryStatuses.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
            </div>
            <button type="button" onClick={() => onRemove(index)} className="bg-red-100 text-red-700 hover:bg-red-200 text-sm py-2 px-3 rounded-lg w-full md:w-auto">Retirer</button>
        </div>
    );
};

const Step3: React.FC<Step3Props> = ({ data, handleChange, updateFormData }) => {

    const bmiResult = useMemo(() => {
        const weight = parseFloat(data.weight);
        const heightCm = parseFloat(data.height);
        if (weight > 0 && heightCm > 0) {
            const bmi = weight / ((heightCm / 100) ** 2);
            const bmiFormatted = bmi.toFixed(1);
            if (bmi < 18.5) return { text: `${bmiFormatted} - Insuffisance pondérale`, color: 'text-blue-600' };
            if (bmi < 25) return { text: `${bmiFormatted} - Corpulence normale`, color: 'text-green-600' };
            if (bmi < 30) return { text: `${bmiFormatted} - Surpoids`, color: 'text-yellow-600' };
            return { text: `${bmiFormatted} - Obésité`, color: 'text-red-600' };
        }
        return { text: 'Entrez taille et poids', color: 'text-gray-500' };
    }, [data.weight, data.height]);

    useEffect(() => {
        updateFormData('bmi', bmiResult.text);
    }, [bmiResult, updateFormData]);

    const addInjury = () => {
        updateFormData('injury_history', [...data.injury_history, { type: '', area: '', status: 'Guérie' }]);
    };
    
    const updateInjury = (index: number, field: keyof Injury, value: string) => {
        const newInjuries = [...data.injury_history];
        newInjuries[index] = { ...newInjuries[index], [field]: value };
        updateFormData('injury_history', newInjuries);
    };

    const removeInjury = (index: number) => {
        const newInjuries = data.injury_history.filter((_, i) => i !== index);
        updateFormData('injury_history', newInjuries);
    };

    return (
        <div id="step-3">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 flex items-center">Bilan de Santé et Bien-être</h2>
            <div className="space-y-6 mt-4">
                <FormTextarea label="Conditions médicales ou allergies" id="medical_conditions" name="medical_conditions" value={data.medical_conditions} onChange={handleChange} rows={3} placeholder="Ex: asthme, diabète..." />

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-6 border-t border-gray-200 mt-6">
                    <FormInput label="Taille (cm)" id="height" name="height" type="number" value={data.height} onChange={handleChange} required />
                    <FormInput label="Poids actuel (kg)" id="weight" name="weight" type="number" step="0.1" value={data.weight} onChange={handleChange} required />
                    <FormInput label="Poids de forme souhaité (kg)" id="target_weight" name="target_weight" type="number" step="0.1" value={data.target_weight} onChange={handleChange} />
                    <div>
                        <label className="font-semibold text-gray-800">Indice de Masse corporelle (IMC)</label>
                        <div className={`mt-1 p-3 h-[50px] flex items-center bg-gray-100 rounded-lg font-bold ${bmiResult.color}`}>{bmiResult.text}</div>
                    </div>
                </div>
                
                <div>
                    <label className="font-semibold text-gray-800">Historique des blessures</label>
                    <div className="mt-2 space-y-3">
                        {data.injury_history.map((injury, index) => <InjuryItem key={index} index={index} injury={injury} onUpdate={updateInjury} onRemove={removeInjury} />)}
                    </div>
                    <Button type="button" variant="secondary" className="mt-2 text-sm" onClick={addInjury}>+ Ajouter une blessure</Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <FormSelect label="Qualité générale du sommeil" id="sleep_quality" name="sleep_quality" value={data.sleep_quality} onChange={handleChange} options={config.sleepQualities} />
                    <FormInput label="Heures de sommeil / nuit" id="sleep_hours_avg" name="sleep_hours_avg" type="number" step="0.5" min="0" value={data.sleep_hours_avg} onChange={handleChange} />
                </div>
                
                {data.gender === 'Femme' && (
                    <div id="menstrual-section" className="p-4 rounded-lg bg-pink-50 border border-pink-200 mt-6">
                        <h3 className="text-lg font-bold text-[--accent-color] mb-3">Suivi du Cycle Menstruel</h3>
                        <p className="text-sm text-gray-600 mb-4">Ces informations optionnelles peuvent aider à optimiser votre entraînement.</p>
                        <div className="space-y-4">
                           <div>
                               <label className="font-semibold text-gray-800">Avez-vous un cycle régulier ?</label>
                               <div className="flex items-center space-x-4 mt-2">
                                   <label><input type="radio" name="menstrual_regular" value="true" className="mr-1 h-4 w-4" checked={data.menstrual_regular === 'true'} onChange={handleChange} /> Oui</label>
                                   <label><input type="radio" name="menstrual_regular" value="false" className="mr-1 h-4 w-4" checked={data.menstrual_regular === 'false'} onChange={handleChange} /> Non</label>
                               </div>
                           </div>
                           <FormInput label="Durée moyenne du cycle (jours)" name="menstrual_cycle_days" type="number" value={data.menstrual_cycle_days || ''} onChange={handleChange} />
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Step3;