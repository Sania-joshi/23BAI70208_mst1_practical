/**
 * Users Component
 * 
 * This component demonstrates:
 * - useEffect hook for side effects (API calls)
 * - useState hook for state management
 * - Proper error handling
 * - Loading states
 * - Conditional rendering
 * - Array mapping for dynamic list rendering
 */

import { useState, useEffect } from 'react';
import { fetchUsers } from '../services/userService';
import './Users.css';

const Users = () => {
  // State management
  const [users, setUsers] = useState([]); // Store fetched users
  const [loading, setLoading] = useState(true); // Track loading state
  const [error, setError] = useState(null); // Track error state

  /**
   * useEffect Hook Explanation:
   * 
   * - Runs once when the component mounts (due to empty dependency array [])
   * - Fetches user data from the API
   * - Updates the component state with fetched data
   * - Handles loading and error states
   * - Cleanup is not needed here as we're just fetching data
   * 
   * Why empty dependency array?
   * - With [], the effect runs only once after the component mounts
   * - Without [], the effect would run after every render (causing infinite loops)
   * - With dependencies, the effect runs when those dependencies change
   */
  useEffect(() => {
    const loadUsers = async () => {
      try {
        // Start loading
        setLoading(true);
        setError(null);

        // Fetch users from the API
        const data = await fetchUsers();

        // Update state with fetched data
        setUsers(data);
      } catch (err) {
        // Handle any errors that occur during fetching
        setError(err.message);
        setUsers([]); // Clear users on error
      } finally {
        // Stop loading regardless of success or failure
        setLoading(false);
      }
    };

    // Call the async function
    loadUsers();
  }, []); // Empty dependency array - run only once on mount

  /**
   * Conditional Rendering Logic:
   * 
   * 1. If loading: Show a spinner/message
   * 2. If error: Show error message
   * 3. If no users: Show empty state
   * 4. If users exist: Show the list
   */

  // Loading state
  if (loading) {
    return (
      <div className="users-container">
        <div className="status-card" role="status" aria-live="polite">
          <div className="loading">Loading users…</div>
          <div className="subtle">Fetching data from the API</div>
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="users-container">
        <div className="status-card error" role="alert">
          <h2>Couldn’t load users</h2>
          <p className="error-text">{error}</p>
          <button className="btn" onClick={() => window.location.reload()}>
            Retry
          </button>
        </div>
      </div>
    );
  }

  // Empty state
  if (users.length === 0) {
    return (
      <div className="users-container">
        <div className="status-card">
          <div className="empty">No users found</div>
          <div className="subtle">Try again in a moment.</div>
        </div>
      </div>
    );
  }

  // Success state - render the list
  return (
    <div className="users-container">
      <header className="users-header">
        <h1>Users</h1>
        <p className="description">Fetched from JSONPlaceholder API</p>
      </header>
      
      <ul className="users-list">
        {/* Map function to render each user */}
        {users.map((user) => (
          <li key={user.id} className="user-card">
            <div className="user-info">
              <h3>{user.name}</h3>
              <p className="email">{user.email}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Users;
