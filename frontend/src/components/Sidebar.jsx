import React from "react";

const Sidebar = ({chats,newChat,currentChatId,setCurrentChatId}) =>{
    
    return(
        <div className="w-72 bg-[#202123] flex flex-col">
            <button className="m-4 border border-gray-600 rounded-lg p-1 hover:bg-gray-700"  onClick={newChat}>
                +New Chat
            </button>
            <div className="flex-1 overflow-y-auto">
              {
                chats.map((chat)=>(
                   <div key={chat.id} className={`p-2 cursor-pointer rounded-lg mx-2 my-1 ${currentChatId === chat.id ? "bg-[#343541]":"hover:bg-[#343541]"} `} onClick={()=>setCurrentChatId(chat.id)}>
                    {chat.title}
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
