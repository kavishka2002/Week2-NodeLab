
const express = require('express');
const users = require('./data');


const app = express();

app.use(express.json());


app.get('/', (req, res) => {
  res.status(200).json({ message: 'Node.js Express Server Running' });
});


app.get('/api/users', (req, res) => {
  res.status(200).json(users);
});


app.get('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const user = users.find((item) => item.id === userId);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  res.status(200).json(user);
});

app.post('/api/users', (req, res) => {
  const { name, age, email } = req.body;

  if (!name || !age || !email) {
    return res.status(400).json({ message: 'Name, age, and email are required' });
  }

  const nextId = users.length > 0 ? Math.max(...users.map((user) => user.id)) + 1 : 1;
  const newUser = { id: nextId, name, age, email };

  users.push(newUser);

  res.status(201).json({
    message: 'User Added Successfully',
    user: newUser
  });
});


app.put('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const user = users.find((item) => item.id === userId);

  if (!user) {
    return res.status(404).json({ message: 'User not found' });
  }

  const { name, age, email } = req.body;

  if (name) user.name = name;
  if (age) user.age = age;
  if (email) user.email = email;

  res.status(200).json(user);
});


app.delete('/api/users/:id', (req, res) => {
  const userId = parseInt(req.params.id, 10);
  const index = users.findIndex((item) => item.id === userId);

  if (index === -1) {
    return res.status(404).json({ message: 'User not found' });
  }

  users.splice(index, 1);

  res.status(200).json({ message: 'User Deleted Successfully' });
});


app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ message: 'Internal Server Error' });
});


const PORT = 3000;
app.listen(PORT, () => {
  console.log('Server running at http://localhost:3000');
});
