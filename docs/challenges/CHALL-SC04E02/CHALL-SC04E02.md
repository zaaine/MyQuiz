# Challenge

## Exercice n°1 : `/api/logs`
- Dans le microservice `log-service`
- Ajouter une route en `GET` sur `/api/logs` qui permettra de récupérer la liste de logs.
- Limiter par défaut le nombre de résultat à 100
- Retourner les informations au format JSON

## Exercice n°2 : Filtre sur les logs
- Dans le microservice `log-service`
- Sur la route `/api/logs` pouvoir filtrer grâce au queryParams sur
	- `level`
	- `service`
	- `method`
	- `status_code`
- Filtrer sur le timestamp avec les queryParams
	- `after` 
	- `before`
	- exemple de valeur `2025-07-28T13:30:00.000Z`
- Renseigner un queryParams
	- `q` qui permettra de faire une recherche de type `ILIKE` sur les champs `message` et `url`
- Pouvoir spécifier le nombre de donnée récupérer avec le queryParams
	- `limit` : nombre

N'hésite pas à créer un schéma zod pour te simplifier la vie 😉

## (Bonus) Exercice n°3 : Upload d'image
- Créer un nouveau service nommé `file-upload-service`
- Configurer le projet (express, tsx, ...)
- Installer la dépendance `formidable` (https://github.com/node-formidable/formidable)
- Créer une nouvelle route `/api/upload` en `POST`
- Utiliser `formidable` pour gérer l'upload de fichier en spécifiant un dossier de destination dans le projet.

