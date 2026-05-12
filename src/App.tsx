import { useState, useEffect } from 'react'
import './index.css'
import MenuButton from './components/MenuButton.tsx'
import MenuBar from './components/MenuBar.tsx'
import { useKeyboardNavigation } from './hooks/useKeyboardNavigation'
import globals from './components/globals.json';

function App() {
  const [loading, setLoading] = useState(true);
  
  const menuOptions = globals.MENU_OPTIONS;
  const menuItems = Object.entries(menuOptions);
  
  const { selectedIndex, itemRefs } = useKeyboardNavigation({
    itemCount: menuItems.length,
    direction: 'vertical'
  });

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

  if (loading) {
    return (
      <div className="loader-container" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
        LOADING
      </div>
    );
  }

  return (
    <>
      <MenuBar />
      <div className="menu-button-container">
        {menuItems.map(([key, data], index) => (
          <MenuButton
            key={key}
            ref={(el) => {
              if (itemRefs.current) {
                itemRefs.current[index] = el
              }
            }}
            favicon={data.FAVICON}
            action={data.ACTION}
            conditions={[]}
            isSelected={selectedIndex === index}
          >
            {data.TITLE}
          </MenuButton>
        ))}
      </div>
    </>
  )
}

export default App
