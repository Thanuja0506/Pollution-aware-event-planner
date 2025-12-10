# Deploy to Firebase Hosting

1. Install Firebase CLI:
   ```
   npm install -g firebase-tools
   ```
2. Login:
   ```
   firebase login
   ```
3. Initialize (if not already):
   ```
   firebase init hosting
   ```
   - Choose the project you created
   - Set `dist` as the public directory (Vite build output)
   - Configure as a single-page app: Yes

4. Build and deploy:
   ```
   npm run build
   firebase deploy --only hosting
   ```
