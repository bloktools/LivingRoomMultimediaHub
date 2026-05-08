import React from 'react'

interface MenuBarButtonProps {
    image: string;
    title: string;
    action: string;
}

function runAction(action: string) {
    alert(action);
}

const MenuBarButton = ({image, title, action}: MenuBarButtonProps) => {
    

  return (
    <button onClick={() => runAction(action)}>
        <img src={image} alt={title} />
    </button>
  )
}

export default MenuBarButton