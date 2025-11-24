import { useState,useEffect } from 'react'
import { Chatbot } from 'supersimpledev';
import { ChatInput } from './components/ChatInput';
import ChatMessages from './components/ChatMessages';
import LoadingSpinner from './assets/loading-spinner.gif'
import './App.css'

        //App

        function App(){
        
            const [chatMessages, setChatMessages] = useState(JSON.parse(localStorage.getItem('messages')) || [] );

          
           //const [chatMessages, setChatMessages] = array; //that is shortcut of  const chatMessages  = array[0];  const setChatMessages = array[1];//
           //const chatMessages  = array[0];
           //const setChatMessages = array[1];

            useEffect(()=> {
            Chatbot.addResponses({
               'goodbye' : 'Goodbye. Have a great day!',
               'give me an unique id': function(){
                  return `Sure!Here's a unique ID: ${crypto.randomUUID()}`;
               }
            });
         },[]);


         useEffect(()=>
         {
            localStorage.setItem('messages', JSON.stringify(chatMessages));
         },[chatMessages]);

            return(
            <div className="app-container">
                {chatMessages.length === 0 &&( //checks if there are no messages in the chatMessages array. and show that message
                <p  className="welcome-message">
             Welcome to Lucy's chatbot project!Send a message using the textbox below.</p>

                )}
      
             <ChatMessages 
              chatMessages = {chatMessages}
             />
             <ChatInput 
              chatMessages = {chatMessages}
              setChatMessages = {setChatMessages}
              />
            </div>
        );
            
        }


export default App;
