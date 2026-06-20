# 🎯 Team Availability Tracker

A modern, real-time dashboard for tracking team member availability with toggle controls and visual status indicators.

## ✨ Features

- **Real-time Availability Toggle** - Click to instantly update availability status
- **Visual Status Indicators** - Color-coded cards and animated status dots
- **Summary Statistics** - View available, unavailable, and total team counts at a glance
- **Smart Filtering** - Filter team members by availability status
- **Optimistic UI Updates** - Instant feedback with automatic rollback on errors
- **Responsive Design** - Works beautifully on desktop, tablet, and mobile
- **Persistent Storage** - SQLite database stores availability states
- **Last Updated Timestamps** - Track when each person's status changed

## 🏗️ Architecture

### Frontend
- **React 18** - Modern UI with hooks
- **Vite** - Fast development and build tooling
- **CSS3** - Custom styling with animations and transitions

### Backend
- **Express.js** - RESTful API server
- **SQLite (better-sqlite3)** - Lightweight, file-based database
- **CORS enabled** - For frontend-backend communication

### Key Features Implementation

1. **Conditional Rendering**: Cards change color based on availability status
2. **State Synchronization**: Optimistic updates with server confirmation
3. **Database Integration**: Boolean values stored and retrieved from SQLite

## 🚀 Getting Started

### Prerequisites

- **Node.js** (v16 or higher)
- **npm** (comes with Node.js)

### Installation

1. **Clone or download this project**

2. **Install all dependencies and setup database**:
   ```bash
   npm run setup
   ```
   This command will:
   - Install backend dependencies
   - Install frontend dependencies
   - Create SQLite database
   - Seed with 8 sample team members

### Running the Application

**Start both frontend and backend**:
```bash
npm run dev
```

This will start:
- Backend API server on `http://localhost:3001`
- Frontend dev server on `http://localhost:3000`

The app will automatically open in your browser at `http://localhost:3000`

### Running Separately

**Backend only**:
```bash
npm run server
```

**Frontend only**:
```bash
npm run client
```

## 📡 API Endpoints

### Get All Users
```http
GET /api/users
```
Returns array of all users with their availability status.

### Get Single User
```http
GET /api/users/:id
```

### Update Availability
```http
PATCH /api/users/:id/availability
Content-Type: application/json

{
  "isAvailable": true
}
```

### Create User
```http
POST /api/users
Content-Type: application/json

{
  "name": "John Doe",
  "email": "john@company.com",
  "role": "Developer",
  "isAvailable": false
}
```

### Delete User
```http
DELETE /api/users/:id
```

### Health Check
```http
GET /api/health
```

## 🎨 UI Components

### UserCard
Displays individual team member with:
- Avatar with initials
- Name and role
- Email address
- Availability toggle switch
- Animated status indicator
- Last updated timestamp

### StatusSummary
Shows four key metrics:
- Available count
- Unavailable count
- Total team members
- Availability percentage

## 🗄️ Database Schema

```sql
CREATE TABLE users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL,
  isAvailable BOOLEAN NOT NULL DEFAULT 0,
  lastUpdated DATETIME DEFAULT CURRENT_TIMESTAMP
)
```

## 🔧 Customization

### Adding More Sample Users

Edit `server/setup.js` and add to the `sampleUsers` array:

```javascript
{
  name: 'Your Name',
  email: 'your.email@company.com',
  role: 'Your Role',
  isAvailable: 1
}
```

Then run:
```bash
node server/setup.js
```

### Changing Colors

Edit the CSS files in `client/src/components/` to customize:
- `UserCard.css` - Card styling and animations
- `StatusSummary.css` - Summary card colors
- `App.css` - Overall theme and layout

### Port Configuration

- Backend: Change `PORT` in `server/index.js` (default: 3001)
- Frontend: Change `server.port` in `client/vite.config.js` (default: 3000)

## 📱 Responsive Design

The dashboard is fully responsive with breakpoints:
- **Desktop**: Multi-column grid layout
- **Tablet**: 2-column grid
- **Mobile**: Single column, optimized touch targets

## 🔒 State Management

The app uses **optimistic UI updates**:

1. User clicks toggle
2. UI updates immediately (optimistic)
3. Request sent to backend
4. Database updates
5. Server confirms or reverts on error

This provides instant feedback while maintaining data integrity.

## 🛠️ Tech Stack Summary

| Layer | Technology |
|-------|-----------|
| Frontend Framework | React 18 |
| Build Tool | Vite |
| Styling | CSS3 (Custom) |
| Backend Framework | Express.js |
| Database | SQLite (better-sqlite3) |
| API Pattern | RESTful |
| State Management | React Hooks |

## 📝 Development Notes

- The database file is created at `server/availability.db`
- Hot reloading enabled for both frontend and backend
- CORS is enabled for development
- All API routes are prefixed with `/api`

## 🐛 Troubleshooting

### Port Already in Use
If you get a port error:
```bash
# Kill process on port 3000 or 3001
# Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Or change ports in vite.config.js and server/index.js
```

### Database Locked
If you get a database locked error:
```bash
# Close all connections and restart
# Delete availability.db and run setup again
node server/setup.js
```

### Dependencies Not Installing
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and reinstall
rm -rf node_modules client/node_modules
npm run setup
```

## 🚀 Future Enhancements

- [ ] WebSocket support for real-time multi-user updates
- [ ] User authentication and authorization
- [ ] Availability scheduling (set future availability)
- [ ] Status messages (busy, in meeting, out of office)
- [ ] Export availability reports
- [ ] Email notifications on status changes
- [ ] Integration with calendar systems
- [ ] Mobile app version

## 📄 License

MIT License - Feel free to use this project for learning or production!

---

Built with ❤️ using React and Express
