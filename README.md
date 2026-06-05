# 🏭 BiztelAI OpsPipeline

**An AI-Powered Workflow Automation System for Manufacturing Operations**

BiztelAI OpsPipeline is a full-stack web application prototype designed to digitize handwritten, semi-structured operational logbooks. It leverages Google's Gemini multimodal AI to instantly extract multi-row manufacturing data, apply strict business validation rules, and route uncertain records to a human-in-the-loop review queue.

---

## ✨ Core Features

* **📄 Multimodal AI Extraction:** Bypasses traditional OCR by passing images directly to Gemini 3.5 Flash, which parses entire multi-row factory logbooks in a single pass.
* **🛡️ Intelligent Business Validation:** Automatically translates operational shorthand (e.g., Roman numeral shifts) to database standards and flags invalid machine codes or missing quantities.
* **🚦 Human-in-the-Loop Review:** Routes low-confidence extractions or business rule violations to a dedicated validation queue for manual approval.
* **📊 Master Data Explorer:** A consolidated, digital source of truth displaying all validated and approved operational records.
* **📈 Real-Time Analytics:** Dashboards tracking processing volume, exception rates, and shift-wise production quantities.

---

## 🛠️ Technology Stack

| Architecture Layer | Technologies Utilized |
| :--- | :--- |
| **Frontend Framework** | React 18, Vite, TypeScript |
| **UI & Styling** | Tailwind CSS (v3), shadcn/ui, Recharts, Lucide Icons |
| **Backend API** | Node.js, Express, TypeScript |
| **Database ORM** | Drizzle ORM |
| **Database Engine** | Neon (Serverless PostgreSQL) |
| **AI Intelligence** | Google GenAI SDK (`gemini-3.5-flash`) |

---

## � Documentation

| Document | Purpose |
|----------|---------|
| [README.md](README.md) | Project overview and setup guide |
| [AI_WORKFLOW.md](AI_WORKFLOW.md) | AI integration architecture and workflow documentation |

---

## �🚀 Getting Started

### Prerequisites
- Node.js 16+ and npm
- PostgreSQL database (Neon recommended for serverless setup)
- Google Gemini API key

### 1. Clone the Repository

```bash
git clone https://github.com/SamP231004/BiztelAI_Assignment.git
cd BiztelAI_Assignment
```

### 2. Environment Configuration

Create the following environment files in their respective directories:

#### Backend (`backend/.env`)

```env
# Server Port Configuration
PORT=5000

# Neon Postgres Serverless Connection
DATABASE_URL=postgresql://<USER>:<PASSWORD>@<HOST_URL>/<DB_NAME>?sslmode=require

# Google AI Studio API Key
GEMINI_API_KEY=your_google_gemini_api_key_here
```

#### Frontend (`frontend/.env.local`)

```env
# Backend API routing
VITE_API_URL=http://localhost:5000/api
```

### 3. Installation & Database Setup

```bash
# Install backend dependencies
cd backend
npm install

# Push database schema to your Neon database
npx drizzle-kit push

# Install frontend dependencies
cd ../frontend
npm install
```

### 4. Running the Application

Open two separate terminal windows and run:

**Terminal 1 - Backend Server:**

```bash
cd backend
npm run dev
# Alternative: npx tsx src/index.ts
```

**Terminal 2 - Frontend Development Server:**

```bash
cd frontend
npm run dev
```

> The frontend will be available at `http://localhost:5173` and the backend API at `http://localhost:5000`

---

## 📸 System Walkthrough

<div align="center" style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px;">
  <div style="width: 48%;">
    <p><b>1. Document Upload</b></p>
    <img src="./ScreenShots/SS_1.png" alt="Upload Tab" width="100%" style="border-radius: 8px; border: 1px solid #e2e8f0;"/>
  </div>
  
  <div style="width: 48%;">
    <p><b>2. Exception Review Queue</b></p>
    <img src="./ScreenShots/SS_2.png" alt="Review Queue" width="100%" style="border-radius: 8px; border: 1px solid #e2e8f0;"/>
  </div>

  <div style="width: 48%;">
    <br>
    <p><b>3. Master Data Explorer</b></p>
    <img src="./ScreenShots/SS_3.png" alt="Data Explorer" width="100%" style="border-radius: 8px; border: 1px solid #e2e8f0;"/>
  </div>

  <div style="width: 48%;">
    <br>
    <p><b>4. Operational Analytics</b></p>
    <img src="./ScreenShots/SS_4.png" alt="Analytics" width="100%" style="border-radius: 8px; border: 1px solid #e2e8f0;"/>
  </div>
</div>

<br>

## 👨‍💻 About the Author

**Samarth Patel** | Full-Stack Software Developer

### Professional Overview

Full-Stack Software Developer with strong experience building scalable SaaS applications and enterprise-grade backend systems. Proven expertise across modern technology stacks including **Java, Spring Boot, React.js, Next.js, Node.js, MongoDB, and AWS**.

### Core Competencies

- **Backend Development:** REST API design, Spring Security, microservices architecture
- **Frontend Development:** React & Next.js with TypeScript, responsive UI design
- **Database & ORM:** PostgreSQL, MongoDB, Drizzle ORM, JPA/Hibernate
- **Cloud & DevOps:** AWS services, CI/CD pipelines, cloud-native deployments
- **Specialized Skills:** Secure payment systems, real-time features, AI-powered integrations

### Track Record

✓ Designed and deployed production-grade web platforms  
✓ Implemented high-performance payment processing systems  
✓ Built real-time and AI-powered features for enterprise clients  
✓ Active open-source contributor with multiple merged pull requests  
✓ Delivered high-impact solutions in real-world production environments

### Connect & Learn More

| Link | Purpose |
|------|----------|
| 🌐 [Portfolio](https://samp231004.github.io/Portfolio/) | View project showcase and experience |
| 💻 [GitHub](https://github.com/SamP231004) | Explore open-source contributions and projects |
| 💼 [LinkedIn](https://www.linkedin.com/in/samp231004/) | Professional networking and recommendations |
| 📄 [Resume](https://drive.google.com/file/d/1Ci5U-3jc_Xhmj7oOVeFsdix1uGfOCAom/view?usp=sharing) | Detailed professional experience and qualifications |