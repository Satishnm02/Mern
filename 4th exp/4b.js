const {MongoClient} = require('mongodb');
const url = 'mongodb://localhost:27017';
const client = new MongoClient(url);
async function run() {
    try {
        await client.connect();
        const db = client.db('college');
        const students = db.collection('student1');

        const studentData = [
            { usn: '1BM20CS001', name: 'Rahul Kumar', sem:4, year_of_admission:2020},
            { usn: '1BM20CS002', name: 'Priya Sharma', sem:4, year_of_admission:2020},
            { usn: '1BM20CS003', name: 'Rahul Ali', sem:6, year_of_admission:2019},
            { usn: '1BM20CS004', name: 'Kavya Gowda', sem:4, year_of_admission:2020},
            { usn: '1BM20CS005', name: 'Arjun Reddy', sem:8, year_of_admission:2018}
        ];
        await students.insertMany(studentData);
        console.log(`${studentData.length} students successfully added.`);
        const partialName = 'Rah';
        const results=await students.find({ name: { $regex: partialName, $options: 'i' } }).toArray();
        console.log(results);
    } finally {
        await client.close();
    }
}
run().catch(console.dir);

// same as 4a