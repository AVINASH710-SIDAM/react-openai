import React from "react";
import ContextMenu from "./ContentMenu";
const Sidebar = ({chats,newChat,deleteChat,currentChatId,setCurrentChatId}) =>{
    
    return(
        <div className="w-72 bg-[#202123] flex flex-col">
            <button className="m-4 border border-gray-600 rounded-lg p-1 hover:bg-gray-700"  onClick={newChat}>
                +New Chat
            </button>
            <div className="flex-1 overflow-y-auto">
              {
                chats.map((chat)=>(
                    <div
      key={chat.id}
      className={`flex items-center justify-between p-2 mx-2 my-1 rounded-lg cursor-pointer ${
        currentChatId === chat.id
          ? "bg-[#343541]"
          : "hover:bg-[#343541]"
      }`}
    >
      <div
        className="flex-1 truncate"
        onClick={() => setCurrentChatId(chat.id)}
      >
        {chat.title}
      </div>

      <ContextMenu
        deleteChat={() => deleteChat(chat.id)}
      />
    </div>
                ))
              }
            </div>
            <div className="border-t border-gray-700 p-4">
                 👤 User
            </div>
        </div>
    )
}

export default Sidebar
