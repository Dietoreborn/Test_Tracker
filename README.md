# 🎮 Gamified Habit Tracker - React Web App

Une application web moderne et gamifiée pour le suivi des habitudes, inspirée de votre design Notion mais avec des fonctionnalités avancées.

## ✨ Fonctionnalités

### 🎯 Core Features
- ✅ **Suivi d'habitudes** avec système XP
- 🏆 **Niveaux et achievements** 
- 🔥 **Streaks tracking** avec animations
- ⏰ **Timer Pomodoro** complet avec sons
- 📊 **Analytics avancées** avec graphiques
- 🎁 **Système de récompenses**
- 📱 **PWA installable** (fonctionne comme app native)

### 🚀 Advanced Features
- 🔄 **Synchronisation temps réel** entre appareils
- 🔔 **Notifications push** intelligentes
- 🎨 **Thème sombre/clair** automatique
- 🎵 **Sons et vibrations** de feedback
- 🎊 **Animations et confetti** de célébration
- 📈 **Graphiques interactifs** de progression
- 🌐 **Mode hors-ligne** avec sync

### 📱 Mobile Optimized
- 📲 **Installation directe** depuis navigateur
- ⚡ **Performance native** 
- 👆 **Gestures tactiles** intuitifs
- 🔔 **Notifications système** 
- 🎯 **Interface optimisée** pour mobile

## 🛠️ Technologies

```
Frontend: React 18 + TypeScript
Styling: Tailwind CSS + Framer Motion
Backend: Firebase (Firestore + Auth + FCM)
Charts: Recharts
Sounds: Howler.js
Deployment: Vercel
```

## 📦 Installation

### Prérequis
- Node.js 16+ 
- npm ou yarn
- Compte Firebase (gratuit)

### 1. Clone et installation
```bash
git clone <votre-repo>
cd gamified-habit-tracker
npm install
```

