import React from 'react';
import type { Athlete } from '../../types';
import { calculateAge } from '../../services/dashboardService';

interface Props {
    athlete: Athlete;
    onBack: () => void;
}

const AthleteDetail: React.FC<Props> = ({ athlete, onBack }) => {
    const age = calculateAge(athlete.dob);
    const bmi = parseFloat(athlete.bmi) || 0;

    const InfoSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
        <div className="bg-white rounded-lg shadow p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4 border-b pb-2">{title}</h3>
            {children}
        </div>
    );

    const InfoRow: React.FC<{ label: string; value: string | number | React.ReactNode }> = ({ label, value }) => (
        <div className="flex justify-between py-2 border-b border-gray-100 last:border-0">
            <span className="text-sm font-medium text-gray-600">{label}</span>
            <span className="text-sm text-gray-900">{value}</span>
        </div>
    );

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* En-tête */}
                <div className="mb-6">
                    <button
                        onClick={onBack}
                        className="flex items-center text-blue-600 hover:text-blue-800 transition-colors mb-4"
                    >
                        <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                        </svg>
                        Retour à la liste
                    </button>

                    <div className="bg-white rounded-lg shadow p-6">
                        <div className="flex items-center">
                            <div className="flex-shrink-0 h-20 w-20">
                                <div className="h-20 w-20 rounded-full bg-blue-500 flex items-center justify-center text-white text-2xl font-semibold">
                                    {athlete.first_name.charAt(0)}{athlete.last_name.charAt(0)}
                                </div>
                            </div>
                            <div className="ml-6">
                                <h1 className="text-3xl font-bold text-gray-900">
                                    {athlete.first_name} {athlete.last_name}
                                </h1>
                                <p className="text-gray-600 mt-1">{athlete.email}</p>
                                <div className="flex gap-2 mt-2">
                                    <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
                                        {age} ans
                                    </span>
                                    <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-green-100 text-green-800">
                                        {athlete.gender}
                                    </span>
                                    <span className="inline-flex items-center px-3 py-0.5 rounded-full text-sm font-medium bg-purple-100 text-purple-800">
                                        {athlete.cycling_level}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Informations générales */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <InfoSection title="Informations personnelles">
                        <InfoRow label="Date de naissance" value={new Date(athlete.dob).toLocaleDateString('fr-FR')} />
                        <InfoRow label="Pays" value={athlete.country} />
                        <InfoRow label="Email" value={athlete.email} />
                        {athlete.registration_date && (
                            <InfoRow label="Date d'inscription" value={new Date(athlete.registration_date).toLocaleDateString('fr-FR')} />
                        )}
                    </InfoSection>

                    <InfoSection title="Données physiques">
                        <InfoRow label="Taille" value={`${athlete.height} cm`} />
                        <InfoRow label="Poids actuel" value={`${athlete.weight} kg`} />
                        <InfoRow label="Poids cible" value={`${athlete.target_weight} kg`} />
                        <InfoRow
                            label="IMC"
                            value={
                                <span className={
                                    bmi < 18.5 ? 'text-yellow-600' :
                                    bmi < 25 ? 'text-green-600' :
                                    bmi < 30 ? 'text-orange-600' :
                                    'text-red-600'
                                }>
                                    {bmi.toFixed(1)}
                                </span>
                            }
                        />
                    </InfoSection>
                </div>

                {/* Sport et entraînement */}
                <InfoSection title="Pratique sportive">
                    <InfoRow label="Disciplines" value={athlete.cycling_discipline.join(', ')} />
                    <InfoRow label="Niveau" value={athlete.cycling_level} />
                    <InfoRow label="Années d'expérience" value={`${athlete.cycling_experience_years} ans`} />
                    <InfoRow label="Volume hebdomadaire" value={athlete.weekly_training_volume} />
                    <InfoRow label="Environnement d'entraînement" value={athlete.training_environment} />
                    <InfoRow
                        label="Historique de coaching"
                        value={athlete.coaching_history_bool === 'true' ? athlete.coaching_history : 'Aucun'}
                    />
                </InfoSection>

                {/* Équipements */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <InfoSection title="Équipement - Natation">
                        {athlete.equipment_swim.length > 0 ? (
                            <ul className="list-disc list-inside text-sm text-gray-900">
                                {athlete.equipment_swim.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-gray-500">Aucun équipement renseigné</p>
                        )}
                    </InfoSection>

                    <InfoSection title="Équipement - Course à pied">
                        {athlete.equipment_run.length > 0 ? (
                            <ul className="list-disc list-inside text-sm text-gray-900">
                                {athlete.equipment_run.map((item, index) => (
                                    <li key={index}>{item}</li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-sm text-gray-500">Aucun équipement renseigné</p>
                        )}
                    </InfoSection>
                </div>

                {/* Équipement vélo */}
                <InfoSection title="Équipement - Cyclisme">
                    <InfoRow
                        label="Capteur de puissance"
                        value={athlete.has_powermeter === 'true' ?
                            `Oui - ${athlete.powermeter_model} (${athlete.powermeter_type})` :
                            'Non'
                        }
                    />
                    <InfoRow
                        label="Home trainer"
                        value={athlete.has_hometrainer === 'true' ?
                            `Oui - ${athlete.hometrainer_model} (${athlete.hometrainer_type})` :
                            'Non'
                        }
                    />
                </InfoSection>

                {/* Santé et récupération */}
                <InfoSection title="Santé et récupération">
                    <InfoRow label="Conditions médicales" value={athlete.medical_conditions || 'Aucune'} />
                    <InfoRow label="Qualité du sommeil" value={athlete.sleep_quality} />
                    <InfoRow label="Heures de sommeil moyennes" value={`${athlete.sleep_hours_avg}h`} />
                    {athlete.gender === 'Femme' && (
                        <>
                            <InfoRow
                                label="Cycle menstruel régulier"
                                value={athlete.menstrual_regular === 'true' ? 'Oui' : 'Non'}
                            />
                            {athlete.menstrual_cycle_days && (
                                <InfoRow label="Durée du cycle" value={`${athlete.menstrual_cycle_days} jours`} />
                            )}
                        </>
                    )}
                </InfoSection>

                {/* Historique des blessures */}
                {athlete.injury_history.length > 0 && (
                    <InfoSection title="Historique des blessures">
                        <div className="space-y-3">
                            {athlete.injury_history.map((injury, index) => (
                                <div key={index} className="bg-gray-50 p-3 rounded-lg">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-medium text-gray-900">{injury.type}</p>
                                            <p className="text-sm text-gray-600">{injury.area}</p>
                                        </div>
                                        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium ${
                                            injury.status === 'Guérie' ? 'bg-green-100 text-green-800' :
                                            injury.status === 'Gêne résiduelle' ? 'bg-yellow-100 text-yellow-800' :
                                            'bg-red-100 text-red-800'
                                        }`}>
                                            {injury.status}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </InfoSection>
                )}

                {/* Nutrition */}
                <InfoSection title="Nutrition et hydratation">
                    <InfoRow label="Régime alimentaire" value={athlete.diet_specifics} />
                    <InfoRow label="Hydratation quotidienne" value={athlete.daily_hydration} />
                    {athlete.food_diary_weekday && (
                        <div className="mt-3">
                            <p className="text-sm font-medium text-gray-600 mb-2">Journal alimentaire type :</p>
                            <p className="text-sm text-gray-900 whitespace-pre-wrap bg-gray-50 p-3 rounded-lg">
                                {athlete.food_diary_weekday}
                            </p>
                        </div>
                    )}
                </InfoSection>

                {/* Mental et motivation */}
                <InfoSection title="Mental et motivation">
                    <InfoRow label="Source de motivation" value={athlete.motivation_source} />
                    <div className="mt-4 space-y-3">
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium text-gray-600">Amélioration continue</span>
                                <span className="text-sm font-semibold text-blue-600">{athlete.mindset_mastery}/5</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{ width: `${(parseInt(athlete.mindset_mastery) / 5) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium text-gray-600">Esprit de compétition</span>
                                <span className="text-sm font-semibold text-blue-600">{athlete.mindset_ego}/5</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{ width: `${(parseInt(athlete.mindset_ego) / 5) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium text-gray-600">Confiance en soi</span>
                                <span className="text-sm font-semibold text-blue-600">{athlete.mindset_confidence}/5</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{ width: `${(parseInt(athlete.mindset_confidence) / 5) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium text-gray-600">Performance sous pression</span>
                                <span className="text-sm font-semibold text-blue-600">{athlete.mindset_pressure}/5</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{ width: `${(parseInt(athlete.mindset_pressure) / 5) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                        <div>
                            <div className="flex justify-between items-center mb-1">
                                <span className="text-sm font-medium text-gray-600">Résilience</span>
                                <span className="text-sm font-semibold text-blue-600">{athlete.mindset_resilience}/5</span>
                            </div>
                            <div className="w-full bg-gray-200 rounded-full h-2">
                                <div
                                    className="bg-blue-600 h-2 rounded-full"
                                    style={{ width: `${(parseInt(athlete.mindset_resilience) / 5) * 100}%` }}
                                ></div>
                            </div>
                        </div>
                    </div>
                </InfoSection>

                {/* Objectifs */}
                <InfoSection title="Objectifs">
                    <div className="space-y-3">
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Objectif principal</p>
                            <p className="text-sm text-gray-900 bg-blue-50 p-3 rounded-lg">{athlete.main_goal}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-gray-600 mb-1">Objectifs secondaires</p>
                            <p className="text-sm text-gray-900 bg-gray-50 p-3 rounded-lg">{athlete.secondary_goals}</p>
                        </div>
                    </div>
                </InfoSection>

                {/* Profil généré */}
                {athlete.generated_profile && (
                    <InfoSection title="Profil synthétique (IA)">
                        <p className="text-sm text-gray-900 whitespace-pre-wrap leading-relaxed">
                            {athlete.generated_profile}
                        </p>
                    </InfoSection>
                )}
            </div>
        </div>
    );
};

export default AthleteDetail;
