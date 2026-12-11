# Readscape

A literary journal and book review platform for exploring stories, sharing perspectives and discovering books worth reading.

## Features

- Browse published book reviews and literary articles.
- Search articles.
- Filter articles by category.
- View detailed articles with book information and ratings.
- Admin dashboard for managing articles.
- Create, edit and delete articles.
- Save articles as drafts.
- Publish articles.
- Store article data in PostgreSQL.
- REST API for frontend-backend communication.

## Tech Stack

- **Frontend:** React, Vite, React Router, React Icons, CSS
- **Backend:** Node.js, Express.js
- **Database:** PostgreSQL
- **API Communication:** Fetch API

## Project Structure

```text
readscape/
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── admin/
│   │   │   └── AdminDashboard.jsx
│   │   │
│   │   ├── components/
│   │   │   ├── Navbar.jsx
│   │   │   ├── Footer.jsx
│   │   │   └── ArticleCard.jsx
│   │   │
│   │   ├── data/
│   │   │   ├── articles.js
│   │   │   └── articleStore.js
│   │   │
│   │   ├── hooks/
│   │   │   └── useArticles.js
│   │   │
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── Articles.jsx
│   │   │   ├── ArticleDetails.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── Login.jsx
│   │   │
│   │   ├── services/
│   │   │   └── articleService.js
│   │   │
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   │
│   └── package.json
│
├── backend/
│   ├── config/
│   │   └── db.js
│   │
│   ├── controllers/
│   │   └── articleController.js
│   │
│   ├── routes/
│   │   └── articleRoutes.js
│   │
│   ├── server.js
│   ├── package.json
│   └── .env
│
├── .gitignore
└── README.md
```

## Installation and Setup

### Prerequisites

- Node.js and npm
- PostgreSQL
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/readscape.git

cd readscape
```

### 2. Set Up the Database

Create a PostgreSQL database:

```sql
CREATE DATABASE book_journal;
```

Connect to `book_journal` and create the articles table:

```sql
CREATE TABLE articles (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    book_title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    image TEXT,
    rating NUMERIC(2,1)
        CHECK (rating >= 1 AND rating <= 5),
    content TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published')),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

Configure a PostgreSQL user with the necessary database and table permissions.

### 3. Set Up the Backend

```bash
cd backend
npm install
```

Create a `.env` file inside the backend directory:

```env
PORT=5000

DB_USER=your_database_user
DB_HOST=localhost
DB_NAME=book_journal
DB_PASSWORD=your_database_password
DB_PORT=5432
```

Start the backend:

```bash
npm run dev
```

Backend URL:

```text
http://localhost:5000
```

### 4. Set Up the Frontend

Open another terminal:

```bash
cd readscape/frontend
npm install
```

Start the frontend:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:5173
```

## Upcoming Features

- Complete frontend-backend integration across all pages.
- Admin authentication and authorization.
- Book cover image uploads.
- Contact form with database integration.
- Improved search and filtering.
- Production deployment.

---

**Readscape** — Discover stories. Explore perspectives. Find your next read.
