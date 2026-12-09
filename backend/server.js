//import app from "./app.js";
//const PORT=5000;
//app.listen(PORT,()=>{
//console.log(`Server running on Port ${PORT}`)
//});
// import dns from "node:dns";
// dns.setServers(["8.8.8.8","8.8.4.4"]);

import "dotenv/config";
import {createServer} from "node:http";
import {Server} from "socket.io";
import dotenv from "dotenv";
dotenv.config();
import app from "./app.js";
import connectDB from "./config/db.js";
import socketAuth from "./middleware/socketAuth.js";


//create http server
const server = createServer(app);
//attach socket.io to the http server
const io = new Server(server, {
    cors: {
        origin : process.env.CLIENT_URL,
        credentials:true
    }
}) ;

//check JWT before allowing connection
io.use(socketAuth);

//when frontend connects
io.on("connection",(socket)=>{
    console.log("User connected:",socket.id);

    //when frontend disconnects
    socket.on("disconnect",()=>{
        console.log("user disconnected");
    });
}); 
const PORT=process.env.PORT;
async function startServer(){
    await connectDB();
    server.listen(PORT,"0.0.0.0",()=>{
        console.log(`Server running on Port ${PORT}`)
    });
}
startServer();