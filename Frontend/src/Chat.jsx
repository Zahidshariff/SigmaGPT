import "./Chat.css";
import React, { useContext, useEffect, useRef } from "react";
import { MyContext } from "./MyContext";
import ReactMarkdown from "react-markdown";
import rehypeHighlight from "rehype-highlight";
import "highlight.js/styles/github-dark.css";

function Chat() {
  const { prevChats } = useContext(MyContext);
  const chatEndRef = useRef(null);

  // Auto-scroll to bottom when new messages arrive
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [prevChats]);

  // If no messages, return null
  if (!prevChats || prevChats.length === 0) {
    return null;
  }

  return (
    <div className="chats">
      {prevChats.map((chat, idx) => (
        <div
          className={chat.role === "user" ? "userDiv" : "gptDiv"}
          key={idx}
        >
          {chat.role === "user" ? (
            <div className="userMessage">
              {chat.content}
            </div>
          ) : (
            <div className="markdown-content">
              <ReactMarkdown rehypePlugins={[rehypeHighlight]}>
                {chat.content}
              </ReactMarkdown>
            </div>
          )}
        </div>
      ))}
      <div ref={chatEndRef} />
    </div>
  );
}

export default Chat;