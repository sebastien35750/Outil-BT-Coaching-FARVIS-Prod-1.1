import React, { useState, useEffect } from 'react';
import type { Athlete, DashboardFilters, DashboardStats } from '../../types';
import { fetchAthletes } from '../../services/dashboardService';
import DashboardStats from './DashboardStats';
import AthletesList from './AthletesList';
import AthleteDetail from './AthleteDetail';
import DashboardFilters from './DashboardFilters';

const Dashboard: React.FC<{ onNavigateToForm: () => void }> = ({ onNavigateToForm }) => {
    const [athletes, setAthletes] = useState<Athlete[]>([]);
    const [filteredAthletes, setFilteredAthletes] = useState<Athlete[]>([]);
    const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [filters, setFilters] = useState<DashboardFilters>({
        search: '',
        discipline: '',
        level: '',
        gender: ''
    });

    useEffect(() => {
        loadAthletes();
    }, []);

    useEffect(() => {
        applyFilters();
    }, [athletes, filters]);

    const loadAthletes = async () => {
        setIsLoading(true);
        try {
            const data = await fetchAthletes();
            setAthletes(data);
        } catch (error) {
            console.error('Erreur lors du chargement des athlètes:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const applyFilters = () => {
        let filtered = [...athletes];

        // Filtre de recherche
        if (filters.search) {
            const searchLower = filters.search.toLowerCase();
            filtered = filtered.filter(athlete =>
                athlete.first_name.toLowerCase().includes(searchLower) ||
                athlete.last_name.toLowerCase().includes(searchLower) ||
                athlete.email.toLowerCase().includes(searchLower)
            );
        }

        // Filtre par discipline
        if (filters.discipline) {
            filtered = filtered.filter(athlete =>
                athlete.cycling_discipline.includes(filters.discipline)
            );
        }

        // Filtre par niveau
        if (filters.level) {
            filtered = filtered.filter(athlete =>
                athlete.cycling_level === filters.level
            );
        }

        // Filtre par genre
        if (filters.gender) {
            filtered = filtered.filter(athlete =>
                athlete.gender === filters.gender
            );
        }

        setFilteredAthletes(filtered);
    };

    const calculateStats = (): DashboardStats => {
        const stats: DashboardStats = {
            totalAthletes: athletes.length,
            byGender: {},
            byDiscipline: {},
            byLevel: {},
            averageAge: 0,
            averageTrainingVolume: ''
        };

        athletes.forEach(athlete => {
            // Par genre
            stats.byGender[athlete.gender] = (stats.byGender[athlete.gender] || 0) + 1;

            // Par discipline
            athlete.cycling_discipline.forEach(discipline => {
                stats.byDiscipline[discipline] = (stats.byDiscipline[discipline] || 0) + 1;
            });

            // Par niveau
            stats.byLevel[athlete.cycling_level] = (stats.byLevel[athlete.cycling_level] || 0) + 1;
        });

        // Calcul de l'âge moyen
        if (athletes.length > 0) {
            const totalAge = athletes.reduce((sum, athlete) => {
                const birthDate = new Date(athlete.dob);
                const age = new Date().getFullYear() - birthDate.getFullYear();
                return sum + age;
            }, 0);
            stats.averageAge = Math.round(totalAge / athletes.length);
        }

        return stats;
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center min-h-screen">
                <div className="text-center">
                    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
                    <p className="mt-4 text-gray-600">Chargement des données...</p>
                </div>
            </div>
        );
    }

    if (selectedAthlete) {
        return (
            <AthleteDetail
                athlete={selectedAthlete}
                onBack={() => setSelectedAthlete(null)}
            />
        );
    }

    return (
        <div className="min-h-screen bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
                {/* En-tête */}
                <div className="mb-8">
                    <div className="flex justify-between items-center">
                        <div>
                            <h1 className="text-3xl font-bold text-gray-900">
                                Tableau de Bord - Coaching Triathlon
                            </h1>
                            <p className="mt-2 text-gray-600">
                                Suivi et gestion de vos athlètes
                            </p>
                        </div>
                        <button
                            onClick={onNavigateToForm}
                            className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                        >
                            + Nouvel athlète
                        </button>
                    </div>
                </div>

                {/* Statistiques */}
                <DashboardStats stats={calculateStats()} />

                {/* Filtres */}
                <DashboardFilters
                    filters={filters}
                    onFilterChange={setFilters}
                    onRefresh={loadAthletes}
                />

                {/* Liste des athlètes */}
                <AthletesList
                    athletes={filteredAthletes}
                    onSelectAthlete={setSelectedAthlete}
                />
            </div>
        </div>
    );
};

export default Dashboard;
