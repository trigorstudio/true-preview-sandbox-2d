# Le jardin des petits mondes

Bac à sable enfantin 2D, exploratoire, doux et sans violence. Enrichir un jardin commun par des objets, des amis et des décors.

## Lancer

Node 24 recommandé, sans dépendance à installer.

```sh
npm run build
npm start
```

Ouvrir http://127.0.0.1:4173. PORT et HOST sont configurables. Ce projet et ses données sont publics ; le portail privé TRUE Space qui le présente est une application distincte.

## Contribuer

Utiliser le **vrai bouton TRUE Protocol** dans la page. Il ouvre le service officiel et cible ce dépôt. L’app GitHub TRUE Protocol doit avoir accès au dépôt dans les installations du propriétaire ; le composant seul ne prouve pas cette autorisation. Lire [true.md](true.md) avant toute contribution. Les modifications partagées sont proposées sur GitHub, pas sauvegardées dans le stockage local des visiteurs.

Les illustrations TRUE sont découvertes automatiquement dans `contributions/` : un fichier HTML, un fichier CSS et un fichier JSON de métadonnées du même nom. Elles se superposent au jardin dans des iframes sans scripts ; aucun ajout dans `data.json` n’est nécessaire. Garder le fond transparent et ne pas supposer que le fragment reçoit des clics ou des survols.

Les fonctions de jeu et les presets locaux restent dans le navigateur. Aucune synchronisation multijoueur ni contribution communautaire silencieuse. 

## Fichiers

- index.html, app.js, style.css, base.css, common.js : interface autonome.
- data.json : contenu communautaire.
- server.mjs : serveur local sans dépendance, avec la route `api/data` qui rassemble les contributions à chaque requête.
- true.md : directives des contributions TRUE.

Le serveur charge les fichiers de la révision qu’il exécute. Le jardin sur `/demos/` de TRUE Protocol charge les illustrations depuis la branche par défaut sur GitHub, sans copie manuelle. En cas d’échec du chargement, le jardin de base reste disponible depuis `data.json`.

## Licence

[GNU AGPL-3.0-only](LICENSE). Les illustrations originales sont sous la même licence.
