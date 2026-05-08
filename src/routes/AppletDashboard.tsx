import React from 'react'
import { Link } from 'react-router'
import appletLookup from '../components/applet_lookup.json'
import AppletButton from '../components/AppletButton'


const AppletDashboard = () => {
    return (
        <>
            <div className="applet-button-container">
                {Object.entries(appletLookup).map(([key, data]) => (
                    <AppletButton 
                        key={key}
                        favicon={data.FAVICON}
                        title={data.TITLE}
                        path={data.PATH}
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