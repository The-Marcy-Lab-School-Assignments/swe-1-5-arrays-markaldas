const addToFrontOrBack = (arr, value, isFront) => {
  if (isFront) {
    arr.unshift(value)
  } else {
    arr.push(value)
  };
};

const reverseString = (string) => {
  let arr = string.split("");
  let arrReversed = arr.reverse();
  let reversedStr = arrReversed.join('');
  return reversedStr;
};

const newArrayFullOf = (value, numOfValue) => {
  let myArray = new Array(numOfValue);
  let newArray = myArray.fill(value, 0);
  return newArray;
};

const insertIntoMiddle = (arr, value) => {
  arr.splice(Math.floor(arr.length / 2), 0, value);

};

const deleteFromMiddle = (arr) => {
  arr.splice(Math.floor(arr.length / 2), 1);
};

const isRightIndex = (arr, value, index) => {
  if (arr[index] === value) {
    return true
  } else {
    return false
  };
};

const roundAllNumsDown = (arr) => {
  let newArry = arr.map(num => Math.floor(num));
  return newArry;

};
roundAllNumsDown([1.2, 3.2])

const getAllYCoordinates = (arrOfCoords) => {
  let newArr = arrOfCoords.map(cord => cord[1]);
  return newArr;
};

module.exports = {
  addToFrontOrBack,
  reverseString,
  newArrayFullOf,
  insertIntoMiddle,
  deleteFromMiddle,
  isRightIndex,
  roundAllNumsDown,
  getAllYCoordinates,
};
