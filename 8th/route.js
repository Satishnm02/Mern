const express = require('express'); 
const app = express();  
app.get('/user', (req, res) => { 
    res.json({ role: "User", name: "John Doe", status: "Active" }); 
}); 
app.get('/admin', (req, res) => { 
    res.json({ role: "Admin", name: "Super User", privileges: ["read", "write", "delete"] }); 
}); 
app.listen(3000, () => console.log('Routing server listening on port 3000')); 


//  npm init -y
//  npm install express
//  node route.js 
// http://localhost:3000/user
// http://localhost:3000/admin