# GlobalTech Enterprise - Infrastructure Hybride et Conteneurisée

Ce projet présente une architecture de transition numérique combinant des services modernes conteneurisés et des applications héritées (legacy), gérées via une passerelle unique et une base de données persistante.

## 🏗️ Architecture
- **Passerelle (Reverse Proxy)** : Nginx (Port 8081)
- **Application Moderne** : Node.js / Express (Routée sur `/`)
- **Base de Données** : PostgreSQL 15 avec volume persistant
- **Système Hérité (Legacy)** : Apache HTTP Server (Routé sur `/legacy`)

## 🚀 Lancement rapide (Docker Compose)
1. Cloner le dépôt :
   ```bash
   git clone [https://github.com/jobdesire/globaltech-enterprise.git](https://github.com/jobdesire/globaltech-enterprise.git)
   cd globaltech-enterprise
