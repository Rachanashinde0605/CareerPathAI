# 🚀 CareerPath AI

CareerPath AI is a full-stack web application that helps users discover suitable career paths based on their skills and interests. The application provides personalized career recommendations, learning roadmaps, career insights, and downloadable PDF reports.

## 🌐 Live Demo

Frontend: https://careerpath-frontend-3zst.onrender.com

> **Note:** The backend is currently unavailable because the free PostgreSQL database hosted on Render has expired. The project works locally or can be restored by connecting it to a new PostgreSQL database (e.g., Neon, Supabase, or Render).

---

## ✨ Features

- 🔐 User Registration & Login
- 📊 Skill and Interest Analysis
- 💡 Career Recommendation Engine
- 🗺️ Personalized Learning Roadmaps
- 📈 Career Insights & Growth Paths
- 🛠️ Technology Recommendations
- 📄 PDF Report Generation
- 📊 Interactive Dashboard
- ☁️ Cloud Deployment

---

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- Tailwind CSS
- React Router

### Backend
- Java
- Spring Boot
- Spring Data JPA
- REST APIs

### Database
- PostgreSQL

### Tools & Deployment
- Render
- Maven
- Git & GitHub
- jsPDF

---

## 📂 Project Structure

```
CareerPathAI
│
├── frontend
│   ├── src
│   ├── public
│   └── package.json
│
├── backend
│   ├── src
│   ├── pom.xml
│   └── application.properties
│
└── README.md
```

---

## ⚙️ Installation

### Clone the Repository

```bash
git clone https://github.com/Rachanashinde0605/CareerPathAI.git
cd CareerPathAI
```

---

### Backend Setup

```bash
cd backend
```

Configure the PostgreSQL database credentials in `application.properties` or use environment variables:

```properties
spring.datasource.url=YOUR_DATABASE_URL
spring.datasource.username=YOUR_USERNAME
spring.datasource.password=YOUR_PASSWORD
```

Run the backend:

```bash
./mvnw spring-boot:run
```

---

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

---

## 📌 API Endpoints

### User

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/register` | Register a new user |
| POST | `/api/login` | Login user |

### Skills

| Method | Endpoint | Description |
|---------|----------|-------------|
| POST | `/api/skills` | Save user skills |

### Recommendation

| Method | Endpoint | Description |
|---------|----------|-------------|
| GET | `/api/recommend` | Generate career recommendation |

Example:

```
GET /api/recommend?skills=java&interests=backend
```

Response:

```
Backend Developer
```

---

## 📸 Screenshots

Add screenshots of:
- Login Page
- Registration Page
- Dashboard
- Career Recommendation
- PDF Report

---

## 🎯 Future Enhancements

- JWT Authentication
- Password Encryption
- AI/ML-based Recommendation Engine
- Resume Analyzer
- Career Assessment Quiz
- Email Notifications
- Admin Dashboard
- Improved UI/UX
- Mobile Responsiveness
- Deployment using Docker

---

## 📚 Key Learnings

This project provided hands-on experience with:

- Full-Stack Web Development
- REST API Development
- Spring Boot
- React.js
- PostgreSQL
- Database Integration
- API Testing
- Cloud Deployment
- Debugging Deployment Issues
- Git & GitHub Workflow

---

## 👩‍💻 Author

**Rachana Shinde**

GitHub: https://github.com/Rachanashinde0605

LinkedIn: https://www.linkedin.com/in/rachana-shinde-86b76731b/

---

⭐ If you found this project helpful, consider giving it a star!
