const http = require('http');
http.createServer((req,res) => {
    const cookies = req.headers.cookie;
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end(`cookies from request :${cookies || "No cookies found"}`);
}).listen(3001 ,()=> console.log("server running on the port 3001"))