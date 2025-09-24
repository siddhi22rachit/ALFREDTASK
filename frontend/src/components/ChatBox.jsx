/**
 * ChatBox Component - Main chat interface for Weather Chat Agent
 * Handles user input, displays messages, and manages chat state
 */

import { useState } from 'react';
import { sendMessageToWeatherAgent } from '../api';

const ChatBox = () => {
  const [message, setMessage] = useState('');
  const [userMessage, setUserMessage] = useState('');
  const [agentReply, setAgentReply] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  /**
   * Handles form submission and sends message to weather agent
   */
  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!message.trim()) return;

    // Set user message and clear input
    setUserMessage(message.trim());
    setMessage('');
    setError('');
    setAgentReply('');
    setIsLoading(true);

    try {
      const reply = await sendMessageToWeatherAgent(message.trim());
      setAgentReply(reply);
    } catch (err) {
      setError(err.message);
    } finally {
      setIsLoading(false);
    }
  };

  /**
   * Handles input change
   */
  const handleInputChange = (e) => {
    setMessage(e.target.value);
  };

  /**
   * Handles Enter key press for form submission
   */
  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSubmit(e);
    }
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-green-500 text-white p-4">
        <h1 className="text-xl font-bold text-center">Weather Chat Agent</h1>
        <p className="text-center text-sm opacity-90 mt-1">
          Ask me anything about the weather!
        </p>
      </div>

      {/* Chat Messages Area */}
      <div className="flex-1 p-4 space-y-4 min-h-[400px] max-h-[500px] overflow-y-auto bg-gray-50">
        {/* Welcome Message */}
        {!userMessage && !isLoading && (
          <div className="text-center text-gray-500 mt-8">
            <div className="text-4xl mb-4">🌤️</div>
            <p className="text-lg font-medium">Welcome to Weather Chat!</p>
            <p className="text-sm mt-2">
              Ask me about current weather, forecasts, or weather conditions anywhere in the world.
            </p>
          </div>
        )}

        {/* User Message */}
        {userMessage && (
          <div className="flex justify-end animate-fade-in">
            <div className="bg-blue-500 text-white rounded-lg rounded-br-none px-4 py-2 max-w-xs lg:max-w-md shadow-md">
              <p className="text-sm">{userMessage}</p>
            </div>
          </div>
        )}

        {/* Loading Indicator */}
        {isLoading && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-gray-200 text-gray-600 rounded-lg rounded-bl-none px-4 py-2 max-w-xs lg:max-w-md shadow-md">
              <div className="flex items-center space-x-2">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                </div>
                <span className="text-sm">Agent is typing...</span>
              </div>
            </div>
          </div>
        )}

        {/* Agent Reply */}
        {agentReply && (
          <div className="flex justify-start animate-fade-in">
            <div className="bg-green-500 text-white rounded-lg rounded-bl-none px-4 py-2 max-w-xs lg:max-w-md shadow-md">
              <p className="text-sm whitespace-pre-wrap">{agentReply}</p>
            </div>
          </div>
        )}

        {/* Error Message */}
        {error && (
          <div className="flex justify-center animate-fade-in">
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2 rounded-lg max-w-xs lg:max-w-md">
              <p className="text-sm">❌ {error}</p>
            </div>
          </div>
        )}
      </div>

      {/* Input Area */}
      <div className="border-t bg-white p-4">
        <form onSubmit={handleSubmit} className="flex space-x-2">
          <input
            type="text"
            value={message}
            onChange={handleInputChange}
            onKeyPress={handleKeyPress}
            placeholder="Ask about the weather..."
            disabled={isLoading}
            className="flex-1 border border-gray-300 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent disabled:bg-gray-100 disabled:cursor-not-allowed"
          />
          <button
            type="submit"
            disabled={isLoading || !message.trim()}
            className="bg-blue-500 hover:bg-blue-600 disabled:bg-gray-300 disabled:cursor-not-allowed text-white rounded-full px-6 py-2 font-medium transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            {isLoading ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              'Send'
            )}
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChatBox;
