🎬 Favourite Movies & TV Shows API

A RESTful API built with Node.js, Express, and Sequelize for managing a collection of favourite movies and TV shows.
It supports CRUD operations, pagination, validation, and database migrations using Sequelize ORM.

✅ Prerequisites

Make sure you have the following installed:

Node.js (v16+ recommended)

npm (comes with Node.js)

PostgreSQL (installed and running locally)

sequelize-cli (used via npx)

🛠 Installation & Setup
1️⃣ Clone the Repository
git clone <your-repo-url>
cd <your-repo-folder>

2️⃣ Install Dependencies
npm install

3️⃣ Configure the Database

Open config/config.json

Update the development section with your PostgreSQL credentials:

{
  "development": {
    "username": "postgres",
    "password": "your_password",
    "database": "favourite_movies_db",
    "host": "127.0.0.1",
    "dialect": "postgres"
  }
}


Create the database:

npx sequelize-cli db:create

4️⃣ Run Migrations

Run all database migrations to create the tables:

npx sequelize-cli db:migrate

5️⃣ Seed Sample Data

To insert sample movie and TV show data:

npx sequelize-cli db:seed:all


This will populate the Movies table with example entries like:

🎥 Inception

🎥 The Dark Knight

🎥 Interstellar

🎥 The Godfather

📺 Breaking Bad

📺 Stranger Things

📺 Game of Thrones

If you ever need to clear them:

npx sequelize-cli db:seed:undo:all

🚀 Run the Server

Start the development server with auto-reload:

npm run dev


Or run once manually:

npm start


By default, the server runs on http://localhost:3000


Use the postman collection to test all the api