import express from 'express';
import session from 'express-session';
import passport from 'passport';
import dotenv from 'dotenv';
import path from 'path'
import { fileURLToPath } from 'url'
import { dirname } from 'path'
import routes from './routes/index.js';
import './configuration/passport.js'; // only imports strategies
import { createServer } from "http";
import { Server } from 'socket.io';
import { RedisStore } from "connect-redis";
import { createClient } from "redis";
// import "./utility/consumer.js";
import { errorHandler } from './middleware/errorHandler.js';

import cors from "cors";
// Node.js → runtime
// http.createServer → actual server
// Express → request handler
// app.listen → shortcut
// createServer(app) → advanced control


dotenv.config();

const app = express();

app.use((req, res, next) => {
  console.log("hey bro response aaya");
  next();
});
const server = createServer(app);
console.log("NAME -->", process.env.NAME)
console.log("process id -->",process.pid)
app.use(
  cors({
    origin: "https://2k24-five.vercel.app", // origin scheme(protocol)+domain+port, same sit domain  
    credentials: true,
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE"],
   
  })
);

export const io = new Server(server, {
  cors: {
    origin: "https://2k24-five.vercel.app",
    methods: ["GET", "POST"],
    credentials: true
  }
});
//socket.io

io.on("connection",(socket)=>{
  
  


  socket.on("typing", () => {
  socket.broadcast.emit("type_message",{

      message :'user is typing',
      serverId :socket.id
    });
});
  socket.on("chat_message",(msg)=>{

    io.emit("chat_message",{

      message :msg,
      serverId :socket.id
    })
  })
})
/* ------------------ BASIC MIDDLEWARE ------------------ */
// app.use(
//   cors({
//     origin: true,
//     credentials: true,
//     methods: ["GET", "POST", "PUT", "PATCH", "DELETE"]
//   })
// );
const __dirname = dirname(
    fileURLToPath(import.meta.url)
)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(
    express.static(
        path.join(__dirname, '../../public')
    )
)
/* ------------------ SESSION ------------------ */
export const redisClient = createClient({
  url: process.env.REDIS_URL,
  
});


redisClient.on("error", (err) => {
  console.error("Redis error:", err);
});

await redisClient.connect();

const redisStore = new RedisStore({
  client: redisClient
});
await redisClient.set("name",'anant')

await redisClient.expire("name",60)


app.set("trust proxy", 1);
app.use(
  session({
    store: redisStore,
    secret: process.env.SESSION_SECRET,
    resave: false,
    saveUninitialized: false,
    cookie: {
  maxAge: 1000 * 60 * 60 * 24 * 7,
  httpOnly: true,
  secure: true,
  sameSite: "none"
}
  })
);

/* ------------------ PASSPORT ------------------ */

app.use(passport.initialize());
app.use(passport.session());

/* ------------------ ROUTES ------------------ */

app.use('/', routes);
app.use(errorHandler);

export { app, server };

/*
const express = require('express');
const app = express();

// 1. Application-level middleware (runs on EVERY request)
app.use((req, res, next) => {
  console.log(`${req.method} request to ${req.url}`);
  next(); // Pass control to the next function
},optional_functional_reference );

// 2. Built-in middleware to parse JSON bodies
app.use(express.json());

// 3. Path-specific middleware (runs only for paths starting with /api)
app.use('/api', (req, res, next) => {
  console.log('API endpoint accessed');
  next();
});

// 4. Final route handler
app.get('/api/status', (req, res) => {
  res.json({ status: 'Server is healthy' });
});

app.listen(3000);




app.use() in Express.js:
1. Registers application-level middleware.
2. Can apply to all paths or a specified path.
3. Works independently of HTTP method (GET, POST, PUT, DELETE).
4. Middleware execution depends on registration order.
5. Commonly used for logging, body parsing, authentication and error handling.
One important distinction for interviews:

app.use() is not the same as app.get().
- app.use() → Middleware registration, independent of HTTP method.
- app.get() → Handles only GET requests.
- app.post() → Handles only POST requests.
Also, middleware execution is not guaranteed for every request: earlier middleware may send a response or terminate the chain before it reaches later middleware.

*/
