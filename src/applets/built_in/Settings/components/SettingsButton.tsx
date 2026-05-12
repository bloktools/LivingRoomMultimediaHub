import { forwardRef } from 'react'
import { useNavigate } from 'react-router'


interface SettingsButtonProps {
    title: string;
    page?: string;
    passwordRequired: boolean;
    action?: string;
    isSelected?: boolean;
}

const SettingsButton = forwardRef<HTMLButtonElement, SettingsButtonProps>(
  ({title, page, action, isSelected}, ref) => {
    const navigate = useNavigate();
    
    const handleClick = () => {
      if (page) {
        navigate(page);
      } else if (action) {
        console.log('Execute action:', action);
      }
    };

    return (
      <div className={`abstract-button-wrapper flies-in ${isSelected ? 'keyboard-selected' : ''}`}>
        <button 
          ref={ref}
          className="abstract-button" 
          onClick={handleClick}
          tabIndex={isSelected ? 0 : -1}
        >
          {title}
        </button>
      </div>
    );
  }
)

SettingsButton.displayName = 'SettingsButton'

export default SettingsButton