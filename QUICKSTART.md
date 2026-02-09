# Quick Start Guide

Get up and running with NewsAI in 5 minutes!

## 🚀 Quick Setup (3 Steps)

### Step 1: Install Dependencies
```bash
# Install backend dependencies
npm install

# Install frontend dependencies
cd frontend
npm install
cd ..
```

### Step 2: Setup Environment
```bash
# Copy environment template
cp .env.example .env

# Edit .env file with your settings
# Minimum required: MONGODB_URI and JWT_SECRET
```

**Quick .env setup:**
```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/news_website
JWT_SECRET=my_super_secret_key_12345
```

### Step 3: Start Everything
```bash
# Make sure MongoDB is running first!

# Seed sample data (optional but recommended)
npm run seed

# Start both backend and frontend
npm run dev:all
```

**That's it!** 🎉

- Frontend: http://localhost:3000
- Backend: http://localhost:5000

## 📋 Test Accounts

After seeding, use these accounts:

| Role | Email | Password |
|------|-------|----------|
| Admin | admin@newsai.com | admin123 |
| Editor | editor@newsai.com | editor123 |
| Reader | reader@newsai.com | reader123 |

## 🎯 What to Try First

1. **Login** as editor (editor@newsai.com / editor123)
2. **Create an article** - AI will auto-summarize and classify!
3. **View Dashboard** - See analytics and statistics
4. **Browse categories** - Check out AI-classified content
5. **Test search** - Full-text search across articles

## 🤖 AI Features Setup (Optional)

For full AI capabilities, add Hugging Face API key:

1. Get free key: https://huggingface.co/settings/tokens
2. Add to `.env`:
   ```env
   HUGGINGFACE_API_KEY=your_key_here
   ```
3. Restart server

**Note:** Without API key, the system uses fallback algorithms (still works great!)

## 🔧 Common Issues

### MongoDB Connection Error
```bash
# Make sure MongoDB is running
mongod

# Or install MongoDB:
# Mac: brew install mongodb-community
# Ubuntu: sudo apt-get install mongodb
# Windows: Download from mongodb.com
```

### Port Already in Use
```bash
# Change PORT in .env file
PORT=5001
```

### Frontend Can't Connect to Backend
```bash
# Check frontend/.env
REACT_APP_API_URL=http://localhost:5000/api
```

## 📱 Features Overview

### For Readers
- Browse AI-summarized news
- Search articles
- Like, comment, bookmark
- View by category

### For Editors
- Create articles (AI auto-processes)
- Edit content
- View analytics
- Manage own articles

### For Admins
- Full dashboard access
- User management
- System analytics
- Content moderation

## 🎨 UI Highlights

- **Modern Design** - Clean, responsive interface
- **Smooth Animations** - Professional transitions
- **Dark Accents** - Beautiful gradients and colors
- **Mobile Ready** - Works great on all devices

## 📚 Next Steps

- Read [README.md](README.md) for full documentation
- Check [API_DOCUMENTATION.md](API_DOCUMENTATION.md) for API details
- See [DEPLOYMENT.md](DEPLOYMENT.md) for production setup
- Review [CONTRIBUTING.md](CONTRIBUTING.md) for contribution guidelines

## 🆘 Need Help?

- Check existing GitHub issues
- Read the full documentation
- Open a new issue with details

## 🎓 Learning Resources

- **NLP/AI**: Hugging Face documentation
- **React**: React official docs
- **Node.js**: Express.js guides
- **MongoDB**: MongoDB University (free courses)

---

**Happy coding! Build something amazing! 🚀**

