// ### 1️⃣ **Write a function `repeatLetters()` that takes a word and a number.**

// The function should return a new word where **each letter is repeated** *number* times.

// - Throw an error if the input is invalid (number < 1 OR not a string).
// - Use **only one loop**.

// ### Example:

// ```jsx
// repeatLetters("Hi", 3) // HH Hii ii → "HHHiii"
// repeatLetters("AB", 2) // AABB
// ```

//* Ayoooh 3leek beginner
function repeatLetters(word, number) {
  if (typeof word !== "string" || number < 1 || !Number.isInteger(number)) {
    throw new Error("Invalid Input");
  }

  let result = "";
  const space = " ";
  for (let i = 0; i < word.length; i++) {
    word[i] === space ? (result += space) : (result += word[i].repeat(number));
  }
  return result;
}

// repeatLetters("dfv", 0);                     //!ERROR
// repeatLetters("dfv", 3.5);                   //!ERROR
// console.log(repeatLetters("dfv c", NaN));    //!ERROR
// repeatLetters(5, 5);                         //!ERROR
// repeatLetters("dfv", "dfv");                 //!ERROR

console.log(repeatLetters("dfv c", 4));


//? -------------------------------------------------------------------- ?//

