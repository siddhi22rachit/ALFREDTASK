/**
 * API utility functions for Weather Chat Agent
 * Handles communication with the weather agent API
 */

const API_URL = import.meta.env.VITE_API_URL;
const THREAD_ID = import.meta.env.VITE_THREAD_ID;

/**
 * Sends a message to the weather agent API
 * @param {string} message - User's weather question
 * @returns {Promise<string>} - Agent's response
 */
export const sendMessageToWeatherAgent = async (message) => {
  try {
    const response = await fetch(API_URL, {
      method: 'POST',
      headers: {
        'x-mastra-dev-playground': 'true',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        messages: [{ role: 'user', content: message }],
        runId: 'weatherAgent',
        maxRetries: 2,
        maxSteps: 5,
        temperature: 0.5,
        topP: 1,
        runtimeContext: {},
        threadId: THREAD_ID,
        resourceId: 'weatherAgent',
      }),
    });

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();
    
    // Extract the last message from the response
    if (data.messages && data.messages.length > 0) {
      const lastMessage = data.messages[data.messages.length - 1];
      return lastMessage.content || 'Sorry, I could not process your request.';
    }
    
    return 'Sorry, I could not process your request.';
  } catch (error) {
    console.error('API Error:', error);
    throw new Error('Failed to get weather information. Please try again.');
  }
};
