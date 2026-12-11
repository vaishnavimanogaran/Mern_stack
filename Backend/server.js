const app = require('./app');
const jwt = require('jsonwebtoken')
const http=require('http');
const {Server}=require('socket.io');
const server = http.createServer(app);
const {parse} = require('cookie');
const connectDB = require('./config/db');


const io = new Server(server,{
    cors:{
        origin: true,
        methods :['GET','POST'],
        credentials:true,
        allowedHeaders:["Content-Type","Authorization"]

    }
})
io.use((socket,next)=>{
     try{
         const token = parse(socket.handshake.headers.cookie).token
         console.log(token)
    
        if(!token){
            return next(new Error("login first"));
        }
        const decoded= jwt.verify(token,process.env.JWT_SECRET);
        socket.user=decoded;
        console.log("Auth successfull");
        next();
    
       }catch(error){
        console.log("Auth not successfull");
        next(new Error(error.message));
       }
       
})


io.on('connection',(socket)=>{
    console.log("user connected");
    console.log("user id :",socket.user.id);
    socket.on('sendMessage',(data)=>{
        io.emit('receiveMessage',{
        senderId:socket.user.id,
        message:data
        })

    // socket.emit('message',`hellooo ${socket.id}`);
    // socket.on('welcome',(data)=>{
    //     console.log(data);
    })



    socket.on('disconnect',()=>{
        console.log("user disconnected :",socket.user.id);
        
    })

})



const PORT =process.env.PORT||3000;

const connectServer =async ()=>{
try{
    await connectDB();
    server.listen(PORT,'0.0.0.0',()=>{
        console.log(`server running on port: https://mern-stack-jr5i.onrender.com:${PORT}`)
    })
}
catch(err){
    console.log(err.message);
}
};
connectServer();