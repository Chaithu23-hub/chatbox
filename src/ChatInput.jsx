import { useState } from "react";

function ChatInput({chatMessages,setChatMessages}) {
  const [inputText, setInputText] = useState("");
  function handleSaveMessage(event) {
    setInputText(event.target.value);
  }

  function handleSend(){
      setChatMessages([...chatMessages,
            { message: inputText, 
              sender: "user", 
              id: chatMessages.length + 1}
            ]);
      setInputText(' ');
  }

  return (
    <>
      <input 
        type="text" 
        placeholder="Send message to chatbot" 
        size={30}
        value={inputText}
        onChange={handleSaveMessage}
        />
      <button
      onClick={handleSend}
      >Send</button>
    </>
  );
}

export default ChatInput;
