# Women Support & Awareness Portal – Frontend

## 1. Project Description

The Women Support & Awareness Portal is a web-based application developed using React.js. It provides information about women's rights, government schemes, helplines and support organizations.

The frontend allows users to browse, search, filter and view resource details. It also provides an admin login page and dashboard for managing resources.

## 2. Technologies Used

- React.js
- HTML5
- CSS3
- JavaScript
- React Router DOM
- Fetch API
- Visual Studio Code

## 3. Folder Structure

```text
client/
│
├── public/
│
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   └── ProtectedRoute.jsx
│   │
│   ├── context/
│   │   └── AuthContext.jsx
│   │
│   ├── pages/
│   │   ├── Home.jsx
│   │   ├── Resources.jsx
│   │   ├── ResourceDetails.jsx
│   │   ├── AdminLogin.jsx
│   │   └── Dashboard.jsx
│   │
│   ├── services/
│   │   └── api.js
│   │
│   ├── App.jsx
│   ├── main.jsx
│   └── style.css
│
├── index.html
└── package.json
```

## 4. Main Features

- Attractive home page.
- Display women's support resources.
- Search resources using keywords.
- Filter resources by category.
- View complete resource details.
- Admin login authentication.
- Admin dashboard.
- Add, edit and delete resources.
- Responsive user interface.

## 5. Resource Categories

1. Women's Rights
2. Government Schemes
3. Helplines
4. Support Organizations

## 6. Authentication

The frontend uses React Context API to manage authentication state.

After successful admin login, the JWT token is stored in application memory and passed to protected API requests through the Authorization header.

The frontend does not store the JWT token in localStorage.

## 7. Installation and Setup

### Step 1: Navigate to the client folder

```bash
cd client
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Start the frontend application

```bash
npm run dev
```

### Step 4: Open in browser

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## 8. Backend Connection

The frontend communicates with the backend through REST API endpoints.

Backend base URL:

```text
http://localhost:5000/api
```

## 9. Conclusion

The frontend provides a simple and user-friendly interface for accessing women's support information. It allows public users to explore resources and enables administrators to manage information securely.

A MERN Stack-based Women Support & Awareness Portal that provides information about women's rights, government schemes, helplines, and support organizations with secure admin management.
A secure and user-friendly platform built with React.js, Node.js, Express.js, and MongoDB to support women's awareness, safety, and empowerment.