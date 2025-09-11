# WhisprChat 💬

A real-time anonymous chat application that connects strangers for instant conversations. Built with React, Socket.IO, and Express.

## ✨ Features

- **Anonymous Chat**: Connect with strangers instantly without registration
- **Real-time Messaging**: Powered by Socket.IO for instant message delivery
- **Auto-matching**: Intelligent pairing system that connects users automatically


## 🚀 Quick Start

### Prerequisites

- Node.js (v16 or higher)
- npm

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/ruchitta10/whisprchat.git
   cd whisprchat
   ```

2. **Install backend dependencies**
   ```bash
   cd backend
   npm install
   ```

3. **Install frontend dependencies**
   ```bash
   cd ../frontend
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   cd backend
   npm run start
   ```
   The server will start on `http://localhost:3000`

2. **Start the frontend development server**
   ```bash
   cd frontend
   npm run dev
   ```
   The frontend will be available at `http://localhost:5173`

3. **Open your browser** and navigate to `http://localhost:5173`

## 🛠️ Technology Stack

### Backend
- **Express.js** - Web framework
- **Socket.IO** - Real-time bidirectional communication

### Frontend
- **React** - UI library
- **Vite** - Build tool and development server
- **Tailwind CSS** - Utility-first CSS framework
- **Socket.IO Client** - Real-time communication client

## 🎯 How It Works

1. **Connection**: Users connect to the server via Socket.IO
2. **Matching**: When a user clicks "New Chat", they're added to a waiting queue
3. **Pairing**: The server automatically pairs waiting users into chat rooms
4. **Messaging**: Users can send real-time messages with typing indicators
5. **Disconnection**: Users can leave chats or disconnect at any time


## Socket Events

#### Client → Server
- `find` - Request to find a chat partner
- `message` - Send a message to the current room
- `leave` - Leave the current chat room
- `typing` - Indicate that user is typing
- `stop_typing` - Indicate that user stopped typing

#### Server → Client
- `waiting` - User is waiting for a partner
- `matched` - User has been paired with a partner
- `message` - Receive a message from partner
- `partner_left` - Partner has disconnected
- `typing` - Partner is typing
- `stop_typing` - Partner stopped typing

