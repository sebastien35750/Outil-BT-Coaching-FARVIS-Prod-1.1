import type { ApiStatus } from '../types';
import { GEMINI_API_KEY } from '../constants';

export async function checkApiStatus(): Promise<ApiStatus> {
    if (!GEMINI_API_KEY) {
        return 'misconfigured';
    }

    try {
        const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash`, {
            method: 'GET',
            headers: {
                'x-goog-api-key': GEMINI_API_KEY,
                'Content-Type': 'application/json',
            },
        });
        
        if (response.ok) {
            return 'operational';
        } else {
            const error = await response.json();
            const errorMessage = error?.error?.message || `Status: ${response.status} ${response.statusText}`;
            throw new Error(errorMessage);
        }
    } catch (error) {
        console.error("Erreur de connexion API J.A.R.V.I.S.:", error);
        return 'error';
    }
}
