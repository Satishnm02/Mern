// Import the built-in http module
const http = require('http');

// Create the web server
const server = http.createServer((req, res) => {

    // Extract cookies from the request headers
    const cookies = req.headers.cookie;

    // Set the response header to return plain text
    res.writeHead(200, { 'Content-Type': 'text/plain' });

    // Send the cookies back to the browser display, or a fallback message
    if (cookies) {
        res.end(`Success! Cookies from request: ${cookies}`);
    } else {
        res.end('No cookies found in the request header.');
    }
});

// Make the server listen on port 3000
server.listen(3008, () => {
    console.log('Server is up and running at http://localhost:3008');
});