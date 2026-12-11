import { Lesson } from '../types';

export const JS_SOLUTIONS: Record<string, string> = {
  "Largest Element in an Array": `function largestElement(nums) {
  let maxVal = nums[0];
  for (const x of nums) {
    if (x > maxVal) maxVal = x;
  }
  return maxVal;
}
console.log(largestElement([3, 7, 2, 9, 4]));`,
  "Second Largest Element (Without Sorting)": `function secondLargest(nums) {
  let first = -Infinity, second = -Infinity;
  for (const x of nums) {
    if (x > first) { second = first; first = x; }
    else if (x < first && x > second) second = x;
  }
  return second;
}
console.log(secondLargest([12, 35, 1, 10, 34, 1]));`,
  "Check if Array is Sorted and Rotated": `function check(nums) {
  let drops = 0, n = nums.length;
  for (let i = 0; i < n; i++) {
    if (nums[i] > nums[(i + 1) % n]) drops++;
  }
  return drops <= 1;
}
console.log(check([3, 4, 5, 1, 2]));`,
  "Sum and Average of Array Elements": `function sumAndAvg(nums) {
  if (!nums.length) return [0, 0];
  const total = nums.reduce((a, b) => a + b, 0);
  return [total, total / nums.length];
}
console.log(sumAndAvg([4, 8, 15, 16, 23]));`,
  "Reverse an Array In-Place": `function reverseArray(nums) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    [nums[l], nums[r]] = [nums[r], nums[l]];
    l++; r--;
  }
  return nums;
}
console.log(reverseArray([1, 2, 3, 4, 5]));`,
  "Two Sum II (Input Array Is Sorted)": `function twoSumSorted(nums, target) {
  let l = 0, r = nums.length - 1;
  while (l < r) {
    const s = nums[l] + nums[r];
    if (s < target) l++;
    else if (s > target) r--;
    else return [l + 1, r + 1];
  }
  return [];
}
console.log(twoSumSorted([2, 7, 11, 15], 9));`,
  "Container With Most Water": `function maxArea(height) {
  let l = 0, r = height.length - 1, best = 0;
  while (l < r) {
    best = Math.max(best, Math.min(height[l], height[r]) * (r - l));
    if (height[l] < height[r]) l++; else r--;
  }
  return best;
}
console.log(maxArea([1, 8, 6, 2, 5, 4, 8, 3, 7]));`,
  "Squares of a Sorted Array": `function sortedSquares(nums) {
  const n = nums.length, res = new Array(n);
  let l = 0, r = n - 1, pos = n - 1;
  while (l <= r) {
    if (Math.abs(nums[l]) > Math.abs(nums[r])) res[pos--] = nums[l++] ** 2;
    else res[pos--] = nums[r--] ** 2;
  }
  return res;
}
console.log(sortedSquares([-4, -1, 0, 3, 10]));`,
  "Remove Duplicates from Sorted Array": `function removeDuplicates(nums) {
  let slow = 1;
  for (let fast = 1; fast < nums.length; fast++) {
    if (nums[fast] !== nums[fast - 1]) nums[slow++] = nums[fast];
  }
  return slow;
}
console.log(removeDuplicates([1, 1, 2, 2, 3]));`,
  "Move Zeroes to the End": `function moveZeroes(nums) {
  let slow = 0;
  for (let fast = 0; fast < nums.length; fast++) {
    if (nums[fast] !== 0) {
      [nums[slow], nums[fast]] = [nums[fast], nums[slow]];
      slow++;
    }
  }
  return nums;
}
console.log(moveZeroes([0, 1, 0, 3, 12]));`,
  "Two Sum": `function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    const need = target - nums[i];
    if (seen.has(need)) return [seen.get(need), i];
    seen.set(nums[i], i);
  }
  return [];
}
console.log(twoSum([2, 7, 11, 15], 9));`,
  "Contains Duplicate": `function containsDuplicate(nums) {
  return new Set(nums).size < nums.length;
}
console.log(containsDuplicate([1, 2, 3, 1]));`,
  "Maximum Subarray (Kadane's Algorithm)": `function maxSubArray(nums) {
  let curr = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    curr = Math.max(nums[i], curr + nums[i]);
    best = Math.max(best, curr);
  }
  return best;
}
console.log(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]));`,
  "Best Time to Buy and Sell Stock": `function maxProfit(prices) {
  let minPrice = Infinity, best = 0;
  for (const p of prices) {
    minPrice = Math.min(minPrice, p);
    best = Math.max(best, p - minPrice);
  }
  return best;
}
console.log(maxProfit([7, 1, 5, 3, 6, 4]));`,
  "Valid Palindrome (Ignore Non-Alphanumeric)": `function isPalindrome(s) {
  const clean = s.toLowerCase().replace(/[^a-z0-9]/g, '');
  let l = 0, r = clean.length - 1;
  while (l < r) if (clean[l++] !== clean[r--]) return false;
  return true;
}
console.log(isPalindrome("A man, a plan, a canal: Panama"));`,
  "Valid Anagram": `function isAnagram(s, t) {
  if (s.length !== t.length) return false;
  const freq = {};
  for (const c of s) freq[c] = (freq[c] || 0) + 1;
  for (const c of t) {
    if (!freq[c]) return false;
    freq[c]--;
  }
  return true;
}
console.log(isAnagram("anagram", "nagaram"));`,
  "Group Anagrams": `function groupAnagrams(strs) {
  const groups = new Map();
  for (const w of strs) {
    const key = w.split('').sort().join('');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(w);
  }
  return [...groups.values()];
}
console.log(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]));`,
  "Longest Substring Without Repeating Characters": `function lengthOfLongestSubstring(s) {
  const seen = new Set();
  let l = 0, ans = 0;
  for (let r = 0; r < s.length; r++) {
    while (seen.has(s[r])) seen.delete(s[l++]);
    seen.add(s[r]);
    ans = Math.max(ans, r - l + 1);
  }
  return ans;
}
console.log(lengthOfLongestSubstring("abcabcbb"));`,
  "Valid Parentheses": `function isValid(s) {
  const pairs = { ')': '(', ']': '[', '}': '{' };
  const stack = [];
  for (const c of s) {
    if (pairs[c]) {
      if (stack.pop() !== pairs[c]) return false;
    } else stack.push(c);
  }
  return stack.length === 0;
}
console.log(isValid("({[]})"));`,
  "Daily Temperatures": `function dailyTemperatures(temps) {
  const ans = new Array(temps.length).fill(0);
  const stack = [];
  for (let i = 0; i < temps.length; i++) {
    while (stack.length && temps[i] > temps[stack[stack.length - 1]]) {
      const prev = stack.pop();
      ans[prev] = i - prev;
    }
    stack.push(i);
  }
  return ans;
}
console.log(dailyTemperatures([73, 74, 75, 71, 69, 72, 76, 73]));`,
  "Sliding Window Maximum": `function maxSlidingWindow(nums, k) {
  const q = [], res = [];
  for (let i = 0; i < nums.length; i++) {
    while (q.length && nums[q[q.length - 1]] <= nums[i]) q.pop();
    q.push(i);
    if (q[0] <= i - k) q.shift();
    if (i >= k - 1) res.push(nums[q[0]]);
  }
  return res;
}
console.log(maxSlidingWindow([1, 3, -1, -3, 5, 3, 6, 7], 3));`,
  "Merge Intervals": `function mergeIntervals(intervals) {
  intervals.sort((a, b) => a[0] - b[0]);
  const merged = [intervals[0]];
  for (let i = 1; i < intervals.length; i++) {
    const last = merged[merged.length - 1];
    if (intervals[i][0] <= last[1]) last[1] = Math.max(last[1], intervals[i][1]);
    else merged.push(intervals[i]);
  }
  return merged;
}
console.log(mergeIntervals([[1, 3], [2, 6], [8, 10], [15, 18]]));`,
  "Maximum Depth of Binary Tree": `function maxDepth(tree, idx = 0) {
  if (idx >= tree.length || tree[idx] === null) return 0;
  return 1 + Math.max(maxDepth(tree, 2 * idx + 1), maxDepth(tree, 2 * idx + 2));
}
console.log(maxDepth([4, 2, 7, 1, 3, 6, 9]));`,
  "Number of Islands (Grid DFS)": `function numIslands(grid) {
  let count = 0;
  const dfs = (r, c) => {
    if (r < 0 || r >= grid.length || c < 0 || c >= grid[0].length || grid[r][c] !== 1) return;
    grid[r][c] = 0;
    dfs(r + 1, c); dfs(r - 1, c); dfs(r, c + 1); dfs(r, c - 1);
  };
  for (let r = 0; r < grid.length; r++)
    for (let c = 0; c < grid[0].length; c++)
      if (grid[r][c] === 1) { count++; dfs(r, c); }
  return count;
}
console.log(numIslands([[1,1,0],[1,0,0],[0,0,1]]));`,
};

export function getJsCodeForLesson(lesson: Lesson): string {
  for (const [k, v] of Object.entries(JS_SOLUTIONS)) {
    if (lesson.title === k || lesson.title.startsWith(k)) return v;
  }
  return `// ${lesson.title} (JavaScript Solution)
// Pattern: ${lesson.howToThink?.pattern || lesson.vizType}
// Input: ${lesson.sampleInput}
// Concept: ${lesson.concept}

function solve() {
  // Implement using ${lesson.howToThink?.pattern || 'JS array/map/set'}
  return "${lesson.steps[lesson.steps.length - 1]?.output || 'Done'}";
}

console.log("Output:", solve());`;
}
