import React from "react";
import ChatInput from "./ChatInput";
import Message from "./Message";


const Chat = ({ chat,chats,setChats })=>{
   
   return(
    <div className="flex flex-col flex-1">
          <div className="flex-1 overflow-y-auto">
             <div className="max-w-4xl mx-auto p-6">
         {chat.messages.length === 0 ? (
          <div className="flex items-center justify-center h-full text-gray-400 text-3xl font-semibold">
            Start a new conversation
          </div>
        ) : (
          chat.messages.map((msg, i) => (
            <Message key={i} message={msg} />
          ))
        )}
        </div>
          </div>
        <ChatInput chat={chat} chats={chats} setChats={setChats} />

    </div>
   )
}
export default Chat