# Deployment Guide

This guide covers deploying the NewsAI platform to various cloud providers.

## Prerequisites

- Git repository
- MongoDB database (MongoDB Atlas recommended)
- Hugging Face API key (optional but recommended)

## Environment Setup

### Production Environment Variables

**Backend (.env)**
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_very_secure_random_string
JWT_EXPIRE=7d
HUGGINGFACE_API_KEY=your_huggingface_api_key
CLIENT_URL=https://your-frontend-domain.com
```

**Frontend (.env)**
```env
REACT_APP_API_URL=https://your-backend-domain.com/api
```

## Backend Deployment

### Option 1: Railway.app

1. **Sign up at Railway.app**
   ```bash
   npm install -g @railway/cli
   railway login
   ```

2. **Initialize Project**
   ```bash
   railway init
   ```

3. **Add MongoDB**
   - Go to Railway dashboard
   - Add MongoDB plugin
   - Copy connection string

4. **Set Environment Variables**
   - Add all environment variables in Railway dashboard
   - Set `MONGODB_URI` to Railway MongoDB connection string

5. **Deploy**
   ```bash
   railway up
   ```

### Option 2: Heroku

1. **Install Heroku CLI**
   ```bash
   npm install -g heroku
   heroku login
   ```

2. **Create App**
   ```bash
   heroku create your-app-name
   ```

3. **Add MongoDB**
   ```bash
   heroku addons:create mongolab
   ```

4. **Set Environment Variables**
   ```bash
   heroku config:set JWT_SECRET=your_secret
   heroku config:set HUGGINGFACE_API_KEY=your_key
   heroku config:set CLIENT_URL=your_frontend_url
   ```

5. **Deploy**
   ```bash
   git push heroku main
   ```

### Option 3: DigitalOcean App Platform

1. **Connect GitHub Repository**
   - Go to DigitalOcean dashboard
   - Create new app
   - Connect your repository

2. **Configure Build**
   - Build Command: `npm install`
   - Run Command: `npm start`
   - Environment: Node.js

3. **Add Environment Variables**
   - Add all variables in app settings

4. **Deploy**
   - App deploys automatically on push

## Frontend Deployment

### Option 1: Vercel (Recommended)

1. **Install Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **Build Frontend**
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy**
   ```bash
   vercel --prod
   ```

4. **Set Environment Variables**
   ```bash
   vercel env add REACT_APP_API_URL
   ```

### Option 2: Netlify

1. **Install Netlify CLI**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build**
   ```bash
   cd frontend
   npm run build
   ```

3. **Deploy**
   ```bash
   netlify deploy --prod --dir=build
   ```

4. **Configure**
   - Add environment variables in Netlify dashboard
   - Add `_redirects` file for SPA routing:
     ```
     /* /index.html 200
     ```

### Option 3: AWS S3 + CloudFront

1. **Build**
   ```bash
   cd frontend
   npm run build
   ```

2. **Create S3 Bucket**
   - Enable static website hosting
   - Upload build folder contents

3. **Configure CloudFront**
   - Create CloudFront distribution
   - Point to S3 bucket
   - Configure error pages (404 -> /index.html)

4. **Update Environment**
   - Rebuild with production API URL

## MongoDB Setup (Atlas)

1. **Create Account**
   - Sign up at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)

2. **Create Cluster**
   - Choose free tier (M0)
   - Select region closest to your backend

3. **Configure Access**
   - Add database user
   - Whitelist IP addresses (or 0.0.0.0/0 for all)

4. **Get Connection String**
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your password

## Post-Deployment

### 1. Seed Database
```bash
# On your backend server
node seed.js
```

### 2. Test Endpoints
```bash
curl https://your-backend-url.com/api/health
```

### 3. Test Frontend
- Open your frontend URL
- Try registration
- Create test article
- Verify AI features

### 4. Monitor
- Set up error tracking (Sentry)
- Configure logging
- Monitor performance

## SSL/HTTPS

All modern platforms (Vercel, Netlify, Railway, Heroku) provide automatic SSL certificates.

For custom domains:
1. Add domain in platform settings
2. Update DNS records
3. SSL certificate is automatically issued

## Custom Domain Setup

### Backend (Railway/Heroku)
1. Add custom domain in dashboard
2. Update DNS A record to platform IP
3. Wait for SSL provisioning

### Frontend (Vercel/Netlify)
1. Add custom domain in settings
2. Update DNS records as instructed
3. SSL automatically configured

## Scaling Considerations

### Database
- Upgrade MongoDB Atlas tier for more storage/performance
- Add indexes for frequently queried fields
- Implement database caching (Redis)

### Backend
- Enable horizontal scaling (add more instances)
- Implement load balancing
- Use CDN for static assets

### Frontend
- CDN is automatic with Vercel/Netlify
- Optimize images
- Implement lazy loading

## Troubleshooting

### Backend Issues
```bash
# Check logs
railway logs # or heroku logs --tail

# Verify environment variables
railway variables # or heroku config
```

### Frontend Issues
- Clear build cache
- Verify API URL
- Check CORS settings
- Inspect browser console

### Database Connection
- Verify connection string
- Check IP whitelist
- Confirm user permissions

## Continuous Deployment

### GitHub Actions (Example)

Create `.github/workflows/deploy.yml`:
```yaml
name: Deploy

on:
  push:
    branches: [main]

jobs:
  deploy-backend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Railway
        run: |
          npm install -g @railway/cli
          railway up

  deploy-frontend:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        run: |
          cd frontend
          npm install
          npm run build
          npx vercel --prod --token=${{ secrets.VERCEL_TOKEN }}
```

## Monitoring & Maintenance

1. **Uptime Monitoring**
   - Use UptimeRobot or Pingdom
   - Monitor critical endpoints

2. **Error Tracking**
   - Integrate Sentry
   - Set up error alerts

3. **Analytics**
   - Google Analytics
   - Backend API analytics

4. **Backups**
   - MongoDB Atlas automatic backups
   - Export critical data regularly

## Security Checklist

- [ ] Environment variables secured
- [ ] HTTPS enabled
- [ ] CORS configured properly
- [ ] Rate limiting active
- [ ] Database access restricted
- [ ] API keys rotated regularly
- [ ] Logs don't expose sensitive data
- [ ] Dependencies updated

## Support

For deployment issues, consult:
- Platform documentation
- Project GitHub issues
- Community forums

---

**Congratulations on deploying NewsAI! 🚀**

