# Tableau de Bord de Coaching Triathlon

## Vue d'ensemble

Le tableau de bord de coaching permet de visualiser et gérer tous vos athlètes en un seul endroit. Il offre des statistiques, des filtres avancés et une vue détaillée pour chaque athlète.

## Fonctionnalités principales

### 1. **Vue d'ensemble avec statistiques**
- Nombre total d'athlètes
- Âge moyen
- Répartition par genre
- Distribution par niveau

### 2. **Filtres avancés**
- Recherche par nom, prénom ou email
- Filtrage par discipline
- Filtrage par niveau
- Filtrage par genre
- Bouton pour rafraîchir les données

### 3. **Liste des athlètes**
- Vue tableau avec toutes les informations clés
- Affichage des disciplines principales
- Volume d'entraînement hebdomadaire
- Accès rapide aux détails

### 4. **Vue détaillée d'un athlète**
- **Informations personnelles** : âge, pays, date d'inscription
- **Données physiques** : taille, poids, IMC avec code couleur
- **Pratique sportive** : disciplines, niveau, expérience, volume
- **Équipements** : natation, course à pied, cyclisme (capteur de puissance, home trainer)
- **Santé et récupération** : conditions médicales, sommeil, cycle menstruel (femmes)
- **Historique des blessures** : type, zone, statut avec code couleur
- **Nutrition** : régime alimentaire, hydratation, journal alimentaire
- **Mental et motivation** : 5 indicateurs avec barres de progression
  - Amélioration continue
  - Esprit de compétition
  - Confiance en soi
  - Performance sous pression
  - Résilience
- **Objectifs** : principal et secondaires
- **Profil IA** : analyse générée par J.A.R.V.I.S.

## Configuration

### Étape 1 : Configurer Google Apps Script

1. Ouvrez votre Google Sheet contenant les données des athlètes
2. Allez dans **Extensions > Apps Script**
3. Copiez le contenu du fichier `google-apps-script-dashboard.js`
4. Remplacez `VOTRE_ID_SPREADSHEET` par l'ID de votre feuille
5. Modifiez `SHEET_NAME` si nécessaire
6. **Déployez comme Web App** :
   - Cliquez sur **Déployer > Nouveau déploiement**
   - Type : **Application Web**
   - Exécuter en tant que : **Moi**
   - Qui a accès : **Tout le monde**
   - Cliquez sur **Déployer**
   - **Copiez l'URL du déploiement**

### Étape 2 : Configurer l'application

1. Ouvrez le fichier `constants.ts`
2. Trouvez la ligne `GOOGLE_SCRIPT_URL`
3. Remplacez l'URL existante par l'URL de votre déploiement Google Apps Script

### Étape 3 : Lancer l'application

```bash
npm install
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

## Navigation

### Accès au Dashboard

Depuis la page d'accueil, vous pouvez accéder au dashboard de deux façons :
1. Bouton **"Tableau de Bord"** dans le header
2. Bouton **"Tableau de Bord"** dans la section hero

### Navigation dans le Dashboard

- **Liste → Détail** : Cliquez sur "Voir détails" pour un athlète
- **Détail → Liste** : Cliquez sur "Retour à la liste"
- **Dashboard → Formulaire** : Cliquez sur "+ Nouvel athlète"

## Structure des données

Le dashboard s'attend à ce que votre Google Sheet contienne les colonnes suivantes :

### Colonnes obligatoires
- `first_name` : Prénom
- `last_name` : Nom
- `email` : Email
- `dob` : Date de naissance (format: YYYY-MM-DD)
- `gender` : Genre (Homme/Femme/Autre)
- `cycling_discipline` : Disciplines (séparées par ", ")
- `cycling_level` : Niveau
- `weekly_training_volume` : Volume hebdomadaire

### Colonnes optionnelles
Toutes les autres colonnes du formulaire (voir `types.ts` pour la liste complète)

## Mode développement (données mockées)

Si le `GOOGLE_SCRIPT_URL` n'est pas configuré, le dashboard utilisera automatiquement des données mockées pour vous permettre de tester l'interface. Ces données incluent 3 athlètes fictifs avec des profils variés.

## Design et UX

### Codes couleurs

**IMC** :
- 🟡 < 18.5 : Insuffisance pondérale
- 🟢 18.5-25 : Normal
- 🟠 25-30 : Surpoids
- 🔴 > 30 : Obésité

**Statut des blessures** :
- 🟢 Guérie
- 🟡 Gêne résiduelle
- 🔴 En cours de traitement

### Responsive Design

Le dashboard est entièrement responsive et s'adapte à tous les types d'écrans :
- Mobile : 1 colonne pour les statistiques
- Tablette : 2 colonnes
- Desktop : 4 colonnes

## Déploiement en production

Pour déployer l'application en production :

```bash
npm run build
```

Les fichiers optimisés seront générés dans le dossier `dist/` et peuvent être déployés sur n'importe quel service d'hébergement statique (Vercel, Netlify, GitHub Pages, etc.)

## Support et maintenance

Pour toute question ou problème :
1. Vérifiez que votre Google Apps Script est correctement déployé
2. Vérifiez que l'URL dans `constants.ts` est correcte
3. Consultez la console du navigateur pour les erreurs
4. Vérifiez que votre Google Sheet a les bonnes colonnes

## Prochaines évolutions possibles

- Export des données en CSV/Excel
- Graphiques de progression
- Comparaison entre athlètes
- Système de notes et commentaires
- Planification des séances
- Intégration avec plateformes d'entraînement (Strava, TrainingPeaks, etc.)
