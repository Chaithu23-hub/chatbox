import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { useState } from "react";

function App(){
    const [chatMessages, setChatMessages] = useState([{
        message: "Hello ChatBot", sender: "user",id : 1
    },
    {        message: "How can I help you?", sender: "robot", id : 2
    },
    {        message: "Can you get me todays date", sender: "user", id : 3
    },
    {        message: "Today is January 6, 2026", sender: "robot"  , id : 4     
    }
    ]); 


    const chatMessagesComponenets = chatMessages.map((chat)=>{
        return(<ChatMessage 
            message={chat.message} 
            sender={chat.sender} 
            key={chat.id}
            />)
    });

    return (
    <div>
        <ChatInput 
        chatMessages={chatMessages}
        setChatMessages={setChatMessages}   
        />
       {chatMessagesComponenets}
    </div>
    )
}

export default App;