# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Build & Run Commands

### Java Environment
SDKMAN is configured in bash for Java version management. Use `bash -l` to run Java/Maven commands with the correct environment:
```bash
bash -l -c 'sdk use java 21.0.2-open && mvn spring-boot:run'
```

### Backend (Spring Boot 3.4.1 / Java 21 / Maven)
```bash
cd backend
mvn clean package          # Build
mvn spring-boot:run        # Run (port 8080)
mvn test                   # Run all tests
mvn test -Dtest=ClassName  # Run single test class
```

### Frontend (React 19 / Vite / npm)
```bash
cd frontend
npm install                # Install dependencies
npm run dev                # Dev server (port 5173)
npm run build              # Production build
npm run lint               # ESLint
```

### Docker (MySQL)
```bash
docker compose up -d       # Start MySQL + Adminer
docker compose down        # Stop services
docker compose down -v     # Stop and delete data
```

## Architecture

### Monorepo Structure
- `backend/` - Spring Boot REST API with Spring Security, JPA, MySQL
- `frontend/` - React 19 SPA with Tailwind CSS, React Router, Axios

### Backend Layers
```
com.learningapp/
├── config/       # SecurityConfig, CorsConfig
├── controller/   # REST endpoints (thin, delegates to services)
├── service/      # Business logic (stateless)
├── repository/   # Spring Data JPA
├── entity/       # JPA entities
├── dto/          # Request/Response DTOs (separate from entities)
└── exception/    # GlobalExceptionHandler, custom exceptions
```

### Frontend Structure
```
src/
├── components/   # Reusable UI components
├── pages/        # Route-level components
├── hooks/        # Custom React hooks
└── services/     # API client (axios with interceptors)
```

### API Proxy
Frontend Vite proxies `/api` requests to `http://localhost:8080`. Backend context path is `/api`.

### Security
- Stateless sessions (JWT-ready)
- Public endpoints: `/health/**`, `/auth/**`, `/public/**`
- All other endpoints require authentication
- CORS configured for localhost:5173 and localhost:3000

### Environment Variables
Database config uses environment variables with defaults:
- `DB_HOST` (localhost), `DB_PORT` (3306), `DB_NAME` (learning_app)
- `DB_USERNAME` (learning_user), `DB_PASSWORD` (learning_password)

## Coding Conventions

### Backend
- Use constructor injection (no @Autowired annotation)
- Keep controllers thin - delegate business logic to services
- Use DTOs for API payloads, separate from JPA entities
- Throw `ResourceNotFoundException` for 404 responses

### Frontend
- Tailwind utility classes for styling
- Custom component classes defined in index.css: `.btn`, `.btn-primary`, `.btn-secondary`, `.input`, `.card`
- API calls go through `services/api.js` which handles auth tokens and error responses
