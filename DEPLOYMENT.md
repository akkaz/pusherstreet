# Deployment Guide - Pusher Street Game Tracker

## Prerequisites
✅ MongoDB Atlas database configured
✅ Git repository initialized locally
✅ GitHub account
✅ Vercel account

## Step-by-Step Deployment

### 1. Create GitHub Repository

1. Go to [GitHub](https://github.com) and log in
2. Click the "+" icon in the top right corner
3. Select "New repository"
4. Name it: `pusherstreet-game-tracker` (or any name you prefer)
5. Choose "Public" or "Private"
6. **DO NOT** initialize with README, .gitignore, or license (we already have these)
7. Click "Create repository"

### 2. Push Code to GitHub

Copy the commands GitHub shows you (they'll look like this):

```bash
git remote add origin https://github.com/YOUR-USERNAME/pusherstreet-game-tracker.git
git branch -M main
git push -u origin main
```

Or run these commands in your terminal:

```bash
# Add your GitHub repository as remote
git remote add origin https://github.com/YOUR-USERNAME/pusherstreet-game-tracker.git

# Push your code
git push -u origin main
```

### 3. Deploy to Vercel

#### Option A: Deploy via Vercel Dashboard (Recommended)

1. Go to [Vercel](https://vercel.com) and log in
2. Click "Add New Project"
3. Click "Import Git Repository"
4. Select your GitHub account and find the `pusherstreet-game-tracker` repository
5. Click "Import"
6. Configure project:
   - **Framework Preset**: Leave as "Other" or select "Create React App"
   - **Root Directory**: Leave as `./`
   - **Build Command**: Leave default or use: `npm install && cd client && npm install && npm run build`
   - **Output Directory**: `client/build`
   - **Install Command**: `npm install`

7. **Add Environment Variables** (IMPORTANT):
   - Click "Environment Variables"
   - Add:
     - Name: `MONGODB_URI`
     - Value: `mongodb+srv://Vercel-Admin-akkazDB:0ncjXpXt5OY1En2k@akkazdb.teg88w9.mongodb.net/?retryWrites=true&w=majority`
   - Select all environments (Production, Preview, Development)

8. Click "Deploy"
9. Wait for deployment to complete (usually 2-5 minutes)
10. Click on the deployment URL to test your application!

#### Option B: Deploy via Vercel CLI

```bash
# Install Vercel CLI globally (if not already installed)
npm install -g vercel

# Deploy
vercel

# Follow the prompts:
# - Set up and deploy? Yes
# - Which scope? Select your account
# - Link to existing project? No
# - What's your project's name? pusherstreet-game-tracker
# - In which directory is your code located? ./
# - Want to override settings? No

# Add environment variables
vercel env add MONGODB_URI

# When prompted, paste your MongoDB URI and select all environments

# Deploy to production
vercel --prod
```

### 4. Verify Deployment

1. Visit your Vercel deployment URL (e.g., `https://pusherstreet-game-tracker.vercel.app`)
2. Test the following:
   - ✅ Main page loads with navigation
   - ✅ Add a player in the "Players" tab
   - ✅ Record a game in the "New Game" tab
   - ✅ Check leaderboard updates
   - ✅ View game history
   - ✅ Check analytics charts

### 5. Troubleshooting

#### Issue: Blank Page or Build Error
- Check Vercel deployment logs
- Ensure all environment variables are set correctly
- Verify MongoDB connection string is correct

#### Issue: API Calls Failing
- Check that environment variables are set in Vercel
- Verify MongoDB allows connections from anywhere (0.0.0.0/0)
- Check Vercel function logs for errors

#### Issue: Cannot Connect to MongoDB
- Go to MongoDB Atlas dashboard
- Navigate to Network Access
- Add `0.0.0.0/0` to allow connections from anywhere (or add Vercel's IP ranges)
- Verify database user has correct permissions

#### Issue: Build Command Fails
- Try this custom build command in Vercel:
  ```
  npm install && cd client && npm install && npm run build
  ```

### 6. Post-Deployment

#### Custom Domain (Optional)
1. In Vercel dashboard, go to your project
2. Click "Settings" → "Domains"
3. Add your custom domain
4. Follow DNS configuration instructions

#### Monitor Your App
- Check Vercel Analytics for usage
- Monitor MongoDB Atlas for database usage
- Set up alerts in MongoDB Atlas

#### Update Deployment
Whenever you make changes:
```bash
git add .
git commit -m "Your commit message"
git push
```
Vercel will automatically deploy the changes!

## Important Notes

⚠️ **Security**: The MongoDB connection string contains credentials. Make sure:
- It's in `.env` file (which is gitignored)
- Never commit `.env` to git
- Only add it to Vercel environment variables
- Consider rotating credentials periodically

✅ **Database**: Your MongoDB is already set up and ready to use

✅ **Free Tier**: Both Vercel and MongoDB Atlas have generous free tiers suitable for this project

## Your MongoDB Details

- **Database**: MongoDB Atlas (Vercel cluster)
- **Connection**: Already configured in `.env`
- **Collections**: `players` and `games`

## Useful Links

- [Vercel Documentation](https://vercel.com/docs)
- [MongoDB Atlas](https://cloud.mongodb.com)
- [Your GitHub Repo](https://github.com/YOUR-USERNAME/pusherstreet-game-tracker)

---

**Ready to deploy? Follow the steps above!** 🚀
