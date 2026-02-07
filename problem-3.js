function finalScore(omr) {
  //write your code here
  let bcsScrore = omr;
  let rightMark = bcsScore.right;
  let wrongeMark = bcsScore.wrong;
  let skipMark = bcsScore.skip;
  let totalMark = rightMark + wrongeMark + skipMark;
  if (totalMark !== 100) {
    return "Invalid";
  } else if (
    typeof omr !== "object" &&
    typeof wrongeMark !== "number" &&
    typeof rightMark !== "number" &&
    skipMark !== "number"
  ) {
    return "Invalid";
  }
  totalMark = rightMark - wrongeMark / 2 + skipMark * 0;
  return Math.round(totalMark);
}

const bcsScore = { right: 67, wrong: 23, skip: 10 };
// const bcsScore = { right: 80, wrong: 25, skip: 0 };
// const bcsScore = { right: 50, wrong: 10, skip: 40 };
// const bcsScore = { right: 30, wrong: 30, skip: 40 };
// const bcsScore = "!@#";
// const bcsScore = "!@#";

const totalMark = finalScore(bcsScore);
console.log(totalMark);
