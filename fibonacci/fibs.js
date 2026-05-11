function isNumber(value) {
    return typeof value === 'number' && !isNaN(value);
  }

const fibs = function(num) {
    let fibArr = []
    if (!isNumber(num)) {
        throw new Error("Please enter a number")
    }
    if (num === 0) return []
    if (num === 1) return [0,1]

    for (let i = 2; i < num; i++) {
        const target = fibArr[i-1] + fibArr[i-2];
        fibArr.push(target)
    }
    return fibArr

}

function fibsRec(num) {
    let fibArr = []
    if (!isNumber(num)) {
        throw new Error("Please enter a number")
    }
    if (num === 0) return []
    if (num === 1) return [0,1]
    for (let i = 2; i < num; i++) {
        const target = fibsRec(num) - fibsRec(num - 1)
        fibArr.push(target)
    }
    return fibArr

    
}

// - create an output array
// - check if num is a number
// - if n = 0, no fibonacci string
// - if n = 1, result is [0,1]
// - from n = 2, we loop through every item and create the next fibonacci number by sum the previous and the second previous number
// - push the number just created 