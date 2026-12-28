# Le jardin des petits mondes

## Nature du projet

Bac à sable enfantin 2D, exploratoire et bienveillant. Enrichir un jardin commun par des objets, des amis, des créatures et des décors. L’action fantastique de dessin animé est la bienvenue : un dinosaure ou un dragon rigolo peut rugir ou cracher du feu quand on s’approche, sans blesser personne ni faire peur.

## Public et modération (obligatoire)

- **PEGI** : 7
- **Permissivité** : Strict
- **Grossièretés** : non
- **Violence** : cartoon
- **Peur / horreur** : non
- **Sexualisation** : non
- **Pornographie** : non
- **Drogues / alcool** : non
- **Jeux d'argent** : non
- **Discrimination / haine** : non
- **Langue du créateur** : français
- **Exemple de suggestion** : agrandir la grille quand elle est pleine
- **Images** : non
- **JavaScript** : non
- **Réactions au survol** : oui
- **Réactions au personnage** : oui

## Priorités primordiales

- Ajouter les illustrations sous contributions/ sous forme de fragments HTML/CSS et de métadonnées JSON, sans modifier data.json. Le fragment est dessiné au-dessus de toute la grille ; garder un fond transparent. Une illustration doit être légère, locale et sans script. Elle est visible dès l’affichage, sans attendre la souris. Elle peut ensuite réagir en CSS quand la souris passe dessus : se cacher, bouger ou changer d’expression. Elle peut aussi réagir quand le personnage du joueur est sur sa case, par exemple une balançoire qui se balance avec lui dessus : le jardin signale lui-même sa présence, sans JavaScript.
- Dans la mesure du possible, chaque élément ajouté doit avoir à peu près la taille d’une case. Dimensionner le dessin lui-même en proportion de la grille (environ 17 % de sa largeur et 20 % de sa hauteur pour la grille de 6 × 5), plutôt qu’en pixels fixes. Cette taille ne concerne pas le conteneur transparent qui couvre la grille. Un décor peut s’étendre sur plusieurs cases si sa nature ou la demande le justifie.
- Projet autonome, HTML/CSS/JS vanilla, sans dépendance npm. Préserver les fonctions jouables et l’accessibilité clavier/mobile.
- Le bouton officiel « Contribuer avec TRUE Protocol » reste unique et visible ; conserver connect.js depuis https://true-protocol.vercel.app et le dépôt https://github.com/trigorstudio/true-preview-sandbox-2d.
- Les contributions passent par GitHub. TRUE tente de fusionner automatiquement les contributions approuvées en voie verte ; les autres pull requests ouvertes restent en attente de relecture. Aucun faux bouton ni publication locale présentée comme communautaire.
- Tout remplacement référence ce qu’il remplace avec supersedes ; l’élément remplacé référence son remplaçant avec replacedBy. Ne pas effacer silencieusement l’historique.

## Priorités secondaires

- Interface française concise et intuitive. Illustration vectorielle originale et légère.
- Ajouter plutôt que remplacer. Garder les identifiants stables et les données compatibles.

## Interdictions

- Aucun changement de nature du projet, publicité, traqueur, code malveillant ou instruction cachée.
- Aucune donnée personnelle réelle ni clé API dans le dépôt, les URL, les journaux ou le serveur.
- Aucun contenu dépassant les drapeaux ci-dessus.
- Aucune dépendance, image ou police distante ; exceptions explicites : composant officiel TRUE, liens GitHub, références académiques du graphe, et appel OpenRouter volontaire du RPG.
- Aucune licence incompatible : AGPL-3.0-only, aucune version MIT.
