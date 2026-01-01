import React, { useEffect, useRef } from "react";
import UserMessage from "./UserMessage";

const Message = ({ chatMessages }) => {
  const messageRef = useRef(null);
  useEffect(() => {
    if (messageRef.current) {
      messageRef.current.scrollTop = messageRef.current.scrollHeight;
    }
  }, [chatMessages]);
  return (
    <div ref={messageRef} className="h-200 overflow-y-auto flex flex-col gap-2">
      {chatMessages.map((chatMessage) => {
        return (
          <UserMessage
            message={chatMessage.message}
            sender={chatMessage.sender}
            key={chatMessage.id}
          />
        );
      })}
    </div>
  );
};

export default Message;
