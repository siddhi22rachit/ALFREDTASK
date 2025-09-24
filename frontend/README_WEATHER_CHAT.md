# Weather Chat Agent

A modern, responsive React web application that allows users to ask weather-related questions and get instant responses from an AI weather agent.

## 🌟 Features

- **Single-Question Chat Interface**: Clean, intuitive chat UI for weather queries
- **Real-time AI Responses**: Powered by Mastra weather agent API
- **Responsive Design**: Mobile-first design that works on all devices (320px+)
- **Modern UI**: Built with Tailwind CSS featuring gradients, shadows, and smooth animations
- **Loading States**: Visual feedback with typing indicators and loading animations
- **Error Handling**: Graceful error handling with user-friendly messages
- **Accessibility**: Keyboard navigation and focus management

## 🚀 Quick Start

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. **Navigate to the frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Set up environment variables**:
   Create a `.env` file in the frontend directory:
   ```env
   VITE_API_URL=https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream
   VITE_THREAD_ID=weather-chat-thread-001
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

5. **Open your browser** and navigate to `http://localhost:5173`

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── components/
│   │   └── ChatBox.jsx          # Main chat interface component
│   ├── api.js                   # API utility functions
│   ├── App.jsx                  # Main application component
│   ├── main.jsx                 # React entry point
│   └── index.css                # Global styles with Tailwind CSS
├── .env                         # Environment variables
├── package.json                 # Dependencies and scripts
└── README_WEATHER_CHAT.md       # This file
```

## 🎨 Design Features

### UI Components
- **Gradient Background**: Beautiful blue-to-green gradient background
- **Chat Bubbles**: Distinct styling for user (blue) and agent (green) messages
- **Loading Animation**: Bouncing dots with "Agent is typing..." message
- **Responsive Layout**: Adapts to screen sizes from 320px to desktop
- **Smooth Animations**: Fade-in effects for new messages

### User Experience
- **Auto-clear Input**: Input field clears automatically after sending
- **Disabled State**: Input and button disabled while waiting for response
- **Error Display**: Clear error messages in red styling
- **Welcome Screen**: Friendly welcome message when no conversation exists

## 🔧 API Integration

The app integrates with the Mastra weather agent API:

- **Endpoint**: `https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream`
- **Method**: POST
- **Headers**: 
  - `x-mastra-dev-playground: true`
  - `Content-Type: application/json`

### Request Format
```json
{
  "messages": [{"role": "user", "content": "USER_MESSAGE"}],
  "runId": "weatherAgent",
  "maxRetries": 2,
  "maxSteps": 5,
  "temperature": 0.5,
  "topP": 1,
  "runtimeContext": {},
  "threadId": "VITE_THREAD_ID",
  "resourceId": "weatherAgent"
}
```

## 🛠️ Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

## 📱 Responsive Design

The application is built with a mobile-first approach:

- **Mobile (320px+)**: Single column layout with optimized touch targets
- **Tablet (768px+)**: Enhanced spacing and larger chat bubbles
- **Desktop (1024px+)**: Full-width layout with maximum content width

## 🎯 Usage Examples

Try asking questions like:
- "What's the weather like in New York?"
- "Will it rain tomorrow in London?"
- "What's the temperature in Tokyo right now?"
- "Is it sunny in California today?"

## 🔒 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `VITE_API_URL` | Weather agent API endpoint | `https://millions-screeching-vultur.mastra.cloud/api/agents/weatherAgent/stream` |
| `VITE_THREAD_ID` | Unique thread identifier | `weather-chat-thread-001` |

## 🚀 Deployment

To deploy the application:

1. **Build the project**:
   ```bash
   npm run build
   ```

2. **Deploy the `dist` folder** to your hosting service (Vercel, Netlify, etc.)

3. **Set environment variables** in your hosting platform

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is open source and available under the MIT License.

---

Built with ❤️ using React, Tailwind CSS, and Vite
