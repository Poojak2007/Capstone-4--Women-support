# Women Support & Awareness Portal – Backend

## 1. Project Description

The backend of the Women Support & Awareness Portal is developed using Node.js and Express.js. It manages application data, administrator authentication and resource management operations.

MongoDB is used to store administrator and resource information. JWT authentication is implemented to protect administrative operations.

## 2. Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- JSON Web Token (JWT)
- bcryptjs
- dotenv
- CORS
- Postman

## 3. Folder Structure

```text
server/
│
├── config/
│   └── db.js
│
├── controllers/
│   ├── authController.js
│   └── ResourceController.js
│
├── middleware/
│   ├── adminMiddleware.js
│   ├── authMiddleware.js
│   └── errorMiddleware.js
│
├── models/
│   ├── admin.js
│   └── resource.js
│
├── routes/
│   ├── authRoutes.js
│   └── resourceRoutes.js
│
├── scripts/
│   └── createAdmin.js
│
├── .env
├── .gitignore
├── package.json
└── server.js
```

## 4. Main Features

- MongoDB database connectivity.
- Administrator authentication.
- Password hashing using bcryptjs.
- JWT token generation and verification.
- Protected admin routes.
- Add new resources.
- View all resources.
- View individual resource details.
- Update existing resources.
- Delete resources.
- Search and category filtering.

## 5. Database Collections

### Admin Collection

Stores administrator information.

- Name
- Email
- Password
- Role

### Resource Collection

Stores women's support resource information.

- Title
- Category
- Description
- Contact Number
- Website Link
- Date Added

## 6. API Endpoints

### Authentication API

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/api/auth/login` | Admin login |

### Resource APIs

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/resources` | Get all resources |
| GET | `/api/resources/:id` | Get resource by ID |
| POST | `/api/resources` | Add a resource |
| PUT | `/api/resources/:id` | Update a resource |
| DELETE | `/api/resources/:id` | Delete a resource |

The POST, PUT and DELETE operations require valid administrator authentication.

## 7. Environment Configuration

Create a `.env` file inside the server folder.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
JWT_EXPIRES_IN=1d
ADMIN_NAME=Admin
ADMIN_EMAIL=your_admin_email
ADMIN_PASSWORD=your_admin_password
```

Replace the example values with your own configuration. Do not share or upload your `.env` file to GitHub.

## 8. Installation and Setup

### Step 1: Navigate to the server folder

```bash
cd server
```

### Step 2: Install dependencies

```bash
npm install
```

### Step 3: Configure environment variables

Create and update the `.env` file with your MongoDB connection string and JWT configuration.

### Step 4: Create administrator account

```bash
npm run create-admin
```

### Step 5: Start the backend server

For development:

```bash
npm run dev
```

Or use:

```bash
npm start
```

The backend runs on:

```text
http://localhost:5000
```

## 9. Authentication and Security

- Passwords are hashed using bcryptjs.
- JWT is generated after successful administrator login.
- Protected routes verify JWT tokens.
- Only authenticated administrators can perform resource management operations.
- Unauthorized requests are rejected.
- Environment variables are used to protect sensitive configuration.

## 10. API Testing

Postman is used to test the backend APIs.

The following operations are tested:

1. Admin login.
2. Get all resources.
3. Get resource by ID.
4. Add resource.
5. Update resource.
6. Delete resource.
7. Access protected routes without a JWT token.

## 11. Conclusion

The backend provides secure authentication, database connectivity and resource management functionality. Node.js, Express.js and MongoDB work together to support the application, while JWT authentication protects administrative operations.