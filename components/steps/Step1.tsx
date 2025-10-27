import React from 'react';
import type { FormData } from '../../types';
import FormInput from '../ui/FormInput';
import FormSelect from '../ui/FormSelect';

interface Step1Props {
    data: FormData;
    handleChange: (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => void;
}

const Step1: React.FC<Step1Props> = ({ data, handleChange }) => {
    return (
        <div id="step-1">
            <h2 className="text-xl font-bold text-gray-900 mb-4 border-b border-gray-200 pb-2 flex items-center">
                Informations Générales
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
                <FormInput label="Prénom" id="first_name" name="first_name" value={data.first_name} onChange={handleChange} required />
                <FormInput label="Nom" id="last_name" name="last_name" value={data.last_name} onChange={handleChange} required />
                <FormInput label="Adresse e-mail" id="email" name="email" type="email" value={data.email} onChange={handleChange} required />
                <FormInput label="Date de Naissance" id="dob" name="dob" type="date" value={data.dob} onChange={handleChange} required />
                <FormSelect label="Sexe" id="gender" name="gender" value={data.gender} onChange={handleChange} options={['Homme', 'Femme', 'Autre']} />
                <FormInput label="Pays de résidence" id="country" name="country" value={data.country} onChange={handleChange} />
            </div>

            <div className="mt-8">
                <h3 className="text-lg font-bold text-gray-900 mb-4">Consentements</h3>
                <div className="space-y-4">
                    <label className="flex items-start p-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition">
                        <input type="checkbox" id="consent_terms" name="consent_terms" className="mt-1 h-5 w-5 focus:ring-orange-500 rounded" checked={data.consent_terms} onChange={handleChange} data-required="true" />
                        <span className="ml-3 text-gray-600">J'ai lu et j'accepte les <a href="#" className="text-orange-600 underline">Conditions Générales</a> et la <a href="#" className="text-orange-600 underline">Politique de Confidentialité</a>.</span>
                    </label>
                    <label className="flex items-start p-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition">
                        <input type="checkbox" id="consent_health" name="consent_health" className="mt-1 h-5 w-5 focus:ring-orange-500 rounded" checked={data.consent_health} onChange={handleChange} data-required="true" />
                         <span className="ml-3 text-gray-600">Je consens au traitement de mes données de santé dans le but du suivi sportif.</span>
                    </label>
                     <label className="flex items-start p-3 rounded-lg border border-gray-200 hover:bg-gray-100 transition">
                        <input type="checkbox" id="consent_sync" name="consent_sync" className="mt-1 h-5 w-5 focus:ring-orange-500 rounded" checked={data.consent_sync} onChange={handleChange} />
                         <span className="ml-3 text-gray-600">Je consens à la synchronisation automatique de mes activités (Strava, Garmin...).</span>
                    </label>
                </div>
            </div>
        </div>
    );
};

export default Step1;