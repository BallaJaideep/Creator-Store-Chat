import React, { useContext, useState } from "react";
import "./Chatbot.css";
import { assets } from "../../assets/assets";
import { Context } from "../../Context/Context";

const Chatbot = () => {
  const {
    onSent,
    recentPrompt,
    showResult,
    setInput,
    loading,
    resultData,
    input,
  } = useContext(Context);

  const [helpMode, setHelpMode] = useState(true);
  const [selectedHelp, setSelectedHelp] = useState("");

  const helpOptions = [
    {
      text: "Iogin, Id, password password related Issues",
      icon: assets.bulb_icon,
    },
    {
      text: "Summarize my study material into key points",
      icon: assets.message_icon,
    },
    {
      text: "Convert content into explainer-style video",
      icon: assets.compass_icon,
    },
    {
      text: "Personalized summary (School vs Researcher)",
      icon: assets.code_icon,
    },
  ];

  const handleHelpSelect = (option) => {
    setSelectedHelp(option.text);
    setInput(option.text);
    setHelpMode(false);
    onSent();
  };

  return (
    <div className="main narrify-theme">
      <div className="nav">
        <p>Narrify</p>
        <img src={assets.user_icon} alt="user" />
      </div>

      <div className="main_container">
        {helpMode ? (
          <>
            <div className="greet">
              <p>
                <span>Hello 👋</span>
              </p>
              <p>
                I’m Narrify, your smart study & video assistant. What do you
                need help with?
              </p>
            </div>
            <div className="cards">
              {helpOptions.map((option, idx) => (
                <div
                  key={idx}
                  className="card"
                  onClick={() => handleHelpSelect(option)}
                >
                  <p>{option.text}</p>
                  <img src={option.icon} alt="help" />
                </div>
              ))}
            </div>
          </>
        ) : !showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Alright!</span>
              </p>
              <p>You can ask me anything else now 👇</p>
            </div>
          </>
        ) : (
          <div className="result">
            <div className="result-title">
              <img src={assets.user_icon} alt="" />
              <p>{recentPrompt}</p>
            </div>
            <div className="result-data">
              <img src={assets.gemini_icon} alt="" />
              {loading ? (
                <div className="loader">
                  <hr />
                  <hr />
                  <hr />
                </div>
              ) : (
                <p dangerouslySetInnerHTML={{__html: resultData}}></p>
              )}
            </div>
          </div>
        )}

        {}
        {!helpMode && (
          <div className="main-bottom">
            <div className="search-box">
              <input
                onChange={(e) => setInput(e.target.value)}
                value={input}
                type="text"
                placeholder="Ask Narrify anything..."
              />
              <div>
                <img src={assets.gallery_icon} alt="gallery" />
                <img src={assets.mic_icon} alt="mic" />
                <img
                  onClick={() => onSent()}
                  src={assets.send_icon}
                  alt="send"
                />
              </div>
            </div>
            <p className="bottom-info">
              Narrify may generate imperfect info. Double-check important
              details ✨
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Chatbot;
 