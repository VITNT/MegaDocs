---
title: AP Computer Science A
short: CSA
icon: "{ }"
order: 5
color: blue
summary: Java, objects, arrays, and FRQ coding tips.
---

## The exam at a glance

- **Multiple choice:** 42 questions in 90 minutes, covering skills such as reading and tracing Java code.
- **Free response:** 4 questions in 90 minutes. You write Java in Bluebook, where the Java Quick Reference is available during the exam. The questions cover these topics:
  1. Methods and control structures
  2. Class design (writing a full class)
  3. Data analysis using ArrayList
  4. 2D arrays

See the official format, Java Quick Reference, and past free-response questions from [College Board AP Central](https://apcentral.collegeboard.org/courses/ap-computer-science-a/exam).

## Java basics to know cold

- `int` division truncates: `7 / 2` is `3`. Use `7 / 2.0` for `3.5`.
- `%` gives the remainder: `x % 2 == 0` checks for even numbers.
- Casting: `(int) 3.9` is `3`. To round a positive double: `(int) (x + 0.5)`.
- **Compare strings with `.equals()`, never `==`.**
- `String` methods: `length()`, `substring(a, b)` (b is excluded), `indexOf()`, `equals()`, `compareTo()`.
- Short-circuit evaluation: in `a && b`, if `a` is false, `b` never runs. Useful for null and bounds checks.
- **De Morgan's laws:** `!(a && b)` is `!a || !b`, and `!(a || b)` is `!a && !b`.

## Arrays and ArrayLists

- Arrays use `.length` (no parentheses). Strings use `.length()`. ArrayLists use `.size()`.
- Valid indexes run from `0` to `length - 1`. Most off-by-one errors come from `<=` in a loop condition.
- **Removing from an ArrayList while looping forward skips elements.** Loop backward, or only increment the index when you don't remove.
- You can't modify the list in an enhanced `for` loop. Use an index loop when you add or remove.
- 2D arrays: `arr.length` is rows and `arr[0].length` is columns. Traverse row by row with `arr[r][c]`.

## Classes and objects

- Make instance variables **`private`**. Constructors and methods are usually `public`.
- A constructor has no return type and the same name as the class.
- Use `this.name = name;` when a parameter has the same name as an instance variable.
- Know the difference between static methods and variables (shared by the class) and instance ones (one per object).

## FRQ tips

- **Read the whole question and the provided code first.** Use the methods they give you; that's what they're testing.
- Assume you can call methods from earlier parts, even if you didn't write them correctly.
- Don't print when they ask you to **return**, and vice versa.
- Write the method header exactly as given.
- Minor syntax slips (a missing semicolon) usually aren't penalized, but logic errors are. Focus on getting the logic right.
- Trace your code with a small example before moving on.

## Multiple choice tips

- **Trace on paper.** Make a small table of each variable's value as the loop runs.
- Check edge cases: empty arrays, one element, the first and last index.
- Watch for answers that are off by one iteration.
