import "./ChatWindow.css";
import Chat from "./Chat.jsx";
import { MyContext } from "./MyContext.jsx";
import { useContext, useState, useEffect } from "react";
import { ScaleLoader } from "react-spinners";
import { useNavigate } from "react-router-dom";
import { useTheme } from "./ThemeContext.jsx";

function ChatWindow() {
  const {
    prompt,
    setPrompt,
    reply,
    setReply,
    currThreadId,
    setPrevChats,
    setNewChat,
    newChat,
    prevChats,
    isSidebarOpen,
    setIsSidebarOpen,
  } = useContext(MyContext);

  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const navigate = useNavigate();
  const { isDarkMode, toggleTheme } = useTheme();

  const getToken = () => localStorage.getItem("token");

  useEffect(() => {
    const token = getToken();

    if (!token) {
      navigate("/login");
    }
  }, [navigate]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const getReply = async () => {
    if (!prompt.trim()) {
      alert("Please type a message");
      return;
    }

    setLoading(true);
    setNewChat(false);

    const token = getToken();

    if (!token) {
      alert("Please login first");
      navigate("/login");
      return;
    }

    const options = {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: token,
      },
      body: JSON.stringify({
        message: prompt.trim(),
        threadId: currThreadId,
      }),
    };

    try {
      const response = await fetch(
        "http://localhost:8080/api/chat",
        options
      );

      const res = await response.json();

      if (response.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
        return;
      }

      if (response.ok) {
        setReply(res.reply);
      } else {
        alert(res.error || "Failed to get response");
        setLoading(false);
      }
    } catch (err) {
      console.error(err);
      alert("Backend not running on port 8080");
      setLoading(false);
    }
  };

  useEffect(() => {
    if (reply) {
      setPrevChats((prev) => [
        ...prev,
        {
          role: "user",
          content: prompt,
        },
        {
          role: "assistant",
          content: reply,
        },
      ]);

      setPrompt("");
      setLoading(false);
      setReply(null);
    }
  }, [reply]);

  const handleProfileClick = () => {
    setIsOpen(!isOpen);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className={`chatWindow ${isDarkMode ? 'dark' : 'light'}`}>
      <div className="navbar">
        <div className="navbar-left">
          <button
            className="navbar-menu-btn"
            onClick={toggleSidebar}
          >
            {isSidebarOpen ? "✕" : "☰"}
          </button>
        </div>

        <div className="navbar-center">
          <span className="app-title">SigmaGPT</span>
        </div>

        <div className="navbar-right">
          {/* Theme Toggle Button - No Award Badge */}
          <button
            className="theme-toggle-btn"
            onClick={toggleTheme}
            title={`Switch to ${isDarkMode ? 'Light' : 'Dark'} Mode`}
          >
            {isDarkMode ? (
              <i className="fa-solid fa-sun"></i>
            ) : (
              <i className="fa-solid fa-moon"></i>
            )}
          </button>

          <div
            className="userIconDiv"
            onClick={handleProfileClick}
          >
            <span className="userIcon">
              <i className="fa-solid fa-user"></i>
            </span>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="dropDown">
          <div
            className="dropDownItem"
            onClick={handleLogout}
          >
            <i className="fa-solid fa-arrow-right-from-bracket"></i>
            Log out
          </div>
        </div>
      )}

      <div className="chat-content">
        {newChat && (!prevChats || prevChats.length === 0) && (
          <div className="welcome-container">
            <h1 className="welcome-title">
              How can I help you today?
            </h1>
          </div>
        )}

        <Chat />

        {loading && (
          <div className="loading-container">
            <ScaleLoader color={isDarkMode ? "#10a37f" : "#10a37f"} loading={loading} />
          </div>
        )}
      </div>

      <div className="chatInput">
        <div className="inputBox">
          <input
            placeholder="Ask anything..."
            value={prompt}
            onChange={(e) =>
              setPrompt(e.target.value)
            }
            onKeyDown={(e) => {
              if (e.key === "Enter") {
                getReply();
              }
            }}
          />

          <div id="submit" onClick={getReply}>
            <i className="fa-solid fa-paper-plane"></i>
          </div>
        </div>

        <p className="info">
          SigmaGPT can make mistakes. Check important info.
        </p>
      </div>
    </div>
  );
}

export default ChatWindow;