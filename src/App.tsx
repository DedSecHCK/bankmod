import { useState } from 'react';
import WelcomeScreen from './components/WelcomeScreen';
import Dashboard from './components/Dashboard';

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <>
      {!isLoggedIn ? (
        <WelcomeScreen onStart={() => setIsLoggedIn(true)} />
      ) : (
        <Dashboard />
      )}
    </>
  );
}

export default App;
