const express = require('express');

const app = express();
const PORT = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({
    status: 'ok',
    message: 'Knowledge Management Hub is running',
  });
});

app.listen(PORT, () => {
  console.log(`Knowledge Management Hub is running on port ${PORT}`);
});
