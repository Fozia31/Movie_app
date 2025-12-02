🎬 Movie Search App (React + TMDB + Appwrite)

A fast and modern movie search application built using React, TMDB API, Appwrite, and react-use debounce.
Search movies, explore trending films, and view popular movie lists.

✨ Features
🔍 Movie Search

Search movies using the TMDB Search API
Smooth 500ms debounce using useDebounce()
Each new search updates Appwrite using updateSearchCount()

🌟 Trending Movies

Fetched from Appwrite using getTrendingMovies()
Displays ranking number + poster

🎞️ All Movies Section

Shows popular movies when search is empty
Displays search results when typing

⏳ Loading Indicator
Nice animated spinner while fetching

⚠️ Error Handling
Clear and friendly error messages

🛠️ Tech Stack

⚛️ React
🎥 TMDB API
🗄️ Appwrite
⏱️ react-use (Debounce)
⚡ Vite

📦 Installation
1️⃣ Clone the repo
git clone https://github.com/Fozia31/movie-search-app.git
cd movie-search-app

2️⃣ Install dependencies
npm install

3️⃣ Create .env file
VITE_TMDB_API_KEY=YOUR_TMDB_BEARER_TOKEN


⚠️ Use the TMDB Bearer Token (Read Access Token), NOT the normal API key.

▶️ Run the Project
npm run dev


Open in your browser:
👉 http://localhost:5173

📂 Folder Structure
src/
 ├── components/
 │    ├── search.jsx
 │    ├── movieCard.jsx
 │    └── spinner.jsx
 ├── appwrite.js
 ├── App.jsx
 ├── main.jsx

🔧 Appwrite Functions
⭐ updateSearchCount(searchTerm, movie)

Updates or creates search history for trending movies.

⭐ getTrendingMovies()
Returns trending movies stored in Appwrite.

🌐 TMDB API Endpoints
Popular Movies
https://api.themoviedb.org/3/discover/movie?sort_by=popularity.desc


Search Movies
https://api.themoviedb.org/3/search/movie?query=searchTerm


📜 License
This project is free and open-source.

![Movie Search App Screenshot](src/assets/Final-image.png)
