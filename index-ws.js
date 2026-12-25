
const express = require('express');
const WebSocketServer = require('ws').Server;

const server = require('http').createServer();
const app = express();
const PORT = 3000;

// HTTP request handling

// Serve index.html from the directory containing this script.
app.get('/', function (req, res) {
    res.sendFile('index.html', { root: __dirname });
});

// Delegate ordinary HTTP requests to Express.
server.on('request', app);


// WebSocket connection handling

// Attach WebSocket support to the existing HTTP server,
// allowing both protocols to share the same listening port.
const wss = new WebSocketServer({ server });

// Broadcast a message to all currently open WebSocket connections.
wss.broadcast = function broadcast(data) {
    console.log('Broadcasting:', data);

    for (const client of wss.clients) {
        if (client.readyState === client.OPEN) {
            client.send(data);
        }
    }
};

// Invoked after a new WebSocket connection is established.
// ws references the new connection, already in wss.clients.
wss.on('connection', function connection(ws) {
    const numClients = wss.clients.size;
    console.log(`New client connected. Total clients: ${numClients}`);

    wss.broadcast(`Current visitors: ${numClients}`);
    ws.send(`Welcome! Current visitors: ${numClients}`);

    // Register handlers specific to this client's connection.
    // The library removes the connection from wss.clients
    // before invoking the close handler.
    ws.on('close', function close() {
        const numClients = wss.clients.size;
        console.log(`Client disconnected. Total clients: ${numClients}`);

        wss.broadcast(`Current visitors: ${numClients}`);
    });

    ws.on('error', function error(err) {
        console.error(err);
    });
});


// Start listening after all handlers have been configured.
// Bind to loopback so external requests must go through Nginx.
server.listen(PORT, '127.0.0.1', function () {
    console.log(`Listening on port ${PORT}`);
});
