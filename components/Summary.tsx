import React, { useEffect, useState } from 'react';
import type { FormData, DbResult } from '../types';
import Button from './ui/Button';

declare const window: any;

interface SummaryProps {
    data: FormData;
    dbStatus: DbResult | null;
}

const Summary: React.FC<SummaryProps> = ({ data, dbStatus }) => {
    const [profileHtml, setProfileHtml] = useState('');

    useEffect(() => {
        if (data.generated_profile && window.marked) {
            setProfileHtml(window.marked.parse(data.generated_profile));
        }
    }, [data.generated_profile]);

    const handleDownloadPdf = async () => {
        const { jsPDF } = window.jspdf;
        const doc = new jsPDF('p', 'mm', 'a4');
        const pageHeight = doc.internal.pageSize.getHeight();
        const pageWidth = doc.internal.pageSize.getWidth();
        const margin = 15;
        let y = margin;

        const logoCommissionVeloUrl = 'https://i.imgur.com/EEx542W.png';
        const logoClubUrl = 'https://i.imgur.com/GTBff2d.png';

        const loadImageAsBase64 = async (url: string) => {
            try {
                const response = await fetch(url);
                if (!response.ok) throw new Error(`Network response was not ok for ${url}`);
                const blob = await response.blob();
                return new Promise<string>((resolve, reject) => {
                    const reader = new FileReader();
                    reader.onloadend = () => resolve(reader.result as string);
                    reader.onerror = reject;
                    reader.readAsDataURL(blob);
                });
            } catch (error) {
                console.error(`Failed to load and convert image to Base64: ${url}`, error);
                return null;
            }
        };

        const [logoClubBase64, logoCommissionBase64] = await Promise.all([
            loadImageAsBase64(logoClubUrl),
            loadImageAsBase64(logoCommissionVeloUrl)
        ]);

        if (logoCommissionBase64) doc.addImage(logoCommissionBase64, 'PNG', margin, y, 40, 20, undefined, 'FAST');
        if (logoClubBase64) doc.addImage(logoClubBase64, 'PNG', pageWidth - margin - 30, y, 30, 25, undefined, 'FAST');
        y += 30;
        doc.setDrawColor('#F97316');
        doc.setLineWidth(0.8);
        doc.line(margin, y, pageWidth - margin, y);
        y += 15;

        doc.setFont('helvetica', 'bold');
        doc.setFontSize(22);
        doc.setTextColor('#111827');
        doc.text("PROFIL D'ATHLÈTE", pageWidth / 2, y, { align: 'center' });
        y += 10;
        doc.setFont('helvetica', 'bold');
        doc.setFontSize(18);
        doc.setTextColor('#F97316');
        doc.text(`${data.first_name || ''} ${data.last_name || ''}`, pageWidth / 2, y, { align: 'center' });
        y += 15;

        const markdown = data.generated_profile || "Aucune analyse n'a pu être générée.";
        const container = document.createElement('div');
        // Important: Reset body styles that might affect html2canvas
        container.style.color = '#1f2937';
        container.innerHTML = window.marked.parse(markdown);
        container.style.width = `${(pageWidth - margin * 2) * (1 / 0.3527)}px`; // Convert mm to px approx.
        document.body.appendChild(container);

        // Using html2canvas to render the markdown content to the PDF
        const canvas = await window.html2canvas(container, { backgroundColor: '#ffffff' });
        const imgData = canvas.toDataURL('image/png');
        const imgProps = doc.getImageProperties(imgData);
        const pdfWidth = pageWidth - margin * 2;
        let pdfHeight = (imgProps.height * pdfWidth) / imgProps.width;
        
        let heightLeft = pdfHeight;
        let position = y;

        doc.addImage(imgData, 'PNG', margin, position, pdfWidth, pdfHeight);
        heightLeft -= (pageHeight - y - margin);

        while (heightLeft > 0) {
            position = -heightLeft + margin;
            doc.addPage();
            doc.addImage(imgData, 'PNG', margin, position, pdfWidth, pdfHeight);
            heightLeft -= pageHeight;
        }

        document.body.removeChild(container);


        const pageCount = doc.internal.getNumberOfPages();
        for (let i = 1; i <= pageCount; i++) {
            doc.setPage(i);
            doc.setFontSize(8);
            doc.setTextColor('#9ca3af');
            const footerText = `Profil généré le ${new Date().toLocaleDateString('fr-FR')} - Brocéliande Triathlon`;
            doc.text(footerText, pageWidth / 2, pageHeight - 10, { align: 'center' });
        }

        const filename = `Profil-${data.first_name || 'athlete'}-${data.last_name || ''}.pdf`;
        doc.save(filename);
    };

    return (
        <div id="summary" className="text-center py-12">
            <div className="inline-block bg-green-100 p-4 rounded-full mb-4">
                <svg className="h-12 w-12 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75 11.25 15 15 9.75M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />
                </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Profil créé avec succès !</h2>
            <p className="text-gray-600 mb-6">Vos informations ont bien été prises en compte.</p>
            
            {dbStatus && (
                <div className={`mb-6 p-3 rounded-lg text-center font-semibold max-w-md mx-auto ${dbStatus.success ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                    {dbStatus.success ? "Statut : Connexion à la base de données réussie." : `Erreur de connexion : ${dbStatus.message}`}
                </div>
            )}
            
            <div 
                className="prose max-w-none bg-gray-50 border border-gray-200 rounded-lg p-6 mt-8 text-left"
                dangerouslySetInnerHTML={{ __html: profileHtml }}
            />

            <div className="mt-8 flex flex-col sm:flex-row justify-center items-center gap-4">
                <Button onClick={handleDownloadPdf}>
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
                    Télécharger le PDF
                </Button>
                <Button variant="secondary" onClick={() => window.location.reload()}>
                    Effectuer une nouvelle saisie
                </Button>
            </div>
        </div>
    );
};

export default Summary;