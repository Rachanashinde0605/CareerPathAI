# 🚀 CareerPathAI

CareerPathAI is a full-stack career recommendation platform designed to help students identify suitable career paths based on their skills, interests, and educational background.

The platform provides personalized career recommendations, career insights, learning roadmaps, technology recommendations, and downloadable career reports through an interactive dashboard.

---

## 🌐 Live Demo

🔗 **Live Application:**  
https://careerpath-frontend-3zst.onrender.com/

---

## ✨ Features

- 🔐 User Registration and Login
- 👤 User Authentication
- 🧠 Skills and Interests Analysis
- 🎯 Personalized Career Recommendations
- 📊 Interactive Career Dashboard
- 🛣️ Career Learning Roadmaps
- 💻 Technology and Skill Recommendations
- 📈 Career Data Visualization
- 📄 PDF Career Report Generation
- 🗄️ PostgreSQL Database Integration
- ☁️ Cloud Deployment

---

## 🛠️ Tech Stack

### Frontend

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router
- Chart.js
- jsPDF

### Backend

- Java
- Spring Boot
- Spring Data JPA
- Hibernate
- REST APIs
- Maven

### Database

- PostgreSQL
- Neon PostgreSQL

### Deployment

- Render – Frontend
- Render – Backend
- Neon – PostgreSQL Database

---

## 🏗️ System Architecture

```text
                    ┌──────────────────┐
                    │      User        │
                    └────────┬─────────┘
                             │
                             ▼
                    ┌──────────────────┐
                    │ React Frontend   │
                    │     Render       │
                    └────────┬─────────┘
                             │
                         REST API
                             │
                             ▼
                    ┌──────────────────┐
                    │ Spring Boot      │
                    │ Backend          │
                    │     Render       │
                    └────────┬─────────┘
                             │
                        JPA / Hibernate
                             │
                             ▼
                    ┌──────────────────┐
                    │ PostgreSQL       │
                    │     Neon         │
                    └──────────────────┘
