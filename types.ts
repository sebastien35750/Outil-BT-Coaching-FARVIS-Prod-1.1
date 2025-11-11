
export interface Injury {
    type: string;
    area: string;
    status: string;
}

export interface FormData {
    first_name: string;
    last_name: string;
    email: string;
    dob: string;
    gender: 'Homme' | 'Femme' | 'Autre' | '';
    country: string;
    consent_terms: boolean;
    consent_health: boolean;
    consent_sync: boolean;
    cycling_discipline: string[];
    cycling_level: string;
    cycling_experience_years: string;
    weekly_training_volume: string;
    coaching_history_bool: 'true' | 'false';
    coaching_history: string;
    medical_conditions: string;
    height: string;
    weight: string;
    target_weight: string;
    bmi: string;
    injury_history: Injury[];
    sleep_quality: string;
    sleep_hours_avg: string;
    menstrual_regular?: 'true' | 'false';
    menstrual_cycle_days?: string;
    equipment_swim: string[];
    equipment_run: string[];
    has_powermeter: 'true' | 'false';
    powermeter_model: string;
    powermeter_type: string;
    has_hometrainer: 'true' | 'false';
    hometrainer_model: string;
    hometrainer_type: string;
    training_environment: string;
    food_diary_weekday: string;
    daily_hydration: string;
    diet_specifics: string;
    motivation_source: string;
    mindset_mastery: string;
    mindset_ego: string;
    mindset_confidence: string;
    mindset_pressure: string;
    mindset_resilience: string;
    main_goal: string;
    secondary_goals: string;
    generated_profile?: string;
}

export type ApiStatus = 'checking' | 'operational' | 'error' | 'misconfigured';

export interface DbResult {
    success: boolean;
    message?: string;
}

export interface MindsetQuestion {
    id: keyof FormData;
    text: string;
}

// Dashboard types
export interface Athlete extends FormData {
    id: string;
    registration_date?: string;
}

export interface DashboardStats {
    totalAthletes: number;
    byGender: { [key: string]: number };
    byDiscipline: { [key: string]: number };
    byLevel: { [key: string]: number };
    averageAge: number;
    averageTrainingVolume: string;
}

export interface DashboardFilters {
    search: string;
    discipline: string;
    level: string;
    gender: string;
}
