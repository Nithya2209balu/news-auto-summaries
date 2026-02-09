# Project Structure

```
News Website With Auto Summaries & Category Classification/
│
├── backend/                          # Backend Node.js Application
│   ├── controllers/                  # Request handlers
│   │   ├── authController.js        # Authentication logic
│   │   ├── articleController.js     # Article CRUD operations
│   │   ├── categoryController.js    # Category management
│   │   ├── userController.js        # User management
│   │   └── analyticsController.js   # Analytics and stats
│   │
│   ├── models/                       # MongoDB Schemas
│   │   ├── User.js                  # User model
│   │   ├── Article.js               # Article model
│   │   └── Category.js              # Category model
│   │
│   ├── routes/                       # API Routes
│   │   ├── auth.js                  # Auth routes
│   │   ├── articles.js              # Article routes
│   │   ├── categories.js            # Category routes
│   │   ├── users.js                 # User routes
│   │   └── analytics.js             # Analytics routes
│   │
│   ├── services/                     # Business Logic
│   │   ├── summarizationService.js  # AI Summarization
│   │   └── classificationService.js # AI Classification
│   │
│   ├── middleware/                   # Middleware Functions
│   │   ├── auth.js                  # Authentication middleware
│   │   └── upload.js                # File upload handling
│   │
│   └── server.js                     # Express server entry point
│
├── frontend/                         # React Frontend Application
│   ├── public/                       # Static files
│   │   ├── index.html
│   │   └── favicon.ico
│   │
│   └── src/
│       ├── components/               # Reusable Components
│       │   ├── Navbar.js            # Navigation bar
│       │   ├── Navbar.css
│       │   ├── Footer.js            # Footer component
│       │   ├── Footer.css
│       │   ├── ArticleCard.js       # Article card
│       │   ├── ArticleCard.css
│       │   ├── CategoryCard.js      # Category card
│       │   └── CategoryCard.css
│       │
│       ├── pages/                    # Page Components
│       │   ├── Home.js              # Homepage
│       │   ├── Home.css
│       │   ├── Login.js             # Login page
│       │   ├── Register.js          # Registration page
│       │   ├── Auth.css             # Auth pages styling
│       │   ├── ArticleDetail.js     # Article detail view
│       │   ├── ArticleDetail.css
│       │   ├── Category.js          # Category page
│       │   ├── Category.css
│       │   ├── Search.js            # Search results
│       │   ├── Search.css
│       │   ├── Profile.js           # User profile
│       │   ├── Profile.css
│       │   ├── Bookmarks.js         # Saved articles
│       │   ├── Bookmarks.css
│       │   ├── CreateArticle.js     # Create article
│       │   ├── CreateArticle.css
│       │   ├── EditArticle.js       # Edit article
│       │   ├── Dashboard.js         # Admin dashboard
│       │   └── Dashboard.css
│       │
│       ├── context/                  # React Context
│       │   └── AuthContext.js       # Authentication context
│       │
│       ├── services/                 # API Services
│       │   └── api.js               # API client functions
│       │
│       ├── utils/                    # Utility Functions
│       │   └── helpers.js           # Helper functions
│       │
│       ├── App.js                   # Main App component
│       ├── App.css                  # App styling
│       ├── index.js                 # React entry point
│       ├── index.css                # Global styles
│       └── config.js                # Configuration
│
├── uploads/                          # Uploaded media files
│   └── .gitkeep
│
├── package.json                      # Backend dependencies
├── .env.example                      # Environment template
├── .gitignore                        # Git ignore rules
├── seed.js                          # Database seeder
│
├── README.md                         # Main documentation
├── QUICKSTART.md                     # Quick start guide
├── API_DOCUMENTATION.md              # API reference
├── DEPLOYMENT.md                     # Deployment guide
└── CONTRIBUTING.md                   # Contribution guidelines
```

## Key Files Explained

### Backend

- **server.js**: Express server setup, middleware configuration, MongoDB connection
- **controllers/**: Handle HTTP requests and business logic
- **models/**: Define MongoDB schemas and data validation
- **routes/**: Define API endpoints and route middleware
- **services/**: AI/ML services for summarization and classification
- **middleware/**: Authentication, file upload, error handling

### Frontend

- **App.js**: Main component with routing configuration
- **context/AuthContext.js**: Global authentication state management
- **services/api.js**: Centralized API calls to backend
- **pages/**: Full page components for each route
- **components/**: Reusable UI components
- **utils/helpers.js**: Date formatting, text truncation, etc.

### Configuration

- **.env**: Environment variables (not committed to git)
- **.env.example**: Template for environment setup
- **package.json**: Dependencies and scripts
- **seed.js**: Populates database with sample data

## Technology Stack

### Backend
- Node.js + Express.js
- MongoDB + Mongoose
- JWT Authentication
- Hugging Face Transformers API
- Bcrypt, Multer, Helmet

### Frontend
- React 18
- React Router v6
- Axios
- React Icons
- React Toastify
- Recharts
- CSS3 with animations

### AI/ML
- Hugging Face API
- BART (summarization)
- BART-MNLI (classification)
- Fallback algorithms included

## Data Flow

1. **User Request** → React Component
2. **API Call** → services/api.js
3. **Backend Route** → routes/*.js
4. **Controller** → controllers/*.js
5. **AI Processing** → services/*.js (if needed)
6. **Database** → models/*.js
7. **Response** → Back through chain
8. **UI Update** → React re-render

## Development Workflow

1. Backend runs on port 5000
2. Frontend runs on port 3000
3. Frontend proxies API calls to backend
4. Hot reloading enabled for both
5. MongoDB stores all data
6. AI processing happens on article creation

---

For detailed setup instructions, see [QUICKSTART.md](QUICKSTART.md)

