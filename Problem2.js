// Question
// Function to find maximum length of consecutive sequence in an unordered array

// initaial array
const array = [100, 4, 200, 1, 3, 7, 5];

const findMaxSequenceLength = (arr) => {
    let len = 1; 
    const arrSet = new Set(arr); // convert array to set for O(1) lookups

    for (let i = 0; i < arr.length; i++) {
        if (!arrSet.has(arr[i] - 1)) { // check if any previous number exists
            let currLen = 1;
            while (arrSet.has(arr[i] + currLen)) { //check for next consecutive numbers
                currLen++;
            }
            len = Math.max(len, currLen); // update max length if current length is greater
        }
    }
    return len; // return the output
}

console.log(findMaxSequenceLength(array));