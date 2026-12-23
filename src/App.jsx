import { useState, useEffect } from 'react';
import OpeningScreen from './components/OpeningScreen/OpeningScreen';
import InvitationPage from './pages/InvitationPage';

function App() {
  const [curtainsOpened, setCurtainsOpened] = useState(false);

  useEffect(() => {
    window.history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  return (
    <>
      <InvitationPage />

      {!curtainsOpened && (
        <OpeningScreen
          onComplete={() => setCurtainsOpened(true)}
        />
      )}
    </>
  );
}

export default App;