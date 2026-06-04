
const WebSocket = require('ws');

const wss = new WebSocket.Server({ port: 8080 });

console.log("Spirit Box XR backend online");

wss.on('connection', function connection(ws) {

  console.log("Client connected");

  ws.send(JSON.stringify({
    type: "status",
    message: "Connected to Spirit Box XR backend"
  }));

  ws.on('message', function incoming(message) {
    console.log(message.toString());
  });

});
