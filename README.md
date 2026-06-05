# OBDS-java-angular
OBDS Java Angular Workshop

## Prerequisites / Install checks
Before running the application, make sure you have the required runtime tooling installed.

- Java: this project is compiled with Java 25 (see `pom.xml`). Verify your `java` command points to a JDK 25 installation:

```powershell
# show Java version (expect `25` in output)
java -version
```

If you don't have Java 25 installed, download and install a JDK 25 build from an upstream vendor (for example: https://jdk.java.net/25 or your preferred vendor). After installing, ensure your `JAVA_HOME` environment variable and `PATH` point to the JDK 25 install.

- Node / npm: the frontend requires Node and npm. Verify they are installed:

```powershell
node -v
npm -v
```

If Node or npm are missing, install Node from https://nodejs.org/ (LTS or latest stable) or use your OS package manager.

Notes:
- The `pom.xml` of this repo uses `java.version` = 25. If you prefer to compile and run with a different JDK version, update the `pom.xml` accordingly, but make sure your JDK and maven settings are consistent.

---

## Running the application (development)
This repository contains a Spring Boot backend and an Angular frontend that are run separately during development.

High-level steps:
1. Start the Spring Boot backend on port 8080.
2. Start the Angular dev server on port 4200. The frontend calls the backend at `http://localhost:8080`.

### Backend (Spring Boot)
From the repository root (where `pom.xml` is located):

```powershell
# run the backend
mvn spring-boot:run
```

The backend listens on `http://localhost:8080` (configured in `src/main/resources/application.properties`). The REST controllers are under `/api` (for example: `/api/todos`).

### Frontend (Angular)
Change to the `frontend` directory and start the dev server:

```powershell
cd frontend
npm install    # only the first time (or when dependencies change)
npm start      # runs `ng serve --port 4200`
```

This serves the UI at `http://localhost:4200`. The frontend application is configured to call the backend at `http://localhost:8080/api/todos` (see `src/app/todo.service.ts`). If you prefer using an Angular dev-server proxy, you can add a `proxy.conf.json` and change the `start` script in `frontend/package.json` to use `--proxy-config proxy.conf.json`.

### Quick test
- Open a browser and navigate to `http://localhost:8080/api/todos`. The backend should respond with a list of todos in JSON format.
- Open `http://localhost:4200` and the app should load and call `GET /api/todos` on the backend.

### Open slides
The presentation slides are available in the `slides` directory. You can open the slides using the command slidev slides.md --open

---

## Troubleshooting
- Port conflicts: if port 4200 or 8080 are already in use, stop the occupying process or change the port used by the server (`ng serve --port <port>` for frontend, Spring Boot `server.port` in `application.properties` for backend).
- Java mismatch: if `mvn` fails because of an unsupported Java version, install or switch to JDK 25 or adjust `maven.compiler.source` / `java.version` in `pom.xml`.
- Node / npm issues: remove `node_modules` and reinstall with `npm ci` or `npm install --legacy-peer-deps` if you encounter dependency resolution errors on older npm/node combos.