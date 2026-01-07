const express = require('express');
const app = express();

app.use(express.json()); // to read JSON data

let students = [];

// Home route
app.get('/', (req, res) => {
    res.send('Student Management API Running');
});

// Add student
app.post('/students', (req, res) => {
    const student = req.body;
    students.push(student);
    res.send('Student added successfully');
});

// Get all students
app.get('/students', (req, res) => {
    res.json(students);
});

// Get student by id
app.get('/students/:id', (req, res) => {
    const id = req.params.id;
    const student = students.find(s => s.id == id);

    if (!student) {
        return res.status(404).send('Student not found');
    }
    res.json(student);
});

// Update student
app.put('/students/:id', (req, res) => {
    const id = req.params.id;
    const index = students.findIndex(s => s.id == id);

    if (index === -1) {
        return res.status(404).send('Student not found');
    }

    students[index] = req.body;
    res.send('Student updated');
});

// Delete student
app.delete('/students/:id', (req, res) => {
    const id = req.params.id;
    students = students.filter(s => s.id != id);
    res.send('Student deleted');
});

// Server
app.listen(3000, () => {
    console.log('Server running on port 3000');
});