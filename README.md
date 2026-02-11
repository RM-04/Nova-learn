# 🚀 NovaLearn - Prototype Hackathon

Application éducative avec IA pour enfants du primaire (6-11 ans)

## ✨ Fonctionnalités

### 🏠 Tableau de bord
- Vue d'ensemble des statistiques
- Affichage des points et badges
- Cartes d'activités interactives

### 🎮 Quiz de Maths
- Questions de maths aléatoires (addition, soustraction, multiplication)
- Système de points (10 points par bonne réponse)
- Série de réussites avec compteur de streak
- Explications pédagogiques en cas d'erreur
- Interface colorée et ludique

### 🤖 Nova - Assistant IA
- Chatbot interactif pour enfants
- Réponses pédagogiques adaptées
- Questions rapides pré-définies
- Interface de conversation en temps réel

### 🏆 Système de Récompenses
- Points cumulatifs
- Badges débloquables :
  - 🌟 Débutant (50 points)
  - ⭐ Expert (100 points)
  - 🏆 Champion (200 points)

## 🚀 Installation et Lancement

### Installation
```bash
npm install
```

### Lancer en mode développement
```bash
npm run dev
```

L'application sera accessible sur `http://localhost:5173`

### Build pour production
```bash
npm run build
```

## 🎯 Pour le Hackathon

Cette version est un **prototype fonctionnel** avec :
- ✅ Interface complète et responsive
- ✅ Quiz de maths gamifié
- ✅ Système de points et badges
- ✅ Chatbot avec réponses pré-programmées
- ✅ Design coloré adapté aux enfants

## 🔮 Intégration IA (Optionnel)

Pour connecter une vraie IA (Claude API) :

### 1. Installer le SDK Anthropic (déjà fait)
```bash
npm install @anthropic-ai/sdk
```

### 2. Créer un fichier `.env`
```env
VITE_ANTHROPIC_API_KEY=your_api_key_here
```

### 3. Créer le service IA
Créez `src/services/aiService.js` :

```javascript
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY,
  dangerouslyAllowBrowser: true
});

export async function getAIResponse(userMessage, context = '') {
  try {
    const message = await client.messages.create({
      model: 'claude-3-5-sonnet-20241022',
      max_tokens: 300,
      messages: [{
        role: 'user',
        content: `Tu es Nova, un assistant IA pour enfants de 6-11 ans.
        Réponds de façon simple, encourageante et pédagogique.
        ${context}

        Question de l'enfant: ${userMessage}`
      }]
    });

    return message.content[0].text;
  } catch (error) {
    console.error('Erreur API:', error);
    return 'Désolé, j\'ai un petit problème. Réessaie dans un instant ! 😊';
  }
}
```

### 4. Modifier le composant Mascot
Remplacez la fonction `generateResponse` par :

```javascript
import { getAIResponse } from '../services/aiService';

// Dans handleSubmit
const botResponse = await getAIResponse(inputValue, `L'élève a ${points} points`);
```

## 📁 Structure du Projet

```
NovaLearn/
├── src/
│   ├── components/
│   │   ├── Dashboard.jsx      # Tableau de bord
│   │   ├── MathQuiz.jsx        # Quiz de maths
│   │   ├── Mascot.jsx          # Chatbot IA
│   │   └── *.css               # Styles des composants
│   ├── App.jsx                 # Composant principal
│   └── main.jsx                # Point d'entrée
├── public/                      # Fichiers statiques
└── package.json                # Dépendances
```

## 🎨 Technologies Utilisées

- **React 19** - Framework UI
- **Vite** - Build tool
- **CSS3** - Animations et styles modernes
- **Anthropic SDK** - IA conversationnelle (optionnel)

## 💡 Démo Rapide

1. **Accueil** : Voir les statistiques et badges
2. **Quiz Maths** : Résoudre des problèmes et gagner des points
3. **Nova (IA)** : Poser des questions et recevoir de l'aide

## 🎯 Évolutions Futures

- [ ] Mode Parents avec tableaux de bord détaillés
- [ ] Plus de matières (lecture, sciences)
- [ ] Système de niveaux adaptatifs
- [ ] Rapports de progression
- [ ] Mode multijoueur
- [ ] Support mobile natif

## 📝 Notes pour le Hackathon

**Points forts à présenter :**
1. Interface ludique et engageante
2. Gamification avec points et badges
3. Explications pédagogiques adaptées
4. Prêt pour intégration IA complète
5. Code modulaire et extensible

**Ce qui fonctionne maintenant :**
- ✅ Quiz interactif complet
- ✅ Système de récompenses
- ✅ Chatbot avec réponses contextuelles
- ✅ Design responsive

**Pour impressionner les juges :**
- Montrez la progression des badges
- Démontrez les explications pédagogiques
- Soulignez l'approche gamifiée
- Expliquez l'architecture extensible

## 📧 Support

Pour toute question sur le code, consultez les commentaires dans les fichiers source.

Bon hackathon ! 🚀
