# 🚀 Hirenest AI Job Portal

An AI-powered full-stack Job Portal that helps job seekers find opportunities, analyze resumes, receive AI-powered career insights, and manage applications through a modern, responsive interface.

---

## 📌 Overview

AI Job Portal is a modern recruitment platform built with **Next.js**, **React**, **TypeScript**, **Tailwind CSS**, **Neon PostgreSQL**, **Drizzle ORM**, and **Clerk Authentication**. It streamlines the hiring process by allowing users to create professional profiles, upload resumes, receive AI-driven resume analysis, search and apply for jobs, and monitor application status.

The platform combines traditional job portal functionality with Artificial Intelligence to improve resume quality and increase job matching efficiency.

---

## ✨ Features

### 👤 Authentication

* Secure authentication using Clerk
* Email and social login support
* Protected routes
* User profile management

### 💼 Job Management

* Browse available jobs
* Advanced job search
* Filter by category, location, and company
* Detailed job descriptions
* Save favorite jobs
* Apply directly

### 📄 Resume Analysis (AI)

* Upload resume (PDF)
* AI-powered resume evaluation
* ATS compatibility analysis
* Skill gap identification
* Resume improvement suggestions
* Resume scoring
* Keyword optimization recommendations

### 🤖 AI Career Assistant

* Career guidance
* Resume feedback
* Interview preparation tips
* Skill recommendations
* Personalized career insights

### 📊 Dashboard

* Application tracking
* Saved jobs
* Resume management
* Profile completion status
* User analytics

### 🎨 Modern UI

* Fully responsive design
* Mobile-friendly interface
* Clean and modern layout
* Smooth animations
* Fast performance

---

## 🛠️ Tech Stack

### Frontend

* Next.js 15
* React 19
* TypeScript
* Tailwind CSS
* Shadcn UI
* Lucide React

### Backend

* Next.js Server Actions
* API Routes
* Clerk Authentication

### Database

* Neon PostgreSQL
* Drizzle ORM

### AI

* Google Gemini API
* AI Resume Analysis
* AI Career Recommendations

### Storage

* UploadThing / File Upload
* PDF Resume Handling

### Deployment

* Vercel
* Render
* GitHub

---

## 📂 Project Structure

```text
AI-Job-Portal/
│
├── app/
├── components/
├── actions/
├── lib/
├── db/
├── hooks/
├── public/
├── styles/
├── utils/
├── middleware.ts
├── drizzle.config.ts
├── package.json
└── README.md
```

---

## ⚙️ Installation

### Clone the repository

```bash
git clone https://github.com/your-username/ai-job-portal.git
```

```bash
cd ai-job-portal
```

---

### Install dependencies

```bash
npm install
```

---

### Configure Environment Variables

Create a `.env.local` file.

```env
DATABASE_URL=

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=

GOOGLE_API_KEY=

UPLOADTHING_SECRET=
UPLOADTHING_APP_ID=

NEXT_PUBLIC_APP_URL=
```

---

### Generate Database

```bash
npm run db:generate
```

```bash
npm run db:push
```

---

### Start Development Server

```bash
npm run dev
```

Visit:

```text
http://localhost:3000
```

---

## 📸 Screens

* Home Page
* Authentication
* User Dashboard
* Job Listings
* Job Details
* Resume Upload
* AI Resume Analysis
* Profile Management

---

## 🔥 AI Resume Analysis

The AI engine evaluates resumes based on:

* ATS Compatibility
* Resume Score
* Technical Skills
* Soft Skills
* Missing Keywords
* Formatting
* Grammar
* Career Suggestions
* Improvement Tips

---

## 📈 Future Enhancements

* AI Mock Interview
* AI Cover Letter Generator
* Company Dashboard
* Recruiter Portal
* Resume Builder
* Real-time Notifications
* Email Alerts
* Job Recommendation Engine
* Interview Scheduler
* Admin Dashboard

---

## 🤝 Contributing

Contributions are welcome.

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push changes

```bash
git push origin feature-name
```

5. Open a Pull Request

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Eklavya**

B.Tech Computer Science Student

Passionate about Full-Stack Development, Artificial Intelligence, and building scalable web applications.

---

## ⭐ Support

If you found this project useful, consider giving it a **⭐ Star** on GitHub.
