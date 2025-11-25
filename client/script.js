

const joinRoomButton  = document.getElementById("room-button");
const messageInput  = document.getElementById("message-input");
const roomInput  = document.getElementById("room-input");
const sendButton  = document.getElementById("send-button");


const socket = io("http://localhost:3000")

socket.on('connect', () => {
    displayMessage(`You connected with id: ${socket.id}`);
});


socket.on('recieve-message', message => {
    displayMessage(message);
});

sendButton.addEventListener("click", e => {
    e.preventDefault();
    const message = messageInput.value;
    const room = roomInput.value;

    if (message === "" ) return;
    socket.emit('send-message', message, room);
    messageInput.value = "";
});


joinRoomButton.addEventListener("click", () => {
    const room = roomInput.value;
    socket.emit('join-room', room, message => {
        displayMessage(message);
    });
});

function displayMessage(message){
    const div = document.createElement("div");
    div.textContent =  message
    div.style.backgroundColor = 'grey';
    div.style.color = 'white';
    div.style.padding = '10px';
    document.getElementById("message-container").append(div);
}