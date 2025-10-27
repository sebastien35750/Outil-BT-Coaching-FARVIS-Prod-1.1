
import type { FormData, DbResult } from '../types';
import { GOOGLE_SCRIPT_URL } from '../constants';

export async function sendToGoogleSheets(data: FormData): Promise<DbResult> {
    if (!GOOGLE_SCRIPT_URL || GOOGLE_SCRIPT_URL.includes("METTRE_VOTRE_NOUVELLE_URL_DE_SCRIPT_ICI")) {
        console.warn("L'URL du script Google n'est pas configurée. Les données ne seront pas envoyées.");
        return { success: false, message: "URL du script Google non configurée."};
    }

    const formData = new FormData();
    for (const key in data) {
        if (Object.hasOwnProperty.call(data, key)) {
            const value = data[key as keyof FormData] as any;
            const fieldName = (key === 'generated_profile') ? 'report' : key;
            if (Array.isArray(value)) {
                formData.append(fieldName, value.join(', '));
            } else if (typeof value === 'object' && value !== null) {
                formData.append(fieldName, JSON.stringify(value));
            } else {
                formData.append(fieldName, value || '');
            }
        }
    }

    try {
        const response = await fetch(GOOGLE_SCRIPT_URL, {
            method: 'POST',
            body: formData,
        });
        const resultText = await response.text();
        console.log("Réponse du script Google :", resultText);
        if (resultText === "Success") {
            return { success: true };
        } else {
            return { success: false, message: "Le script a retourné une erreur: " + resultText };
        }
    } catch (error) {
        console.error("Erreur lors de l'envoi vers Google Sheets (fetch failed):", error);
        return { success: false, message: (error as Error).message };
    }
}
