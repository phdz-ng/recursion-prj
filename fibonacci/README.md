1. Using iteration, write a function fibs which takes a number and returns an array containing that many numbers from the Fibonacci sequence. Using an example input of 8, this function should return the array [0, 1, 1, 2, 3, 5, 8, 13].
2. Now write another function fibsRec which solves the same problem recursively.
3. Test both versions of your functions by passing in various lengths as arguments.

	1.	If n == 0, return []
	2.	Start with [0, 1]
	3.	Loop until we reach n elements
	4.	Each time:
	•	next = last + second last
	•	push into array