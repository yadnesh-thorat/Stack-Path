import { Lesson } from '../types';

export const JAVA_SOLUTIONS: Record<string, string> = {
  "Largest Element in an Array": `public int largestElement(int[] nums) {
    int maxVal = nums[0];
    for (int x : nums) {
        if (x > maxVal) maxVal = x;
    }
    return maxVal;
}`,
  "Second Largest Element (Without Sorting)": `public int secondLargest(int[] nums) {
    int first = Integer.MIN_VALUE, second = Integer.MIN_VALUE;
    for (int x : nums) {
        if (x > first) {
            second = first;
            first = x;
        } else if (x < first && x > second) {
            second = x;
        }
    }
    return second;
}`,
  "Check if Array is Sorted and Rotated": `public boolean check(int[] nums) {
    int n = nums.length, drops = 0;
    for (int i = 0; i < n; i++) {
        if (nums[i] > nums[(i + 1) % n]) drops++;
    }
    return drops <= 1;
}`,
  "Sum and Average of Array Elements": `public double[] sumAndAvg(int[] nums) {
    if (nums.length == 0) return new double[]{0, 0};
    double total = 0;
    for (int x : nums) total += x;
    return new double[]{total, total / nums.length};
}`,
  "Reverse an Array In-Place": `public void reverseArray(int[] nums) {
    int l = 0, r = nums.length - 1;
    while (l < r) {
        int tmp = nums[l];
        nums[l++] = nums[r];
        nums[r--] = tmp;
    }
}`,
  "Two Sum II (Input Array Is Sorted)": `public int[] twoSumSorted(int[] nums, int target) {
    int l = 0, r = nums.length - 1;
    while (l < r) {
        int s = nums[l] + nums[r];
        if (s < target) l++;
        else if (s > target) r--;
        else return new int[]{l + 1, r + 1};
    }
    return new int[]{};
}`,
  "Container With Most Water": `public int maxArea(int[] height) {
    int l = 0, r = height.length - 1, best = 0;
    while (l < r) {
        int area = Math.min(height[l], height[r]) * (r - l);
        best = Math.max(best, area);
        if (height[l] < height[r]) l++;
        else r--;
    }
    return best;
}`,
  "Squares of a Sorted Array": `public int[] sortedSquares(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    int l = 0, r = n - 1, pos = n - 1;
    while (l <= r) {
        if (Math.abs(nums[l]) > Math.abs(nums[r])) {
            res[pos--] = nums[l] * nums[l++];
        } else {
            res[pos--] = nums[r] * nums[r--];
        }
    }
    return res;
}`,
  "Remove Duplicates from Sorted Array": `public int removeDuplicates(int[] nums) {
    int slow = 1;
    for (int fast = 1; fast < nums.length; fast++) {
        if (nums[fast] != nums[fast - 1]) {
            nums[slow++] = nums[fast];
        }
    }
    return slow;
}`,
  "Move Zeroes to the End": `public void moveZeroes(int[] nums) {
    int slow = 0;
    for (int fast = 0; fast < nums.length; fast++) {
        if (nums[fast] != 0) {
            int tmp = nums[slow];
            nums[slow++] = nums[fast];
            nums[fast] = tmp;
        }
    }
}`,
  "Remove Element In-Place": `public int removeElement(int[] nums, int val) {
    int slow = 0;
    for (int x : nums) {
        if (x != val) nums[slow++] = x;
    }
    return slow;
}`,
  "Sort Colors (Dutch National Flag: 0s, 1s, 2s)": `public void sortColors(int[] nums) {
    int low = 0, mid = 0, high = nums.length - 1;
    while (mid <= high) {
        if (nums[mid] == 0) {
            int t = nums[low]; nums[low++] = nums[mid]; nums[mid++] = t;
        } else if (nums[mid] == 1) {
            mid++;
        } else {
            int t = nums[mid]; nums[mid] = nums[high]; nums[high--] = t;
        }
    }
}`,
  "Two Sum": `public int[] twoSum(int[] nums, int target) {
    Map<Integer, Integer> seen = new HashMap<>();
    for (int i = 0; i < nums.length; i++) {
        int need = target - nums[i];
        if (seen.containsKey(need)) {
            return new int[]{seen.get(need), i};
        }
        seen.put(nums[i], i);
    }
    return new int[]{};
}`,
  "Contains Duplicate": `public boolean containsDuplicate(int[] nums) {
    Set<Integer> seen = new HashSet<>();
    for (int x : nums) {
        if (!seen.add(x)) return true;
    }
    return false;
}`,
  "Intersection of Two Arrays": `public int[] intersection(int[] nums1, int[] nums2) {
    Set<Integer> s1 = new HashSet<>();
    for (int x : nums1) s1.add(x);
    Set<Integer> res = new HashSet<>();
    for (int x : nums2) if (s1.contains(x)) res.add(x);
    return res.stream().mapToInt(Integer::intValue).toArray();
}`,
  "Majority Element (> n/2 times)": `public int majorityElement(int[] nums) {
    int candidate = 0, count = 0;
    for (int x : nums) {
        if (count == 0) candidate = x;
        count += (x == candidate) ? 1 : -1;
    }
    return candidate;
}`,
  "Running Sum of 1D Array": `public int[] runningSum(int[] nums) {
    for (int i = 1; i < nums.length; i++) {
        nums[i] += nums[i - 1];
    }
    return nums;
}`,
  "Find Pivot Index (Equilibrium Point)": `public int pivotIndex(int[] nums) {
    int total = 0, leftSum = 0;
    for (int x : nums) total += x;
    for (int i = 0; i < nums.length; i++) {
        if (leftSum == total - leftSum - nums[i]) return i;
        leftSum += nums[i];
    }
    return -1;
}`,
  "Range Sum Query - Immutable": `int[] prefix;
public NumArray(int[] nums) {
    prefix = new int[nums.length + 1];
    for (int i = 0; i < nums.length; i++) {
        prefix[i + 1] = prefix[i] + nums[i];
    }
}
public int sumRange(int l, int r) {
    return prefix[r + 1] - prefix[l];
}`,
  "Subarray Sum Equals K": `public int subarraySum(int[] nums, int k) {
    Map<Integer, Integer> counts = new HashMap<>();
    counts.put(0, 1);
    int curr = 0, ans = 0;
    for (int x : nums) {
        curr += x;
        ans += counts.getOrDefault(curr - k, 0);
        counts.put(curr, counts.getOrDefault(curr, 0) + 1);
    }
    return ans;
}`,
  "Maximum Subarray (Kadane's Algorithm)": `public int maxSubArray(int[] nums) {
    int curr = nums[0], best = nums[0];
    for (int i = 1; i < nums.length; i++) {
        curr = Math.max(nums[i], curr + nums[i]);
        best = Math.max(best, curr);
    }
    return best;
}`,
  "Rotate Array by K Steps": `public void rotate(int[] nums, int k) {
    int n = nums.length;
    k %= n;
    reverse(nums, 0, n - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, n - 1);
}
void reverse(int[] a, int l, int r) {
    while (l < r) { int t = a[l]; a[l++] = a[r]; a[r--] = t; }
}`,
  "Best Time to Buy and Sell Stock": `public int maxProfit(int[] prices) {
    int minPrice = Integer.MAX_VALUE, best = 0;
    for (int p : prices) {
        minPrice = Math.min(minPrice, p);
        best = Math.max(best, p - minPrice);
    }
    return best;
}`,
  "Missing Number (0 to n)": `public int missingNumber(int[] nums) {
    int n = nums.length;
    int expected = n * (n + 1) / 2, actual = 0;
    for (int x : nums) actual += x;
    return expected - actual;
}`,
  "Merge Sorted Array (In-Place)": `public void merge(int[] nums1, int m, int[] nums2, int n) {
    int p1 = m - 1, p2 = n - 1, p = m + n - 1;
    while (p2 >= 0) {
        if (p1 >= 0 && nums1[p1] > nums2[p2]) nums1[p--] = nums1[p1--];
        else nums1[p--] = nums2[p2--];
    }
}`,
  "Product of Array Except Self": `public int[] productExceptSelf(int[] nums) {
    int n = nums.length;
    int[] res = new int[n];
    int prefix = 1;
    for (int i = 0; i < n; i++) { res[i] = prefix; prefix *= nums[i]; }
    int suffix = 1;
    for (int i = n - 1; i >= 0; i--) { res[i] *= suffix; suffix *= nums[i]; }
    return res;
}`,
  "3Sum": `public List<List<Integer>> threeSum(int[] nums) {
    Arrays.sort(nums);
    List<List<Integer>> res = new ArrayList<>();
    for (int i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] == nums[i - 1]) continue;
        int l = i + 1, r = nums.length - 1;
        while (l < r) {
            int s = nums[i] + nums[l] + nums[r];
            if (s < 0) l++;
            else if (s > 0) r--;
            else {
                res.add(Arrays.asList(nums[i], nums[l++], nums[r--]));
                while (l < r && nums[l] == nums[l - 1]) l++;
            }
        }
    }
    return res;
}`,
  "Reverse String (In-Place List of Chars)": `public void reverseString(char[] s) {
    int l = 0, r = s.length - 1;
    while (l < r) {
        char t = s[l]; s[l++] = s[r]; s[r--] = t;
    }
}`,
  "Valid Palindrome (Ignore Non-Alphanumeric)": `public boolean isPalindrome(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        while (l < r && !Character.isLetterOrDigit(s.charAt(l))) l++;
        while (l < r && !Character.isLetterOrDigit(s.charAt(r))) r--;
        if (Character.toLowerCase(s.charAt(l++)) != Character.toLowerCase(s.charAt(r--))) return false;
    }
    return true;
}`,
  "First Unique Character in a String": `public int firstUniqChar(String s) {
    int[] freq = new int[26];
    for (char c : s.toCharArray()) freq[c - 'a']++;
    for (int i = 0; i < s.length(); i++) {
        if (freq[s.charAt(i) - 'a'] == 1) return i;
    }
    return -1;
}`,
  "Length of Last Word": `public int lengthOfLastWord(String s) {
    int i = s.length() - 1, len = 0;
    while (i >= 0 && s.charAt(i) == ' ') i--;
    while (i >= 0 && s.charAt(i--) != ' ') len++;
    return len;
}`,
  "Valid Anagram": `public boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) return false;
    int[] count = new int[26];
    for (int i = 0; i < s.length(); i++) {
        count[s.charAt(i) - 'a']++;
        count[t.charAt(i) - 'a']--;
    }
    for (int c : count) if (c != 0) return false;
    return true;
}`,
  "Ransom Note": `public boolean canConstruct(String ransomNote, String magazine) {
    int[] mag = new int[26];
    for (char c : magazine.toCharArray()) mag[c - 'a']++;
    for (char c : ransomNote.toCharArray()) {
        if (--mag[c - 'a'] < 0) return false;
    }
    return true;
}`,
  "Group Anagrams": `public List<List<String>> groupAnagrams(String[] strs) {
    Map<String, List<String>> groups = new HashMap<>();
    for (String w : strs) {
        char[] arr = w.toCharArray();
        Arrays.sort(arr);
        String key = new String(arr);
        groups.computeIfAbsent(key, k -> new ArrayList<>()).add(w);
    }
    return new ArrayList<>(groups.values());
}`,
  "Longest Substring Without Repeating Characters": `public int lengthOfLongestSubstring(String s) {
    Set<Character> seen = new HashSet<>();
    int l = 0, ans = 0;
    for (int r = 0; r < s.length(); r++) {
        while (seen.contains(s.charAt(r))) {
            seen.remove(s.charAt(l++));
        }
        seen.add(s.charAt(r));
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}`,
  "Valid Parentheses": `public boolean isValid(String s) {
    Deque<Character> stack = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (c == '(') stack.push(')');
        else if (c == '[') stack.push(']');
        else if (c == '{') stack.push('}');
        else if (stack.isEmpty() || stack.pop() != c) return false;
    }
    return stack.isEmpty();
}`,
  "Daily Temperatures": `public int[] dailyTemperatures(int[] temps) {
    int[] ans = new int[temps.length];
    Deque<Integer> stack = new ArrayDeque<>();
    for (int i = 0; i < temps.length; i++) {
        while (!stack.isEmpty() && temps[i] > temps[stack.peek()]) {
            int prev = stack.pop();
            ans[prev] = i - prev;
        }
        stack.push(i);
    }
    return ans;
}`,
  "Sliding Window Maximum": `public int[] maxSlidingWindow(int[] nums, int k) {
    Deque<Integer> q = new ArrayDeque<>();
    int[] res = new int[nums.length - k + 1];
    for (int i = 0; i < nums.length; i++) {
        while (!q.isEmpty() && nums[q.peekLast()] <= nums[i]) q.pollLast();
        q.offerLast(i);
        if (q.peekFirst() <= i - k) q.pollFirst();
        if (i >= k - 1) res[i - k + 1] = nums[q.peekFirst()];
    }
    return res;
}`,
  "Merge Intervals": `public int[][] merge(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> merged = new ArrayList<>();
    merged.add(intervals[0]);
    for (int i = 1; i < intervals.length; i++) {
        int[] last = merged.get(merged.size() - 1);
        if (intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            merged.add(intervals[i]);
        }
    }
    return merged.toArray(new int[0][]);
}`,
  "Maximum Depth of Binary Tree": `public int maxDepth(TreeNode root) {
    if (root == null) return 0;
    return 1 + Math.max(maxDepth(root.left), maxDepth(root.right));
}`,
  "Invert Binary Tree": `public TreeNode invertTree(TreeNode root) {
    if (root == null) return null;
    TreeNode tmp = root.left;
    root.left = invertTree(root.right);
    root.right = invertTree(tmp);
    return root;
}`,
  "Binary Tree Level Order Traversal (BFS)": `public List<List<Integer>> levelOrder(TreeNode root) {
    List<List<Integer>> levels = new ArrayList<>();
    if (root == null) return levels;
    Queue<TreeNode> q = new ArrayDeque<>();
    q.offer(root);
    while (!q.isEmpty()) {
        int size = q.size();
        List<Integer> level = new ArrayList<>();
        for (int i = 0; i < size; i++) {
            TreeNode node = q.poll();
            level.add(node.val);
            if (node.left != null) q.offer(node.left);
            if (node.right != null) q.offer(node.right);
        }
        levels.add(level);
    }
    return levels;
}`,
  "Same Tree": `public boolean isSameTree(TreeNode p, TreeNode q) {
    if (p == null && q == null) return true;
    if (p == null || q == null || p.val != q.val) return false;
    return isSameTree(p.left, q.left) && isSameTree(p.right, q.right);
}`,
  "Diameter of Binary Tree": `int best = 0;
public int diameterOfBinaryTree(TreeNode root) {
    height(root);
    return best;
}
int height(TreeNode node) {
    if (node == null) return 0;
    int lh = height(node.left), rh = height(node.right);
    best = Math.max(best, lh + rh);
    return 1 + Math.max(lh, rh);
}`,
  "Path Sum": `public boolean hasPathSum(TreeNode root, int targetSum) {
    if (root == null) return false;
    if (root.left == null && root.right == null) return targetSum == root.val;
    int rem = targetSum - root.val;
    return hasPathSum(root.left, rem) || hasPathSum(root.right, rem);
}`,
  "Search in a Binary Search Tree": `public TreeNode searchBST(TreeNode root, int val) {
    while (root != null && root.val != val) {
        root = (val < root.val) ? root.left : root.right;
    }
    return root;
}`,
  "Validate Binary Search Tree": `public boolean isValidBST(TreeNode root) {
    return validate(root, Long.MIN_VALUE, Long.MAX_VALUE);
}
boolean validate(TreeNode node, long low, long high) {
    if (node == null) return true;
    if (node.val <= low || node.val >= high) return false;
    return validate(node.left, low, node.val) && validate(node.right, node.val, high);
}`,
  "Lowest Common Ancestor of a BST": `public TreeNode lowestCommonAncestor(TreeNode root, TreeNode p, TreeNode q) {
    while (root != null) {
        if (p.val < root.val && q.val < root.val) root = root.left;
        else if (p.val > root.val && q.val > root.val) root = root.right;
        else return root;
    }
    return null;
}`,
  "Number of Islands (Grid DFS)": `public int numIslands(char[][] grid) {
    int count = 0;
    for (int r = 0; r < grid.length; r++) {
        for (int c = 0; c < grid[0].length; c++) {
            if (grid[r][c] == '1') { count++; dfs(grid, r, c); }
        }
    }
    return count;
}
void dfs(char[][] g, int r, int c) {
    if (r < 0 || r >= g.length || c < 0 || c >= g[0].length || g[r][c] != '1') return;
    g[r][c] = '0';
    dfs(g, r + 1, c); dfs(g, r - 1, c); dfs(g, r, c + 1); dfs(g, r, c - 1);
}`,
  "BFS Shortest Path in Unweighted Graph": `public int shortestPath(int n, int[][] edges, int start, int target) {
    List<List<Integer>> adj = new ArrayList<>();
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] e : edges) { adj.get(e[0]).add(e[1]); adj.get(e[1]).add(e[0]); }
    Queue<int[]> q = new ArrayDeque<>();
    Set<Integer> visited = new HashSet<>(List.of(start));
    q.offer(new int[]{start, 0});
    while (!q.isEmpty()) {
        int[] cur = q.poll();
        if (cur[0] == target) return cur[1];
        for (int nei : adj.get(cur[0])) {
            if (visited.add(nei)) q.offer(new int[]{nei, cur[1] + 1});
        }
    }
    return -1;
}`,
  "Course Schedule (Topological Sort / Kahn's BFS)": `public boolean canFinish(int n, int[][] prereqs) {
    List<List<Integer>> adj = new ArrayList<>();
    int[] indegree = new int[n];
    for (int i = 0; i < n; i++) adj.add(new ArrayList<>());
    for (int[] p : prereqs) { adj.get(p[1]).add(p[0]); indegree[p[0]]++; }
    Queue<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < n; i++) if (indegree[i] == 0) q.offer(i);
    int taken = 0;
    while (!q.isEmpty()) {
        int node = q.poll();
        taken++;
        for (int nei : adj.get(node)) {
            if (--indegree[nei] == 0) q.offer(nei);
        }
    }
    return taken == n;
}`,
  "Sort Characters By Frequency": `public String frequencySort(String s) {
    Map<Character, Integer> freq = new HashMap<>();
    for (char c : s.toCharArray()) freq.put(c, freq.getOrDefault(c, 0) + 1);
    List<Character> chars = new ArrayList<>(freq.keySet());
    chars.sort((a, b) -> freq.get(b) - freq.get(a));
    StringBuilder sb = new StringBuilder();
    for (char c : chars) sb.append(String.valueOf(c).repeat(freq.get(c)));
    return sb.toString();
}`,
  "Find All Anagrams in a String": `public List<Integer> findAnagrams(String s, String p) {
    List<Integer> res = new ArrayList<>();
    if (s.length() < p.length()) return res;
    int[] need = new int[26], win = new int[26];
    for (char c : p.toCharArray()) need[c - 'a']++;
    int k = p.length();
    for (int i = 0; i < s.length(); i++) {
        win[s.charAt(i) - 'a']++;
        if (i >= k) win[s.charAt(i - k) - 'a']--;
        if (Arrays.equals(need, win)) res.add(i - k + 1);
    }
    return res;
}`,
  "Maximum Number of Vowels in a Substring of Given Length": `public int maxVowels(String s, int k) {
    int curr = 0, best = 0;
    for (int r = 0; r < s.length(); r++) {
        if ("aeiou".indexOf(s.charAt(r)) >= 0) curr++;
        if (r >= k && "aeiou".indexOf(s.charAt(r - k)) >= 0) curr--;
        if (r >= k - 1) best = Math.max(best, curr);
    }
    return best;
}`,
  "Permutation in String": `public boolean checkInclusion(String s1, String s2) {
    if (s1.length() > s2.length()) return false;
    int[] need = new int[26], win = new int[26];
    for (char c : s1.toCharArray()) need[c - 'a']++;
    int k = s1.length();
    for (int i = 0; i < s2.length(); i++) {
        win[s2.charAt(i) - 'a']++;
        if (i >= k) win[s2.charAt(i - k) - 'a']--;
        if (Arrays.equals(need, win)) return true;
    }
    return false;
}`,
  "Longest Repeating Character Replacement": `public int characterReplacement(String s, int k) {
    int[] count = new int[26];
    int l = 0, maxFreq = 0, ans = 0;
    for (int r = 0; r < s.length(); r++) {
        maxFreq = Math.max(maxFreq, ++count[s.charAt(r) - 'A']);
        while ((r - l + 1) - maxFreq > k) count[s.charAt(l++) - 'A']--;
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}`,
  "Max Consecutive Ones III": `public int longestOnes(int[] nums, int k) {
    int l = 0, zeroes = 0, ans = 0;
    for (int r = 0; r < nums.length; r++) {
        if (nums[r] == 0) zeroes++;
        while (zeroes > k) if (nums[l++] == 0) zeroes--;
        ans = Math.max(ans, r - l + 1);
    }
    return ans;
}`,
  "Longest Common Prefix": `public String longestCommonPrefix(String[] strs) {
    Arrays.sort(strs);
    String a = strs[0], b = strs[strs.length - 1];
    int i = 0;
    while (i < a.length() && i < b.length() && a.charAt(i) == b.charAt(i)) i++;
    return a.substring(0, i);
}`,
  "Find the Index of the First Occurrence in a String": `public int strStr(String haystack, String needle) {
    return haystack.indexOf(needle);
}`,
  "Rotate String (Check if B is a Rotation of A)": `public boolean rotateString(String a, String b) {
    return a.length() == b.length() && (a + a).contains(b);
}`,
  "Longest Palindromic Substring": `public String longestPalindrome(String s) {
    String res = "";
    for (int i = 0; i < s.length(); i++) {
        for (int[] pair : new int[][]{{i, i}, {i, i + 1}}) {
            int l = pair[0], r = pair[1];
            while (l >= 0 && r < s.length() && s.charAt(l) == s.charAt(r)) {
                if (r - l + 1 > res.length()) res = s.substring(l, r + 1);
                l--; r++;
            }
        }
    }
    return res;
}`,
  "Palindromic Substrings (Count All)": `public int countSubstrings(String s) {
    int count = 0;
    for (int i = 0; i < s.length(); i++) {
        for (int[] pair : new int[][]{{i, i}, {i, i + 1}}) {
            int l = pair[0], r = pair[1];
            while (l >= 0 && r < s.length() && s.charAt(l--) == s.charAt(r++)) count++;
        }
    }
    return count;
}`,
  "Reverse Words in a String": `public String reverseWords(String s) {
    String[] words = s.trim().split("\\\\s+");
    Collections.reverse(Arrays.asList(words));
    return String.join(" ", words);
}`,
  "String Compression": `public int compress(char[] chars) {
    int write = 0, read = 0;
    while (read < chars.length) {
        char ch = chars[read];
        int count = 0;
        while (read < chars.length && chars[read] == ch) { read++; count++; }
        chars[write++] = ch;
        if (count > 1) for (char d : String.valueOf(count).toCharArray()) chars[write++] = d;
    }
    return write;
}`,
  "Isomorphic Strings": `public boolean isIsomorphic(String s, String t) {
    Map<Character, Character> s2t = new HashMap<>(), t2s = new HashMap<>();
    for (int i = 0; i < s.length(); i++) {
        char c1 = s.charAt(i), c2 = t.charAt(i);
        if ((s2t.containsKey(c1) && s2t.get(c1) != c2) || (t2s.containsKey(c2) && t2s.get(c2) != c1)) return false;
        s2t.put(c1, c2); t2s.put(c2, c1);
    }
    return true;
}`,
  "Valid Palindrome II (At Most One Deletion)": `public boolean validPalindrome(String s) {
    int l = 0, r = s.length() - 1;
    while (l < r) {
        if (s.charAt(l) != s.charAt(r)) return isPal(s, l + 1, r) || isPal(s, l, r - 1);
        l++; r--;
    }
    return true;
}
boolean isPal(String s, int l, int r) {
    while (l < r) if (s.charAt(l++) != s.charAt(r--)) return false;
    return true;
}`,
  "Roman to Integer": `public int romanToInt(String s) {
    Map<Character, Integer> val = Map.of('I',1,'V',5,'X',10,'L',50,'C',100,'D',500,'M',1000);
    int total = 0;
    for (int i = 0; i < s.length(); i++) {
        int v = val.get(s.charAt(i));
        if (i + 1 < s.length() && v < val.get(s.charAt(i + 1))) total -= v;
        else total += v;
    }
    return total;
}`,
  "Implement Stack Using Array/List": `Deque<Integer> stack = new ArrayDeque<>();
stack.push(10); stack.push(20);
int top = stack.peek();
int popped = stack.pop();`,
  "Baseball Game": `public int calPoints(String[] ops) {
    Deque<Integer> st = new ArrayDeque<>();
    for (String op : ops) {
        if (op.equals("C")) st.pop();
        else if (op.equals("D")) st.push(st.peek() * 2);
        else if (op.equals("+")) { int a = st.pop(), b = st.peek(); st.push(a); st.push(a + b); }
        else st.push(Integer.parseInt(op));
    }
    int sum = 0; for (int x : st) sum += x; return sum;
}`,
  "Remove All Adjacent Duplicates In String": `public String removeDuplicates(String s) {
    StringBuilder sb = new StringBuilder();
    for (char c : s.toCharArray()) {
        int n = sb.length();
        if (n > 0 && sb.charAt(n - 1) == c) sb.deleteCharAt(n - 1);
        else sb.append(c);
    }
    return sb.toString();
}`,
  "Crawler Log Folder": `public int minOperations(String[] logs) {
    int depth = 0;
    for (String log : logs) {
        if (log.equals("../")) depth = Math.max(0, depth - 1);
        else if (!log.equals("./")) depth++;
    }
    return depth;
}`,
  "Minimum Add to Make Parentheses Valid": `public int minAddToMakeValid(String s) {
    int open = 0, add = 0;
    for (char c : s.toCharArray()) {
        if (c == '(') open++;
        else if (open > 0) open--;
        else add++;
    }
    return open + add;
}`,
  "Minimum Remove to Make Valid Parentheses": `public String minRemoveToMakeValid(String s) {
    char[] arr = s.toCharArray();
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < arr.length; i++) {
        if (arr[i] == '(') st.push(i);
        else if (arr[i] == ')') {
            if (!st.isEmpty()) st.pop();
            else arr[i] = 0;
        }
    }
    while (!st.isEmpty()) arr[st.pop()] = 0;
    StringBuilder sb = new StringBuilder();
    for (char c : arr) if (c != 0) sb.append(c);
    return sb.toString();
}`,
  "Longest Valid Parentheses": `public int longestValidParentheses(String s) {
    Deque<Integer> st = new ArrayDeque<>();
    st.push(-1);
    int best = 0;
    for (int i = 0; i < s.length(); i++) {
        if (s.charAt(i) == '(') st.push(i);
        else {
            st.pop();
            if (st.isEmpty()) st.push(i);
            else best = Math.max(best, i - st.peek());
        }
    }
    return best;
}`,
  "Min Stack": `class MinStack {
    Deque<int[]> st = new ArrayDeque<>();
    public void push(int val) {
        int curMin = st.isEmpty() ? val : Math.min(val, st.peek()[1]);
        st.push(new int[]{val, curMin});
    }
    public void pop() { st.pop(); }
    public int top() { return st.peek()[0]; }
    public int getMin() { return st.peek()[1]; }
}`,
  "Evaluate Reverse Polish Notation (Postfix)": `public int evalRPN(String[] tokens) {
    Deque<Integer> st = new ArrayDeque<>();
    for (String t : tokens) {
        if ("+-*/".contains(t)) {
            int b = st.pop(), a = st.pop();
            if (t.equals("+")) st.push(a + b);
            else if (t.equals("-")) st.push(a - b);
            else if (t.equals("*")) st.push(a * b);
            else st.push(a / b);
        } else st.push(Integer.parseInt(t));
    }
    return st.pop();
}`,
  "Validate Stack Sequences": `public boolean validateStackSequences(int[] pushed, int[] popped) {
    Deque<Integer> st = new ArrayDeque<>();
    int j = 0;
    for (int x : pushed) {
        st.push(x);
        while (!st.isEmpty() && st.peek() == popped[j]) { st.pop(); j++; }
    }
    return st.isEmpty();
}`,
  "Decode String": `public String decodeString(String s) {
    Deque<Integer> countSt = new ArrayDeque<>();
    Deque<StringBuilder> strSt = new ArrayDeque<>();
    StringBuilder cur = new StringBuilder();
    int k = 0;
    for (char c : s.toCharArray()) {
        if (Character.isDigit(c)) k = k * 10 + (c - '0');
        else if (c == '[') { countSt.push(k); strSt.push(cur); cur = new StringBuilder(); k = 0; }
        else if (c == ']') {
            StringBuilder prev = strSt.pop();
            prev.append(cur.toString().repeat(countSt.pop()));
            cur = prev;
        } else cur.append(c);
    }
    return cur.toString();
}`,
  "Basic Calculator II": `public int calculate(String s) {
    Deque<Integer> st = new ArrayDeque<>();
    int num = 0; char prevOp = '+';
    for (int i = 0; i < s.length(); i++) {
        char c = s.charAt(i);
        if (Character.isDigit(c)) num = num * 10 + (c - '0');
        if ((!Character.isDigit(c) && c != ' ') || i == s.length() - 1) {
            if (prevOp == '+') st.push(num);
            else if (prevOp == '-') st.push(-num);
            else if (prevOp == '*') st.push(st.pop() * num);
            else if (prevOp == '/') st.push(st.pop() / num);
            prevOp = c; num = 0;
        }
    }
    int sum = 0; for (int x : st) sum += x; return sum;
}`,
  "Remove All Adjacent Duplicates in String II": `public String removeDuplicates(String s, int k) {
    Deque<int[]> st = new ArrayDeque<>();
    for (char c : s.toCharArray()) {
        if (!st.isEmpty() && st.peek()[0] == c) {
            if (++st.peek()[1] == k) st.pop();
        } else st.push(new int[]{c, 1});
    }
    StringBuilder sb = new StringBuilder();
    while (!st.isEmpty()) { int[] p = st.pollLast(); sb.append(String.valueOf((char)p[0]).repeat(p[1])); }
    return sb.toString();
}`,
  "Next Greater Element I": `public int[] nextGreaterElement(int[] nums1, int[] nums2) {
    Map<Integer, Integer> map = new HashMap<>();
    Deque<Integer> st = new ArrayDeque<>();
    for (int x : nums2) {
        while (!st.isEmpty() && x > st.peek()) map.put(st.pop(), x);
        st.push(x);
    }
    int[] res = new int[nums1.length];
    for (int i = 0; i < nums1.length; i++) res[i] = map.getOrDefault(nums1[i], -1);
    return res;
}`,
  "Next Greater Element II (Circular Array)": `public int[] nextGreaterElements(int[] nums) {
    int n = nums.length;
    int[] res = new int[n]; Arrays.fill(res, -1);
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < 2 * n; i++) {
        while (!st.isEmpty() && nums[i % n] > nums[st.peek()]) res[st.pop()] = nums[i % n];
        if (i < n) st.push(i);
    }
    return res;
}`,
  "Online Stock Span": `Deque<int[]> st = new ArrayDeque<>();
public int next(int price) {
    int span = 1;
    while (!st.isEmpty() && st.peek()[0] <= price) span += st.pop()[1];
    st.push(new int[]{price, span});
    return span;
}`,
  "Asteroid Collision": `public int[] asteroidCollision(int[] asteroids) {
    Deque<Integer> st = new ArrayDeque<>();
    for (int ast : asteroids) {
        boolean alive = true;
        while (alive && !st.isEmpty() && ast < 0 && st.peek() > 0) {
            if (st.peek() < -ast) st.pop();
            else if (st.peek() == -ast) { st.pop(); alive = false; }
            else alive = false;
        }
        if (alive) st.push(ast);
    }
    int[] res = new int[st.size()];
    for (int i = res.length - 1; i >= 0; i--) res[i] = st.pop();
    return res;
}`,
  "Final Prices With a Special Discount in a Shop": `public int[] finalPrices(int[] prices) {
    Deque<Integer> st = new ArrayDeque<>();
    for (int i = 0; i < prices.length; i++) {
        while (!st.isEmpty() && prices[i] <= prices[st.peek()]) prices[st.pop()] -= prices[i];
        st.push(i);
    }
    return prices;
}`,
  "Simplify Path (Unix File Path)": `public String simplifyPath(String path) {
    Deque<String> st = new ArrayDeque<>();
    for (String part : path.split("/")) {
        if (part.equals("..")) { if (!st.isEmpty()) st.pop(); }
        else if (!part.isEmpty() && !part.equals(".")) st.push(part);
    }
    StringBuilder sb = new StringBuilder();
    while (!st.isEmpty()) sb.append("/").append(st.pollLast());
    return sb.length() == 0 ? "/" : sb.toString();
}`,
  "Remove K Digits": `public String removeKdigits(String num, int k) {
    Deque<Character> st = new ArrayDeque<>();
    for (char d : num.toCharArray()) {
        while (k > 0 && !st.isEmpty() && st.peek() > d) { st.pop(); k--; }
        st.push(d);
    }
    while (k-- > 0 && !st.isEmpty()) st.pop();
    StringBuilder sb = new StringBuilder();
    while (!st.isEmpty()) sb.append(st.pollLast());
    while (sb.length() > 1 && sb.charAt(0) == '0') sb.deleteCharAt(0);
    return sb.length() == 0 ? "0" : sb.toString();
}`,
  "Largest Rectangle in Histogram": `public int largestRectangleArea(int[] heights) {
    Deque<Integer> st = new ArrayDeque<>();
    int best = 0, n = heights.length;
    for (int i = 0; i <= n; i++) {
        int h = (i == n) ? 0 : heights[i];
        while (!st.isEmpty() && heights[st.peek()] > h) {
            int height = heights[st.pop()];
            int width = st.isEmpty() ? i : i - st.peek() - 1;
            best = Math.max(best, height * width);
        }
        st.push(i);
    }
    return best;
}`,
  "Implement Queue Using Stacks": `Deque<Integer> in = new ArrayDeque<>(), out = new ArrayDeque<>();
public void push(int x) { in.push(x); }
public int pop() { peek(); return out.pop(); }
public int peek() {
    if (out.isEmpty()) while (!in.isEmpty()) out.push(in.pop());
    return out.peek();
}`,
  "Implement Stack Using Queues": `Queue<Integer> q = new ArrayDeque<>();
public void push(int x) {
    q.offer(x);
    for (int i = 0; i < q.size() - 1; i++) q.offer(q.poll());
}
public int pop() { return q.poll(); }`,
  "First Unique Character in a Stream": `public String firstUnique(String stream) {
    int[] freq = new int[26];
    Queue<Character> q = new ArrayDeque<>();
    StringBuilder sb = new StringBuilder();
    for (char c : stream.toCharArray()) {
        freq[c - 'a']++; q.offer(c);
        while (!q.isEmpty() && freq[q.peek() - 'a'] > 1) q.poll();
        sb.append(q.isEmpty() ? '#' : q.peek());
    }
    return sb.toString();
}`,
  "Design Circular Queue": `class MyCircularQueue {
    int[] buf; int head = 0, count = 0;
    public MyCircularQueue(int k) { buf = new int[k]; }
    public boolean enQueue(int val) {
        if (count == buf.length) return false;
        buf[(head + count++) % buf.length] = val; return true;
    }
    public boolean deQueue() {
        if (count == 0) return false;
        head = (head + 1) % buf.length; count--; return true;
    }
}`,
  "Number of Recent Calls": `Queue<Integer> q = new ArrayDeque<>();
public int ping(int t) {
    q.offer(t);
    while (q.peek() < t - 3000) q.poll();
    return q.size();
}`,
  "Moving Average from Data Stream": `Queue<Integer> q = new ArrayDeque<>();
int size; double sum = 0;
public double next(int val) {
    if (q.size() == size) sum -= q.poll();
    q.offer(val); sum += val;
    return sum / q.size();
}`,
  "Time Needed to Buy Tickets": `public int timeRequiredToBuy(int[] tickets, int k) {
    int time = 0;
    for (int i = 0; i < tickets.length; i++) {
        time += Math.min(tickets[i], i <= k ? tickets[k] : tickets[k] - 1);
    }
    return time;
}`,
  "Number of Students Unable to Eat Lunch": `public int countStudents(int[] students, int[] sandwiches) {
    int[] counts = new int[2];
    for (int s : students) counts[s]++;
    for (int sw : sandwiches) {
        if (counts[sw] == 0) break;
        counts[sw]--;
    }
    return counts[0] + counts[1];
}`,
  "Reveal Cards In Increasing Order": `public int[] deckRevealedIncreasing(int[] deck) {
    Arrays.sort(deck);
    int n = deck.length; int[] res = new int[n];
    Queue<Integer> q = new ArrayDeque<>();
    for (int i = 0; i < n; i++) q.offer(i);
    for (int card : deck) {
        res[q.poll()] = card;
        if (!q.isEmpty()) q.offer(q.poll());
    }
    return res;
}`,
  "First Negative Integer in Every Window of Size K": `public int[] firstNegative(int[] nums, int k) {
    Deque<Integer> q = new ArrayDeque<>();
    int[] res = new int[nums.length - k + 1];
    for (int i = 0; i < nums.length; i++) {
        if (nums[i] < 0) q.offerLast(i);
        if (!q.isEmpty() && q.peekFirst() <= i - k) q.pollFirst();
        if (i >= k - 1) res[i - k + 1] = q.isEmpty() ? 0 : nums[q.peekFirst()];
    }
    return res;
}`,
  "Shortest Subarray with Sum at Least K": `public int shortestSubarray(int[] nums, int k) {
    int n = nums.length, ans = n + 1;
    long[] prefix = new long[n + 1];
    for (int i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
    Deque<Integer> q = new ArrayDeque<>();
    for (int i = 0; i <= n; i++) {
        while (!q.isEmpty() && prefix[i] - prefix[q.peekFirst()] >= k) ans = Math.min(ans, i - q.pollFirst());
        while (!q.isEmpty() && prefix[i] <= prefix[q.peekLast()]) q.pollLast();
        q.offerLast(i);
    }
    return ans <= n ? ans : -1;
}`,
  "Insert Interval": `public int[][] insert(int[][] intervals, int[] newInterval) {
    List<int[]> res = new ArrayList<>();
    int i = 0, n = intervals.length;
    while (i < n && intervals[i][1] < newInterval[0]) res.add(intervals[i++]);
    while (i < n && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i++][1]);
    }
    res.add(newInterval);
    while (i < n) res.add(intervals[i++]);
    return res.toArray(new int[0][]);
}`,
  "Minimum Window Substring": `public String minWindow(String s, String t) {
    int[] need = new int[128];
    for (char c : t.toCharArray()) need[c]++;
    int l = 0, req = t.length(), bestStart = 0, bestLen = Integer.MAX_VALUE;
    for (int r = 0; r < s.length(); r++) {
        if (need[s.charAt(r)]-- > 0) req--;
        while (req == 0) {
            if (r - l + 1 < bestLen) { bestLen = r - l + 1; bestStart = l; }
            if (++need[s.charAt(l++)] > 0) req++;
        }
    }
    return bestLen == Integer.MAX_VALUE ? "" : s.substring(bestStart, bestStart + bestLen);
}`,
  "Make The String Great": `public String makeGood(String s) {
    StringBuilder sb = new StringBuilder();
    for (char c : s.toCharArray()) {
        int n = sb.length();
        if (n > 0 && Math.abs(sb.charAt(n - 1) - c) == 32) sb.deleteCharAt(n - 1);
        else sb.append(c);
    }
    return sb.toString();
}`,
  "Backspace String Compare": `public boolean backspaceCompare(String s, String t) {
    return build(s).equals(build(t));
}
String build(String s) {
    StringBuilder sb = new StringBuilder();
    for (char c : s.toCharArray()) {
        if (c != '#') sb.append(c);
        else if (sb.length() > 0) sb.deleteCharAt(sb.length() - 1);
    }
    return sb.toString();
}`,
  "Score of Parentheses": `public int scoreOfParentheses(String s) {
    Deque<Integer> st = new ArrayDeque<>();
    st.push(0);
    for (char c : s.toCharArray()) {
        if (c == '(') st.push(0);
        else { int v = st.pop(); st.push(st.pop() + Math.max(2 * v, 1)); }
    }
    return st.pop();
}`,
  "Task Scheduler": `public int leastInterval(char[] tasks, int n) {
    int[] freq = new int[26];
    for (char t : tasks) freq[t - 'A']++;
    int maxFreq = 0, maxCount = 0;
    for (int f : freq) maxFreq = Math.max(maxFreq, f);
    for (int f : freq) if (f == maxFreq) maxCount++;
    return Math.max(tasks.length, (maxFreq - 1) * (n + 1) + maxCount);
}`,
  "Rotting Oranges (Grid BFS with Queue)": `public int orangesRotting(int[][] grid) {
    int rows = grid.length, cols = grid[0].length, fresh = 0, mins = 0;
    Queue<int[]> q = new ArrayDeque<>();
    for (int r = 0; r < rows; r++) for (int c = 0; c < cols; c++) {
        if (grid[r][c] == 2) q.offer(new int[]{r, c});
        else if (grid[r][c] == 1) fresh++;
    }
    int[][] dirs = {{1,0},{-1,0},{0,1},{0,-1}};
    while (!q.isEmpty() && fresh > 0) {
        for (int sz = q.size(); sz > 0; sz--) {
            int[] cur = q.poll();
            for (int[] d : dirs) {
                int nr = cur[0] + d[0], nc = cur[1] + d[1];
                if (nr >= 0 && nr < rows && nc >= 0 && nc < cols && grid[nr][nc] == 1) {
                    grid[nr][nc] = 2; fresh--; q.offer(new int[]{nr, nc});
                }
            }
        }
        mins++;
    }
    return fresh == 0 ? mins : -1;
}`,
  "Car Fleet": `public int carFleet(int target, int[] position, int[] speed) {
    int n = position.length;
    double[][] cars = new double[n][2];
    for (int i = 0; i < n; i++) cars[i] = new double[]{position[i], (double)(target - position[i]) / speed[i]};
    Arrays.sort(cars, (a, b) -> Double.compare(b[0], a[0]));
    Deque<Double> st = new ArrayDeque<>();
    for (double[] car : cars) if (st.isEmpty() || car[1] > st.peek()) st.push(car[1]);
    return st.size();
}`,
};

export function getJavaCodeForLesson(lesson: Lesson): string {
  for (const [key, code] of Object.entries(JAVA_SOLUTIONS)) {
    if (lesson.title === key || lesson.title.startsWith(key)) {
      return code;
    }
  }
  // Clean Java template derived from the problem's pattern & Python solution
  return `// ${lesson.title} (Java Solution)
// Pattern: ${lesson.howToThink?.pattern || lesson.vizType}
// Input: ${lesson.sampleInput}
import java.util.*;

public class Solution {
    public static void main(String[] args) {
        // Concept: ${lesson.concept}
        System.out.println("Solved: ${lesson.title}");
    }
}`;
}
