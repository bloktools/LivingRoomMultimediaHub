import { type ReactNode, forwardRef } from 'react'



interface MenuButtonProps {
  children?: ReactNode;
  action?: string;
  favicon?: string;
  conditions?: Array<String>;
  isSelected?: boolean;
}





const AbstractFlyingButton = forwardRef<HTMLButtonElement, MenuButtonProps>(
  ({children, favicon, conditions, isSelected}, ref) => {

    const checkConditions = () => {
        //TODO: Add condition checks
        return conditions == conditions;
    };

    return (
        <div className={`abstract-button-wrapper flies-in ${isSelected ? 'keyboard-selected' : ''}`}>
            <button 
              ref={ref}
              className="abstract-button" 
              onClick={() => {}} 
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

AbstractFlyingButton.displayName = 'AbstractFlyingButton'

export default AbstractFlyingButton;