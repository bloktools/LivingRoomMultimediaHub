import { forwardRef } from 'react'

interface MenuBarButtonProps {
    image: string;
    title: string;
    action: string;
    isSelected?: boolean;
}

function runAction(action: string) {
    alert(action);
}

const MenuBarButton = forwardRef<HTMLButtonElement, MenuBarButtonProps>(
  ({image, title, action, isSelected}, ref) => {
    return (
      <button 
        ref={ref}
        onClick={() => runAction(action)} 
        className={`menu-bar-button flies-in ${isSelected ? 'keyboard-selected' : ''}`}
        tabIndex={isSelected ? 0 : -1}
      >
          <img src={image} alt={title} className={title!=="Share" ? 'readjust' : ''} />
      </button>
    )
  }
)

MenuBarButton.displayName = 'MenuBarButton'

export default MenuBarButton