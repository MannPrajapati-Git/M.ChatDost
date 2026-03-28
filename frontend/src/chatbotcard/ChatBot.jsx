
import React, { useState, useEffect, useRef } from "react";
import "./ChatBot.css";
import { 
  RiAddFill, 
  RiDeleteBinLine, 
  RiSendPlaneFill, 
  RiRobotFill, 
  RiUserFill, 
  RiMenuLine 
} from "react-icons/ri";

// ---- Config ----
const API_BASE = "http://localhost:3001"; // change if your server runs elsewhere

// ---- Storage helpers ----
const STORAGE_KEY = "m_chatdost_v1";
const STORAGE_VERSION = 1;

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || parsed.version !== STORAGE_VERSION) return null;
    const { chats, activeId } = parsed;
    if (!Array.isArray(chats) || chats.length === 0) return null;
    return { chats, activeId: activeId ?? chats.id }; // FIX
  } catch {
    return null;
  }
}

function saveState(chats, activeId) {
  try {
    const payload = { version: STORAGE_VERSION, chats, activeId };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
  } catch (err) {
    console.error("Save state failed:", err);
  }
}

// Simple debounce to reduce write frequency
function useDebouncedEffect(effect, deps, delay = 200) {
  useEffect(() => {
    const handler = setTimeout(() => effect(), delay);
    return () => clearTimeout(handler);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}

// == Sidebar ==
function ChatSidebar({
  chats,
  activeId,
  onSelectChat,
  onNewChat,
  onDeleteChat,
  isMobile,
  closeSidebar,
  isOpen
}) {
  return (
    <div className={`chat-sidebar ${isMobile && isOpen ? "mobile-open" : ""}`}>
      <div className="sidebar-header">
        <button
          className="new-chat-btn"
          onClick={() => {
            onNewChat();
            if (isMobile) closeSidebar();
          }}
        >
          <RiAddFill style={{ marginRight: '8px' }} /> New Conversation
        </button>
      </div>
      <div className="chat-history">
        {chats.map((chat) => (
          <div
            key={chat.id}
            className={`chat-item ${activeId === chat.id ? "active" : ""}`}
          >
            <span
              className="chat-title"
              title={chat.title}
              onClick={() => {
                onSelectChat(chat.id);
                if (isMobile) closeSidebar();
              }}
            >
              {chat.title}
            </span>
            <button
              className="delete-chat-btn"
              onClick={() => onDeleteChat(chat.id)}
              title="Delete chat"
            >
              <RiDeleteBinLine />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

// == Message ==
function Message({ sender, text }) {
  return (
    <div className={`message ${sender}`}>
      {/* <div className="message-avatar">{sender === "bot" ? "" : "👤"}</div> */}
      <div className="message-avatar-container">
        {sender === "bot" ? (
          <RiRobotFill className="icon" />
        ) : (
          <RiUserFill className="icon" />
        )}
      </div>

      <div className="message-bubble">{text}</div>
    </div>
  );
}

// Typing indicator bubble (three dots)
function TypingIndicator() {
  return (
    <div className="message bot">
      <div className="message-avatar-container">
        <RiRobotFill className="icon" />
      </div>
      <div className="message-bubble typing-bubble">
        <span className="message-dot" />
        <span className="message-dot" />
        <span className="message-dot" />
      </div>
    </div>
  );
}

// == Chat Main ==
function ChatMain({ messages, onSend, toggleSidebar, isMobile, showTyping }) {
  const [input, setInput] = useState("");
  const chatEndRef = useRef(null);
  const firstRender = useRef(true);
  const prevMsgCount = useRef(0);

  // Scroll only when new messages are added or typing toggles
  useEffect(() => {
    const newCount = messages.length;
    if (firstRender.current) {
      firstRender.current = false;
      prevMsgCount.current = newCount;
      return;
    }
    if (newCount > prevMsgCount.current || showTyping) {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }
    prevMsgCount.current = newCount;
  }, [messages, showTyping]);

  const handleSend = () => {
    const trimmed = input.trim();
    if (!trimmed) return;
    onSend({ sender: "user", text: trimmed, ts: Date.now() });
    setInput("");
    setTimeout(() => {
      chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
    }, 50);
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className="chat-main">
      <div className="chat-header">
        {isMobile && (
          <button className="hamburger-btn" onClick={toggleSidebar}>
            <RiMenuLine />
          </button>
        )}
        <div className="bot-avatar-header">
          <RiRobotFill />
        </div>
        <div className="bot-info">
          <h3>M.ChatDost</h3>
          <div className="bot-status">
            <span className="online-dot"></span> Online
          </div>
        </div>
      </div>
      <div className="chat-messages">
        {messages.length === 0 ? (
          <div className="message bot">
            <div className="message-avatar-container">
              <RiRobotFill className="icon" />
            </div>
            <div className="message-bubble">
              Namaste! I am <strong>M.ChatDost</strong>. How can I assist you today?
            </div>
          </div>
        ) : (
          messages.map((msg) => (
            <Message key={msg.ts} sender={msg.sender} text={msg.text} />
          ))
        )}
        {showTyping && <TypingIndicator />}
        <div ref={chatEndRef} />
      </div>
      <div className="chat-input-container">
        <div className="chat-input-wrapper">
          <textarea
            className="chat-input"
            placeholder="Type your message..."
            rows={1}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          <button className="send-button" onClick={handleSend} disabled={!input.trim()}>
            <RiSendPlaneFill />
          </button>
        </div>
      </div>
    </div>
  );
}

// == Main ChatBot ==
export default function ChatBot() {
  // 1) Load chats + activeId from localStorage once
  const initial = (() => {
    if (typeof window === "undefined") {
      const first = { id: createId(), title: "New chat", messages: [] };
      return { chats: [first], activeId: first.id };
    }
    const stored = loadState();
    if (stored) return stored;
    const first = { id: createId(), title: "New chat", messages: [] };
    return { chats: [first], activeId: first.id };
  })();

  const [chats, setChats] = useState(initial.chats);
  const [activeId, setActiveId] = useState(
    initial.activeId ?? initial.chats.id
  );
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [typingMap, setTypingMap] = useState({}); // { [chatId]: boolean }

  // Reactive isMobile
  const [isMobile, setIsMobile] = useState(
    typeof window !== "undefined" ? window.innerWidth <= 768 : false
  );

  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth <= 768;
      setIsMobile(mobile);
      if (mobile) setSidebarOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Persist
  useDebouncedEffect(() => saveState(chats, activeId), [chats, activeId], 150);

  // Keep activeId valid
  useEffect(() => {
    if (!chats.find((c) => c.id === activeId)) {
      if (chats.length > 0) setActiveId(chats.id);
      else {
        const nc = { id: createId(), title: "New chat", messages: [] };
        setChats([nc]);
        setActiveId(nc.id);
      }
    }
  }, [chats, activeId]);

  const activeChat = chats.find((c) => c.id === activeId) ?? chats;

  const setTyping = (chatId, val) =>
    setTypingMap((prev) => ({ ...prev, [chatId]: val }));

  const handleNewChat = () => {
    const newChat = { id: createId(), title: "New chat", messages: [] };
    setChats((prev) => [newChat, ...prev]);
    setActiveId(newChat.id);
  };

  const handleSelectChat = (id) => setActiveId(id);

  const handleDeleteChat = (id) => {
    setChats((prev) => {
      const filtered = prev.filter((c) => c.id !== id);
      if (filtered.length === 0) {
        const nc = { id: createId(), title: "New chat", messages: [] };
        return [nc];
      }
      return filtered;
    });
  };

  const handleSendMessage = (msg) => {
    const current = chats.find((c) => c.id === activeId) ?? chats;
    if (!current) return;
    const ensureId = current.id;

    // Add user message immediately
    setChats((prev) =>
      prev.map((c) =>
        c.id === ensureId ? { ...c, messages: [...c.messages, msg] } : c
      )
    );

    // Rename first message
    if (current.title === "New chat" && msg.sender === "user") {
      const trimmed = msg.text.trim();
      const preview = trimmed.length > 30 ? trimmed.slice(0, 30) + "..." : trimmed;
      setChats((prev) =>
        prev.map((c) => (c.id === ensureId ? { ...c, title: preview } : c))
      );
    }

    // Show typing
    setTyping(ensureId, true);

    // Ask backend
    (async () => {
      try {
        const latestChat =
          (chats.find((c) => c.id === ensureId) ?? current) || { messages: [] };
        const history = latestChat.messages
          .concat([msg])
          .slice(-12)
          .map((m) => ({
            role: m.sender === "bot" ? "assistant" : "user",
            content: m.text
          }));

        const res = await fetch(`${API_BASE}/api/ask`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ message: msg.text, history })
        });

        let botText = "Sorry, kuchh galat ho gaya.";
        if (res.ok) {
          const data = await res.json();
          if (data && typeof data.reply === "string") botText = data.reply;
        } else {
          botText = `Error ${res.status}: backend error.`;
        }

        // Hide typing and append bot message
        setTyping(ensureId, false);
        setChats((prev) =>
          prev.map((c) =>
            c.id === ensureId
              ? {
                ...c,
                messages: [
                  ...c.messages,
                  { sender: "bot", text: botText, ts: Date.now() }
                ]
              }
              : c
          )
        );
      } catch (err) {
        console.error("Ask API failed:", err);
        // Hide typing and append error
        setTyping(ensureId, false);
        setChats((prev) =>
          prev.map((c) =>
            c.id === ensureId
              ? {
                ...c,
                messages: [
                  ...c.messages,
                  {
                    sender: "bot",
                    text: "Error: backend not reachable.",
                    ts: Date.now()
                  }
                ]
              }
              : c
          )
        );
      }
    })();
  };

  return (
    <div className="chat-container">
      {isMobile && sidebarOpen && (
        <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />
      )}
      {(sidebarOpen || !isMobile) && (
        <ChatSidebar
          chats={chats}
          activeId={activeId}
          onSelectChat={handleSelectChat}
          onNewChat={handleNewChat}
          onDeleteChat={handleDeleteChat}
          isMobile={isMobile}
          closeSidebar={() => setSidebarOpen(false)}
          isOpen={sidebarOpen}
        />
      )}
      <ChatMain
        messages={activeChat?.messages || []}
        onSend={handleSendMessage}
        toggleSidebar={() => setSidebarOpen((prev) => !prev)}
        isMobile={isMobile}
        showTyping={!!typingMap[activeId]}
      />
    </div>
  );
}

function createId() {
  return Math.random().toString(36).slice(2, 11);
}