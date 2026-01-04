// Question
// Function to identify the unique number in an array.

//given array
const array = [2, 3, 5, 4, 5, 3, 4];

const findUniqueNumber = (arr, method = 2) => {
    //first method: using hashMaps
    if (method == 1) {
        const numCount = {};
        for (let num of arr) {
            numCount[num] = (numCount[num] || 0) + 1; //store count of each number
        }

        for (let num in numCount) {
            if (numCount[num] === 1) { //check for number with count 1
                return Number(num);
            }
        }
    }

    //second method: using XOR
    let uniqueNum = 0;
    for(let num of arr) {
        uniqueNum ^= num; //XOR operation: same numbers cancel out, leaving the unique number
    }

    return uniqueNum; // This will return the unique number
}

console.log(findUniqueNumber(array)); // Output: 2