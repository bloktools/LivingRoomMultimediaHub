import { Link } from "react-router";
import SettingsButton from "./components/SettingsButton";
import { useKeyboardNavigation } from "../../../hooks/useKeyboardNavigation";
import settings from "./settings.json";



const Main = () => {
    const settingsItems = Object.entries(settings.root);
    
    const { selectedIndex, itemRefs } = useKeyboardNavigation({
      itemCount: settingsItems.length,
      direction: 'vertical'
    });

    return (
        <>
            <div className="settings-main">
                <h1>Settings</h1>
                {settingsItems.map(([key, data], index) => (
                    <SettingsButton
                        key={key}
                        ref={(el) => {
                          if (itemRefs.current) {
                            itemRefs.current[index] = el
                          }
                        }}
                        title={data.title}
                        passwordRequired={data.passwordRequired}
                        {...("page" in data ? { page: data.page as string} : {})}
                        {...("action" in data ? { action: data.action as string } : {})}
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
    );
};

export default Main;