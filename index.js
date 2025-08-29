const express = require('express');
const app = express();
app.use(express.json());

const FULL_NAME = 'Atchaya M';
const DOB_DDMMYYYY = '21032005';
const EMAIL = 'atchayamohan05@gmail.com';
const ROLL_NUMBER = '22BCE1545';

function makeUserId(name, dob) {
  return `${name.toLowerCase().trim().replace(/\s+/g, '_')}_${dob}`;
}

app.post('/bfhl', (req, res) => {
  const body = req.body || {};
  const data = body.data;
  if (!Array.isArray(data)) {
    return res.status(400).json({ is_success: false, message: '`data` must be an array' });
  }

  const odd_numbers = [];
  const even_numbers = [];
  const alphabets = [];
  const special_characters = [];
  let sum = 0;
  const letters = [];

  for (const rawItem of data) {
    const item = String(rawItem);

    // collect every alphabetic character (for concat_string)
    for (const ch of item) {
      if (/[A-Za-z]/.test(ch)) letters.push(ch);
    }

    if (/^-?\d+$/.test(item)) {
      const n = parseInt(item, 10);
      if (n % 2 === 0) even_numbers.push(item);
      else odd_numbers.push(item);
      sum += n;
    } else if (/^[A-Za-z]+$/.test(item)) {
      alphabets.push(item.toUpperCase());
    } else {
      special_characters.push(item);
    }
  }

  const reversed = letters.slice().reverse();
  const concat_string = reversed.map((ch, i) => (i % 2 === 0 ? ch.toUpperCase() : ch.toLowerCase())).join('');

  const response = {
    is_success: true,
    user_id: makeUserId(FULL_NAME, DOB_DDMMYYYY),
    email: EMAIL,
    roll_number: ROLL_NUMBER,
    odd_numbers,
    even_numbers,
    alphabets,
    special_characters,
    sum: String(sum),
    concat_string
  };

  return res.json(response);
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Listening on ${PORT}`));
