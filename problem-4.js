function gonoVote(array) {
  //write your code here
  // let length = gonoVoteValue.length;
  if (!Array.isArray(array)) {
    return "Invalid";
  }
  let haArray = 0;
  let naArray = 0;
  for (const arr of array) {
    // console.log(arr, arr.length);
    if (arr === "ha") {
      haArray = haArray + 1;
      haArray.length;
      // haArray.push(arr);
    } else if (arr === "na") {
      naArray = naArray + 1;
      naArray.length;
    }
  }
  console.log(naArray);
  console.log(haArray);
  if (haArray === naArray) {
    return "equal";
  } else if (naArray < haArray) {
    return true;
  } else {
    return false;
  }

  // return length;
}
// const gonoVoteValue = ["ha", "na", "ha", "na"];
// const gonoVoteValue = ["ha", "na", "na"];
// const gonoVoteValue = ["ha", "ha", "ha", "na"];
// const gonoVoteValue = "ha, na";
const gonoVoteValue = 12345;
console.log(gonoVote(gonoVoteValue));
