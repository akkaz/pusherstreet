# Pusher Street Game Tracker

A full-stack web application to track game results for the Pusher Street board game with your friends. Keep track of scores, view leaderboards, analyze statistics, and see who's dominating!

## Features

- **Leaderboard**: View rankings of all players based on total points, wins, and performance
- **Game History**: Browse all past games with detailed results
- **Analytics**: Visual charts and statistics showing player performance over time
- **Record Games**: Easy-to-use form to record new game results
- **Player Management**: Add and manage players in your gaming group
- **Responsive Design**: Works great on desktop, tablet, and mobile devices

## Tech Stack

- **Frontend**: React 19 with modern hooks
- **Backend**: Node.js with Express
- **Database**: MongoDB Atlas
- **Charts**: Recharts for beautiful data visualization
- **Styling**: Custom CSS with gradient themes
- **Deployment**: Vercel

## Installation

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (or local MongoDB instance)

### Setup

1. Clone the repository or navigate to the project directory:
```bash
cd pusherstreet
```

2. Create a `.env` file in the root directory with your MongoDB connection string:
```env
MONGODB_URI="your-mongodb-connection-string"
PORT=5000
```

3. Install server dependencies:
```bash
npm install
```

4. Install client dependencies:
```bash
cd client
npm install
cd ..
```

## Running the Application

### Development Mode

To run both the backend server and React frontend in development mode:

```bash
npm run dev
```

This will start:
- Backend API server on `http://localhost:5000`
- React frontend on `http://localhost:3000`

The frontend will automatically proxy API requests to the backend.

### Running Separately

If you prefer to run the servers separately:

**Backend only:**
```bash
npm run server
```

**Frontend only:**
```bash
npm run client
```

## Usage Guide

### 1. Add Players

First, go to the "Players" tab and add all your friends who will be playing:
- Click on "Players" in the navigation
- Enter a player name in the input field
- Click "Add Player"
- Repeat for all players

### 2. Record a Game

After playing a game, record the results:
- Click on "New Game" in the navigation
- Select the date and time of the game
- Optionally add notes about the game
- Select all players who participated
- Enter the points and money for each player
- Click "Record Game"

The system will automatically calculate positions based on points.

### 3. View Leaderboard

Check who's leading:
- Click on "Leaderboard" to see rankings
- View total points, games played, wins, and averages
- Top 3 players are highlighted with special colors

### 4. Browse Game History

Review past games:
- Click on "Game History"
- Click on any game to expand and see detailed results
- Delete games if needed

### 5. Analyze Statistics

View visual analytics:
- Click on "Analytics" to see charts and statistics
- See total points by player
- View win distribution
- Track games over time

## Database Schema

The application uses MongoDB with two main collections:

- **players**: Stores player information (name, created_at)
- **games**: Stores game metadata (date, notes) and embedded results array with player scores

## API Endpoints

### Players
- `GET /api/players` - Get all players
- `POST /api/players` - Create a new player
- `DELETE /api/players/:id` - Delete a player

### Games
- `GET /api/games` - Get all games
- `GET /api/games/:id` - Get a specific game with results
- `POST /api/games` - Create a new game with results
- `DELETE /api/games/:id` - Delete a game

### Leaderboard
- `GET /api/leaderboard` - Get leaderboard data

### Player Stats
- `GET /api/players/:id/stats` - Get player-specific statistics

## Project Structure

```
pusherstreet/
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # React components
│       │   ├── Leaderboard.js
│       │   ├── GameHistory.js
│       │   ├── Analytics.js
│       │   ├── NewGameForm.js
│       │   └── PlayerManagement.js
│       ├── App.js         # Main app component
│       └── App.css        # Main styles
├── config/
│   └── database.js        # MongoDB connection
├── models/
│   ├── Player.js          # Player schema
│   └── Game.js            # Game schema
├── server.js              # Express server
├── .env                   # Environment variables (not in git)
├── package.json           # Server dependencies
└── README.md             # This file
```

## Deploying to Vercel

### Prerequisites
- MongoDB Atlas database (already set up)
- Vercel account

### Backend Deployment

1. Install Vercel CLI (if not already installed):
```bash
npm install -g vercel
```

2. Create a `vercel.json` file in the root directory (this will be created for you)

3. Deploy to Vercel:
```bash
vercel
```

4. Set environment variables in Vercel dashboard:
   - Go to your project settings in Vercel
   - Add `MONGODB_URI` with your MongoDB connection string

### Frontend Deployment

The frontend needs to be configured to point to your deployed backend URL.

1. Update the API calls in the React app to use your Vercel backend URL, or
2. Set up environment variables for the API URL

### Complete Deployment Steps

1. Push your code to GitHub
2. Connect your GitHub repo to Vercel
3. Configure build settings:
   - Framework Preset: Other
   - Build Command: `npm install && cd client && npm install && npm run build`
   - Output Directory: `client/build`
4. Add environment variables in Vercel dashboard
5. Deploy!

## Troubleshooting

### Port Already in Use

If you get an error that port 3000 or 5000 is already in use:
- Kill the process using that port, or
- Change the port in the respective configuration

### Database Issues

If you encounter database errors:
- Delete the `pusherstreet.db` file and restart the server
- The database will be recreated automatically

### React Build Warnings

The React app may show some deprecation warnings due to create-react-app. These can be safely ignored for development.

## Future Enhancements

Possible features to add:
- User authentication
- Export data to CSV/Excel
- Game rules and instructions
- Player photos/avatars
- Tournament mode
- Advanced statistics and predictions
- Dark mode toggle

## License

ISC

## Author

Created with love for board game enthusiasts!

Enjoy tracking your Pusher Street games!
