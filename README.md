# 🏥 Hospital Management System

A comprehensive hospital management system built with Vue.js frontend, Laravel backend, and MySQL database, all running in Docker containers.

## 🎯 Features

### Core Features (MVP)
- **User Authentication**: Role-based login (Admin, Doctor, Receptionist)
- **Patient Management**: Add, edit, delete, and search patient records
- **Doctor Management**: Manage doctor profiles and specializations
- **Appointment Scheduling**: Book appointments between patients and doctors
- **Dashboard**: Role-specific dashboards with statistics
- **Responsive UI**: Modern interface with Tailwind CSS

### Tech Stack
- **Frontend**: Vue.js 3 + Tailwind CSS
- **Backend**: Laravel 10 + PHP 8.2
- **Database**: MySQL 8.0
- **Testing**: Playwright (E2E tests)
- **Containerization**: Docker & Docker Compose

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose installed
- Node.js 18+ (for running tests)

### Installation

1. **Clone and setup the project:**
```bash
git clone <repository-url>
cd hospital
```

2. **Start the application:**
```bash
docker-compose up -d
```

3. **Access the application:**
- Frontend: http://localhost:3000
- Backend API: http://localhost:8000
- phpMyAdmin: http://localhost:8080

### Default Login Credentials

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@hospital.com | password |
| Doctor | doctor@hospital.com | password |
| Receptionist | receptionist@hospital.com | password |

## 🧪 Running Tests

1. **Install test dependencies:**
```bash
cd tests
npm install
npx playwright install
```

2. **Run tests:**
```bash
# Run all tests
npm test

# Run tests with UI
npm run test:ui

# Run tests in headed mode
npm run test:headed
```

## 📁 Project Structure

```
hospital/
├── backend/                 # Laravel API
│   ├── app/
│   │   ├── Http/Controllers/
│   │   └── Models/
│   ├── routes/
│   └── config/
├── frontend/               # Vue.js SPA
│   ├── src/
│   │   ├── components/
│   │   ├── views/
│   │   ├── stores/
│   │   └── router/
│   └── public/
├── database/               # Database initialization
│   └── init.sql
├── tests/                  # Playwright E2E tests
│   ├── login.spec.js
│   ├── patients.spec.js
│   └── appointments.spec.js
└── docker-compose.yml
```

## 🔧 Development

### Backend Development
The Laravel backend provides RESTful APIs for:
- Authentication (`/api/login`, `/api/logout`, `/api/me`)
- Patient management (`/api/patients`)
- Doctor management (`/api/doctors`)
- Appointment management (`/api/appointments`)
- Dashboard data (`/api/dashboard`)

### Frontend Development
The Vue.js frontend includes:
- Authentication store (Pinia)
- Role-based routing
- Responsive components
- API integration with Axios

### Database Schema
- **users**: Authentication and role management
- **patients**: Patient information and medical history
- **doctors**: Doctor profiles and specializations
- **appointments**: Appointment scheduling and status

## 🐳 Docker Services

- **frontend**: Vue.js development server (port 3000)
- **backend**: Laravel API server (port 8000)
- **mysql**: MySQL database (port 3306)
- **phpmyadmin**: Database administration (port 8080)

## 🔐 Security Features

- JWT-based authentication
- Role-based access control
- Input validation and sanitization
- CORS configuration
- SQL injection prevention

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

## 🚀 Deployment

For production deployment:

1. Update environment variables in `docker-compose.yml`
2. Set `APP_ENV=production` in backend configuration
3. Configure proper database credentials
4. Set up SSL certificates
5. Use a reverse proxy (nginx) for production

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests for new functionality
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the documentation
- Review the test cases for usage examples
- Open an issue on GitHub
