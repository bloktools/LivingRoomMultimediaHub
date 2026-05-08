import { useState, useEffect } from 'react'
import './index.css'
import MenuButton from './components/MenuButton.tsx'
import globals from './components/globals.json';

function App() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/components/globals.json')
      .then(res => res.json())
      .then(data => {
        const styles = data.styleSettings;

        if (styles) {
          Object.keys(styles).forEach((key) => {
            document.documentElement.style.setProperty(`--${key}`, styles[key]);
          })
        }
        
      })
      .catch((err) => console.error("Failed to load global theme", err));
    // Simulate an API call
    setLoading(false);
  }, []);

  const menuOptions = globals.MENU_OPTIONS;

  if (loading) {
    return (
      <div className="loader-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        LOADING
      </div>
    );
  }

  return (
    <>
      <div className="menu-button-container">
        {Object.entries(menuOptions).map(([key, data]) => (
          <MenuButton
            key={key}
            favicon={data.FAVICON}
            action={data.ACTION}
            conditions={[]}
          >
            {data.TITLE}
          </MenuButton>
        ))}
      </div>
    </>
  )
}

export default App
