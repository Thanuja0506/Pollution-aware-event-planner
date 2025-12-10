
# 🌍 Pollution-Aware Event Planner
### A Smart Web App to Check Air Quality Before Planning Events  
React.js • Firebase • GeoDB Cities API • OpenAQ API

## 📌 Project Overview  
Pollution-Aware Event Planner helps users check air quality conditions (PM2.5 & PM10) of any city before planning an event.  
The system retrieves city coordinates using GeoDB Cities API and live pollution data using OpenAQ API, then generates a Risk Score:
- GOOD  
- CAUTION  
- AVOID  

Users can:
- Search any city  
- Get real-time air quality  
- Receive a risk recommendation  
- Save events in Firestore  
- View saved events  
- Sign in with Google OAuth  

## 🚀 Tech Stack  
- React.js (Vite or CRA)  
- Firebase Auth & Firestore  
- GeoDB Cities API  
- OpenAQ API  
- Axios  

## 📁 Folder Structure  
(Refer to full README in previous message)

## 🔐 Environment Variables  
VITE_GEODB_KEY="xxxx"  
VITE_OPENAQ_KEY="xxxx"  
VITE_FIREBASE_API_KEY="xxxx"  
...

## 🧠 Risk Score Logic  
riskValue = (PM2.5 + PM10) / 2  
0–50 GOOD  
51–100 CAUTION  
>100 AVOID  

## 🛠️ How to Run Locally  
git clone <repo>  
npm install  
npm run dev  

## ☁️ Deployment  
firebase init hosting  
firebase deploy  
