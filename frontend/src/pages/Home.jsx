import React from "react";
import { Link } from "react-router-dom";
import "./Home.css";
import ChatBot from "../chatbotcard/ChatBot";

export default function Home() {
  return (
    <div className="home">
      <div className="home-main">
        {/* Left Column */}
        

        {/* Right Column */}
        <div className="home-chatbot">
          <ChatBot />
        </div>
      </div>
    </div>
  );
}
