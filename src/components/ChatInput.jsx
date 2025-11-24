import { useState } from "react";
import { Chatbot } from 'supersimpledev';
import dayjs from "dayjs";
import './ChatInput.css'



export function ChatInput({ chatMessages,setChatMessages }){
  const [inputText, setInputText] = useState('');//when we type it start in "" (blank and save  by using State)

            function saveInputText(event){
                setInputText(event.target.value);
            }
             function sendMessage(){
                const newChatMessages = [
                    ...chatMessages,
                    {
                      message: inputText,
                      sender: "user",
                      id: crypto.randomUUID(),
                      time: dayjs().valueOf()
                    }
                ];
                
                setChatMessages(newChatMessages);

     //for Chatbot respone
        const response = Chatbot.getResponse(inputText); //to get respone

             setChatMessages([
                ...newChatMessages, //copy of chat messages by using ...[Spread Operator]//
                {
                    message: response,
                    sender:'robot',
                    id: crypto.randomUUID(),
                    time: dayjs().valueOf()
                }
            ]); //to appear on web reponse from chatbot

            // end for Chatbot respone


            setInputText("");
            //setInputText(''); // after finish writing text and send to remain like this "  " and need to write value={inputText} inside <input> tag

            }
            function clearMessage(){
                setChatMessages([]);
            }

 function handleKeyDown(event){
    if(event.key === 'Enter') {
        sendMessage();
    } else if (event.key === 'Escape'){
        setInputText('');
    }
 }

            return (
                <div className="chat-input-container">
                    <input 
                    placeholder="Send a Message to Chatbox" 
                    size="30"
                    onChange = {saveInputText}
                    value = {inputText}
                    onKeyDown = {handleKeyDown}
                    className = "chat-input"
                    />
                    <button 
                    onClick ={ sendMessage}
                    className = "send-button">Send</button>

                    <button 
                    onClick={clearMessage}
                    className="clear-button">Clear</button>
                </div>
            );
        }

       