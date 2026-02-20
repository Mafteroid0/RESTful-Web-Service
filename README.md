# RESTful Web Service

![Java](https://img.shields.io/badge/Java-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white)
![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react&logoColor=61DAFB)
![WildFly](https://img.shields.io/badge/WildFly-1D2632?style=for-the-badge&logo=jboss&logoColor=white)

---

## Технологический стек

### Backend (Java EE / Jakarta EE)
*   **Server:** WildFly 26+
*   **Build Tool:** Gradle
*   **API:** JAX-RS (REST)
*   **Logic:** EJB (@Stateless)
*   **Database:** HSQLDB (Server Mode)
*   **ORM:** JPA (Hibernate)
*   **Security:** JWT (Java Web Token), BCrypt

### Frontend (React)
*   **Core:** React 18
*   **Build Tool:** npm
*   **State Management:** Redux Toolkit
*   **Routing:** React Router Dom v6
*   **UI Components:** PrimeReact + PrimeFlex
*   **HTTP:** Axios (with Interceptors)
*   **Graphics:** HTML5 Canvas API

---

## Инструкция по запуску

### Предварительные требования
*   JDK 11 или 17
*   Node.js (v16+)
*   WildFly Application Server
*   HSQLDB (запущен на порту `9001`)

### 1. База данных
Убедитесь, что в `standalone.xml` вашего сервера WildFly настроен DataSource:
`JNDI: java:/Lab4DS`

### 2. Сборка Backend
```bash
cd backend
./gradlew clean build
```
### 3. Запуск Frontend

```bash
cd frontend
npm install
npm start
```