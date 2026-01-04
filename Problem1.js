// Question
// Function to identify the unique number in an array.

//given array
const array = [2, 3, 5, 4, 5, 3, 4];

const findUniqueNumber = (arr) => {
    //first method: using hashMaps
    const numCount = {};

    for (let num of arr) {
        numCount[num] = (numCount[num] || 0) + 1;
    }

    for (let num in numCount) {
        if (numCount[num] === 1) {
            return Number(num);
        }
    }
}

console.log(findUniqueNumber(array)); // Output: 2