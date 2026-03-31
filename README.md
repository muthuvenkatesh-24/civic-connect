# CivicConnect

## 📌 Overview

CivicConnect is a **citizen-driven public issue awareness and action platform** designed to bridge the gap between citizens and civic authorities.
The platform not only allows users to explore and understand civic issues but also enables them to **report problems directly through an integrated email-based complaint system**.

Unlike traditional complaint portals, CivicConnect emphasizes:

* Awareness before action
* Community-driven prioritization
* Ethical and anonymous participation
* Real-time engagement without database dependency

---

## 🎯 Objectives

* Improve civic awareness among citizens
* Provide a structured platform for reporting issues
* Encourage community participation
* Enable direct communication with authorities via email
* Maintain a clean, accessible, and intuitive user interface

---

## 🚀 Key Features

### 1. Civic Awareness Engine

* Educates users about common civic issues
* Provides details such as:

  * Responsible authorities
  * Rights and duties
  * Preventive actions
* Includes extended issue exploration with search functionality

---

### 2. Community Prioritization Desk

* Displays community-supported issues
* Allows users to:

  * View top issues
  * Sort issues (ascending/descending based on support)
  * Support issues dynamically
* Shows detailed insights for each issue

---

### 3. Civic Impact Dashboard

* Visual representation of civic data
* Displays:

  * Issue trends
  * Category distributions
  * Simulated analytics

---

### 4. Anonymous & Ethical Reporting

* Ensures safe reporting without personal exposure
* Encourages responsible civic participation
* Redirects users to a dedicated complaint submission flow

---

### 5. Civic Action Suggestions

* Provides actionable guidance for citizens
* Suggests:

  * Immediate precautions
  * Community-level responses
  * Awareness measures

---

### 6. Civic Appreciation Board

* Highlights positive contributions of civil servants
* Displays top contributors of the week
* Allows users to post appreciation messages

---

### 7. Email-Based Complaint System (Core Feature)

* Users can submit complaints via a structured form
* Complaints are sent directly to the authority via email
* No database storage required
* Ensures fast and direct communication

---

## 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3 (Grid & Flexbox)
* JavaScript
* React (Functional Components)

### Backend

* Node.js
* Express.js
* Nodemailer (Email Service)

### Tools

* Cursor (AI-assisted development)
* Git & GitHub (Version Control)

---

## 🏗️ Project Structure

```
civic-connect/
│
├── public/               # Static files
├── src/                  # React frontend
│   ├── components/       # UI components
│   ├── App.js
│   └── App.css
│
├── server/               # Backend
│   ├── server.js         # Main server file
│   ├── package.json
│   └── .env              # Environment variables (not uploaded)
│
├── package.json
├── .gitignore
└── README.md
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```
git clone https://github.com/YOUR_USERNAME/civicconnect.git
cd civicconnect
```

---

### 2. Install Frontend Dependencies

```
npm install
```

---

### 3. Install Backend Dependencies

```
cd server
npm install
```

---

### 4. Configure Environment Variables

Create a `.env` file inside the `server` folder:

```
EMAIL_USER=your_email@gmail.com
EMAIL_PASS=your_app_password
PORT=5000
```

---

### 5. Run Backend Server

```
cd server
node server.js
```

---

### 6. Run Frontend

```
npm start
```

---

### 7. Open in Browser

```
http://localhost:3000
```

---

## 🔐 Security Notes

* `.env` file is excluded using `.gitignore`
* Email credentials are stored securely
* Password-based authentication is not implemented (dummy login used for demo)

---

## 📚 Future Enhancements

* Database integration (MongoDB / MySQL)
* User authentication system (JWT / OAuth)
* Real-time issue tracking
* Admin dashboard for authorities
* Mobile application version

---

## 🧠 Design Philosophy

CivicConnect focuses on:

* Simplicity over complexity
* Awareness before action
* Ethical engagement
* Clean and editorial UI

---

## 🎓 Academic Relevance

This project demonstrates:

* Frontend design using React
* Backend API development using Express
* Integration between frontend and backend
* Practical application of civic technology
* Real-world problem-solving approach

---

## 👨‍💻 Author

**Muthu Venkatesh**

---

## 📌 Conclusion

CivicConnect is not just a reporting tool but a **holistic civic engagement platform** that combines awareness, participation, and action into a single seamless experience.
