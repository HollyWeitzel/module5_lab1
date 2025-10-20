// app.js
const express = require('express');
const loggerMiddleware = require('./loggerMiddleware');

const app = express();
app.use(loggerMiddleware);

app.get('/', (req, res) => {
  res.send('Middleware test successful!');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
