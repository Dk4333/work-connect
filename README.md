# Tripfactory WorkConnect

![Tripfactory WorkConnect](frontend/public/landing-bg.jpeg)

*"Turning Employee Rewards into Travel Revenue"*

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | Next.js 14, TypeScript, Tailwind CSS, Shadcn UI |
| **Backend** | Java Spring Boot (REST APIs) |
| **Database** | PostgreSQL |
| **Auth** | JWT-based Role-Based Access Control (RBAC) |

---

## Key Features

- [x] **Role-Based Access Control (RBAC):** Separate dashboards for Admins and Employees.
- [x] **Dynamic Split Payment Slider:** Seamless blend of corporate credits and personal cash.
- [x] **Work Score™ Verification System:** Quantified reliability metrics for remote work compatibility.
- [x] **Transaction Ledger & Wallet Management:** Full transparency with credit/debit history.
- [x] **Property Details with Amenities:** Rich product pages showcasing WiFi, workspace, and leisure features.
- [x] **Responsive Design:** Mobile-first UI built with modern design systems.

---

## Setup Instructions

### Prerequisites

- **Node.js** 18+ (for Frontend)
- **Java JDK** 17+ (for Backend)
- **Maven** 3.8+ (for Backend)
- **PostgreSQL** 15+ (for Database)

### Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

Access the application at: `http://localhost:3000`

### Backend Setup

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

API will be available at: `http://localhost:8081`

### Database Configuration

Update `backend/src/main/resources/application.properties` with your PostgreSQL credentials:

```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/workconnect
spring.datasource.username=your_username
spring.datasource.password=your_password
```

---

## Team Members

- **[Yuvin Raja](https://github.com/yuvin-tf)** – Frontend Developer & UI/UX Designer
- **[Deepak Kumar Ojha](https://github.com/Dk4333-tf)** – Backend and Database Developer
- **[Chinmay Sanjay Tavarej](https://github.com/Chinmay221100)** – Backend and Database Developer

---

## License

This project is proprietary to **Tripfactory** and developed as part of an internal innovation initiative.

---

## Acknowledgments

Built with passion during the Tripfactory Hackathon 2026. Special thanks to the leadership team for fostering a culture of innovation and employee-centricity.

---

**Ready to transform how companies reward their best talent?** Let's turn employee appreciation into a competitive advantage.
