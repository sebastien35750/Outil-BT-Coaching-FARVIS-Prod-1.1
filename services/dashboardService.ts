
import type { Athlete } from '../types';
import { GOOGLE_SCRIPT_URL } from '../constants';

export async function fetchAthletes(): Promise<Athlete[]> {
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("METTRE_VOTRE_NOUVELLE_URL_DE_SCRIPT_ICI")) {
        console.warn("L'URL du script Google n'est pas configurée. Retour de données mockées.");
        return getMockAthletes();
    }

    try {
        const url = `${GOOGLE_SCRIPT_URL}?action=getAthletes`;
        const response = await fetch(url, {
            method: 'GET',
        });

        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        const data = await response.json();
        return data.athletes || [];
    } catch (error) {
        console.error("Erreur lors de la récupération des athlètes:", error);
        // Retourner des données mockées en cas d'erreur
        return getMockAthletes();
    }
}

export async function fetchAthleteById(id: string): Promise<Athlete | null> {
    const athletes = await fetchAthletes();
    return athletes.find(athlete => athlete.id === id) || null;
}

// Données mockées pour le développement et les tests
function getMockAthletes(): Athlete[] {
    return [
        {
            id: '1',
            first_name: 'Jean',
            last_name: 'Dupont',
            email: 'jean.dupont@example.com',
            dob: '1990-05-15',
            gender: 'Homme',
            country: 'France',
            consent_terms: true,
            consent_health: true,
            consent_sync: true,
            cycling_discipline: ['Triathlon (Longue Distance)', 'Cyclisme (Route)'],
            cycling_level: 'Compétiteur Groupes d\'Âge',
            cycling_experience_years: '5',
            weekly_training_volume: '12 à 16 heures',
            coaching_history_bool: 'true',
            coaching_history: 'Coach privé pendant 2 ans',
            medical_conditions: 'Aucune',
            height: '180',
            weight: '75',
            target_weight: '72',
            bmi: '23.1',
            injury_history: [
                { type: 'Tendinite', area: 'Genou droit', status: 'Guérie' }
            ],
            sleep_quality: 'Bonne',
            sleep_hours_avg: '7',
            equipment_swim: ['Combinaison néoprène', 'Plaquettes'],
            equipment_run: ['Chaussures route', 'Montre GPS'],
            has_powermeter: 'true',
            powermeter_model: 'Garmin Vector 3',
            powermeter_type: 'Pédales',
            has_hometrainer: 'true',
            hometrainer_model: 'Wahoo KICKR',
            hometrainer_type: 'Connecté/Smart',
            training_environment: 'Urbain avec accès à piscine',
            food_diary_weekday: 'Petit-déj: Flocons d\'avoine...',
            daily_hydration: '2.5 litres',
            diet_specifics: 'Omnivore',
            motivation_source: 'Dépassement de soi',
            mindset_mastery: '5',
            mindset_ego: '3',
            mindset_confidence: '4',
            mindset_pressure: '4',
            mindset_resilience: '5',
            main_goal: 'Finir un Ironman en moins de 12h',
            secondary_goals: 'Améliorer ma natation',
            registration_date: '2025-01-15',
            generated_profile: 'Profil d\'athlète compétiteur avec expérience...'
        },
        {
            id: '2',
            first_name: 'Marie',
            last_name: 'Martin',
            email: 'marie.martin@example.com',
            dob: '1988-08-22',
            gender: 'Femme',
            country: 'France',
            consent_terms: true,
            consent_health: true,
            consent_sync: true,
            cycling_discipline: ['Triathlon (Courte Distance)'],
            cycling_level: 'Loisir / Finisher',
            cycling_experience_years: '2',
            weekly_training_volume: '5 à 8 heures',
            coaching_history_bool: 'false',
            coaching_history: '',
            medical_conditions: 'Asthme d\'effort léger',
            height: '165',
            weight: '58',
            target_weight: '56',
            bmi: '21.3',
            injury_history: [],
            sleep_quality: 'Très bonne',
            sleep_hours_avg: '8',
            menstrual_regular: 'true',
            menstrual_cycle_days: '28',
            equipment_swim: ['Lunettes de natation'],
            equipment_run: ['Chaussures route'],
            has_powermeter: 'false',
            powermeter_model: '',
            powermeter_type: 'Pédales',
            has_hometrainer: 'false',
            hometrainer_model: '',
            hometrainer_type: 'Connecté/Smart',
            training_environment: 'Périurbain',
            food_diary_weekday: 'Alimentation équilibrée...',
            daily_hydration: '2 litres',
            diet_specifics: 'Végétarien',
            motivation_source: 'Santé et bien-être',
            mindset_mastery: '4',
            mindset_ego: '2',
            mindset_confidence: '3',
            mindset_pressure: '2',
            mindset_resilience: '4',
            main_goal: 'Terminer mon premier triathlon sprint',
            secondary_goals: 'Améliorer ma condition physique générale',
            registration_date: '2025-02-01',
            generated_profile: 'Profil d\'athlète débutante motivée...'
        },
        {
            id: '3',
            first_name: 'Thomas',
            last_name: 'Bernard',
            email: 'thomas.bernard@example.com',
            dob: '1995-03-10',
            gender: 'Homme',
            country: 'France',
            consent_terms: true,
            consent_health: true,
            consent_sync: true,
            cycling_discipline: ['Cross Triathlon', 'Cyclisme (VTT/Gravel)'],
            cycling_level: 'Compétiteur Groupes d\'Âge',
            cycling_experience_years: '8',
            weekly_training_volume: 'Plus de 16 heures',
            coaching_history_bool: 'true',
            coaching_history: 'Entraîneur club depuis 3 ans',
            medical_conditions: 'Aucune',
            height: '175',
            weight: '70',
            target_weight: '69',
            bmi: '22.9',
            injury_history: [
                { type: 'Fracture', area: 'Clavicule', status: 'Guérie' },
                { type: 'Entorse', area: 'Cheville gauche', status: 'Gêne résiduelle' }
            ],
            sleep_quality: 'Bonne',
            sleep_hours_avg: '7.5',
            equipment_swim: ['Combinaison néoprène', 'Plaquettes', 'Pull buoy'],
            equipment_run: ['Chaussures trail', 'Montre GPS', 'Sac d\'hydratation'],
            has_powermeter: 'true',
            powermeter_model: 'Stages',
            powermeter_type: 'Pédalier',
            has_hometrainer: 'true',
            hometrainer_model: 'Elite Direto',
            hometrainer_type: 'Connecté/Smart',
            training_environment: 'Rural avec accès chemins et forêts',
            food_diary_weekday: 'Régime sportif adapté...',
            daily_hydration: '3 litres',
            diet_specifics: 'Omnivore',
            motivation_source: 'Compétition et performance',
            mindset_mastery: '5',
            mindset_ego: '4',
            mindset_confidence: '5',
            mindset_pressure: '5',
            mindset_resilience: '5',
            main_goal: 'Podium championnat régional XTRI',
            secondary_goals: 'Qualification championnats de France',
            registration_date: '2025-01-20',
            generated_profile: 'Athlète expérimenté et performant...'
        }
    ];
}

export function calculateAge(dob: string): number {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const monthDiff = today.getMonth() - birthDate.getMonth();
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
        age--;
    }
    return age;
}
