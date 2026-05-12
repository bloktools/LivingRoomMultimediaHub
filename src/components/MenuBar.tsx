import React from 'react'
import globals from './globals.json'
import MenuBarButton from './MenuBarButton.tsx'
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation'

const MenuBar = () => {

    const menuBarOptions = globals.MENU_BAR_OPTIONS;
    const menuItems = Object.entries(menuBarOptions);
    
    const { selectedIndex, itemRefs } = useKeyboardNavigation({
      itemCount: menuItems.length,
      direction: 'horizontal'
    });

    return (
        <div className="menu-bar">
            {menuItems.map(([key, data], index) => (
                <MenuBarButton
                    key={key}
                    ref={(el) => {
                      if (itemRefs.current) {
                        itemRefs.current[index] = el
                      }
                    }}
                    image={data.IMAGE_LINK}
                    title={data.FALLBACK_TITLE}
                    action={data.ACTION}
                    isSelected={selectedIndex === index}
                />
            ))}
        </div>
    )
}

export default MenuBar