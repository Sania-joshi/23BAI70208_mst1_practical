import Users from './components/Users'
import './App.css'

/**
 * App Component
 * 
 * Main entry point of the application.
 * Renders the Users component which demonstrates:
 * - API data fetching with useEffect
 * - State management with useState
 * - Error handling and loading states
 * - Component composition
 */
function App() {
  return (
    <div className="app">
      <Users />
    </div>
  )
}

export default App
