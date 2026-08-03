// export default function Message({ message }) {
//   const isUser = message.role === "user";

//   return (
//     <div className={`flex mb-5 ${
//         isUser ? "justify-end" : "justify-start"
//       }`}
//     >
//       <div
//         className={`max-w-[90%] px-4 py-3 m-3 rounded-2xl break-words
//           whitespace-pre-wrap
//           overflow-hidden ${
//           isUser
//             ? "bg-blue-600 text-white rounded-br-md"
//             : "bg-[#444654] text-white rounded-bl-md"
//         }`}
//       >
//         {message.content}
//       </div>
//     </div>
//   );
// }

import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

export default function Message({ message }) {
  const isUser = message.role === "user";

  return (
    <div
      className={`flex w-full mb-4 ${
        isUser ? "justify-end" : "justify-start"
      }`}
    >
      <div
        className={`max-w-[75%] px-4 py-3 rounded-2xl whitespace-pre-wrap ${
          isUser
            ? "bg-blue-600 text-white"
            : "bg-[#444654] text-white"
        }`}
      >
        <ReactMarkdown remarkPlugins={[remarkGfm]}>
          {message.content}
        </ReactMarkdown>
      </div>
    </div>
  );
}