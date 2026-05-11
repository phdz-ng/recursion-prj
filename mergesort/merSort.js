function mergeSort(arr) {
    //base case
    if (arr.length <= 1 ) {
        return arr
    }
    
    //Split array
    const mid = Math.floor(arr.length / 2)
    
    const left = arr.slice(0, mid);
    const right = arr.slice(mid)
    
    //recursively sort halves
    return merge(
           mergeSort(left),
           mergeSort(right)
           ) 
  }
  
  function merge(left, right) {
     let result = []
     //i and j are index of 
     let i = 0
     let j = 0
     
     // Compare elements
     while (i < left.length && j < right.length) {
       if (left[i] < right[j]) {
           result.push(left[i])
           i++
       } else {
           result.push(right[j])
           j++
       }
     }
     //Add remaining items
     return result
         .concat(left.slice(i))
         .concat(right.slice(j))
     
  }