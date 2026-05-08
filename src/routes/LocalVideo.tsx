import React from 'react'
import { Link } from 'react-router';
import MenuBar from '../components/MenuBar';
import { ipcMain } from 'electron';
import fs from 'fs/promises';

const LocalVideo = () => {
    return (
        <>
            <MenuBar />
            
                <Link to="/">
                    <button className="home-button">
                        Home
                    </button>
                </Link>
        </>
    )
}

export default LocalVideo