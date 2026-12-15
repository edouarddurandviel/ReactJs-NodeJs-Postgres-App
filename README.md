## ReactJs-NodeJs-Postgres-App

Lastest version of app: 11/12/2026 15h18 **node v26.13.1**

**auth argon2Async** uniquement disponible à partir de la version **node: v24.7.0** 

- Frontend: "React", redux, "ReactHookForms", 'Formiz", "Formik", "Tanstask React Query"
- Backend: "node.js", "express.js, minio.js" connecté à une base de données relationnelle, "Postgres". Gestion de documents avec Minio Object Storage / S3. **pino.js** loggers et "OpenTelemetry".

Utilisation de **react-persist** pour la sauvegarde des utilisateurs connectés. 

### Docker

Initialisation de **Postgres** et importation de la base donnnées.
Initialisation de **MinIO** et importation des archives de documents "data-storage".
Initialisation de **OpenTelemetry** Traces, Metrics et Logs.

```bash
docker compose up -d
```

## Api URL

homepage: http://localhost:5173



