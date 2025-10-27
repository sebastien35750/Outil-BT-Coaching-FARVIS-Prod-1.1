import type { FormData, MindsetQuestion } from './types';

export const TOTAL_FORM_STEPS = 7;

// WARNING: Storing API keys in source code is not recommended for production environments.
// It is highly recommended to use environment variables for better security.
export const GEMINI_API_KEY = "AIzaSyArbnnROcANO5J7fG5jBYSuF1PZOM89HsE";

export const GOOGLE_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbykvcUvZpJ5Dat3_h6yXtHXlO0rbFui6zrR4xTUJUF1m20U_1FixxgECrN8IpiB8XY/exec";

export const initialFormData: FormData = {
    first_name: '',
    last_name: '',
    email: '',
    dob: '',
    gender: '',
    country: '',
    consent_terms: false,
    consent_health: false,
    consent_sync: false,
    cycling_discipline: [],
    cycling_level: '',
    cycling_experience_years: '',
    weekly_training_volume: '',
    coaching_history_bool: 'false',
    coaching_history: '',
    medical_conditions: '',
    height: '',
    weight: '',
    target_weight: '',
    bmi: '',
    injury_history: [],
    sleep_quality: '',
    sleep_hours_avg: '',
    equipment_swim: [],
    equipment_run: [],
    has_powermeter: 'false',
    powermeter_model: '',
    powermeter_type: 'Pédales',
    has_hometrainer: 'false',
    hometrainer_model: '',
    hometrainer_type: 'Connecté/Smart',
    training_environment: '',
    food_diary_weekday: '',
    daily_hydration: '',
    diet_specifics: '',
    motivation_source: '',
    mindset_mastery: '',
    mindset_ego: '',
    mindset_confidence: '',
    mindset_pressure: '',
    mindset_resilience: '',
    main_goal: '',
    secondary_goals: '',
};

export const config = {
    disciplines: ['Triathlon (Courte Distance)', 'Triathlon (Longue Distance)', 'Cross Triathlon', 'Cyclisme (Route)', 'Cyclisme (VTT/Gravel)', 'Course à pied (Trail)', 'Course à pied (Route)'],
    cyclingLevels: ['Débutant (découverte)', 'Loisir / Finisher', 'Compétiteur Groupes d\'Âge', 'Élite / Haut niveau'],
    trainingVolumes: ['Moins de 5 heures', '5 à 8 heures', '8 à 12 heures', '12 à 16 heures', 'Plus de 16 heures'],
    sleepQualities: ['Très bonne', 'Bonne', 'Moyenne', 'Mauvaise', 'Très mauvaise'],
    dietSpecifics: ['Omnivore', 'Végétarien', 'Végétalien/Vegan', 'Flexitarien', 'Sans gluten', 'Autre'],
    mindsetQuestions: [
        { id: 'mindset_mastery', text: 'Il est important pour moi de sans cesse m\'améliorer.' },
        { id: 'mindset_ego', text: 'Il est important pour moi d\'être meilleur(e) que les autres.' },
        { id: 'mindset_confidence', text: 'Je suis un(e) athlète confiant(e) et sûr(e) de moi.' },
        { id: 'mindset_pressure', text: 'Je donne le meilleur de moi-même lorsque la pression est élevée.' },
        { id: 'mindset_resilience', text: 'Je rebondis rapidement après un échec ou une erreur.' }
    ] as MindsetQuestion[],
    powermeterTypes: ['Pédales', 'Pédalier', 'Moyeu', 'Autre'],
    hometrainerTypes: ['Connecté/Smart', 'Rouleaux', 'Classique'],
    injuryStatuses: ['Guérie', 'Gêne résiduelle', 'En cours de traitement'],
};