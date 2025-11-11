import React from 'react';
import type { DashboardFilters as FiltersType } from '../../types';
import { config } from '../../constants';

interface Props {
    filters: FiltersType;
    onFilterChange: (filters: FiltersType) => void;
    onRefresh: () => void;
}

const DashboardFilters: React.FC<Props> = ({ filters, onFilterChange, onRefresh }) => {
    const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        onFilterChange({ ...filters, search: e.target.value });
    };

    const handleDisciplineChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onFilterChange({ ...filters, discipline: e.target.value });
    };

    const handleLevelChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onFilterChange({ ...filters, level: e.target.value });
    };

    const handleGenderChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        onFilterChange({ ...filters, gender: e.target.value });
    };

    const handleReset = () => {
        onFilterChange({
            search: '',
            discipline: '',
            level: '',
            gender: ''
        });
    };

    return (
        <div className="bg-white rounded-lg shadow p-6 mb-8">
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-gray-900">Filtres</h2>
                <div className="flex gap-2">
                    <button
                        onClick={handleReset}
                        className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-50 transition-colors"
                    >
                        Réinitialiser
                    </button>
                    <button
                        onClick={onRefresh}
                        className="px-3 py-1 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors flex items-center gap-1"
                    >
                        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                        </svg>
                        Actualiser
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                {/* Recherche */}
                <div>
                    <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-1">
                        Recherche
                    </label>
                    <input
                        type="text"
                        id="search"
                        value={filters.search}
                        onChange={handleSearchChange}
                        placeholder="Nom, prénom, email..."
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    />
                </div>

                {/* Discipline */}
                <div>
                    <label htmlFor="discipline" className="block text-sm font-medium text-gray-700 mb-1">
                        Discipline
                    </label>
                    <select
                        id="discipline"
                        value={filters.discipline}
                        onChange={handleDisciplineChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Toutes</option>
                        {config.disciplines.map(discipline => (
                            <option key={discipline} value={discipline}>{discipline}</option>
                        ))}
                    </select>
                </div>

                {/* Niveau */}
                <div>
                    <label htmlFor="level" className="block text-sm font-medium text-gray-700 mb-1">
                        Niveau
                    </label>
                    <select
                        id="level"
                        value={filters.level}
                        onChange={handleLevelChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Tous</option>
                        {config.cyclingLevels.map(level => (
                            <option key={level} value={level}>{level}</option>
                        ))}
                    </select>
                </div>

                {/* Genre */}
                <div>
                    <label htmlFor="gender" className="block text-sm font-medium text-gray-700 mb-1">
                        Genre
                    </label>
                    <select
                        id="gender"
                        value={filters.gender}
                        onChange={handleGenderChange}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-blue-500 focus:border-blue-500"
                    >
                        <option value="">Tous</option>
                        <option value="Homme">Homme</option>
                        <option value="Femme">Femme</option>
                        <option value="Autre">Autre</option>
                    </select>
                </div>
            </div>
        </div>
    );
};

export default DashboardFilters;
