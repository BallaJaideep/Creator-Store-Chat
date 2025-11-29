import React, { useContext } from "react";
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

  return (
    <div className="main narrify-theme">
      <div className="nav">
        <p>Creator Store</p>
        <img src={assets.user_icon} alt="user" />
      </div>

      <div className="main_container">

        {/* DIRECT CHAT – no options */}
        {!showResult ? (
          <>
            <div className="greet">
              <p>
                <span>Hello 👋</span>
              </p>
              <p>You can ask me anything now 👇</p>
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
                <p dangerouslySetInnerHTML={{ __html: resultData }}></p>
              )}
            </div>
          </div>
        )}

        {/* Bottom Input Bar (same styling) */}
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
              <img onClick={() => onSent()} src={assets.send_icon} alt="send" />
            </div>
          </div>

          <p className="bottom-info">
            Narrify may generate imperfect info. Double-check important details ✨
          </p>
        </div>
      </div>
    </div>
  );
};

export default Chatbot;
