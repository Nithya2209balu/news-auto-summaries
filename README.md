# News Website With Auto Summaries & Category Classification

An advanced AI-enhanced news aggregation and publishing platform that automatically summarizes articles and classifies them into relevant categories using Natural Language Processing (NLP) and Machine Learning.

![News AI Platform](https://img.shields.io/badge/Status-Production%20Ready-green)
![Node.js](https://img.shields.io/badge/Node.js-v18+-blue)
![React](https://img.shields.io/badge/React-v18+-61dafb)
![MongoDB](https://img.shields.io/badge/MongoDB-v5+-green)

## 🌟 Features

### Core Features
- **AI-Powered Summarization**: Automatically generates concise summaries using transformer models (BART, T5, Pegasus)
- **Intelligent Classification**: Automatically categorizes articles into 10+ predefined categories
- **User Authentication**: Role-based access control (Reader, Editor, Admin)
- **Rich Article Management**: Full CRUD operations with media upload support
- **Real-time Analytics**: Comprehensive dashboard with charts and statistics
- **Search Functionality**: Full-text search across articles
- **Social Features**: Like, comment, and bookmark articles
- **Responsive Design**: Modern, mobile-friendly UI with smooth animations

### User Roles
- **Readers**: Browse, read, like, comment, and bookmark articles
- **Editors**: Create, edit, and publish articles with AI assistance
- **Admins**: Full system access with analytics dashboard

## 🏗️ Architecture

```
├── backend/                 # Node.js + Express Backend
│   ├── controllers/        # Request handlers
│   ├── models/             # MongoDB schemas
│   ├── routes/             # API routes
│   ├── services/           # NLP services (summarization, classification)
│   ├── middleware/         # Auth, upload, validation
│   └── server.js           # Entry point
│
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/         # Page components
│   │   ├── context/       # Auth context
│   │   ├── services/      # API service layer
│   │   └── utils/         # Helper functions
│   └── public/
│
└── uploads/               # Media storage
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v18 or higher)
- MongoDB (v5 or higher)
- npm or yarn

### Installation

1. **Clone the repository**
```bash
git clone <repository-url>
cd "News Website With Auto Summaries & Category Classification"
```

2. **Install Backend Dependencies**
```bash
npm install
```

3. **Install Frontend Dependencies**
```bash
cd frontend
npm install
cd ..
```

4. **Configure Environment Variables**

Create `.env` file in the root directory:
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/news_website
JWT_SECRET=your_secure_jwt_secret_key
JWT_EXPIRE=7d
NODE_ENV=development

# Hugging Face API for NLP models
HUGGINGFACE_API_KEY=your_huggingface_api_key

CLIENT_URL=http://localhost:3000
```

Create `frontend/.env` file:
```env
REACT_APP_API_URL=http://localhost:5000/api
```

5. **Start MongoDB**
```bash
# If using local MongoDB
mongod

# Or use MongoDB Atlas (cloud)
```

6. **Run the Application**

In separate terminals:

**Terminal 1 - Backend:**
```bash
npm run dev
```

**Terminal 2 - Frontend:**
```bash
cd frontend
npm start
```

The backend runs on `http://localhost:5000` and frontend on `http://localhost:3000`.

## 🔑 API Key Setup

### Hugging Face API
1. Sign up at [Hugging Face](https://huggingface.co/)
2. Generate an API token from your [settings](https://huggingface.co/settings/tokens)
3. Add to your `.env` file as `HUGGINGFACE_API_KEY`

**Note**: The system includes fallback extractive summarization and rule-based classification if API is not configured.

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user
- `PUT /api/auth/updateprofile` - Update profile
- `PUT /api/auth/updatepassword` - Update password

### Articles
- `GET /api/articles` - Get all articles (with pagination)
- `GET /api/articles/:id` - Get single article
- `POST /api/articles` - Create article (Editor/Admin)
- `PUT /api/articles/:id` - Update article (Editor/Admin)
- `DELETE /api/articles/:id` - Delete article (Editor/Admin)
- `GET /api/articles/search` - Search articles
- `GET /api/articles/trending` - Get trending articles
- `POST /api/articles/:id/like` - Like/unlike article
- `POST /api/articles/:id/comment` - Add comment
- `POST /api/articles/:id/bookmark` - Bookmark article
- `POST /api/articles/:id/process` - Process article with AI

### Categories
- `GET /api/categories` - Get all categories
- `GET /api/categories/:slug` - Get category details
- `GET /api/categories/:slug/articles` - Get articles by category

### Analytics (Admin/Editor)
- `GET /api/analytics/dashboard` - Dashboard statistics
- `GET /api/analytics/articles/top` - Top performing articles
- `GET /api/analytics/categories/distribution` - Category distribution
- `GET /api/analytics/users/stats` - User statistics

## 🤖 AI/NLP Features

### Summarization Service
- **Primary**: Hugging Face Transformers API (BART, T5, Pegasus)
- **Fallback**: Extractive summarization using word frequency analysis
- Supports both short and long-form content
- Automatic chunking for long articles

### Classification Service
- **Primary**: Zero-shot classification using BART-MNLI
- **Fallback**: Rule-based classification with keyword matching
- 10 predefined categories:
  - Politics
  - Sports
  - Technology
  - Health
  - Entertainment
  - Business
  - Science
  - World
  - Education
  - Environment

## 🎨 Frontend Features

### Pages
- **Home**: Featured articles, categories, trending news
- **Article Detail**: Full article view with comments, likes, bookmarks
- **Category**: Articles filtered by category
- **Search**: Full-text search results
- **Login/Register**: Authentication pages
- **Profile**: User profile and statistics
- **Bookmarks**: Saved articles
- **Create/Edit Article**: Article management (Editor/Admin)
- **Dashboard**: Analytics and insights (Admin/Editor)

### Components
- Navbar with search and user menu
- Article cards with summaries
- Category badges
- Footer with links
- Loading states and error handling

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcrypt
- Role-based access control
- Rate limiting on API endpoints
- Helmet.js for security headers
- Input validation and sanitization
- File upload restrictions

## 🛠️ Technologies Used

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt** - Password hashing
- **Axios** - HTTP client
- **Multer** - File uploads
- **Helmet** - Security
- **Morgan** - Logging

### Frontend
- **React** - UI library
- **React Router** - Routing
- **Axios** - API client
- **React Icons** - Icons
- **React Toastify** - Notifications
- **Recharts** - Charts and analytics
- **CSS3** - Styling with animations

### AI/ML
- **Hugging Face Transformers** - NLP models
- **BART** - Summarization
- **T5/Pegasus** - Alternative summarization
- **BART-MNLI** - Zero-shot classification

## 📊 Database Schema

### User
- name, email, password (hashed)
- role (reader/editor/admin)
- avatar, bio, preferences
- bookmarks[], readArticles[]

### Article
- title, content, summary
- author, authorId
- categories[], tags[]
- featuredImage, images[]
- status, views, likes[], comments[]
- processingStatus (summarized, classified)

### Category
- name, slug, description
- icon, color, order
- articleCount, isActive

## 🧪 Testing

```bash
# Backend tests
npm test

# Frontend tests
cd frontend
npm test
```

## 📦 Deployment

### Backend Deployment (Heroku/Railway)
```bash
# Build
npm install

# Start
npm start
```

### Frontend Deployment (Vercel/Netlify)
```bash
cd frontend
npm run build
# Deploy the 'build' folder
```

### Environment Variables for Production
- Set `NODE_ENV=production`
- Use secure `JWT_SECRET`
- Configure production MongoDB URI
- Set proper CORS origins

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit changes (`git commit -m 'Add AmazingFeature'`)
4. Push to branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is licensed under the MIT License.

## 👥 Authors

- Your Name - Initial work

## 🙏 Acknowledgments

- Hugging Face for NLP models
- React community for excellent documentation
- MongoDB for database solutions
- All contributors and users

## 📞 Support

For support, email your-email@example.com or open an issue on GitHub.

## 🔮 Future Enhancements

- [ ] Multi-language support
- [ ] Voice-to-text article creation
- [ ] Advanced content recommendation engine
- [ ] Email notifications
- [ ] Social media integration
- [ ] Article versioning
- [ ] Advanced text editor (WYSIWYG)
- [ ] Image optimization and CDN
- [ ] WebSocket for real-time updates
- [ ] Mobile applications (React Native)

---

**Made with ❤️ using AI and React**

