import React  from "react";

const InputMessage = ({inputMessages,sendMessages,getValue,inputRef}) => {
     
      // const enter = () => {
  
      //   }
       
       
  return (
    
    <>
    
    <div className="flex flex-row gap-5 mb-2">
      <input
      onKeyDown={(e)=>{
         if(e.key === 'Enter'){
          sendMessages()
          inputRef.current.focus()
         }
      }}
        
        type="text"
        
        placeholder="ask any questions "
        className="border  py-3  grow rounded-2xl text-center max-w-2xl "
        value={inputMessages}
        onChange={getValue}
      />
      
      <button 
      disabled={!inputMessages.trim()}
      onClick={sendMessages} className="rounded-2xl bg-blue-300 py-2 px-5">send</button>
    </div>
    </>
  );
};

export default InputMessage;
