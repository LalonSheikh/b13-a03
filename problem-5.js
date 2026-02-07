function analyzeText(str) {
  // You have to write your code here
  let largestWord = "";
  if (typeof str !== "string") {
    return "Invalid";
  }
  let strings = str.split(" ");
  //   console.log(strings);

  let totalSentenceCharacter = strings.join("").length;
  //   console.log(totalSentenceCharacter);
  for (const string of strings) {
    // console.log(string);
    let wordLength = string.split("").join("").length;
    // console.log(wordLength);
    if (wordLength > largestWord.length) {
      largestWord = string;
      //   console.log(string);
    }
  }
  return { longwords: largestWord, token: totalSentenceCharacter };
}
// const string = "I am a little honest person";
// const string = "Hello world";
// const string = "Keep coding keep shining";
const string = 12345;
console.log(analyzeText(string));
