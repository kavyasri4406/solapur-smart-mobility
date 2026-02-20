---
description: How to deploy the Solapur Smart Mobility application
---

# Deployment Workflow

Follow these steps to deploy your application to Vercel or Firebase.

### 1. Build Verification
Before deploying, always ensure the production build is healthy.
// turbo
```powershell
npm run build
```

### 2. Vercel Deployment (Fastest)
// turbo
```powershell
npx vercel@latest --prod
```
*Note: If it's your first time, you will be prompted to log in.*

### 3. Firebase App Hosting (Alternative)
If you prefer Firebase, use the following steps:
1. Ensure you have the Firebase CLI installed: `npm install -g firebase-tools`
2. Initialize App Hosting:
```powershell
firebase init apphosting
```
3. Push your code to GitHub to trigger the automatic build and deploy.

### 4. Verification
Once deployed, check the provided URL to ensure all "Oracle" theme elements and the "Parking Booking" features are functional.
