import { useEffect, useRef, useState } from "react";
import {
  FiMoreHorizontal,
  FiShare,
  FiEdit2,
  FiPaperclip,
  FiArchive,
  FiTrash2,
} from "react-icons/fi";

export default function ContentMenu({ deleteChat }) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef();

  useEffect(() => {
    const handleClick = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClick);

    return () => {
      document.removeEventListener("mousedown", handleClick);
    };
  }, []);

  return (
    <div className="relative" ref={menuRef}>
      <button
        onClick={(e) => {
          e.stopPropagation();
          setOpen(!open);
        }}
        className="p-1 rounded-md hover:bg-gray-700"
      >
        <FiMoreHorizontal size={18} />
      </button>

      {open && (
        <div className="absolute right-0 top-8 w-56 rounded-xl border border-gray-700 bg-[#202123] shadow-xl z-50 overflow-hidden">
         

          <button className="flex w-full items-center gap-3 px-4 py-3 hover:bg-[#2A2B32]">
            <FiEdit2 />
<<<<<<< HEAD
            Rename title
=======
            Edit title
>>>>>>> 5f3a11b4f3095ef2ae7ab193f5d32648c20199de
          </button>

           <button className="flex w-full items-center gap-3 px-4 py-3 hover:bg-[#2A2B32]">
             <FiShare />
            Share
          </button>


          <button
            onClick={(e) => {
              e.stopPropagation();
              deleteChat();
              setOpen(false);
            }}
            className="flex w-full items-center gap-3 px-4 py-3 hover:bg-red-500/10"
          >
            <FiTrash2 color="red"/>
            Delete Chat
          </button>
        </div>
      )}
    </div>
  );
}