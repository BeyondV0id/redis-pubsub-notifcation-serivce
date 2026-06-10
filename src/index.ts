import express from 'express';
import type {Request,Response} from "express";

import { WebSocketServer, WebSocket } from 'ws';


import publisher from './publisher.js';
import subscriber from './subscriber.js';

import type { Notifcation } from './types/notification.js';

const app = express();

app.use(express.json());

const wss = new WebSocketServer({
  port: 8080,
});

wss.on('connection', (socket) => {
  console.log('Client Connected');

  socket.send(
    JSON.stringify({
      message: 'Connected Successfully',
    })
  );

  socket.on('error', (err) => {
    console.error('Socket Error', err);
  });

  socket.on('close', () => {
    console.log('Client disconnected');
  });
});

//susbcriber
subscriber.subscribe(
  "notifications",
  (err:Error)=>{
    if(err){
      console.error(err);
      return;
    }
    console.log("Subscribed");
  }
);

subscriber.on(
  "message",(channel:string,message:string)=>{
    console.log("Channel: ",channel);
    console.log("Message: ",message);
    
    wss.clients.forEach((client)=>{
      if(client.readyState === WebSocket.OPEN){
        client.send(message);
      }
    });
  }
);

app.post("/notify",async(req:Request,res:Response) =>{
  const notification:Notifcation = req.body;

  await publisher.publish(
    "notifications",
    JSON.stringify(notification));

  res.status(200).json({
    success:true,
    notification,
  });

});

app.listen(3000,()=>{
  console.log("Hello from server, running on port 3000");
});
