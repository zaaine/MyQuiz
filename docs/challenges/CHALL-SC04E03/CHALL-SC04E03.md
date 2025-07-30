## Challenge
### Exercice n°1 : Sauvegarder les informations du fichier en BDD
- Créer un modèle prisma avec les champs 
	- `id` : Entier clé primaire
	- `size`: Entier
	- `newFilename` : Chaîne de caractère avec contrainte unique
	- `originalFilename` : Chaîne de caractère
	- `mimetype`: Chaîne de caractère
- Lors de l'upload sauvegarder les informations du fichier uploader en BDD

### Exercice n°2 : Récupérer un fichier
- Créer une route `/api/files/:id`
- Depuis cette route récupérer et renvoyer le fichier correspondant à l'id

### (Bonus) Exercice n°3 : Modifier les images en live
- installer et utiliser le module `sharp` (https://www.npmjs.com/package/sharp) pour gérer la modification des images.
- Les modifications possible seront passé dans les query params
	- Exemple : `/api/files/12?resize=240x500`
- On devra pouvoir :
	- resize
	- rotate
	- blur
	- negate
	- tint
