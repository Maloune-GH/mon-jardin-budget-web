# Mon Jardin Budget — BETA 0

Un petit jeu cosy pour suivre son budget : on ajoute ses dépenses comme des cartes, on les trie dans des catégories avec une limite par mois, et un jardin illustré grandit (ou subit un orage si on dépasse).

Site 100 % statique (HTML + JavaScript), sans build : il suffit d'héberger ce dossier.

---

## 1. Mettre la BETA en ligne avec GitHub Pages (5 minutes)

1. Sur GitHub : **New repository** → nom `mon-jardin-budget` → **Public** → *Create repository*.
2. Sur la page du dépôt : **Add file › Upload files**, puis glisser **tout le contenu** de ce dossier
   (y compris le fichier caché `.nojekyll` s'il apparaît) → *Commit changes*.
3. **Settings › Pages** → *Source* : **Deploy from a branch** → Branch **main**, dossier **/ (root)** → *Save*.
4. Après 1 à 2 minutes, le site est en ligne à l'adresse :
   `https://<nom-utilisateur>.github.io/mon-jardin-budget/`

C'est cette adresse qu'on partage aux testeurs. Ils n'ont rien à installer.

### Mode essai (par défaut)

Tant que `firebase-config.js` n'est pas rempli, le site démarre en **mode essai** :
- on crée un pseudo + mot de passe et on joue normalement ;
- la sauvegarde est automatique, mais **seulement sur l'appareil et le navigateur utilisés**
  (pas de synchronisation téléphone ↔ ordinateur).

C'est suffisant pour tester la BETA.

---

## 2. (Optionnel) Activer les vrais comptes synchronisés — Firebase, gratuit

Pour qu'un joueur retrouve sa partie sur tous ses appareils :

1. https://console.firebase.google.com → **Créer un projet** (Analytics facultatif).
2. **Build › Authentication › Commencer** → onglet *Sign-in method* → **Adresse e-mail/Mot de passe** → Activer.
   (Le jeu transforme le pseudo en identifiant technique : les joueurs n'ont pas besoin d'e-mail.)
3. **Build › Firestore Database › Créer une base de données** → emplacement `eur3` → mode **production**.
4. Onglet **Règles** de Firestore : remplacer par le contenu de `firestore.rules` → **Publier**.
5. **Paramètres du projet › Vos applications › icône Web `</>`** → enregistrer l'app →
   copier les valeurs `apiKey`, `authDomain`, `projectId`, `storageBucket`, `messagingSenderId`, `appId`
   dans **`firebase-config.js`** et committer.

Le site passe automatiquement en mode « comptes en ligne ». Les valeurs de `firebase-config.js`
ne sont pas secrètes (elles sont prévues pour un site public) : la sécurité vient des règles Firestore.

---

## Contenu du dossier

| Fichier | Rôle |
|---|---|
| `index.html` | Le jeu complet (interface, dessins, logique) |
| `fb.js` | Connexion Firebase (comptes + sauvegarde en ligne) |
| `fb-local.js` | Mode essai : comptes et sauvegarde sur l'appareil |
| `firebase-config.js` | Réglages Firebase du projet (à remplir pour la synchro) |
| `firestore.rules` | Règles de sécurité : chaque joueur ne lit/écrit que sa partie |
| `sw.js`, `manifest.webmanifest`, icônes | Installation sur l'écran d'accueil + fonctionnement hors connexion |
| `.nojekyll` | Demande à GitHub Pages de servir les fichiers tels quels |

## Tester en local

```bash
cd mon-jardin-budget
python3 -m http.server 8000
# puis ouvrir http://localhost:8000
```

## Retours de test

Merci de noter pour chaque bug : appareil + navigateur, ce qui a été fait, ce qui était attendu, ce qui s'est passé
(une capture d'écran aide beaucoup). Voir `CHANGELOG.md` pour le contenu de cette version.
