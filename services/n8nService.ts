
import { N8N_WEBHOOK_URL } from '../constants';

/**
 * Sends a message to the n8n workflow and returns the AI's response.
 * @param message The user's input message.
 * @returns A promise that resolves to the bot's response text.
 */
export const sendMessageToWorkflow = async (message: string): Promise<string> => {
  try {
    const response = await fetch(N8N_WEBHOOK_URL, {
      method: 'POST',
      headers: {
        // n8n webhooks typically accept JSON.
        'Content-Type': 'application/json',
      },
      // The payload structure depends on your n8n workflow's expectations.
      // A common pattern is to send a JSON object with a 'message' key.
      body: JSON.stringify({ message }),
    });

    if (!response.ok) {
      throw new Error(`Webhook responded with status: ${response.status}`);
    }

    const rawResponse = await response.text();
    
    // The "Respond to Webhook" node can return JSON or plain text.
    // This code attempts to handle common JSON structures from n8n first.
    try {
      const jsonData = JSON.parse(rawResponse);

      // n8n often wraps responses in an array.
      if (Array.isArray(jsonData) && jsonData.length > 0) {
        const firstItem = jsonData[0];
        if (typeof firstItem.response === 'string') return firstItem.response;
        if (typeof firstItem.text === 'string') return firstItem.text;
        if (typeof firstItem.message === 'string') return firstItem.message;
      }
      
      // Handle non-array JSON objects.
      if (typeof jsonData.response === 'string') return jsonData.response;
      if (typeof jsonData.text === 'string') return jsonData.text;
      if (typeof jsonData.message === 'string') return jsonData.message;

      // If no specific key is found, pretty-print the JSON.
      return JSON.stringify(jsonData, null, 2);
    } catch (e) {
      // If JSON parsing fails, the response is likely plain text.
      return rawResponse;
    }

  } catch (error) {
    console.error("Error communicating with n8n workflow:", error);
    if (error instanceof Error) {
        return `Error: ${error.message}. Please ensure the n8n workflow is active and the webhook URL is correct.`;
    }
    return "An unknown error occurred while contacting the n8n workflow.";
  }
};
