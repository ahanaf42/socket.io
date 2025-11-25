const { instrument } = require("@socket.io/admin-ui");

const io = require("socket.io")(3000, {
   cors: {
        origin: ["http://localhost:8080", "http://127.0.0.1:8080", "https://admin.socket.io"],
        credentials: true
    },
})

io.on("connection", socket => {
    console.log(socket.id);
    socket.on('send-message',(message, room) => {
        // io.emit('recieve-message', message);
        if (room === ''){
            socket.broadcast.emit('recieve-message', message);
        }else
        {
            socket.to(room).emit('recieve-message', message)
        }
    })
    socket.on('join-room', (room, cb) => {
        socket.join(room)
        cb(`Joined ${room}`)
    })
    
})

instrument(io, {auth: false,   mode: "development"})