import { Link } from 'react-router';
import MenuBar from '../components/MenuBar';
import FileSystemBrowser from '../components/FileSystemBrowser';
import globals from '../components/globals.json';

const LocalVideo = () => {
    const videoFolderPath = globals.VIDEO_FOLDER_PATH || 'C:/Videos';

    return (
        <>
            <MenuBar />
            
            <div className="file-system-container">
                <FileSystemBrowser folderPath={videoFolderPath} />
            </div>

            <Link to="/">
                <button className="home-button">
                    Home
                </button>
            </Link>
        </>
    )
}

export default LocalVideo