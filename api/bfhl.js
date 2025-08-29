module.exports = (req, res) => {
  if (req.method !== 'POST') {
    return res.status(405).json({ is_success: false, error: "Only POST allowed" });
  }
  try {
    const inputArray = req.body.data;
    const fullName = "john_doe";
    const dob = "17091999";
    const email = "john@xyz.com";
    const rollNumber = "ABCD123";
    const isNumber = (el) => /^[0-9]+$/.test(el);
    const isAlpha = (el) => /^[A-Za-z]+$/.test(el);
    const isSpecial = (el) => !isNumber(el) && !isAlpha(el);
    const evenNumbers = inputArray.filter(e => isNumber(e) && parseInt(e) % 2 === 0).map(String);
    const oddNumbers = inputArray.filter(e => isNumber(e) && parseInt(e) % 2 !== 0).map(String);
    const alphabets = inputArray.filter(e => isAlpha(e)).map(e => e.toUpperCase());
    const specialCharacters = inputArray.filter(e => isSpecial(e));
    const sum = inputArray.filter(isNumber).map(Number).reduce((acc, v) => acc + v, 0).toString();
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
};
