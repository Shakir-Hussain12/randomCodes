// Question
// Function to find maximum length of consecutive sequence in an unordered array

// initaial array
const array = [100, 4, 6, 1, 3, 7, 5];

const findMaxSequenceLength = (arr) => {
    let len = 1; 
    const arrSet = new Set(arr); // convert array to set for O(1) lookups

    //if we want to store the elements of the longest sequence
    let longestSeq = [];

    for (let i = 0; i < arr.length; i++) {
        if (!arrSet.has(arr[i] - 1)) { // check if any previous number exists
            let currLen = 1;
            let currSeq = [arr[i]]; // to store current sequence elements
            while(arrSet.has(arr[i] + currLen)) { //check for next consecutive numbers
                currSeq.push(arr[i] + currLen); // add to current sequence
                currLen++;
            }
            
            if (currLen > len) { // update maximum length and sequence if current is longer
                len = currLen;
                longestSeq = [...currSeq];
            }
        }
    }
    return longestSeq; // return the output
}

console.log(findMaxSequenceLength(array));