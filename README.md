# 🏋️ gymfinity — AI-Powered Fitness & Diet Planner

FitPlan is a full-stack fitness web application built using the **MERN Stack** that helps users explore exercises and generate personalised **workout plans** and **diet plans** based on their fitness preferences.

The application integrates the **Gemini API** to dynamically generate plans according to user-selected preferences such as fitness level, workout location, and fitness goal.

## 🚀 Features

### 💪 Muscle-Based Exercise Library

Users can explore exercises based on different muscle groups and learn which exercises are suitable for the body part they want to train.

Each exercise includes a **Watch on YouTube** option that redirects users to YouTube, where they can watch the exercise and understand the correct movement or technique.

### 🤖 AI Workout Plan Generator

Users can generate a personalised exercise plan by selecting preferences such as:

* **Fitness Level:** Beginner, Intermediate, Advanced
* **Workout Location:** At Home or At Gym
* **Fitness Goal:** Cut or Bulk

The selected preferences are converted into a structured prompt and sent to the **Gemini API**, which generates a workout plan tailored to the user's choices.

Users can then:

* View the generated workout plan
* Save the plan
* Download the plan as a **PDF**

### 🥗 AI Diet Plan Generator

FitPlan also provides personalised diet plan generation.

Based on the user's selected preferences and fitness goals, the application sends a prompt to the **Gemini API** and generates a suitable diet plan.

Users can:

* Generate personalised diet plans
* Save generated plans
* Download diet plans as **PDF files**

### 🎥 YouTube Exercise Integration

Exercises include a **Watch on YouTube** button.

When clicked, the user is redirected to YouTube to watch a video related to the selected exercise, making it easier to understand how the exercise is performed.

### 🌙 Light & Dark Mode

The application supports both **Light Mode** and **Dark Mode**, allowing users to switch themes based on their preference.

### 📱 Responsive UI

The interface is designed to work across different screen sizes, providing a smooth experience on desktop and mobile devices.

---

## 🛠️ Tech Stack

**Frontend**

* React.js
* JavaScript
* HTML5
* CSS3

**Backend**

* Node.js
* Express.js

**Database**

* MongoDB

**AI Integration**

* Gemini API

**Other Features**

* PDF generation
* YouTube redirection
* Light/Dark theme
* REST APIs

---

## ⚙️ How It Works

### Workout Plan Generation

```text
User selects preferences
        ↓
Beginner / Intermediate / Advanced
        ↓
At Home / At Gym
        ↓
Cut / Bulk
        ↓
Frontend sends request to backend
        ↓
Backend creates structured prompt
        ↓
Gemini API
        ↓
Personalised Workout Plan
        ↓
View / Save / Download as PDF
```

### Diet Plan Generation

```text
User selects preferences
        ↓
Fitness preferences and goal
        ↓
Frontend sends request to backend
        ↓
Backend sends prompt to Gemini API
        ↓
Personalised Diet Plan
        ↓
View / Save / Download as PDF
```

---

## 📂 Project Structure

```text
gymfinity/
│
├── client/                  # React frontend
│   ├── public/              # Static assets
│   ├── src/                 # React components and application logic
│   ├── .env.example         # Frontend environment variable template
│   ├── package-lock.json
│   └── package.json         # Frontend dependencies and scripts
│
├── server/                  # Node.js + Express backend
│   ├── .env.example         # Backend environment variable template
│   ├── package-lock.json
│   ├── package.json         # Backend dependencies and scripts
│   └── server.js            # Backend server and API logic
│
├── .gitignore
└── README.md
```

> The exact structure may differ depending on the repository organisation.

---

## 🔄 Application Flow

```text
                    ┌──────────────┐
                    │     User     │
                    └──────┬───────┘
                           │
                    Select Preferences
                           │
              ┌────────────┴────────────┐
              │                         │
       Workout Planner             Diet Planner
              │                         │
              └────────────┬────────────┘
                           │
                     React Frontend
                           │
                      REST Request
                           │
                  Node.js + Express
                           │
                  Gemini API Request
                           │
                  AI Generated Plan
                           │
                     React Frontend
                           │
              ┌────────────┴────────────┐
              │                         │
          Save Plan               Download PDF
```

---

## 💡 Key Highlights

* Full-stack application built using the **MERN Stack**
* Integrated **Generative AI** using Gemini API
* Personalised workout plan generation
* Personalised diet plan generation
* Exercise discovery based on muscle groups
* YouTube integration for exercise videos
* Save generated fitness plans
* Download workout and diet plans as PDF
* Beginner, Intermediate, and Advanced fitness levels
* Home and Gym workout preferences
* Cut and Bulk fitness goals
* Light and Dark mode support
* Responsive user interface

---

## 🔐 Environment Variables

Create a `.env` file in the backend directory.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
GEMINI_API_KEY=your_gemini_api_key
```

**Important:** Never push the `.env` file or API keys to GitHub.

---

## 💻 Installation

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd YOUR_PROJECT_FOLDER
```

### 2. Install Backend Dependencies

```bash
cd server
npm install
```

### 3. Install Frontend Dependencies

```bash
cd ../client
npm install
```

### 4. Configure Environment Variables

Add the required environment variables to your backend `.env` file.

### 5. Start the Backend

```bash
cd server
npm start
```

### 6. Start the Frontend

```bash
cd client
npm start
```

Then open the application in your browser.

---

## 📸 Screenshots



### Home Page

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/24e16376-05be-4f37-897c-6d8196d697f3" />


### Exercise Library

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/e04738b4-547f-49d8-88a4-2d656bcb3813" />

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/9ab588e6-c726-4783-9a41-ad5d54489c40" />


### Workout Plan Generator

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/dccd361e-5b95-4ffd-971e-9c0f3e117a5d" />


### Generated Workout Plan

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/2d1c6cb7-4b23-4703-99e5-ee38bc987eaa" />



### Dark Mode

<img width="1920" height="1080" alt="image" src="https://github.com/user-attachments/assets/8b3d09b0-9f40-4351-a938-717e3ceb5a3d" />


---

## 🎯 Project Objective

The goal of FitPlan is to combine **full-stack web development and Generative AI** to create a fitness platform that provides personalised workout and diet recommendations.

Instead of providing the same fitness plan to every user, FitPlan uses user-selected preferences to dynamically generate plans through the Gemini API.

---

## 🔮 Future Improvements

* User authentication and profiles
* Track completed workouts
* Workout progress dashboard
* Weight and fitness progress tracking
* Calorie and macronutrient tracking
* Favourite exercises
* Exercise history
* Improved AI recommendations based on previous plans

---

## 👨‍💻 Author

**P. Anvesh Reddy**

GitHub: `Anveshreddy2006`

LinkedIn: `padidam-anvesh-reddy`

---

## ⭐ Support

If you found this project useful or interesting, consider giving the repository a ⭐.
