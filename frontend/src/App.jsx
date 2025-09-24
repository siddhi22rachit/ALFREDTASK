/**
 * Weather Chat Agent - Main Application Component
 * A simple web app for asking weather-related questions to an AI agent
 */

import ChatBox from './components/ChatBox';

function App() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-white to-green-100 p-4">
      {/* Main Container */}
      <div className="container mx-auto py-8">
        {/* App Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-4">🌦️</div>
          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            Weather Chat Agent
          </h1>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            Get instant weather information by chatting with our AI weather agent. 
            Ask about current conditions, forecasts, or weather anywhere in the world!
          </p>
        </div>

        {/* Chat Interface */}
        <div className="max-w-4xl mx-auto h-[600px]">
          <ChatBox />
        </div>

        {/* Footer */}
        <div className="text-center mt-8 text-gray-500 text-sm">
          <p>Powered by AI Weather Agent • Built with React & Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}

export default App;
