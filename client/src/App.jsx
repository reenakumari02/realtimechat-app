import React from 'react'
import { useState } from 'react'
import io from "socket.io-client"
import Chat from './Chat'
import music from './notification1.mp3'

const socket =io.connect("http://localhost:1001")



const App = () => {

const [username, setUsername] = useState("")
const [room,setRoom] = useState("")
const [showchat, setShowchat] = useState(false)

const notification=new Audio(music)

const joinChat=()=>{
  if(username !=="" && room !==""){
    socket.emit("join_room",room);
    setShowchat(true)
    notification.play();
  }
};





  return (
   <>
   {
    !showchat && ( <div className="join_room">

    <h1>Join Chat</h1>
    <input type="text" placeholder='Enter your name..' onChange={(e)=>setUsername(e.target.value)} />
    <input type="text" placeholder='Enter chat room..' onChange={(e)=>setRoom(e.target.value)}/>
    <button onClick={joinChat}>Join</button>
   </div>)
   }
   
   {
    showchat && (<Chat socket={socket} username={username} room={room}/>)
   }
    

   </>
  )
}

export default App