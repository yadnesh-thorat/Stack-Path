export interface RealTestCase {
  id: number;
  label: string;
  call: string;
  expected: string;
}

export const REAL_TEST_CASES: Record<string, RealTestCase[]> = {
  "1": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "largest_element([3, 7, 2, 9, 4])",
      "expected": "9"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "largest_element([1])",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "largest_element([-5, -2, -9, -1])",
      "expected": "-1"
    }
  ],
  "2": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "second_largest([12, 35, 1, 10, 34, 1])",
      "expected": "34"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "second_largest([5, 5, 5])",
      "expected": "-inf"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "second_largest([-10, -2, -30, -1])",
      "expected": "-2"
    }
  ],
  "3": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "check_sorted_rotated([3, 4, 5, 1, 2])",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "check_sorted_rotated([2, 1, 3, 4])",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "check_sorted_rotated([1, 2, 3])",
      "expected": "True"
    }
  ],
  "4": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "sum_and_avg([4, 8, 15, 16, 23])",
      "expected": "(66, 13.2)"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "sum_and_avg([])",
      "expected": "(0, 0)"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "sum_and_avg([10, 20, 30])",
      "expected": "(60, 20.0)"
    }
  ],
  "5": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "reverse_array([1, 2, 3, 4, 5])",
      "expected": "[5, 4, 3, 2, 1]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "reverse_array([1])",
      "expected": "[1]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "reverse_array([10, 20, 30, 40])",
      "expected": "[40, 30, 20, 10]"
    }
  ],
  "6": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "two_sum_sorted([2, 7, 11, 15], 9)",
      "expected": "[1, 2]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "two_sum_sorted([2, 3, 4], 6)",
      "expected": "[1, 3]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "two_sum_sorted([-1, 0], -1)",
      "expected": "[1, 2]"
    }
  ],
  "7": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "max_area([1, 8, 6, 2, 5, 4, 8, 3, 7])",
      "expected": "49"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "max_area([1, 1])",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "max_area([4, 3, 2, 1, 4])",
      "expected": "16"
    }
  ],
  "8": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "sorted_squares([-4, -1, 0, 3, 10])",
      "expected": "[0, 1, 9, 16, 100]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "sorted_squares([-7, -3, 2, 3, 11])",
      "expected": "[4, 9, 9, 49, 121]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "sorted_squares([0, 2, 5])",
      "expected": "[0, 4, 25]"
    }
  ],
  "9": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "remove_duplicates([1, 1, 2, 2, 3])",
      "expected": "3"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "remove_duplicates([1, 1, 1])",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "remove_duplicates([0, 0, 1, 1, 1, 2, 2, 3, 3, 4])",
      "expected": "5"
    }
  ],
  "10": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "move_zeroes([0, 1, 0, 3, 12])",
      "expected": "[1, 3, 12, 0, 0]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "move_zeroes([0])",
      "expected": "[0]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "move_zeroes([4, 2, 4, 0, 0, 3, 0, 5])",
      "expected": "[4, 2, 4, 3, 5, 0, 0, 0]"
    }
  ],
  "11": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "remove_element([3, 2, 2, 3], 3)",
      "expected": "2"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "remove_element([0, 1, 2, 2, 3, 0, 4, 2], 2)",
      "expected": "5"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "remove_element([1], 1)",
      "expected": "0"
    }
  ],
  "12": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "sort_colors([2, 0, 2, 1, 1, 0])",
      "expected": "[0, 0, 1, 1, 2, 2]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "sort_colors([2, 0, 1])",
      "expected": "[0, 1, 2]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "sort_colors([0])",
      "expected": "[0]"
    }
  ],
  "13": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "two_sum([2, 7, 11, 15], 9)",
      "expected": "[0, 1]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "two_sum([3, 2, 4], 6)",
      "expected": "[1, 2]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "two_sum([3, 3], 6)",
      "expected": "[0, 1]"
    }
  ],
  "14": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "contains_duplicate([1, 2, 3, 1])",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "contains_duplicate([1, 2, 3, 4])",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "contains_duplicate([1, 1, 1, 3, 3, 4, 3, 2, 4, 2])",
      "expected": "True"
    }
  ],
  "15": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "intersection([1, 2, 2, 1], [2, 2])",
      "expected": "[2]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "intersection([4, 9, 5], [9, 4, 9, 8, 4])",
      "expected": "[9, 4]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "intersection([1, 2], [3, 4])",
      "expected": "[]"
    }
  ],
  "16": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "majority_element([2, 2, 1, 1, 1, 2, 2])",
      "expected": "2"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "majority_element([3, 2, 3])",
      "expected": "3"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "majority_element([1])",
      "expected": "1"
    }
  ],
  "17": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "running_sum([1, 2, 3, 4])",
      "expected": "[1, 3, 6, 10]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "running_sum([1, 1, 1, 1, 1])",
      "expected": "[1, 2, 3, 4, 5]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "running_sum([3, 1, 2, 10, 1])",
      "expected": "[3, 4, 6, 16, 17]"
    }
  ],
  "18": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "pivot_index([1, 7, 3, 6, 5, 6])",
      "expected": "3"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "pivot_index([1, 2, 3])",
      "expected": "-1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "pivot_index([2, 1, -1])",
      "expected": "0"
    }
  ],
  "19": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "range_sum([-2, 0, 3, -5, 2, -1], 0, 2)",
      "expected": "1"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "range_sum([-2, 0, 3, -5, 2, -1], 2, 5)",
      "expected": "-1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "range_sum([-2, 0, 3, -5, 2, -1], 0, 5)",
      "expected": "-3"
    }
  ],
  "20": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "subarray_sum([1, 2, 3], 3)",
      "expected": "2"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "subarray_sum([1, 1, 1], 2)",
      "expected": "2"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "subarray_sum([1, -1, 0], 0)",
      "expected": "3"
    }
  ],
  "21": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "max_subarray([-2, 1, -3, 4, -1, 2, 1, -5, 4])",
      "expected": "6"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "max_subarray([1])",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "max_subarray([5, 4, -1, 7, 8])",
      "expected": "23"
    }
  ],
  "22": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "rotate_array([1, 2, 3, 4, 5, 6, 7], 3)",
      "expected": "[5, 6, 7, 1, 2, 3, 4]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "rotate_array([-1, -100, 3, 99], 2)",
      "expected": "[3, 99, -1, -100]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "rotate_array([1, 2], 3)",
      "expected": "[2, 1]"
    }
  ],
  "23": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "max_profit([7, 1, 5, 3, 6, 4])",
      "expected": "5"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "max_profit([7, 6, 4, 3, 1])",
      "expected": "0"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "max_profit([2, 4, 1])",
      "expected": "2"
    }
  ],
  "24": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "missing_number([3, 0, 1])",
      "expected": "2"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "missing_number([0, 1])",
      "expected": "2"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "missing_number([9, 6, 4, 2, 3, 5, 7, 0, 1])",
      "expected": "8"
    }
  ],
  "25": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "merge([1, 2, 3, 0, 0, 0], 3, [2, 5, 6], 3)",
      "expected": "[1, 2, 2, 3, 5, 6]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "merge([1], 1, [], 0)",
      "expected": "[1]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "merge([0], 0, [1], 1)",
      "expected": "[1]"
    }
  ],
  "26": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "product_except_self([1, 2, 3, 4])",
      "expected": "[24, 12, 8, 6]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "product_except_self([-1, 1, 0, -3, 3])",
      "expected": "[0, 0, 9, 0, 0]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "product_except_self([2, 3, 4, 5])",
      "expected": "[60, 40, 30, 24]"
    }
  ],
  "27": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "three_sum([-1, 0, 1, 2, -1, -4])",
      "expected": "[[-1, -1, 2], [-1, 0, 1]]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "three_sum([0, 1, 1])",
      "expected": "[]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "three_sum([0, 0, 0])",
      "expected": "[[0, 0, 0]]"
    }
  ],
  "28": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "reverse_string(['h', 'e', 'l', 'l', 'o'])",
      "expected": "['o', 'l', 'l', 'e', 'h']"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "reverse_string(['H', 'a', 'n', 'n', 'a', 'h'])",
      "expected": "['h', 'a', 'n', 'n', 'a', 'H']"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "reverse_string(['a'])",
      "expected": "['a']"
    }
  ],
  "29": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "is_palindrome(\"A man, a plan, a canal: Panama\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "is_palindrome(\"race a car\")",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "is_palindrome(\" \")",
      "expected": "True"
    }
  ],
  "30": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "first_uniq_char(\"leetcode\")",
      "expected": "0"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "first_uniq_char(\"loveleetcode\")",
      "expected": "2"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "first_uniq_char(\"aabb\")",
      "expected": "-1"
    }
  ],
  "31": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "length_of_last_word(\"Hello World  \")",
      "expected": "5"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "length_of_last_word(\"   fly me   to   the moon  \")",
      "expected": "4"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "length_of_last_word(\"luffy is still joyboy\")",
      "expected": "6"
    }
  ],
  "32": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "is_anagram(\"anagram\", \"nagaram\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "is_anagram(\"rat\", \"car\")",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "is_anagram(\"listen\", \"silent\")",
      "expected": "True"
    }
  ],
  "33": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "can_construct(\"aa\", \"aab\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "can_construct(\"a\", \"b\")",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "can_construct(\"aa\", \"ab\")",
      "expected": "False"
    }
  ],
  "34": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "group_anagrams([\"eat\", \"tea\", \"tan\", \"ate\", \"nat\", \"bat\"])",
      "expected": "[['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "group_anagrams([\"\"])",
      "expected": "[['']]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "group_anagrams([\"a\"])",
      "expected": "[['a']]"
    }
  ],
  "35": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "frequency_sort(\"tree\")",
      "expected": "eetr"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "frequency_sort(\"cccaaa\")",
      "expected": "cccaaa"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "frequency_sort(\"Aabb\")",
      "expected": "bbAa"
    }
  ],
  "36": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "find_anagrams(\"cbaebabacd\", \"abc\")",
      "expected": "[0, 6]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "find_anagrams(\"abab\", \"ab\")",
      "expected": "[0, 1, 2]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "find_anagrams(\"af\", \"be\")",
      "expected": "[]"
    }
  ],
  "37": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "max_vowels(\"abciiidef\", 3)",
      "expected": "3"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "max_vowels(\"aeiou\", 2)",
      "expected": "2"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "max_vowels(\"leetcode\", 3)",
      "expected": "2"
    }
  ],
  "38": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "check_inclusion(\"ab\", \"eidbaooo\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "check_inclusion(\"ab\", \"eidboaoo\")",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "check_inclusion(\"adc\", \"dcda\")",
      "expected": "True"
    }
  ],
  "39": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "length_of_longest_substring(\"abcabcbb\")",
      "expected": "3"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "length_of_longest_substring(\"bbbbb\")",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "length_of_longest_substring(\"pwwkew\")",
      "expected": "3"
    }
  ],
  "40": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "character_replacement(\"AABABBA\", 1)",
      "expected": "4"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "character_replacement(\"ABAB\", 2)",
      "expected": "4"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "character_replacement(\"AAAA\", 0)",
      "expected": "4"
    }
  ],
  "41": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "longest_ones([1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0], 2)",
      "expected": "6"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "longest_ones([0,0,1,1,0,0,1,1,1,0,1,1,0,0,0,1,1,1,1], 3)",
      "expected": "10"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "longest_ones([1,1,1], 0)",
      "expected": "3"
    }
  ],
  "42": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "longest_common_prefix([\"flower\", \"flow\", \"flight\"])",
      "expected": "fl"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "longest_common_prefix([\"dog\", \"racecar\", \"car\"])",
      "expected": ""
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "longest_common_prefix([\"interspecies\", \"interstellar\", \"interstate\"])",
      "expected": "inters"
    }
  ],
  "43": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "str_str(\"sadbutsad\", \"sad\")",
      "expected": "0"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "str_str(\"leetcode\", \"leeto\")",
      "expected": "-1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "str_str(\"hello\", \"ll\")",
      "expected": "2"
    }
  ],
  "44": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "rotate_string(\"abcde\", \"cdeab\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "rotate_string(\"abcde\", \"abced\")",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "rotate_string(\"aa\", \"aa\")",
      "expected": "True"
    }
  ],
  "45": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "longest_palindrome(\"babad\")",
      "expected": "bab"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "longest_palindrome(\"cbbd\")",
      "expected": "bb"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "longest_palindrome(\"a\")",
      "expected": "a"
    }
  ],
  "46": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "count_substrings(\"aaa\")",
      "expected": "6"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "count_substrings(\"abc\")",
      "expected": "3"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "count_substrings(\"aba\")",
      "expected": "4"
    }
  ],
  "47": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "reverse_words(\"  the sky   is blue  \")",
      "expected": "blue is sky the"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "reverse_words(\"hello world\")",
      "expected": "world hello"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "reverse_words(\"a good   example\")",
      "expected": "example good a"
    }
  ],
  "48": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "compress([\"a\", \"a\", \"b\", \"b\", \"c\", \"c\", \"c\"])",
      "expected": "6"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "compress([\"a\"])",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "compress([\"a\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\",\"b\"])",
      "expected": "4"
    }
  ],
  "49": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "is_isomorphic(\"egg\", \"add\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "is_isomorphic(\"foo\", \"bar\")",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "is_isomorphic(\"paper\", \"title\")",
      "expected": "True"
    }
  ],
  "50": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "valid_palindrome(\"abca\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "valid_palindrome(\"aba\")",
      "expected": "True"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "valid_palindrome(\"abc\")",
      "expected": "False"
    }
  ],
  "51": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "roman_to_int(\"MCMXCIV\")",
      "expected": "1994"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "roman_to_int(\"III\")",
      "expected": "3"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "roman_to_int(\"LVIII\")",
      "expected": "58"
    }
  ],
  "52": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "stack_demo()",
      "expected": "[10, 30]"
    }
  ],
  "53": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "cal_points([\"5\", \"2\", \"C\", \"D\", \"+\"])",
      "expected": "30"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "cal_points([\"5\",\"-2\",\"4\",\"C\",\"D\",\"9\",\"+\",\"+\"])",
      "expected": "27"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "cal_points([\"1\",\"C\"])",
      "expected": "0"
    }
  ],
  "54": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "remove_duplicates_str(\"abbaca\")",
      "expected": "ca"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "remove_duplicates_str(\"azxxzy\")",
      "expected": "ay"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "remove_duplicates_str(\"a\")",
      "expected": "a"
    }
  ],
  "55": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "min_operations([\"d1/\", \"d2/\", \"../\", \"d21/\", \"./\"])",
      "expected": "2"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "min_operations([\"d1/\",\"d2/\",\"./\",\"d3/\",\"../\",\"d31/\"])",
      "expected": "3"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "min_operations([\"d1/\",\"../\",\"../\",\"../\"])",
      "expected": "0"
    }
  ],
  "56": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "is_valid(\"({[]})\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "is_valid(\"()[]{}\")",
      "expected": "True"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "is_valid(\"(]\")",
      "expected": "False"
    }
  ],
  "57": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "min_add_to_make_valid(\"()))((\")",
      "expected": "4"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "min_add_to_make_valid(\"())\")",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "min_add_to_make_valid(\"(((\")",
      "expected": "3"
    }
  ],
  "58": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "min_remove_to_make_valid(\"lee(t(c)o)de)\")",
      "expected": "lee(t(c)o)de"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "min_remove_to_make_valid(\"a)b(c)d\")",
      "expected": "ab(c)d"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "min_remove_to_make_valid(\"))((\")",
      "expected": ""
    }
  ],
  "59": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "longest_valid_parentheses(\")()())\")",
      "expected": "4"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "longest_valid_parentheses(\"(()\")",
      "expected": "2"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "longest_valid_parentheses(\"\")",
      "expected": "0"
    }
  ],
  "60": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "min_stack_demo()",
      "expected": "(-3, -2)"
    }
  ],
  "61": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "eval_rpn([\"2\", \"1\", \"+\", \"3\", \"*\"])",
      "expected": "9"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "eval_rpn([\"4\",\"13\",\"5\",\"/\",\"+\"])",
      "expected": "6"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "eval_rpn([\"10\",\"6\",\"9\",\"3\",\"+\",\"-11\",\"*\",\"/\",\"*\",\"17\",\"+\",\"5\",\"+\"])",
      "expected": "22"
    }
  ],
  "62": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "validate_stack_sequences([1, 2, 3, 4, 5], [4, 5, 3, 2, 1])",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "validate_stack_sequences([1,2,3,4,5], [4,3,5,1,2])",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "validate_stack_sequences([1,0], [1,0])",
      "expected": "True"
    }
  ],
  "63": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "decode_string(\"3[a2[c]]\")",
      "expected": "accaccacc"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "decode_string(\"2[abc]3[cd]ef\")",
      "expected": "abcabccdcdcdef"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "decode_string(\"abc3[cd]xyz\")",
      "expected": "abccdcdcdxyz"
    }
  ],
  "64": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "calculate(\"3+2*2\")",
      "expected": "7"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "calculate(\" 3/2 \")",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "calculate(\" 3+5 / 2 \")",
      "expected": "5"
    }
  ],
  "65": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "remove_duplicates_k(\"deeedbbcccbdaa\", 3)",
      "expected": "aa"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "remove_duplicates_k(\"abcd\", 2)",
      "expected": "abcd"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "remove_duplicates_k(\"pbbcggttciiippooaais\", 2)",
      "expected": "ps"
    }
  ],
  "66": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "next_greater_element([4, 1, 2], [1, 3, 4, 2])",
      "expected": "[-1, 3, -1]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "next_greater_element([2,4], [1,2,3,4])",
      "expected": "[3, -1]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "next_greater_element([1], [1])",
      "expected": "[-1]"
    }
  ],
  "67": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "next_greater_element([4, 1, 2], [1, 3, 4, 2])",
      "expected": "[-1, 3, -1]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "next_greater_element([2,4], [1,2,3,4])",
      "expected": "[3, -1]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "next_greater_element([1], [1])",
      "expected": "[-1]"
    }
  ],
  "68": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "daily_temperatures([73, 74, 75, 71, 69, 72, 76, 73])",
      "expected": "[1, 1, 4, 2, 1, 1, 0, 0]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "daily_temperatures([30,40,50,60])",
      "expected": "[1, 1, 1, 0]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "daily_temperatures([30,60,90])",
      "expected": "[1, 1, 0]"
    }
  ],
  "69": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "stock_span([100, 80, 60, 70, 60, 75, 85])",
      "expected": "[1, 1, 1, 2, 1, 4, 6]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "stock_span([10, 20, 30])",
      "expected": "[1, 2, 3]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "stock_span([30, 20, 10])",
      "expected": "[1, 1, 1]"
    }
  ],
  "70": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "asteroid_collision([5, 10, -5])",
      "expected": "[5, 10]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "asteroid_collision([8, -8])",
      "expected": "[]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "asteroid_collision([10, 2, -5])",
      "expected": "[10]"
    }
  ],
  "71": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "final_prices([8, 4, 6, 2, 3])",
      "expected": "[4, 2, 4, 2, 3]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "final_prices([1, 2, 3, 4, 5])",
      "expected": "[1, 2, 3, 4, 5]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "final_prices([10, 1, 1, 6])",
      "expected": "[9, 0, 1, 6]"
    }
  ],
  "72": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "simplify_path(\"/home//foo/../bar/\")",
      "expected": "/home/bar"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "simplify_path(\"/../\")",
      "expected": "/"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "simplify_path(\"/home//foo/\")",
      "expected": "/home/foo"
    }
  ],
  "73": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "remove_k_digits(\"1432219\", 3)",
      "expected": "1219"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "remove_k_digits(\"10200\", 1)",
      "expected": "200"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "remove_k_digits(\"10\", 2)",
      "expected": "0"
    }
  ],
  "74": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "largest_rectangle([2, 1, 5, 6, 2, 3])",
      "expected": "10"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "largest_rectangle([2, 4])",
      "expected": "4"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "largest_rectangle([1, 1, 1])",
      "expected": "3"
    }
  ],
  "75": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "queue_using_stacks()",
      "expected": "1"
    }
  ],
  "76": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "stack_using_queue()",
      "expected": "3"
    }
  ],
  "77": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "first_unique_stream(\"aabc\")",
      "expected": "a#bb"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "first_unique_stream(\"zz\")",
      "expected": "z#"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "first_unique_stream(\"abc\")",
      "expected": "aaa"
    }
  ],
  "78": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "circular_queue_demo(3)",
      "expected": "[4, 2, 3]"
    }
  ],
  "79": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "recent_calls([1, 100, 3001, 3002])",
      "expected": "[1, 2, 3, 3]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "recent_calls([1, 2, 3000, 3001, 3002])",
      "expected": "[1, 2, 3, 4, 4]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "recent_calls([100])",
      "expected": "[1]"
    }
  ],
  "80": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "moving_average(3, [1, 10, 3, 5])",
      "expected": "[1.0, 5.5, 4.67, 6.0]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "moving_average(2, [5, 5, 5])",
      "expected": "[5.0, 5.0, 5.0]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "moving_average(1, [4, 8])",
      "expected": "[4.0, 8.0]"
    }
  ],
  "81": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "time_required_to_buy([2, 3, 2], 2)",
      "expected": "6"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "time_required_to_buy([5,1,1,1], 0)",
      "expected": "8"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "time_required_to_buy([1], 0)",
      "expected": "1"
    }
  ],
  "82": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "count_students([1, 1, 0, 0], [0, 1, 0, 1])",
      "expected": "0"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "count_students([1,1,1,0,0,1], [1,0,0,0,1,1])",
      "expected": "3"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "count_students([0,0], [0,0])",
      "expected": "0"
    }
  ],
  "83": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "deck_revealed_increasing([17, 13, 11, 2, 3, 5, 7])",
      "expected": "[2, 13, 3, 11, 5, 17, 7]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "deck_revealed_increasing([1, 1000])",
      "expected": "[1, 1000]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "deck_revealed_increasing([1, 2, 3, 4])",
      "expected": "[1, 3, 2, 4]"
    }
  ],
  "84": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "max_sliding_window([1, 3, -1, -3, 5, 3, 6, 7], 3)",
      "expected": "[3, 3, 5, 5, 6, 7]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "max_sliding_window([1], 1)",
      "expected": "[1]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "max_sliding_window([9, 11], 2)",
      "expected": "[11]"
    }
  ],
  "85": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "first_negative([12, -1, -7, 8, -15, 30, 16, 28], 3)",
      "expected": "[-1, -1, -7, -15, -15, 0]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "first_negative([-8, 2, 3, -6, 10], 2)",
      "expected": "[-8, 0, -6, -6]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "first_negative([1, 2, 3], 2)",
      "expected": "[0, 0]"
    }
  ],
  "86": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "shortest_subarray([2, -1, 2], 3)",
      "expected": "3"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "shortest_subarray([1], 1)",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "shortest_subarray([1, 2], 4)",
      "expected": "-1"
    }
  ],
  "87": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "merge_intervals([[1, 3], [2, 6], [8, 10], [15, 18]])",
      "expected": "[[1, 6], [8, 10], [15, 18]]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "merge_intervals([[1,4],[4,5]])",
      "expected": "[[1, 5]]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "merge_intervals([[1,4],[0,4]])",
      "expected": "[[0, 4]]"
    }
  ],
  "88": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "insert_interval([[1, 3], [6, 9]], [2, 5])",
      "expected": "[[1, 5], [6, 9]]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "insert_interval([[1,2],[3,5],[6,7],[8,10],[12,16]], [4,8])",
      "expected": "[[1, 2], [3, 10], [12, 16]]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "insert_interval([], [5,7])",
      "expected": "[[5, 7]]"
    }
  ],
  "89": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "min_window(\"ADOBECODEBANC\", \"ABC\")",
      "expected": "BANC"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "min_window(\"a\", \"a\")",
      "expected": "a"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "min_window(\"a\", \"aa\")",
      "expected": ""
    }
  ],
  "90": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "make_good(\"leEeetcode\")",
      "expected": "leetcode"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "make_good(\"abBAcC\")",
      "expected": ""
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "make_good(\"s\")",
      "expected": "s"
    }
  ],
  "91": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "backspace_compare(\"ab#c\", \"ad#c\")",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "backspace_compare(\"ab##\", \"c#d#\")",
      "expected": "True"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "backspace_compare(\"a#c\", \"b\")",
      "expected": "False"
    }
  ],
  "92": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "score_of_parentheses(\"(()(()))\")",
      "expected": "6"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "score_of_parentheses(\"()\")",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "score_of_parentheses(\"(())\")",
      "expected": "2"
    }
  ],
  "93": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "least_interval([\"A\", \"A\", \"A\", \"B\", \"B\", \"B\"], 2)",
      "expected": "8"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "least_interval([\"A\",\"A\",\"A\",\"B\",\"B\",\"B\"], 0)",
      "expected": "6"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "least_interval([\"A\",\"A\",\"A\",\"A\",\"A\",\"A\",\"B\",\"C\",\"D\",\"E\",\"F\",\"G\"], 2)",
      "expected": "16"
    }
  ],
  "94": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "oranges_rotting([[2,1,1],[1,1,0],[0,1,1]])",
      "expected": "4"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "oranges_rotting([[2,1,1],[0,1,1],[1,0,1]])",
      "expected": "-1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "oranges_rotting([[0,2]])",
      "expected": "0"
    }
  ],
  "95": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "car_fleet(12, [10, 8, 0, 5, 3], [2, 4, 1, 1, 3])",
      "expected": "3"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "car_fleet(10, [3], [3])",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "car_fleet(100, [0,2,4], [4,2,1])",
      "expected": "1"
    }
  ],
  "96": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "solve([1, 2, 3, 2, 1])",
      "expected": "3"
    }
  ],
  "97": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "solve([1, 2, 3, 2, 1])",
      "expected": "3"
    }
  ],
  "98": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "max_depth([4, 2, 7, 1, 3, 6, 9])",
      "expected": "3"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "max_depth([1, None, 2])",
      "expected": "2"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "max_depth([])",
      "expected": "0"
    }
  ],
  "99": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "invert_tree([4, 2, 7, 1, 3, 6, 9])",
      "expected": "[4, 7, 2, 3, 1, 9, 6]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "invert_tree([2, 1, 3])",
      "expected": "[2, 3, 1]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "invert_tree([1])",
      "expected": "[1]"
    }
  ],
  "100": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "level_order([4, 2, 7, 1, 3, 6, 9])",
      "expected": "[[4], [2, 7], [1, 3, 6, 9]]"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "level_order([1])",
      "expected": "[[1]]"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "level_order([1, 2, 3])",
      "expected": "[[1], [2, 3]]"
    }
  ],
  "101": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "is_same_tree([4, 2, 7, 1, 3, 6, 9], [4, 2, 7, 1, 3, 6, 9])",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "is_same_tree([1, 2], [1, 3])",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "is_same_tree([], [])",
      "expected": "True"
    }
  ],
  "102": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "diameter([4, 2, 7, 1, 3, 6, 9])",
      "expected": "4"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "diameter([1, 2])",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "diameter([1])",
      "expected": "0"
    }
  ],
  "103": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "has_path_sum([4, 2, 7, 1, 3, 6, 9], 9)",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "has_path_sum([1, 2, 3], 5)",
      "expected": "False"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "has_path_sum([1, 2], 3)",
      "expected": "True"
    }
  ],
  "104": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "search_bst([4, 2, 7, 1, 3, 6, 9], 6)",
      "expected": "5"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "search_bst([4, 2, 7, 1, 3], 2)",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "search_bst([4, 2, 7, 1, 3], 5)",
      "expected": "-1"
    }
  ],
  "105": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "is_valid_bst([4, 2, 7, 1, 3, 6, 9])",
      "expected": "True"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "is_valid_bst([2, 1, 3])",
      "expected": "True"
    }
  ],
  "106": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "lca_bst([4, 2, 7, 1, 3, 6, 9], 1, 3)",
      "expected": "2"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "lca_bst([6, 2, 8, 0, 4, 7, 9], 2, 8)",
      "expected": "6"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "lca_bst([6, 2, 8, 0, 4, 7, 9], 2, 4)",
      "expected": "2"
    }
  ],
  "107": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "num_islands([[1,1,0],[1,0,0],[0,0,1]])",
      "expected": "2"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "num_islands([[1,1,1],[0,1,0],[1,1,1]])",
      "expected": "1"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "num_islands([[0,0],[0,0]])",
      "expected": "0"
    }
  ],
  "108": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "shortest_path([(0,1),(0,3),(1,2),(1,3),(2,4),(3,4)], 0, 4)",
      "expected": "2"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "shortest_path([(0,1),(1,2)], 0, 2)",
      "expected": "2"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "shortest_path([(0,1)], 0, 3)",
      "expected": "-1"
    }
  ],
  "109": [
    {
      "id": 1,
      "label": "Case 1 \u00b7 Standard",
      "call": "can_finish(5, [[1,0],[3,0],[2,1],[4,2],[4,3]])",
      "expected": "True"
    },
    {
      "id": 2,
      "label": "Case 2 \u00b7 Edge / Alt",
      "call": "can_finish(2, [[1,0]])",
      "expected": "True"
    },
    {
      "id": 3,
      "label": "Case 3 \u00b7 Tricky",
      "call": "can_finish(2, [[1,0],[0,1]])",
      "expected": "False"
    }
  ]
};
