import React from 'react'
import globals from './globals.json'
import MenuBarButton from './MenuBarButton.tsx'

const MenuBar = () => {

    const menuBarOptions = globals.MENU_BAR_OPTIONS;

    return (
        <div className="menu-bar">
            {Object.entries(menuBarOptions).map(([key, data]) => (
                <MenuBarButton
                    key={key}
                    image={data.IMAGE_LINK}
                    title={data.FALLBACK_TITLE}
                    action={data.ACTION}
                />
            ))}
        </div>
    )
}

export default MenuBar