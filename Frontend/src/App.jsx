import './App.css';
import Sidebar from "./Sidebar.jsx";
import ChatWindow from "./ChatWindow.jsx";
import { MyContext } from "./MyContext.jsx";
import { useState } from 'react';
import { v1 as uuidv1 } from "uuid";
import { useTheme } from './ThemeContext.jsx';
import AwardNotification from './AwardNotification.jsx';

function App() {
  const [prompt, setPrompt] = useState("");
  const [reply, setReply] = useState(null);
  const [currThreadId, setCurrThreadId] = useState(uuidv1());
  const [prevChats, setPrevChats] = useState([]);
  const [newChat, setNewChat] = useState(true);
  const [allThreads, setAllThreads] = useState([]);
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const { isDarkMode, showAward, awardMessage } = useTheme();

  const providerValues = {
    prompt, 
    setPrompt,
    reply, 
    setReply,
    currThreadId, 
    setCurrThreadId,
    newChat, 
    setNewChat,
    prevChats, 
    setPrevChats,
    allThreads, 
    setAllThreads,
    isSidebarOpen, 
    setIsSidebarOpen,
  };

  return (
    <div className={`app ${isDarkMode ? 'dark' : 'light'}`}>
      <MyContext.Provider value={providerValues}>
        <Sidebar />
        <ChatWindow />
        {showAward && <AwardNotification message={awardMessage} />}
      </MyContext.Provider>
    </div>
  );
}

export default App;