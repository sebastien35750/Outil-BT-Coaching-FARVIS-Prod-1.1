import React from 'react';
import type { ApiStatus } from '../types';

interface HeaderProps {
    apiStatus: ApiStatus;
}

const ApiStatusIndicator: React.FC<{ status: ApiStatus }> = ({ status }) => {
    const statusConfig = {
        checking: {
            color: 'bg-yellow-300 animate-pulse',
            text: 'Vérification de l\'API J.A.R.V.I.S....',
            bgColor: 'bg-black/20',
        },
        operational: {
            color: 'bg-green-300',
            text: 'API J.A.R.V.I.S. : Opérationnelle',
            bgColor: 'bg-green-800/30',
        },
        error: {
            color: 'bg-red-400',
            text: 'API J.A.R.V.I.S. : Erreur',
            bgColor: 'bg-red-800/30',
        },
        misconfigured: {
            color: 'bg-red-400',
            text: 'API J.A.R.V.I.S. : Non configurée',
            bgColor: 'bg-red-800/30',
        },
    };

    const config = statusConfig[status];

    return (
        <div className={`flex items-center justify-center p-2 rounded-lg text-white ${config.bgColor} backdrop-blur-sm max-w-md mx-auto transition-colors duration-300`}>
            <div className={`w-3 h-3 rounded-full ${config.color} mr-3`}></div>
            <span className="text-sm font-semibold">{config.text}</span>
        </div>
    );
};


const Header: React.FC<HeaderProps> = ({ apiStatus }) => {
    return (
        <header className="p-6 sm:p-8" style={{ background: 'linear-gradient(110deg, var(--primary-color), var(--accent-color))' }}>
            <div className="flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
                <img src="https://i.imgur.com/GTBff2d.png" 
                     alt="Logo Brocéliande Triathlon" className="w-24 h-auto object-contain flex-shrink-0" />
                <div className="flex-grow">
                    <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
                        Profil de l'Athlète
                    </h1>
                     <p className="text-gray-200 mt-2 text-lg">Créez un profil complet pour un suivi optimal.</p>
                </div>
            </div>
             <div className="mt-6">
                <ApiStatusIndicator status={apiStatus} />
            </div>
        </header>
    );
};

export default Header;