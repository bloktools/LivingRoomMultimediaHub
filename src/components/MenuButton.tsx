import React, { type ReactNode, forwardRef } from 'react'
import { useNavigate } from 'react-router';



interface MenuButtonProps {
  children?: ReactNode;
  action: string;
  favicon: string;
  conditions: Array<String>;
  isSelected?: boolean;
}





const MenuButton = forwardRef<HTMLButtonElement, MenuButtonProps>(
  ({children, action, favicon, conditions, isSelected}, ref) => {
    type ActionKey = keyof typeof actionLibrary;

    const runAction = (action: string) => {
      let x = action
        .toLowerCase()
        .split('_')
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join('');
      
      const func = actionLibrary[x as ActionKey];
      
      if (func) {
        func();
      } else {
        console.warn(`No function found for key ${x}.`);
      }
    }
    
    const navigate = useNavigate();
    
    const actionLibrary = {
      AbstractPlayDisc: () => {
        alert('Play Disc');
      },
      AbstractLocalVideo: () => {
        navigate('/local_video');
      },
      AbstractLocalMusic: () => {},
      AbstractLocalPhotos: () => {},
      AbstractStreamingService1: () => {},
      AbstractStreamingService2: () => {},
      AbstractStreamingService3: () => {},
      OpenAppletDashboard: () => {
        navigate('/applet_dashboard');
      },
      ChangeAvSource: () => {}
    }

    const checkConditions = () => {
      //TODO: Add condition checks
      return conditions == conditions;
    };

    return (
      <div className={`menu-button-wrapper flies-in ${isSelected ? 'keyboard-selected' : ''}`}>
        <button 
          ref={ref}
          className="menu-button" 
          onClick={() => {runAction(action)}} 
          disabled={!checkConditions()}
          tabIndex={isSelected ? 0 : -1}
        >
          <img src={favicon} alt="" />
          {children}
        </button>
      </div>
    )
  }
)

MenuButton.displayName = 'MenuButton'

export default MenuButton