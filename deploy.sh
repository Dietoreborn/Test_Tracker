#!/bin/bash

# Script de déploiement automatique
echo "🚀 Déploiement de l'application Habit Tracker..."

# 1. Install dependencies
echo "📦 Installation des dépendances..."
npm install

# 2. Run tests
echo "🧪 Exécution des tests..."
npm test -- --watchAll=false

# 3. Build production
echo "🏗️ Build de production..."
npm run build

# 4. Deploy to Vercel
echo "📤 Déploiement sur Vercel..."
npx vercel --prod

# 5. Deploy to Firebase (optional)
# echo "📤 Déploiement sur Firebase..."
# firebase deploy

echo "✅ Déploiement terminé avec succès!"
echo "🌐 Votre app est maintenant en ligne!"
