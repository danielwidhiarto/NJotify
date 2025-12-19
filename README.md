# NJotify 🎵

A full-stack Spotify clone application with AI-powered features, built with modern web technologies.

## 📋 Overview

NJotify is a comprehensive music streaming platform that replicates the core functionalities of Spotify. The application features a robust backend built with Go, a machine learning service for audio processing, and a modern React-based frontend interface.

## ✨ Features

- 🎵 **Music Streaming**: Stream and play music tracks
- 👤 **User Authentication**: Register, login, and manage user accounts
- 🔐 **Password Recovery**: Forgot password and reset functionality
- 📸 **Profile Management**: Edit profile information and profile pictures
- 📚 **Album Management**: Browse and create albums
- 🎯 **Music Library**: Personal music library management
- 🔍 **Search Functionality**: Search for songs, albums, and artists
- 🎛️ **Music Controls**: Play, pause, and queue management
- 🤖 **AI Features**: Speech-to-text audio processing using Hugging Face models
- 🔔 **Notifications**: User notification system
- ⚙️ **Settings**: Customizable user settings and preferences

## 🏗️ Tech Stack

### Frontend

- **React 18** - UI framework
- **TypeScript** - Type-safe JavaScript
- **Vite** - Build tool and dev server
- **React Router DOM** - Client-side routing
- **React Icons** - Icon library
- **Google OAuth** - Social authentication
- **ESLint & Prettier** - Code quality and formatting

### Backend (Go)

- **Go 1.20** - Primary backend language
- **Gin** - HTTP web framework
- **GORM** - ORM for database operations
- **PostgreSQL** - Primary database
- **Redis** - Caching and session management
- **Go Playground Validator** - Request validation

### Backend ML (Python)

- **Flask** - Python web framework
- **Hugging Face Transformers** - AI model integration (Whisper tiny-english)
- **Flask-CORS** - Cross-origin resource sharing
- **Python dotenv** - Environment variable management

## 📁 Project Structure

```
njotify/
├── frontend/           # React TypeScript frontend
│   ├── src/
│   │   ├── components/ # Reusable UI components
│   │   ├── routes/     # Page components
│   │   └── assets/     # Static assets
│   └── package.json
│
├── backend/            # Go backend server
│   ├── data/
│   │   ├── controller/ # HTTP handlers
│   │   ├── request/    # Request DTOs
│   │   └── response/   # Response DTOs
│   ├── model/          # Database models
│   ├── repository/     # Data access layer
│   ├── service/        # Business logic layer
│   ├── router/         # Route definitions
│   └── database/       # Database configuration
│
└── backend-ml/         # Python ML service
    ├── main.py         # Flask API server
    └── AI TPA Web.ipynb # ML model notebook
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **Go** (v1.20 or higher)
- **Python** (v3.8 or higher)
- **PostgreSQL** (v12 or higher)
- **Redis** (v6 or higher)

### Installation

1. **Clone the repository**

```bash
git clone https://github.com/danielwidhiarto/njotify.git
cd njotify
```

2. **Setup Frontend**

```bash
cd frontend
npm install
npm run dev
```

The frontend will be available at `http://localhost:5173`

3. **Setup Backend (Go)**

```bash
cd backend
go mod download
go run server.go
```

The backend API will run on the configured port.

4. **Setup Backend ML (Python)**

```bash
cd backend-ml
pip install -r requirements.txt

# Create .env file and add your Hugging Face API token
echo "HUGGING_FACE_API_TOKEN=your_token_here" > .env

python main.py
```

5. **Setup Database**

- Create a PostgreSQL database
- Configure database connection in backend configuration
- Run migrations (if available)

6. **Setup Redis**

```bash
# Start Redis server
redis-server
```

## 🔧 Configuration

### Backend Configuration

Configure the following environment variables or settings:

- Database connection (PostgreSQL)
- Redis connection
- CORS allowed origins
- JWT secret (if using JWT authentication)

### Frontend Configuration

Update API endpoints in the frontend configuration to match your backend URLs.

### ML Backend Configuration

Create a `.env` file in the `backend-ml` directory:

```env
HUGGING_FACE_API_TOKEN=your_hugging_face_token
```

## 📡 API Endpoints

### User Endpoints

- `GET /find` - Get all users
- `GET /find_user` - Get specific user
- `POST /users` - Create user
- `POST /register` - Register new user
- `POST /login` - User login
- `POST /forgot_password` - Request password reset
- `POST /reset_password` - Reset password
- `POST /edit_profile` - Update user profile
- `POST /edit_profile_picture` - Update profile picture

### Album Endpoints

- `GET /find_album` - Get all albums
- `POST /albums` - Create new album

### ML Endpoints

- `POST /upload` - Upload audio file for speech-to-text processing

## 🎨 Features in Detail

### Authentication System

- Email/password registration and login
- Google OAuth integration
- Password recovery with email verification
- Secure session management with Redis

### Music Player

- Play/pause/skip controls
- Queue management
- Track progress tracking
- Volume control

### User Features

- Personal music library
- Playlist creation and management
- Profile customization
- Notification preferences
- Privacy settings

### Admin Features

- Pending request management
- User verification system

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📝 License

This project is created for educational purposes.

## 👨‍💻 Author

**Daniel Widhiarto**

- GitHub: [@danielwidhiarto](https://github.com/danielwidhiarto)

## 🙏 Acknowledgments

- Inspired by Spotify
- Built with modern web technologies
- AI features powered by Hugging Face

---

⭐ If you find this project helpful, please consider giving it a star!
"# NJotify" 
"# NJotify" 
