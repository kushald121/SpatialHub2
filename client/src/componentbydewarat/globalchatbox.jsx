import React, { useState } from "react";

const Globalchatbox = ({ messages, sendMessage, isOpen,setIsOpen}) => {
  const [text, setText] = useState("");

  const handleSend = () => {
    if (!text.trim()) return;
    sendMessage( "Me", text); 
    setText("");
  };

  return (
    <div
      className={`fixed bottom-2 right-2 bg-white shadow-xl rounded-2xl border border-gray-300 transition-all duration-500 ease-in-out overflow-hidden ${
        isOpen ? "w-80 h-[400px]" : "w-14 h-12"
      }`}
    >
      {isOpen ? (
        <>
          <div className="bg-blue-600 text-white p-3 flex justify-between items-center">
            <h2 className="text-sm font-semibold">Global Chat</h2>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white text-xs hover:text-gray-200 material-symbols-outlined"
            >
              close
            </button>
          </div>

          <div className="h-64 p-3 overflow-y-auto bg-gray-50 text-sm space-y-3">
            {messages?.map((msg) =>
              msg.sender === "me" ? (
                <div key={msg.id} className="flex justify-end">
                  <div className="bg-blue-600 text-white px-3 py-1.5 rounded-xl max-w-[70%]">
                    {msg.text}
                  </div>
                </div>
              ) : (
                <div key={msg.id} className="flex items-start space-x-2">
                  <img
                    src={msg.avatar}
                    alt="avatar"
                    className="w-7 h-7 rounded-full"
                  />
                  <div>
                    <p className="text-xs font-semibold text-gray-600">
                      {msg.name}
                    </p>
                    <div className="bg-gray-200 text-gray-800 px-3 py-1.5 rounded-xl max-w-[70%]">
                      {msg.text}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          <div className="p-2 flex items-center border-t border-gray-200 bg-white">
            <input
              type="text"
              placeholder="Type a message..."
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              className="flex-1 text-sm px-3 py-2 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-400"
            />
            <button
              onClick={handleSend}
              className="material-symbols-outlined ml-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
            >
              Send
            </button>
          </div>
        </>
      ) : (
        <div
          onClick={() => setIsOpen(true)}
          className="flex items-center justify-center h-full w-full cursor-pointer"
        >
          <span className="material-symbols-outlined text-blue-600">chat</span>
        </div>
      )}
    </div>
  );
};

export default Globalchatbox;
