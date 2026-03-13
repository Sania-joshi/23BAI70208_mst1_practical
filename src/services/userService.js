/**
 * User Service
 * 
 * This service handles all API calls related to users.
 * It acts as a bridge between the component and the external API.
 * This separation follows the principle of separation of concerns.
 */

const API_URL = 'https://jsonplaceholder.typicode.com/users';

/**
 * Fetch all users from the API
 * 
 * @returns {Promise<Array>} Array of user objects containing id, name, email, etc.
 * @throws {Error} If the API request fails or the response is invalid
 */
export const fetchUsers = async () => {
  try {
    const response = await fetch(API_URL);
    
    // Check if the response status is ok (200-299)
    if (!response.ok) {
      throw new Error(`API Error: ${response.status} - ${response.statusText}`);
    }
    
    const data = await response.json();
    
    // Validate that the response is an array
    if (!Array.isArray(data)) {
      throw new Error('Invalid data format: Expected an array of users');
    }
    
    return data;
  } catch (error) {
    // Log error for debugging purposes
    console.error('Error fetching users:', error);
    
    // Re-throw the error to be handled by the component
    throw error;
  }
};
