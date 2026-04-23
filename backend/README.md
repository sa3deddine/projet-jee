# Backend Spring Boot + MongoDB

Ce dossier contient une base backend pour le projet frontend.

## Prerequis

- Java 17+
- Maven 3.9+
- MongoDB local ou distant

## Configuration

Variables d'environnement utilisees :

- `MONGODB_URI` (ex: `mongodb://localhost:27017/project_bolt`)
- `SERVER_PORT` (optionnel, par defaut `8080`)
- `JWT_SECRET` (chaine longue ou cle base64 pour signer les tokens)
- `JWT_EXPIRATION_MS` (optionnel, par defaut `86400000`)

## Lancer le backend

```bash
cd backend
mvn spring-boot:run
```

## Endpoints disponibles

- `GET /actuator/health`
- `POST /api/auth/register` (public)
- `POST /api/auth/login` (public)
- `GET /api/users`
- `GET /api/users/{id}`
- `POST /api/users`
- `PUT /api/users/{id}`
- `DELETE /api/users/{id}`
- `GET /api/terrains`
- `GET /api/terrains/{id}`
- `POST /api/terrains`
- `PUT /api/terrains/{id}`
- `DELETE /api/terrains/{id}`

Tous les endpoints `/api/users/**` et `/api/terrains/**` sont proteges par JWT.
Ajouter l'en-tete `Authorization: Bearer <token>`.

## CORS

Le frontend Vite est autorise sur `http://localhost:5173`.