### 2. Configuration Firebase
1. Créez un projet sur [Firebase Console](https://console.firebase.google.com)
2. Activez Authentication, Firestore et Cloud Messaging
3. Copiez votre config dans `src/services/firebase.ts`
4. Ajoutez votre VAPID key pour les notifications

### 3. Lancement
```bash
npm start
```

L'app sera disponible sur `http://localhost:3000`

## 🚀 Déploiement

### Déploiement rapide sur Vercel (recommandé)
```bash
npm install -g vercel
npm run build
vercel --prod
```

### Autres options
- **Netlify**: Drag & drop du dossier `build/`
- **Firebase Hosting**: `npm run build && firebase deploy`
- **GitHub Pages**: Push sur branche `gh-pages`

## 🎨 Personnalisation

### Thèmes et couleurs
Modifiez `tailwind.config.js` pour changer les couleurs:
```javascript
colors: {
  primary: { 500: '#votre-couleur' },
  success: { 500: '#votre-couleur' },
  // ...
}
```

### Sons
Ajoutez vos fichiers audio dans `public/sounds/`:
- `success.mp3` - Succès habitude
- `bell.mp3` - Fin de timer
- `forest.mp3` - Son ambiant
- `click.mp3` - Interactions

### Habitudes par défaut
Modifiez les habitudes initiales dans `src/data/defaultHabits.ts`

## 📊 Fonctionnalités Détaillées

### Système de Gamification
- **XP dynamique** : 5-20 points par habitude positive, -5 à -15 pour négatives
- **Niveaux évolutifs** : Débutant → Intermédiaire → Avancé → Expert → Wizard
- **Achievements** : +20 badges débloquables (streaks, XP milestones, etc.)
- **Streaks** : Suivi automatique des séries quotidiennes
- **Récompenses** : Système de "dépense" XP contre récompenses

### Timer Pomodoro Avancé
- **Sessions personnalisables** : 15-60min travail, 3-15min pause
- **Sons d'ambiance** : Forêt, pluie, café, silence
- **Mode focus** : Masque les distractions pendant le timer
- **Statistiques** : Productivité quotidienne/hebdomadaire/mensuelle
- **Notifications** : Rappels système + dans l'app

### Analytics & Insights
- **Graphiques interactifs** : Tendances XP, completion rate, streaks
- **Calendrier heatmap** : Vue GitHub-style de l'activité
- **Corrélations** : Relations entre habitudes différentes
- **Rapports automatiques** : Résumés hebdomadaires/mensuels
- **Prédictions IA** : Suggestions basées sur les patterns

### Notifications Intelligentes
- **Rappels adaptatifs** : Basés sur historique personnel
- **Motivation quotes** : Messages personnalisés selon progrès
- **Streak warnings** : Alertes avant rupture de série
- **Célébrations** : Notifications de achievements

## 🔧 Architecture Technique

### Structure des données (Firestore)
```
users/{userId}
  - profile: UserProfile
  - stats: UserStats

habits/{habitId}
  - userId: string
  - name, description, xp, type...
  - completionHistory: timestamp[]

rewards/{rewardId}
  - userId: string
  - name, cost, claimed...

achievements/{achievementId}
  - userId: string
  - unlocked: boolean
```

### State Management
- **Zustand** pour état global léger
- **React Query** pour cache et sync Firebase
- **Context API** pour auth et thème

### Performance
- **Code splitting** automatique par route
- **Lazy loading** des composants lourds
- **Service Worker** pour cache et offline
- **Image optimization** automatique
- **Bundle analysis** avec webpack-bundle-analyzer

## 📱 PWA Features

### Installation
- **Add to Home Screen** automatique
- **Splash screen** personnalisé
- **Icon adaptive** iOS/Android

### Offline Support
- **Cache stratégique** des données critiques
- **Queue sync** pour actions hors-ligne
- **Fallback UI** quand pas de connexion

### Native-like Features
- **Full-screen** mode disponible
- **Status bar** theming
- **Orientation** lock options
- **Share API** integration

## 🎯 Avantages vs Notion

| Feature | Notion | Notre App |
|---------|--------|-----------|
| **Personnalisation UI** | ❌ Limitée | ✅ Totale |
| **Performance Mobile** | ⚠️ Lente | ✅ Native |
| **Notifications Push** | ❌ Non | ✅ Intelligentes |
| **Mode Hors-ligne** | ❌ Non | ✅ Complet |
| **Animations** | ❌ Aucune | ✅ Fluides |
| **Sons/Vibrations** | ❌ Non | ✅ Immersives |
| **Timer Intégré** | ⚠️ Basique | ✅ Avancé |
| **Analytics** | ⚠️ Simples | ✅ Détaillées |
| **Gamification** | ⚠️ Limitée | ✅ Complete |
| **Installation** | ❌ Web only | ✅ PWA |

## 🔮 Roadmap

### Phase 2 (Mois 1)
- [ ] Mode collaboratif (défis entre amis)
- [ ] Intégrations (Google Calendar, Fitbit, etc.)
- [ ] Templates d'habitudes pré-faits
- [ ] Mode coaching avec IA

### Phase 3 (Mois 2)  
- [ ] Version mobile native (React Native)
- [ ] Widget pour écran d'accueil
- [ ] Apple Watch / Wear OS support
- [ ] Analyse prédictive avancée

### Phase 4 (Mois 3)
- [ ] Marketplace de templates
- [ ] API publique pour développeurs
- [ ] Mode entreprise (équipes)
- [ ] Intégration domotique (IoT)

## 💡 Cas d'Usage

### Personnel
- **Étudiant** : Suivi études, exercice, sommeil
- **Professionnel** : Productivité, bien-être, networking
- **Sportif** : Entraînement, nutrition, récupération
- **Entrepreneur** : Routine matinale, business goals

### Équipe  
- **Startup** : Culture d'entreprise, objectifs collectifs
- **École** : Défis de classe, progression étudiants
- **Club** : Challenges sportifs, engagement membres

## 🆘 Support & FAQ

### Questions Fréquentes

**Q: L'app fonctionne-t-elle hors-ligne ?**
R: Oui, mode hors-ligne complet avec synchronisation automatique.

**Q: Puis-je importer mes données Notion ?**
R: Oui, import CSV/JSON supporté dans les paramètres.

**Q: L'app est-elle gratuite ?**
R: Oui, version complète gratuite. Hébergement Firebase gratuit jusqu'à 10k utilisateurs.

**Q: Compatible iOS/Android ?**
R: Oui, PWA installable sur tous appareils modernes.

### Problèmes Connus
- **Safari iOS** : Notifications limitées (contrainte Apple)
- **Chrome** : Sons nécessitent interaction utilisateur
- **Firefox** : PWA installation manuelle

### Contact
- **Issues** : GitHub Issues pour bugs
- **Features** : GitHub Discussions pour suggestions  
- **Support** : Email/Discord pour aide

---

**Créé avec ❤️ pour la productivité gamifiée**
