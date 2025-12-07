const express = require('express');
const cokieParser = require('cookie-parser');
const app = express();
const path = require('path');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cokieParser());
app.use(express.static(path.join(__dirname, 'public')));
app.set('view engine', 'ejs');
// Static folder


// Home route
app.get('/', (req, res) => {
  res.render('index');
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Server running at http://localhost:PORT`));

