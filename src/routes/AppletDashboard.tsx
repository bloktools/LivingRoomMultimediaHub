import { Link } from 'react-router'
import appletLookup from '../components/applet_lookup.json'
import AppletButton from '../components/AppletButton'
import { useKeyboardNavigation } from '../hooks/useKeyboardNavigation'


const AppletDashboard = () => {
    const appletItems = Object.entries(appletLookup);
    
    const { selectedIndex, itemRefs } = useKeyboardNavigation({
      itemCount: appletItems.length,
      direction: 'vertical'
    });

    return (
        <>
            <div className="applet-button-container">
                {appletItems.map(([key, data], index) => (
                    <AppletButton 
                        key={key}
                        ref={(el) => {
                          if (itemRefs.current) {
                            itemRefs.current[index] = el
                          }
                        }}
                        favicon={data.FAVICON}
                        title={data.TITLE}
                        path={data.PATH}
                        isSelected={selectedIndex === index}
                    />
                ))}
            </div>
            
            <Link to="/">
                <button className="home-button">
                    Home
                </button>
            </Link> 
        </>
    )
}

export default AppletDashboard