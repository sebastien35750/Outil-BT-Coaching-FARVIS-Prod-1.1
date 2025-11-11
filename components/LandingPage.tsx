import React from 'react';

const HomeIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" /></svg>;
const AthletesIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" /></svg>;
const CreateProfileIcon = () => <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor"><path d="M8 9a3 3 0 100-6 3 3 0 000 6zM8 11a6 6 0 016 6H2a6 6 0 016-6zM16 11a1 1 0 10-2 0v1h-1a1 1 0 100 2h1v1a1 1 0 102 0v-1h1a1 1 0 100-2h-1v-1z" /></svg>;

const FeatureIcon = ({ iconType }: { iconType: string }) => {
    const icons: { [key: string]: React.ReactNode } = {
        heart: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-orange-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" /></svg>,
        sparkles: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-pink-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.293 2.293a1 1 0 010 1.414L10 16l-4 4-4-4 5.293-5.293a1 1 0 011.414 0L13 14M5 3l4 4" /></svg>,
        trend: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-yellow-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>,
        trophy: <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-purple-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M12 6a6 6 0 100 12 6 6 0 000-12z" /></svg>
    };
    return <div className="p-3 bg-gray-100 rounded-full inline-block">{icons[iconType]}</div>;
}

const FeatureCard: React.FC<{ icon: string, title: string, description: string }> = ({ icon, title, description }) => (
    <div className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 text-left">
        <FeatureIcon iconType={icon} />
        <h3 className="text-lg font-bold mt-4 text-gray-900">{title}</h3>
        <p className="mt-1 text-gray-600">{description}</p>
    </div>
);

interface LandingPageProps {
    onStart: () => void;
    onGoToDashboard: () => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStart, onGoToDashboard }) => {
    
    const scrollToFeatures = () => {
        document.getElementById('features')?.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <div className="bg-gray-50">
            <header className="absolute top-0 left-0 right-0 z-10 p-4">
                <div className="container mx-auto flex justify-between items-center">
                    <div className="flex items-center gap-2">
                        <img src="https://i.imgur.com/GTBff2d.png" alt="Logo Brocéliande Triathlon" className="w-12 h-auto object-contain" />
                        <div>
                            <p className="font-bold text-white">Brocéliande Triathlon</p>
                            <p className="text-xs text-gray-200">Nagez. Roulez. Courez. Ensemble.</p>
                        </div>
                    </div>
                    <nav className="hidden md:flex items-center gap-2">
                        <a href="#" className="flex items-center bg-orange-500 text-white font-semibold py-2 px-4 rounded-lg shadow-md hover:bg-orange-600 transition-colors">
                            <HomeIcon /> Accueil
                        </a>
                        <button onClick={onGoToDashboard} className="flex items-center bg-white/20 backdrop-blur-sm text-white font-semibold py-2 px-4 rounded-lg hover:bg-white/30 transition-colors">
                           <AthletesIcon /> Dashboard
                        </button>
                    </nav>
                </div>
            </header>
            
            <main>
                <section className="relative text-white pt-40 pb-24 text-center" style={{ background: 'linear-gradient(110deg, var(--primary-color), var(--accent-color))' }}>
                    <div className="container mx-auto px-4">
                        <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight">Profil de l'Athlète</h1>
                        <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto text-gray-200">Créez votre profil complet et bénéficiez d'une analyse stratégique personnalisée par J.A.R.V.I.S.</p>
                        <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                            <button onClick={onStart} className="flex items-center bg-white text-orange-600 font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-gray-100 transform hover:scale-105 transition-all duration-300">
                                <CreateProfileIcon /> Créer Mon Profil
                            </button>
                            <button onClick={onGoToDashboard} className="flex items-center bg-blue-600 text-white font-bold py-3 px-6 rounded-lg shadow-lg hover:bg-blue-700 transform hover:scale-105 transition-all duration-300">
                                <AthletesIcon /> Tableau de Bord
                            </button>
                            <button onClick={scrollToFeatures} className="bg-white/20 backdrop-blur-sm text-white font-semibold py-3 px-6 rounded-lg hover:bg-white/30 transition-colors">
                                Découvrir J.A.R.V.I.S.
                            </button>
                        </div>
                    </div>
                </section>
                
                <section id="features" className="py-20 px-4 text-center bg-white">
                    <div className="container mx-auto">
                        <h2 className="text-4xl font-extrabold text-gray-900">Une Analyse Complète et Intelligente</h2>
                        <p className="mt-3 text-lg text-gray-600 max-w-2xl mx-auto">Profitez d'un suivi professionnel adapté à votre profil et vos objectifs</p>
                        <div className="mt-12 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            <FeatureCard icon="heart" title="Analyse Complète" description="Profil détaillé incluant santé, nutrition et mindset" />
                            <FeatureCard icon="sparkles" title="IA J.A.R.V.I.S." description="Analyse stratégique par intelligence artificielle" />
                            <FeatureCard icon="trend" title="Suivi Personnalisé" description="Recommandations adaptées à vos objectifs" />
                            <FeatureCard icon="trophy" title="Performance" description="Optimisation de votre potentiel athlétique" />
                        </div>
                    </div>
                </section>
            </main>
            
            <footer className="text-center py-8 bg-white border-t">
                <div className="flex justify-center items-center space-x-2">
                    <span className="text-sm text-gray-500">2025 - Site Design par Sébastien DONVAL BSP<sup>&reg;</sup></span>
                    <img src="https://i.imgur.com/lOBtyig.png" alt="Logo BSP" className="h-6" />
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;