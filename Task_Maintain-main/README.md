# Project Manager

A clean full-stack CRUD app with an Angular frontend and a Spring Boot backend.

## Stack

- Frontend: Angular
- Backend: Spring Boot
- Database: H2 in-memory database
- Styling: Bootstrap plus custom UI polish

## Project Layout

- `backend` - Spring Boot REST API
- `frontend` - Angular dashboard UI

## Backend

1. Open a terminal in `backend`
2. Run `mvn spring-boot:run`
3. API base URL: `http://localhost:8080/api/projects`
4. H2 console: `http://localhost:8080/h2-console`

## Frontend

1. Open a terminal in `frontend`
2. Run `npm install`
3. Run `npm start`
4. Open the app at `http://localhost:4200`

## Features

- Create, view, edit, and delete projects
- Track title, owner, description, status, priority, and due date
- Seed data for a quick first run
- Clean single-screen dashboard layout

## API Endpoints

- `GET /api/projects`
- `GET /api/projects/{id}`
- `POST /api/projects`
- `PUT /api/projects/{id}`
- `DELETE /api/projects/{id}`
