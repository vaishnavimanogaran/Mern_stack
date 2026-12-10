import React, { useEffect, useState } from 'react'
import {io} from 'socket.io-client'
import {Input} from '../components/ui/input';
import { Button } from '../components/ui/button'

const SocketEg = () => {
    const [message,setMessage] =useState('');
    const [messages,setMessages] = useState([]);
    const [connected,setConnected] = useState(false);
    const [socket,setSocket] = useState(null);
   
    useEffect(()=>{
        const newsocket=io('https://mern-stack-jr5i.onrender.com',{
            withCredentials: true
        });
        setSocket(newsocket);
        newsocket.on('connect',()=>{
            console.log("server Connected :",newsocket.id);
            setConnected(true);

            newsocket.on('receiveMessage',(data)=>{
                console.log("messages received",data);
               setMessages((prev)=>[...prev,data]);
            })
               })
           newsocket.on('disconnect',()=>{
            console.log("user disconnecte :",newsocket.id);
            setConnected(false);
        



        })
        return ()=>{
            newsocket.disconnect();
        }
    },[])

    const handleSubmit = (e)=>{
        e.preventDefault();
        socket.emit('sendMessage',message);
        console.log("Message send");
        setMessage('');
    }
  return (
    <div>
        <form>
            <h1>Socket-Io</h1>
            <p>Connected:{connected?'connected':'not connected'}</p>
        <Input placeholder='Enter a message'
        value={message}
        onChange={(e)=>setMessage(e.target.value)}/>
        <Button onClick={(e)=>handleSubmit(e)}>Send🏹🏹</Button>

        </form>
        {messages.map((msg,index)=>(
            <p key={index}>{msg.senderId} : {msg.message}</p>
        ))}


    </div>
  )
}

export default SocketEg
