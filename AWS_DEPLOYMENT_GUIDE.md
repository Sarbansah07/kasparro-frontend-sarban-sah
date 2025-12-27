# AWS Deployment Guide for Kasparro Frontend

This guide will help you deploy your Next.js application to AWS using AWS Amplify.

## Prerequisites

1. **AWS Account** - Sign up at https://aws.amazon.com/
2. **GitHub Repository** - Your code should be pushed to GitHub
3. **Node.js 18+** - Already configured in your project

## Option 1: Deploy via AWS Amplify Console (Recommended)

### Step 1: Push Code to GitHub

If you haven't already, push your code to GitHub:

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit - Ready for AWS deployment"

# Add your GitHub remote (replace with your repo URL)
git remote add origin https://github.com/YOUR_USERNAME/kasparro-frontend.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to AWS Amplify

1. Go to [AWS Amplify Console](https://console.aws.amazon.com/amplify/)
2. Click **"New app"** → **"Host web app"**
3. Choose **"GitHub"** as your source
4. Authorize AWS Amplify to access your GitHub account
5. Select your repository: `kasparro-frontend`
6. Select the branch: `main` (or your default branch)

### Step 3: Configure Build Settings

AWS Amplify will auto-detect Next.js and use the `amplify.yml` file we created. Verify these settings:

- **App name**: `kasparro-frontend` (or your preferred name)
- **Environment**: `main` (or your branch name)
- **Build settings**: Should auto-detect from `amplify.yml`

The build settings should look like:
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
  artifacts:
    baseDirectory: .next
    files:
      - '**/*'
```

### Step 4: Review and Deploy

1. Click **"Save and deploy"**
2. AWS Amplify will:
   - Install dependencies
   - Build your Next.js app
   - Deploy to a global CDN
3. Wait for the deployment to complete (usually 5-10 minutes)

### Step 5: Access Your App

Once deployed, you'll get a URL like:
```
https://main.xxxxxxxxx.amplifyapp.com
```

You can also set up a custom domain in the Amplify console.

## Option 2: Deploy via AWS Amplify CLI

### Step 1: Install AWS Amplify CLI

```bash
npm install -g @aws-amplify/cli
```

### Step 2: Configure AWS Credentials

```bash
amplify configure
```

This will:
- Open AWS Console for you to create an IAM user
- Ask for Access Key ID and Secret Access Key
- Configure the CLI

### Step 3: Initialize Amplify

```bash
amplify init
```

Follow the prompts:
- **Project name**: `kasparro-frontend`
- **Environment**: `dev` (or `prod`)
- **Default editor**: Your preferred editor
- **Type of app**: `javascript`
- **Framework**: `react`
- **Source directory**: `src`
- **Distribution directory**: `.next`
- **Build command**: `npm run build`
- **Start command**: `npm start`

### Step 4: Add Hosting

```bash
amplify add hosting
```

Choose:
- **Plugin**: `Hosting with Amplify Console`
- **Type**: `Manual deployment` or `CI/CD with GitHub`

### Step 5: Publish

```bash
amplify publish
```

This will build and deploy your app.

## Option 3: Deploy to AWS EC2 (Advanced)

If you prefer more control, you can deploy to EC2:

### Step 1: Launch EC2 Instance

1. Go to [EC2 Console](https://console.aws.amazon.com/ec2/)
2. Launch a new instance:
   - **AMI**: Amazon Linux 2023 or Ubuntu 22.04
   - **Instance type**: t2.micro (free tier) or t3.small
   - **Security Group**: Allow HTTP (80) and HTTPS (443)

### Step 2: Connect to EC2

```bash
ssh -i your-key.pem ec2-user@your-ec2-ip
```

### Step 3: Install Dependencies

```bash
# Update system
sudo yum update -y  # For Amazon Linux
# OR
sudo apt update && sudo apt upgrade -y  # For Ubuntu

# Install Node.js 18+
curl -fsSL https://rpm.nodesource.com/setup_18.x | sudo bash -
sudo yum install -y nodejs

# Install PM2 for process management
sudo npm install -g pm2
```

### Step 4: Clone and Build

```bash
# Clone your repository
git clone https://github.com/YOUR_USERNAME/kasparro-frontend.git
cd kasparro-frontend

# Install dependencies
npm install

# Build the app
npm run build
```

### Step 5: Run with PM2

```bash
# Start the app
pm2 start npm --name "kasparro-frontend" -- start

# Save PM2 configuration
pm2 save
pm2 startup
```

### Step 6: Set up Nginx (Optional but Recommended)

```bash
# Install Nginx
sudo yum install nginx -y  # Amazon Linux
# OR
sudo apt install nginx -y  # Ubuntu

# Configure Nginx
sudo nano /etc/nginx/conf.d/kasparro.conf
```

Add this configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

```bash
# Start Nginx
sudo systemctl start nginx
sudo systemctl enable nginx
```

## Environment Variables (If Needed)

If you need to add environment variables in AWS Amplify:

1. Go to **App settings** → **Environment variables**
2. Add your variables:
   - `NODE_ENV=production`
   - Any other variables your app needs

## Custom Domain Setup

### In AWS Amplify:

1. Go to **App settings** → **Domain management**
2. Click **Add domain**
3. Enter your domain name
4. Follow the DNS configuration instructions
5. AWS will provide SSL certificate automatically

## Monitoring and Logs

### View Logs in AWS Amplify:

1. Go to your app in Amplify Console
2. Click on the deployment
3. View **Build logs** and **Runtime logs**

### View Logs via CLI:

```bash
amplify console
```

## Cost Estimation

- **AWS Amplify**: 
  - Free tier: 1,000 build minutes/month, 15 GB storage, 5 GB served/month
  - After free tier: ~$0.01 per build minute, $0.023 per GB served
- **EC2**: 
  - t2.micro: Free tier eligible (750 hours/month)
  - t3.small: ~$0.02/hour

## Troubleshooting

### Build Fails

1. Check build logs in Amplify Console
2. Verify `amplify.yml` is correct
3. Ensure all dependencies are in `package.json`
4. Check Node.js version (should be 18+)

### App Not Loading

1. Check runtime logs
2. Verify environment variables
3. Check security group settings (if using EC2)
4. Verify domain DNS settings

### Performance Issues

1. Enable caching in Amplify
2. Use CDN (automatically enabled in Amplify)
3. Optimize images and assets
4. Enable compression

## Quick Deploy Checklist

- [ ] Code pushed to GitHub
- [ ] `amplify.yml` created
- [ ] AWS account created
- [ ] Amplify app connected to GitHub
- [ ] Build successful
- [ ] App accessible via URL
- [ ] Custom domain configured (optional)
- [ ] Environment variables set (if needed)

## Support

For issues:
- AWS Amplify Docs: https://docs.aws.amazon.com/amplify/
- Next.js Deployment: https://nextjs.org/docs/deployment
- AWS Support: https://aws.amazon.com/support/

---

**Recommended**: Use **Option 1 (AWS Amplify Console)** for the easiest deployment experience with automatic CI/CD, SSL, and CDN.

