const { MongoClient } = require('mongodb');
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
async function run() {
    try {
        await client.connect();
        const db = client.db('college');
        const students = db.collection('students');
        const studentData = {
            usn: '1BM20CS001',
            name: 'Rahul Kumar',
            sem: 4,
            year_of_admission: 2020
        };
        console.log('Inserting student data:', studentData);
        // Insert into MongoDB
        await students.insertOne(studentData);
        console.log("Student added.");
        const partialName = 'Rah';
        const results = await students.find({
            name: { $regex: partialName, $options: 'i' }
        }).toArray();
        console.log("Search Result:", results);
    } finally {
        await client.close();
    }
}
run().catch(console.dir);