import { useEffect, useState } from 'react'

import Sidebar from './components/Sidebar'
import Chat from './components/Chat'



function App() {


  const[chats,setChats] = useState([])

  const [currentChatId,setCurrentChatId] = useState(null);

  useEffect(()=>{
    const savedChats = localStorage.getItem("chats");
    const savedCurrentChatId = localStorage.getItem("currentChatId");

    if(savedChats){
      const parsedChats = JSON.parse(savedChats)
      setChats(parsedChats)

      if(savedCurrentChatId){
        setCurrentChatId(Number(savedCurrentChatId))
      }else if(parsedChats.length > 0 ){
        setCurrentChatId(parsedChats[0].id)
      }
    }else{
      const defaultChat = {
        id:Date.now(),
      title:"New Chat",
      messages:[]
      }

      setChats([defaultChat])
      setCurrentChatId(defaultChat.id)
    }


  },[])

  useEffect(()=>{
     if(chats.length >0){
      localStorage.setItem("chats",JSON.stringify(chats))
     }
  },[chats])

  useEffect(()=>{
    if(currentChatId){
      localStorage.setItem("currentChatId",currentChatId)
    }
  },[currentChatId])



  const currentChat = chats.find((chat)=>chat.id === currentChatId) || null

   const newChat = () => {
    // setMessages([]);
    const chat = {
      id: Date.now(),
      title:"New chat",
      messages:[]
    }

    setChats((prev)=>[...prev,chat])
    setCurrentChatId(chat.id)
  };
 
  return (
    <div className='flex h-screen bg-[#343541] text-white'>
      <Sidebar chats={chats}  newChat={newChat} currentChatId={currentChatId} setCurrentChatId={setCurrentChatId}/>
      {currentChat && (
  <Chat
    chat={currentChat}
    chats={chats}
    setChats={setChats}
  />
)}
    </div>
  )
}

export default App
