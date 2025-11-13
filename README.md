# 🎉 PlayZone - Event Agency Website

Professional event agency website with automatic Google Calendar integration for event scheduling.

## ✨ Features

### Frontend (React + TypeScript + Vite)
- 🎨 Modern, responsive design with Tailwind CSS
- 📱 Mobile-friendly navigation
- 🖼️ Dynamic gallery with filtering
- 👥 Team showcase section
- 📧 Contact form with service selection
- 📅 **Google Calendar integration** - automatic event scheduling
- ⚡ Fast loading and smooth animations

### Backend (Node.js + Express)
- 🔐 Google OAuth2 authentication
- 📆 Automatic Google Calendar event creation
- ✉️ Email notifications to clients
- ✅ Request validation and error handling
- 🌐 CORS enabled for frontend communication
- 📝 Professional logging and monitoring

## 🚀 Quick Start

### Frontend
```bash
npm install
npm run dev
```

### Backend (Calendar Integration)
```bash
cd server
npm install
# Setup .env file (see server/SETUP_GUIDE.md)
npm start
```

## 📋 Google Calendar Setup

**Complete setup guide:** [`server/SETUP_GUIDE.md`](server/SETUP_GUIDE.md)

**Quick checklist:** [`server/CHECKLIST.md`](server/CHECKLIST.md)

**What you need:**
1. Google Cloud account (free)
2. Enable Google Calendar API
3. Create OAuth 2.0 credentials
4. Get refresh token
5. Configure `.env` file

See detailed instructions in `server/` folder.

## 📁 Project Structure

```
PlayZone-main/
├── src/
│   ├── components/      # React components
│   │   ├── Navbar.tsx
│   │   ├── Hero.tsx
│   │   ├── About.tsx
│   │   ├── Services.tsx
│   │   ├── Gallery.tsx
│   │   ├── Team.tsx
│   │   ├── Contact.tsx  # ✅ Calendar integration
│   │   └── Footer.tsx
│   ├── assets/          # Images and static files
│   ├── App.tsx
│   └── main.tsx
├── server/              # ✅ Backend for Calendar API
│   ├── server.js        # Express server with Google Calendar
│   ├── package.json
│   ├── .env.example     # Environment template
│   ├── SETUP_GUIDE.md   # Complete setup instructions
│   ├── QUICK_START.md   # Quick command reference
│   ├── CHECKLIST.md     # Setup checklist
│   └── README.md
├── public/              # Public static files
└── package.json

```

## 🛠️ Technologies

**Frontend:**
- React 18
- TypeScript
- Vite
- Tailwind CSS
- Lucide Icons

**Backend:**
- Node.js
- Express.js
- Google APIs (googleapis)
- OAuth2
- dotenv

## 📞 Contact Form Features

Users can:
- Enter name, email, phone
- **Select service** from dropdown
- **Choose event date and time**
- Add custom message
- **Automatically schedule in Google Calendar** ✅

Event details include:
- Client information
- Selected service
- Event date/time
- Custom notes
- Email notifications sent automatically

## 🌐 Deployment

### Frontend (Netlify/Vercel)
```bash
npm run build
# Upload dist/ folder
```

### Backend (Render/Railway/Heroku)
1. Push `/server` folder to GitHub
2. Create new web service
3. Add environment variables from `.env`
4. Update `FRONTEND_URL` to production URL
5. Update Google Cloud redirect URI

## 📝 Environment Variables

### Backend (.env in /server)
```env
GOOGLE_CLIENT_ID=your_client_id
GOOGLE_CLIENT_SECRET=your_client_secret
GOOGLE_REFRESH_TOKEN=your_refresh_token
CALENDAR_ID=your_email@gmail.com
FRONTEND_URL=http://localhost:5173
PORT=5000
```

See `server/.env.example` for complete template.

## 🎯 How Calendar Integration Works

1. User fills contact form on website
2. Frontend sends data to backend API
3. Backend validates request
4. Backend creates event in Google Calendar via API
5. Google sends email notification to client
6. User sees success confirmation
7. Event appears in your Google Calendar!

## 📚 Documentation

- **Setup Guide:** [`server/SETUP_GUIDE.md`](server/SETUP_GUIDE.md) - Complete step-by-step instructions
- **Quick Start:** [`server/QUICK_START.md`](server/QUICK_START.md) - Fast command reference
- **Checklist:** [`server/CHECKLIST.md`](server/CHECKLIST.md) - What you need and where to get it
- **Backend README:** [`server/README.md`](server/README.md) - API documentation

## 🔒 Security

- OAuth2 secure authentication
- Environment variables for secrets
- CORS protection
- Request validation
- Error handling
- No sensitive data in frontend

## 🎨 Design

- Modern gradient design with purple/pink theme
- Glassmorphism effects
- Smooth animations
- Responsive layout
- Professional typography

## 📄 License

MIT

---

**Built with ❤️ by VelByte**

For questions or support, see documentation in `/server` folder.
# probabackenda
# probabackenda
