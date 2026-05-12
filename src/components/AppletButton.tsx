import { forwardRef } from 'react'
import { useNavigate } from 'react-router';

interface AppletButtonProps {
    favicon: string;
    title: string;
    path: string;
    isSelected?: boolean;
}


const AppletButton = forwardRef<HTMLButtonElement, AppletButtonProps>(
  ({favicon, title, path, isSelected}, ref) => {
    const navigate = useNavigate();
    
    return (
      <div className={`applet-button-wrapper flies-in ${isSelected ? 'keyboard-selected' : ''}`}>
          <button 
            ref={ref}
            className="applet-button" 
            onClick={() => {navigate(path)}}
            tabIndex={isSelected ? 0 : -1}
          >
              <img src={favicon} alt="" />
              {title}
          </button>
      </div>
    )
  }
)

AppletButton.displayName = 'AppletButton'

export default AppletButton
