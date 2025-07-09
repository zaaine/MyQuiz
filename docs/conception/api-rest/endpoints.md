# Liste de nos routes 

On documente l'API avant de la produire.

Base URL : 
- `/api`

## Quiz views

| Verbe | Chemin                   | Request | Response                  | Description     | Notes complémentaire                   | Pages |
| ----- | ------------------------ | ------- | ------------------------- | --------------- | -------------------------------------- | ----- |
| GET   | `/quizzes`               | -       | `Array<Quiz+Auteur+Tags>` | Tous les quiz   | Query params : `?order=recent&limit=5` | Home  |
| GET   | `/quizzes/:id`           | -       | `Quiz+Auteur,Tags`        | Un quiz complet |                                        | Jouer |
| GET   | `/quizzes/:id/questions` | -       | `Array<Questions,Choix>`  |                 |                                        |       |

- Exemple : je veux coder la home page qui présente les quelques quizzes les plus récents

Remarque, on aurait le choix : 
- `GET /quizzes/:id` qui renvoie Quiz+auteur+tags+questions+choix (1 seule requête à l'API)
- `GET /quizzes/:id` + `GET /quizzes/:id/questions` (2 requêtes à l'API)

## Quiz edition




## Quiz player


## User, administration, authentification



## Administation : niveau et tags

