// 1. Eng uzun palindrom
function longestPalindromicSubstring(s) {
  let res = "";

  function expand(l, r) {
    while (l >= 0 && r < s.length && s[l] === s[r]) {
      if (r - l + 1 > res.length) {
        res = s.slice(l, r + 1);
      }
      l--;
      r++;
    }
  }

  for (let i = 0; i < s.length; i++) {
    expand(i, i);
    expand(i, i + 1);
  }

  return res;
}
console.log(longestPalindromicSubstring("babad")); // aba


// 2. Array rotate
function rotateArray(arr, k) {
  k = k % arr.length;
  return arr.slice(k).concat(arr.slice(0, k));
}
console.log(rotateArray([1, 2, 3, 4, 5], 2)); // [3,4,5,1,2]


// 3. Two Sum
function twoSum(nums, target) {
  const map = new Map();

  for (let i = 0; i < nums.length; i++) {
    let diff = target - nums[i];
    if (map.has(diff)) {
      return [map.get(diff), i];
    }
    map.set(nums[i], i);
  }
}
console.log(twoSum([2, 7, 11, 15], 9)); // [0,1]


// 4. Yig‘indi target ga tengmi
function hasSum(arr, target) {
  return arr.reduce((a, b) => a + b, 0) === target;
}
console.log(hasSum([2, 4, 1], 7)); // true
console.log(hasSum([2, 4, 2], 7)); // false


// 5. Ikki array farqi
function arrayDifference(a, b) {
  return [...a.filter(x => !b.includes(x)), ...b.filter(x => !a.includes(x))];
}
console.log(arrayDifference([2, 4, 1], [2, 3, 8])); // [4,1,3,8]


// 6. Eng ko‘p uchraydigan element
function mostFrequentElement(arr) {
  const count = {};
  let max = 0, res;

  for (let x of arr) {
    count[x] = (count[x] || 0) + 1;
    if (count[x] > max) {
      max = count[x];
      res = x;
    }
  }
  return res;
}
console.log(mostFrequentElement([1, 3, 1, 3, 2, 1])); // 1


// 7. String ichidagi raqamlarni +1
function incrementDigits(str) {
  return str.replace(/\d/g, d => Number(d) + 1);
}
console.log(incrementDigits("abc123")); // abc234


// 8. Eng uzun ortib boruvchi subarray
function longestIncreasingSubarray(arr) {
  let maxLen = 1, curr = 1;

  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > arr[i - 1]) {
      curr++;
      maxLen = Math.max(maxLen, curr);
    } else {
      curr = 1;
    }
  }
  return maxLen;
}
console.log(longestIncreasingSubarray([10, 20, 30, 10, 40, 50, 52, 55, 6])); // 5


// 9. Takroriy elementlar soni
function countOccurrences(arr) {
  const res = {};
  for (let x of arr) {
    res[x] = (res[x] || 0) + 1;
  }
  return res;
}
console.log(countOccurrences([1, 2, 2, 3, 4, 4, 4, 5]));
// {1:1, 2:2, 3:1, 4:3, 5:1}


// 10. Matrix yig‘indisi
function matrixSum(matrix) {
  return matrix.flat().reduce((a, b) => a + b, 0);
}
console.log(matrixSum([[1,2,3],[4,5,6],[7,8,9]])); // 45