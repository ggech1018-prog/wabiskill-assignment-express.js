const express = require('express');
const app= express();
const port= 3000;

app.use(express.json());


app.get('/', (req,res) =>{
    res.send('Welcome to WabiSkills 9th Round!');
});

app.post('/register', (req, res) => {
  const { fullName, email, course } = req.body;

  if (!fullName || !email || !course) {
    return res.status(400).json({
      status: 'error',
      message: '(Please provide fullName, email, course)'
    });
  }

  return res.status(201).json({
    status: 'success',
    message: 'Student registered successfully!',
    registeredStudent: {
      fullName,
      email,
      course
    }
  });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});