# 🌌 AstroVerse – Astronomy Exploration & Learning Platform

**AstroVerse** is a futuristic web-based astronomy platform designed to help users explore the universe, discover fascinating space objects, learn astronomy, and stay updated with the latest space discoveries.

The platform combines interactive exploration, educational content, space news, and astronomy resources in one place.

## ✨ Features

- **Dashboard** – Overview of the AstroVerse platform.
- **Solar System Explorer** – Explore planets and learn about our solar system.
- **Discover Space** – Discover galaxies, black holes, nebulae, stars, supernovae, and exoplanets.
- **NASA Astronomy Picture of the Day** – Explore astronomy images and information.
- **Space News** – Stay updated with space-related news.
- **Galaxy Gallery** – Browse fascinating space images.
- **Planet Explorer** – Learn about planets and their characteristics.
- **Space Quiz** – Test your astronomy knowledge.
- **Favorites** – Save interesting discoveries.
- **User Authentication** – Register and log in using Supabase Authentication.

## 🛠️ Technologies Used

### Frontend
- React.js
- Vite
- JavaScript
- HTML5
- CSS3
- React Router DOM
- Lucide React
- Axios
- Three.js

### Backend Services
- Supabase
- PostgreSQL Database
- Supabase Authentication

### APIs
- NASA API
- Spaceflight News API

## 📁 Project Structure

```text
AstroVerse/
├── public/
│   └── images/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   ├── lib/
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .env
├── .gitignore
├── package.json
└── README.md
```

## ⚙️ Installation & Setup

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/AstroVerse.git
```

### 2. Navigate to the Project

```bash
cd AstroVerse
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Create a `.env` file in the project root directory.

```env
VITE_NASA_API_KEY=your_nasa_api_key
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_ANON_KEY=your_supabase_publishable_key
```

Replace the placeholder values with your own API credentials.

**Important:** Never upload your `.env` file or secret/service-role keys to GitHub.

### 5. Run the Development Server

```bash
npm run dev
```

Open the local URL displayed in your terminal to access AstroVerse.

## 🗄️ Database

AstroVerse uses Supabase as its backend service.

- PostgreSQL for database management.
- Supabase Authentication for user registration and login.
- Row Level Security (RLS) to protect user-specific data.

## 🚀 Future Improvements

- Interactive 3D Solar System.
- Advanced astronomy search functionality.
- User profile management.
- Cloud-based favorites synchronization.
- Improved responsive design.
- Additional astronomy learning resources.
- Deployment and performance optimization.

## 👩‍💻 Developer

Developed as a personal project to explore modern web technologies and build an interactive astronomy learning platform.

---

**AstroVerse – Explore the Universe. Discover the Unknown.** 🌌
