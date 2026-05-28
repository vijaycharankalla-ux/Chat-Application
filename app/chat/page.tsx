"use client";

import { useEffect, useState } from "react";
import {io, Socket} from "socket.io-client";

type Message ={
    sender: string;
    content: string;
    timeStamp: string;
};

let socket: Socket;

export default function ChatPage(){

    const [message, setMessage] = useState("");
    const [messages, setMessages] = useState<Message[]>([]);
    const [userName,setUserName] = useState("");

    useEffect(()=>{
        socket = io("http://localhost:3000");

        socket.on("message", (data: Message)=>{
            setMessages((prev)=>[...prev, data]);
        });

        return ()=>{
            socket.disconnect();
        }


    }, []);


    
    const sendMessage =()=>{

        if(!message) return;

        const newMessage:Message = {
            sender: userName || "Vijay",
            content: message,
            timeStamp: new Date().toLocaleTimeString(),

        }

        socket.emit("message",newMessage);
        setMessage("");
    }


    return (
        <div style={{ height:"100vh"}}>
            <h1 style={{fontWeight:"bold", fontStyle:"Roboto", textAlign:"center", fontSize:"20px",}}> Chat Application</h1>
            
            <div style={{
                border:"1px solid black",
                height: "300px",
                overflow: "auto",
                padding: "10px",
                overflowY: "auto",
                marginBottom: "10px",
                borderRadius:"20px",
                margin:"5px",
                backgroundColor:"grey"
            }}>
                {messages.map((msg, index)=>(
                    <div key={index}>
                        <strong>{msg.sender}</strong>
                        <p>{msg.content}</p>
                        <small>{msg.timeStamp}</small>
                    </div>
                ))}
            </div>
            <div style={{
                display:"flex",
                gap:"10px"
            }}>
                <div style={{ paddingLeft:"5px",width:"95%", marginTop:"10px", border:"1px solid black"}}>
                    <input
                    style={{ width:" 100%", padding:"10px", border:"1px"}} 
                    type="text"
                    placeholder="type message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    />
                </div>
                <button style={{padding:"10px 16px", cursor:"pointer", backgroundColor: "black", color:"white", borderRadius:"20px"}} onClick={sendMessage}>
                    Send
                </button>
            </div>
        </div>
    )
}

