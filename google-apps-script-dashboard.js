// Google Apps Script pour le Dashboard
// À déployer dans votre Google Sheet comme Web App

// ID de votre feuille Google Sheets
const SPREADSHEET_ID = 'VOTRE_ID_SPREADSHEET'; // Remplacer par votre ID
const SHEET_NAME = 'Sheet1'; // Nom de votre feuille

function doGet(e) {
  try {
    const action = e.parameter.action;

    if (action === 'getAthletes') {
      return getAthletes();
    }

    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: 'Action non reconnue'
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

function getAthletes() {
  try {
    const spreadsheet = SpreadsheetApp.openById(SPREADSHEET_ID);
    const sheet = spreadsheet.getSheetByName(SHEET_NAME);

    if (!sheet) {
      throw new Error('Feuille non trouvée: ' + SHEET_NAME);
    }

    const data = sheet.getDataRange().getValues();
    const headers = data[0];
    const athletes = [];

    // Convertir les lignes en objets
    for (let i = 1; i < data.length; i++) {
      const row = data[i];
      const athlete = {
        id: i.toString(), // Utiliser le numéro de ligne comme ID
        registration_date: row[0] || '' // Timestamp d'inscription
      };

      // Mapper les colonnes aux champs
      headers.forEach((header, index) => {
        const value = row[index];

        // Conversion des valeurs
        if (header === 'cycling_discipline' && typeof value === 'string') {
          athlete[header] = value.split(', ').filter(v => v);
        } else if (header === 'equipment_swim' && typeof value === 'string') {
          athlete[header] = value.split(', ').filter(v => v);
        } else if (header === 'equipment_run' && typeof value === 'string') {
          athlete[header] = value.split(', ').filter(v => v);
        } else if (header === 'injury_history' && typeof value === 'string') {
          try {
            athlete[header] = JSON.parse(value);
          } catch (e) {
            athlete[header] = [];
          }
        } else if (header === 'consent_terms' || header === 'consent_health' || header === 'consent_sync') {
          athlete[header] = value === 'true' || value === true;
        } else {
          athlete[header] = value || '';
        }
      });

      athletes.push(athlete);
    }

    return ContentService.createTextOutput(JSON.stringify({
      success: true,
      athletes: athletes
    })).setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService.createTextOutput(JSON.stringify({
      success: false,
      message: error.toString()
    })).setMimeType(ContentService.MimeType.JSON);
  }
}

// Pour tester la fonction
function testGetAthletes() {
  const result = getAthletes();
  Logger.log(result.getContent());
}
