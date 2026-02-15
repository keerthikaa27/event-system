Event Operation System – MERN Event & Vendor Operations System

A full-stack Event and Vendor Management platform built using the MERN stack. This system helps admins manage events, assign vendors, track lifecycle, and evaluate vendor performance in a structured and automated way.

This project was designed as part of a real-world product engineering assignment and focuses on backend correctness, business logic, and scalable architecture.

What this project solves

In real-world event operations, multiple vendors such as catering, decoration, and security teams work together. Tracking progress, accountability, and performance becomes complex without a structured system.

This platform simplifies operations by:

Structuring vendor assignments

Automatically tracking event lifecycle

Measuring vendor performance using real data

Providing role-based dashboards for Admins and Vendors

Tech Stack
Frontend

React

Axios

Custom CSS (theme colors: #8D9B6A and #DAB692)

Role-based dashboards

Backend

Node.js

Express

MongoDB

Mongoose

JWT Authentication

Role-based authorization

Database

MongoDB Atlas

User Roles
Admin

Create and manage events

Assign vendors to events

Track event progress

Monitor vendor lifecycle

Evaluate vendor performance

View analytics and top vendor insights

Vendor

View assigned events

Accept or reject assignments

Mark work as completed

Track their own performance

Core Features
Event Lifecycle Automation

Each event follows a structured lifecycle:

draft → scheduled → ongoing → completed

The system automatically updates the event status based on vendor progress.

Vendor Assignment Lifecycle

Each vendor assignment has its own state:

assigned → accepted or rejected → completed

Smart Business Rules

The backend enforces strict validation and business logic:

A vendor cannot be assigned twice to the same event

Events cannot be completed unless all vendors finish their work

Vendors can update only their own assignments

Evaluations are allowed only after event completion

Vendor performance scores are calculated and stored on the backend

Vendor Performance Analytics

The Admin dashboard provides:

Total events handled by vendors

Average vendor performance score

Recent evaluations

Top-performing vendors

Completed assignments and feedback insights

Dashboard Highlights

Clean and modern UI

Event progress indicators

Activity timeline

Real-time lifecycle updates

Performance insights and analytics

Authentication and Security

JWT-based authentication

Role-based access control

Secure API endpoints

Backend validation of all business rules

Project Structure
event-system
 ├── backend
 ├── frontend
 └── README.md


This project follows a monorepo architecture for easier development and deployment.

How to run locally
1. Clone the repository
git clone https://github.com/keerthikaa27/event-system.git
cd event-system

2. Backend setup
cd backend
npm install


Create a .env file and add:

MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret


Run the backend:

npm start

3. Frontend setup
cd ../frontend
npm install
npm start

Deployment

This project can be deployed using:

Render for Backend

Vercel or Netlify for Frontend

MongoDB Atlas for Database

Key Learning Outcomes

Through this project, I gained hands-on experience in:

Designing real-world backend architecture

Enforcing business rules at the API layer

MongoDB aggregation and analytics

Role-based authentication and authorization

Full-stack system design

Building production-style dashboards

Future Improvements

Planned enhancements include:

Notifications for vendor updates

Event risk prediction using analytics

AI-driven vendor recommendations

Real-time updates using WebSockets

Calendar and scheduling integrations

Why this project matters

This is not just a CRUD application. It simulates real-world operational workflows and focuses on backend correctness, automation, and scalability.

Contact

If you would like to discuss this project or collaborate:

Keerthika Nimmagadda
Email: keerthikanimmagadda@gmail.com
LinkedIn: Keerthika Nimmagadda