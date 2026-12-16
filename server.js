
const http = require('http');
const WebSocket = require('ws');
const fs = require('fs');
const path = require('path');

const files = {
    '/': ['index.html', 'text/html'],
    '/index.html': ['index.html', 'text/html'],
    '/script.js': ['script.js', 'text/javascript'],
    '/styles.css': ['styles.css', 'text/css']
};

// HTTP server
const server = http.createServer((req, res) => {
    const pathname = req.url.split('?')[0];
    const file = files[pathname];

    if (!file) {
        res.writeHead(404);
        return res.end('404 Not Found');
    }

    fs.readFile(path.join(__dirname, file[0]), (error, content) => {
        if (error) {
            res.writeHead(500);
            res.end('Server Error');
        } else {
            res.writeHead(200, {
                'Content-Type': file[1]
            });
            res.end(content);
        }
    });
});

// WebSocket server
const wss = new WebSocket.Server({ server });

// Generate simulated flight data
function generateSimulatedFlightData() {
    const delay = Math.floor(Math.random() * 121);

    const flightNumber =
        'FL' + Math.floor(1000 + Math.random() * 9000);

    const timestamp = new Date().toISOString();

    return { flightNumber, delay, timestamp };
}

wss.on('connection', (ws) => {
    console.log('Client connected');

    // Send simulated data every 5 seconds
    const interval = setInterval(() => {
        if (ws.readyState === WebSocket.OPEN) {
            const flightData = generateSimulatedFlightData();
            ws.send(JSON.stringify(flightData));
        }
    }, 5000);

    ws.on('close', () => {
        console.log('Client disconnected');
        clearInterval(interval);
    });
});

const PORT = 3000;

server.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
