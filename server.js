const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Mean@2025',
  database: 'nodedb'
});

db.connect(err => {
  if (err) throw err;
  console.log('MySQL Connected');
});
app.post('/submit-form', (req, res) => {
  const { Basic, Address, Education } = req.body;

  const { name, dob, email, gender } = Basic;
  const { tempAddress, permAddress } = Address;
  const education = Education;

  const sql = `INSERT INTO employee_info 
    (name, dob, email, gender, temp_address, perm_address, education) 
    VALUES (?, ?, ?, ?, ?, ?, ?)`;

  db.query(sql, [
    name,
    dob,
    email,
    gender,
    JSON.stringify(tempAddress),
    JSON.stringify(permAddress),
    JSON.stringify(education)
  ], (err, result) => {
    if (err) {
      console.error('DB Error:', err);
      return res.status(500).send('Error saving data');
    }
    res.status(200).json({ message: 'Data saved successfully' });
  });
});
app.listen(3000, () => {
  console.log('Server running on port 3000');
});