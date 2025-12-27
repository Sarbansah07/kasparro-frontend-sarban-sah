# Quick AWS Deployment Steps

## ✅ Files Ready
- ✅ `amplify.yml` - AWS Amplify build configuration
- ✅ `.gitignore` - Updated with Next.js files
- ✅ Code committed and ready to push

## 🚀 Deploy to AWS Amplify (5 minutes)

### Step 1: Push to GitHub (if not already done)
```bash
git push origin master
```

### Step 2: Go to AWS Amplify Console
1. Open: https://console.aws.amazon.com/amplify/
2. Sign in to your AWS account (or create one at aws.amazon.com)

### Step 3: Create New App
1. Click **"New app"** → **"Host web app"**
2. Choose **"GitHub"** as your source
3. Click **"Authorize use of GitHub"** (first time only)
4. Select your repository: `Sarbansah07/frontend`
5. Select branch: `master`

### Step 4: Configure Build Settings
AWS Amplify will auto-detect Next.js from your `amplify.yml` file.

**Verify these settings:**
- App name: `kasparro-frontend` (or your choice)
- Environment: `master`
- Build settings: Should auto-detect from `amplify.yml`

**The build settings should show:**
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
```

### Step 5: Deploy
1. Click **"Save and deploy"**
2. Wait 5-10 minutes for:
   - ✅ Installing dependencies
   - ✅ Building Next.js app
   - ✅ Deploying to AWS CDN

### Step 6: Get Your URL
Once deployment completes, you'll see:
```
✅ Deployed successfully!
🌐 https://master.xxxxxxxxx.amplifyapp.com
```

**That's your live URL!** 🎉

## 📝 Next Steps (Optional)

### Add Custom Domain
1. In Amplify Console → **App settings** → **Domain management**
2. Click **"Add domain"**
3. Enter your domain
4. Follow DNS instructions
5. SSL certificate is automatic!

### Environment Variables (if needed)
1. **App settings** → **Environment variables**
2. Add any variables your app needs
3. Redeploy automatically

## 💰 Cost
- **Free tier includes:**
  - 1,000 build minutes/month
  - 15 GB storage
  - 5 GB data served/month
- **After free tier:** Very affordable (~$0.01/build minute)

## 🆘 Troubleshooting

### Build Fails?
1. Check **Build logs** in Amplify Console
2. Verify Node.js version (should be 18+)
3. Check that all dependencies are in `package.json`

### App Not Loading?
1. Check **Runtime logs**
2. Verify environment variables
3. Check build succeeded

## ✅ You're All Set!

Your app will automatically redeploy when you push to GitHub!

---

**Need help?** Check `AWS_DEPLOYMENT_GUIDE.md` for detailed instructions.

