const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();

app.use(cors({ origin: true }));

app.use(express.static(path.join(__dirname)));

const PORT = 4000;
app.listen(PORT, () => {
  console.log(`Script server running on http://localhost:${PORT}`);
});