# 🚀 CareerPathAI

CareerPathAI is a full-stack career recommendation platform designed to help students identify suitable career paths based on their skills, interests, and educational background.

The platform provides personalized career recommendations along with skill-gap insights, learning roadmaps, and career-related resources through an interactive dashboard.

---

## 🌐 Live Demo

🔗 **Live Application:** https://career-path-ai-kohl.vercel.app/

---

## ✨ Features

- 🔐 User Registration and Login
- 👤 User Profile Management
- 🧠 Skill and Interest Analysis
- 🎯 Personalized Career Recommendations
- 📊 Interactive Career Dashboard
- 🛣️ Career Learning Roadmaps
- 💻 Recommended Technologies and Skills
- 📄 PDF Career Reports
- 📈 Data Visualization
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
- Vercel – Frontend
- Render – Backend
- Neon – PostgreSQL Database

---

## 🏗️ System Architecture

```text
                  ┌──────────────────────┐
                  │      User / Client   │
                  └──────────┬───────────┘
                             │
                             ▼
                  ┌──────────────────────┐
                  │   React Frontend     │
                  │       Vite           │
                  └──────────┬───────────┘
                             │ REST API
                             ▼
                  ┌──────────────────────┐
                  │  Spring Boot Backend │
                  │       Java           │
                  └──────────┬───────────┘
                             │ JPA / Hibernate
                             ▼
                  ┌──────────────────────┐
                  │ PostgreSQL Database  │
                  │        Neon          │
                  └──────────────────────┘
