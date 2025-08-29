const express = require('express');
const app = express();

app.use(express.json());

app.post('/bfhl', (req, res) => {
  try {
    const inputArray = req.body.data;
    // Example hardcoded user details—replace as needed
    const fullName = "john_doe";
    const dob = "17091999";
    const email = "john@xyz.com";
    const rollNumber = "ABCD123";

    // Helper functions
    const isNumber = (el) => /^[0-9]+$/.test(el);
    const isAlpha = (el) => /^[A-Za-z]+$/.test(el);
    const isSpecial = (el) => !isNumber(el) && !isAlpha(el);

    // Gather required outputs
    const evenNumbers = inputArray.filter(e => isNumber(e) && parseInt(e) % 2 === 0).map(String);
    const oddNumbers = inputArray.filter(e => isNumber(e) && parseInt(e) % 2 !== 0).map(String);
    const alphabets = inputArray.filter(e => isAlpha(e)).map(e => e.toUpperCase());
    const specialCharacters = inputArray.filter(e => isSpecial(e));
    const sum = inputArray.filter(isNumber).map(Number).reduce((acc, v) => acc + v, 0).toString();

    // Create concatenation (reverse, alternating caps)
    let alphaConcat = inputArray.filter(isAlpha).join('');
    let revAlphaConcat = [...alphaConcat].reverse().map((c, i) => i % 2 === 0 ? c.toUpperCase() : c.toLowerCase()).join('');

    res.status(200).json({
      is_success: true,
      user_id: `${fullName.toLowerCase()}_${dob}`,
      email: email,
      roll_number: rollNumber,
      odd_numbers: oddNumbers,
      even_numbers: evenNumbers,
      alphabets: alphabets,
      special_characters: specialCharacters,
      sum: sum,
      concat_string: revAlphaConcat
    });
  } catch (err) {
    res.status(200).json({ is_success: false, error: err.message });
  }
});

module.exports = app;
