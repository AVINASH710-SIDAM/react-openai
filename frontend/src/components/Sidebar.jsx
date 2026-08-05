import React, { useState } from "react";
import ContextMenu from "./ContentMenu";
import ContentMenu from "./ContentMenu";
const Sidebar = ({chats,setChats,newChat,deleteChat,currentChatId,setCurrentChatId}) =>{

    const [editingChatId, setEditingChatId] = useState(null);
    const [editedTitle, setEditedTitle] = useState("");

    const startRename = (chat)=>{
        setEditingChatId(chat.id)
        setEditedTitle(chat.title)
    }
    
    const saveRename = (id) =>{
        setChats((prev)=>
            prev.map((chat)=>chat.id===id?{
                ...chat,
                title:editedTitle.trim()||"New Chat"
            }:chat
        ))
        setEditingChatId(null)
        setEditedTitle("")
    }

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
      >{
         editingChatId === chat.id ?(
            <input  autoFocus value={editedTitle}
               onClick={(e)=>e.stopPropagation()}
               onChange={(e)=>setEditedTitle(e.target.value)}
               onBlur={()=>saveRename(chat.id)}
               onKeyDown={(e)=>{
                if(e.key === "Enter"){
                    saveRename(chat.id)
                }
                if(e.key === "Escape"){
                    setEditingChatId(null)
                    setEditedTitle("")
                }
               }}
               className="w-full bg-[#40414F] rounded px-2 py-1 outline-none"
            />
         ):(
            <div  className="truncate"
        onClick={() => setCurrentChatId(chat.id)}>{chat.title}</div>
         )
      }
        
      </div>

      <ContentMenu
       onRename = {()=>startRename(chat)}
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
