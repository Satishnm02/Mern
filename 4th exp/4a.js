const { MongoClient } = require('mongodb');
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
async function run() {
    try {
        // 1. Establish DB Connection
        await client.connect();
        console.log("Connected successfully to server");
        // 2. Select DB and Collection
        const db = client.db('college');
        const Students = db.collection('student1');
        // 3. Create and Insert a Student Record
        const studentData = {
            usn: "1BM20CS001",
            name: "Rashmi",
            sem: 4,
            year_of_admission: 2020
        };
        console.log("Inserting Student Data:", studentData);
        await Students.insertOne(studentData);
        console.log("Student record inserted!");
        // 4. Search using Regex (Partial Name)
        const partialName = "Rash";
        const results = await Students.find({
            name: { $regex: partialName, $options: 'i' }
        }).toArray();
        console.log("Search Results:", results);
    } finally {
        // 5. Close Connection
        await client.close();
    }
}
// Execute the function
run().catch(console.dir);


// npm install mongodb
// node 4a.js
// mongosh
// use college 
// db.student1.find().pretty()
