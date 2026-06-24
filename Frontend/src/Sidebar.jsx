import "./Sidebar.css";
import { useContext, useEffect } from "react";
import { MyContext } from "./MyContext.jsx";
import { v1 as uuidv1 } from "uuid";
import { useTheme } from "./ThemeContext.jsx";

function Sidebar() {
  const {
    allThreads,
    setAllThreads,
    currThreadId,
    setNewChat,
    setPrompt,
    setReply,
    setCurrThreadId,
    setPrevChats,
    isSidebarOpen,
    setIsSidebarOpen,
  } = useContext(MyContext);

  const { isDarkMode } = useTheme();

  const getToken = () => localStorage.getItem("token");

  const getAllThreads = async () => {
    try {
      const response = await fetch("http://localhost:8080/api/thread", {
        headers: {
          Authorization: getToken(),
        },
      });

      const res = await response.json();

      const filteredData = res.map((thread) => ({
        threadId: thread.threadId,
        title: thread.title,
      }));

      setAllThreads(filteredData);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    getAllThreads();
  }, [currThreadId]);

  const createNewChat = () => {
    setNewChat(true);
    setPrompt("");
    setReply(null);
    setCurrThreadId(uuidv1());
    setPrevChats([]);
  };

  const changeThread = async (newThreadId) => {
    setCurrThreadId(newThreadId);

    try {
      const response = await fetch(
        `http://localhost:8080/api/thread/${newThreadId}`,
        {
          headers: {
            Authorization: getToken(),
          },
        }
      );

      const res = await response.json();

      setPrevChats(res);
      setNewChat(false);
      setReply(null);
    } catch (err) {
      console.log(err);
    }
  };

  const deleteThread = async (threadId) => {
    try {
      const response = await fetch(
        `http://localhost:8080/api/thread/${threadId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: getToken(),
          },
        }
      );

      await response.json();

      setAllThreads((prev) =>
        prev.filter((thread) => thread.threadId !== threadId)
      );

      if (threadId === currThreadId) {
        createNewChat();
      }
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <section className={`sidebar ${isSidebarOpen ? "open" : "closed"} ${isDarkMode ? 'dark' : 'light'}`}>
        <div className="sidebar-header">
          <button onClick={createNewChat} className="new-chat-btn">
            <img
              src="src/assets/blacklogo.png"
              alt="gpt logo"
              className="logo"
            />

            <span>New Chat</span>

            <span>
              <i className="fa-solid fa-pen-to-square"></i>
            </span>
          </button>
        </div>

        <ul className="history">
          {allThreads?.map((thread, idx) => (
            <li
              key={idx}
              onClick={() => changeThread(thread.threadId)}
              className={
                thread.threadId === currThreadId ? "highlighted" : ""
              }
            >
              <span className="thread-title">{thread.title}</span>

              <i
                className="fa-solid fa-trash"
                onClick={(e) => {
                  e.stopPropagation();
                  deleteThread(thread.threadId);
                }}
              />
            </li>
          ))}
        </ul>

        <div className="sign">
          <p>Zahid ♥</p>
        </div>
      </section>
    </>
  );
}

export default Sidebar;