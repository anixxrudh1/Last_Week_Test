const express = require('express');
const app = express();
app.use(express.json());

let students = [
  { id: 1, name: "Anii", age: 21, course: "Math" },
  { id: 2, name: "yuvvi", age: 22, course: "Physics" }
];

let nextId = 3;

app.post('/students', (req, res) => {
  const student = { id: nextId++, ...req.body };
  students.push(student);
  res.json(student);
});

app.get('/students', (req, res) => {
  res.json(students);
});

app.get('/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  res.json(student || {});
});

app.put('/students/:id', (req, res) => {
  const student = students.find(s => s.id === parseInt(req.params.id));
  if (student) Object.assign(student, req.body);
  res.json(student || {});
});

app.delete('/students/:id', (req, res) => {
  const index = students.findIndex(s => s.id === parseInt(req.params.id));
  if (index > -1) students.splice(index, 1);
  res.json({ status: "deleted" });
});

app.listen(3000, () => console.log('Server running on port 3000'));
