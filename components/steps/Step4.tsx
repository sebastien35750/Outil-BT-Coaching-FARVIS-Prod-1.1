import React from 'react';
import type { FormData } from '../../types';
import { config } from '../../constants';
import FormInput from '../ui/FormInput';
import FormSelect from '../ui/FormSelect';
import FormTextarea from '../ui/FormTextarea';

interface Step4Props {
    data: FormData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => void;
}

const EquipmentCheckbox: React.FC<{ name: keyof FormData, value: string, label: string, checked: boolean, onChange: (e: React.ChangeEvent<HTMLInputElement>) => void }> = ({ name, value, label, checked, onChange }) => (
    <label className="flex items-center p-3 border border-gray-200 rounded-lg hover:bg-gray-100 cursor-pointer has-[:checked]:border-orange-500 has-[:checked]:bg-orange-50 has-[:checked]:text-orange-900 transition-all">
        <input type="checkbox" name={name} value={value} className="h-4 w-4 rounded" checked={checked} onChange={onChange} />
        <span className="ml-2 text-sm font-medium">{label}</span>
    </label>
);

const ConditionalDetails: React.FC<{ modelName: keyof FormData, typeName: keyof FormData, modelValue: string, typeValue: string, typeOptions: string[], onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void }> = ({ modelName, typeName, modelValue, typeValue, typeOptions, onChange }) => (
    <div className="mt-4 p-4 rounded-lg bg-gray-50/50 border border-gray-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
             <FormInput label="Marque et Modèle" id={modelName} name={modelName} value={modelValue} onChange={onChange} />
             <FormSelect label="Type" id={typeName} name={typeName} value={typeValue} onChange={onChange} options={typeOptions} />
        </div>
    </div>
);


const Step4: React.FC<Step4Props> = ({ data, handleChange }) => {
    return (
        <div id="step-4">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 flex items-center">Équipement et Environnement</h2>
            <div className="space-y-6 mt-4">
                <div>
                    <label className="font-semibold text-gray-800">Équipement de natation</label>
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <EquipmentCheckbox name="equipment_swim" value="Wetsuit" label="Combinaison néoprène" checked={data.equipment_swim.includes('Wetsuit')} onChange={handleChange} />
                        <EquipmentCheckbox name="equipment_swim" value="Paddles" label="Plaquettes / Pull-buoy" checked={data.equipment_swim.includes('Paddles')} onChange={handleChange} />
                        <EquipmentCheckbox name="equipment_swim" value="GPSWatch" label="Montre GPS (eau libre)" checked={data.equipment_swim.includes('GPSWatch')} onChange={handleChange} />
                    </div>
                </div>
                <div>
                    <label className="font-semibold text-gray-800">Équipement de course à pied</label>
                    <div className="mt-2 grid grid-cols-2 sm:grid-cols-3 gap-4">
                        <EquipmentCheckbox name="equipment_run" value="GPSWatch" label="Montre GPS" checked={data.equipment_run.includes('GPSWatch')} onChange={handleChange} />
                        <EquipmentCheckbox name="equipment_run" value="HRM" label="Ceinture cardio" checked={data.equipment_run.includes('HRM')} onChange={handleChange} />
                        <EquipmentCheckbox name="equipment_run" value="CarbonShoes" label="Chaussures plaque carbone" checked={data.equipment_run.includes('CarbonShoes')} onChange={handleChange} />
                    </div>
                </div>
                
                <div className="pt-6 border-t border-gray-200">
                    <label className="font-semibold text-gray-800">Capteur de puissance (vélo)</label>
                     <div className="flex items-center space-x-4 mt-2">
                         <label><input type="radio" name="has_powermeter" value="true" className="mr-1 h-4 w-4" checked={data.has_powermeter === 'true'} onChange={handleChange}/> Oui</label>
                         <label><input type="radio" name="has_powermeter" value="false" className="mr-1 h-4 w-4" checked={data.has_powermeter === 'false'} onChange={handleChange} /> Non</label>
                    </div>
                    {data.has_powermeter === 'true' && <ConditionalDetails modelName="powermeter_model" typeName="powermeter_type" modelValue={data.powermeter_model} typeValue={data.powermeter_type} typeOptions={config.powermeterTypes} onChange={handleChange} />}
                </div>

                 <div>
                    <label className="font-semibold text-gray-800">Home trainer</label>
                     <div className="flex items-center space-x-4 mt-2">
                         <label><input type="radio" name="has_hometrainer" value="true" className="mr-1 h-4 w-4" checked={data.has_hometrainer === 'true'} onChange={handleChange} /> Oui</label>
                         <label><input type="radio" name="has_hometrainer" value="false" className="mr-1 h-4 w-4" checked={data.has_hometrainer === 'false'} onChange={handleChange} /> Non</label>
                    </div>
                    {data.has_hometrainer === 'true' && <ConditionalDetails modelName="hometrainer_model" typeName="hometrainer_type" modelValue={data.hometrainer_model} typeValue={data.hometrainer_type} typeOptions={config.hometrainerTypes} onChange={handleChange} />}
                </div>

                <FormTextarea label="Terrains d'entraînement principaux" id="training_environment" name="training_environment" value={data.training_environment} onChange={handleChange} rows={3} placeholder="Ex: parcours plats, routes vallonnées, sentiers techniques..." />
            </div>
        </div>
    );
};

export default Step4;