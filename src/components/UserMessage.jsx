import React, {useState, useEffect} from "react";
import robotImg from "../assets/robot.png";
import userImg from "../assets/user.png";

const UserMessage = ({ sender, message }) => {
  const [isDone, setIsDone] = useState(sender !== "robot")

 
  useEffect(()=>{
    if(sender === "robot"){
      const timer = setTimeout(()=>{
        setIsDone(true)
      },1000)
      return ()=> clearTimeout(timer)
    }
  },[sender])
  return (
    <>
      <div
        className={`flex flex-row items-center gap-2 ${
          sender === "robot" ? "justify-start" : "justify-end"
        }`}
      >
        {sender === "robot" && (
          <img src={robotImg} alt="robot" className="w-8 h-8" />
        )}

        <span>
          {isDone === true?  message: "loading..."}:
        </span>
        {sender === "user" && (
          <img src={userImg} alt="user" className="w-8 h-8" />
        )}
      </div>
    </>
  );
};

export default UserMessage;
