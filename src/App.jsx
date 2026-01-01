import React, { useState ,useRef} from "react";
import InputMessage from "./components/InputMessage";
import Message from "./components/Message";
import Chatbot from "./components/Data";

const App = () => {
  const inputRef = useRef(null)
  const [inputMessages, setInputMessages] = useState("");
  const [chatMessages, setChatMessages] = useState([]);

  const sendMessages = () => {
    if (!inputMessages.trim()) return;
    const newMessages = [
      ...chatMessages,
      {
        message: inputMessages,
        sender: "user",
        id: crypto.randomUUID(),
      },
    ];
    setChatMessages(newMessages);

    const response = Chatbot.getResponse(inputMessages);
    setChatMessages([
      ...newMessages,
      {
        message: response,
        sender: "robot",
        id: crypto.randomUUID(),
      },
    ]);
    setInputMessages("");
  };
  const getValue = (e) => {
    setInputMessages(e.target.value);
  };

  return (
    <>
      <div className="mx-10 my-3 ">
        <Message chatMessages={chatMessages} />
        <InputMessage
          inputMessages={inputMessages}
          sendMessages={sendMessages}
          getValue={getValue}
          chatMessages={chatMessages}
          inputRef={inputRef}
        />
      </div>
    </>
  );
};

export default App;
