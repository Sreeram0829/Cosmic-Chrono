# 🌌 Cosmic Chrono

An interactive space–time visualization platform that presents astronomical timelines with dynamic animations and immersive UI design.

## 🚀 Overview

Cosmic Chrono is a modern web application designed to visualize key cosmic events across time.  
The project focuses on combining engaging frontend animations with structured timeline representation to deliver an intuitive and educational user experience.

## ✨ Features

- 🌠 Interactive cosmic timeline visualization  
- 🎨 Smooth animations using GSAP  
- 📱 Fully responsive design  
- ⚡ Optimized performance with Vite  
- 🌌 Modern UI with immersive space theme  

## 🛠️ Tech Stack

- React.js
- JavaScript (ES6+)
- Vite
- GSAP (Animation)
- HTML5 & CSS3
- Python

## 📂 Project Structure


cosmic-chrono
│
├── backend        # Flask API + AI Model
├── frontend       # React + Vite UI
└── README.md      # Project Documentation


## 🔧 Installation & Setup

1. Clone the repository
git clone [https://github.com/Sreeram0829/Cosmic-Chrono.git]
cd cosmic-chrono

🖥️ Backend Setup (Flask + AI Model)
2️. Navigate to backend folder
cd backend
3️. Create virtual environment (recommended)
python -m venv venv
venv\Scripts\activate     # Windows
4️. Install dependencies
pip install flask flask-cors transformers torch
5️. Run backend server
python app.py

## Server runs at:
http://localhost:5000
⚠ First run will download google/flan-t5-small (~200MB).

🌐 Frontend Setup (React + Vite)
Open a new terminal:
cd frontend
npm install
npm run dev
## Frontend runs at:
http://localhost:5173


## 📦 Build for Production
npm run build


🎯 Learning Outcomes

 - Designed and implemented a full-stack architecture (React + Flask)
 - Integrated HuggingFace Transformers (FLAN-T5) into a live API
 - Built RESTful communication between frontend and backend
 - Managed AI model loading, inference handling, and error responses
 - Improved project structuring with separated frontend and backend modules
 - Strengthened Git workflow and version control practices

 📌 Future Enhancements

 - Optimize AI model performance using model quantization
 - Deploy backend using Docker or cloud services (AWS / Render / Railway)
 - Implement authentication and rate limiting
 - Add conversation history with database integration
 - Improve UI with real-time streaming responses

---

👨‍💻 Developed by **Chapala Sriram**  
Full Stack Developer | AI & Cloud Enthusiast
