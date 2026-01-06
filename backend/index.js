const express = require('express');

const app = express();
const PORT = 3000;

// middleware
app.use(express.json());

// root route
app.get('/', (req, res) => {
  res.json({
    message: 'TaskFlow backend is running',
    status: 'success'
  });
});

// tasks API
app.get('/api/tasks', (req, res) => {
  const tasks = [
    {
      id: 1,
      title: 'Learn Node.js',
      status: 'pending'
    },
    {
      id: 2,
      title: 'Build TaskFlow project',
      status: 'in-progress'
    }
  ];

  res.status(200).json({
    success: true,
    data: tasks
  });
});

// start server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
