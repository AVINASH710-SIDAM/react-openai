import { SendHorizonal } from "lucide-react";
import React, { useState } from "react";

const ChatInput = ({ chat,chats,setChats }) => {

  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);


  const handleSend = async () => {

    if (!text.trim() || loading) return;

    setLoading(true);

    const userText = text;

    setChats((prev)=> 
    prev.map((c)=>{
        if(c.id !== chat.id) return c;

        return{
           ...c,
           title:c.messages.length === 0 ? userText.slice(0,30) : c.title,
           messages:[
            ...c.messages,{
                role:"user",
                content:userText
            },{
                role:"assistant",
                content:"Thinking..."
            }
           ]
        }
    })
)
   
    setText("")

    try {

      const response = await fetch(
        "http://localhost:5000/chat",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            message: userText
          })
        }
      );


      const data = await response.json();


      setChats((prev)=>
         prev.map((c)=>{
            if(c.id!==chat.id) return c

            return {
                ...c,
                messages:[
                    ...c.messages.slice(0,-1),{
                        role:"assistant",
                        content:data.reply
                    }
                ]
            }
         })        
    )


    } catch (error) {

  setChats((prev) =>
    prev.map((c) => {
      if (c.id !== chat.id) return c;

      return {
        ...c,
        messages: [
          ...c.messages.slice(0, -1),
          {
            role: "assistant",
            content: "Sorry, something went wrong.",
          },
        ],
      };
    })
  );

  console.error(error);
}


    setLoading(false);
  };


  return (
    <div className="p-6 bg-[#343541]">

      <div className="max-w-3xl mx-auto flex">

        <textarea
          rows={2}
          value={text}
          disabled={loading}
          onChange={(e)=>setText(e.target.value)}
          placeholder="Enter your prompt.."
          className="flex-1 resize-none rounded-lg bg-[#40414f] p-3 outline-none"
        />

        <button
          disabled={loading}
          className="ml-3 px-6 bg-green-600 rounded-lg hover:bg-green-700 disabled:bg-gray-500"
          onClick={handleSend}
        >
           <SendHorizonal size={20}/>
        </button>

      </div>

    </div>
  );
};

export default ChatInput;