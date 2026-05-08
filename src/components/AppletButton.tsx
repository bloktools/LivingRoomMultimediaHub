import React from 'react'

interface AppletButtonProps {
    favicon: string;
    title: string;
    path: string;
}


const AppletButton = ({favicon, title, path}: AppletButtonProps) => {
  return (
    <div className="applet-button-wrapper">
        <button className="applet-button">
            <img src={favicon} alt="" />
            {title}
        </button>
    </div>
  )
}

export default AppletButton