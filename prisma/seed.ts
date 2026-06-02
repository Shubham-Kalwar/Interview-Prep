import { prisma } from '../lib/prisma';
import bcrypt from 'bcryptjs';

async function main() {
  console.log('Starting seed...');

  // Create a demo user
  const hashedPassword = await bcrypt.hash('demo123456', 12);
  
  const user = await prisma.user.upsert({
    where: { email: 'demo@example.com' },
    update: {},
    create: {
      email: 'demo@example.com',
      name: 'Demo User',
      password: hashedPassword,
    },
  });

  console.log('Created demo user:', user.email);

  // Create sample questions
  const questions = [
    {
      title: 'Two Sum',
      description: `Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.

You may assume that each input would have exactly one solution, and you may not use the same element twice.

Example:
Input: nums = [2,7,11,15], target = 9
Output: [0,1]
Explanation: Because nums[0] + nums[1] == 9, we return [0, 1].`,
      difficulty: 'EASY',
      category: 'ALGORITHMS',
      tags: ['Array', 'Hash Table'],
      companies: ['Google', 'Amazon', 'Facebook'],
      hints: ['Use a hash map to store numbers you\'ve seen'],
      starterCode: `function twoSum(nums, target) {
    // Write your code here
}`,
    },
    {
      title: 'Valid Parentheses',
      description: `Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid.

An input string is valid if:
1. Open brackets must be closed by the same type of brackets.
2. Open brackets must be closed in the correct order.

Example:
Input: s = "()[]{}"
Output: true`,
      difficulty: 'EASY',
      category: 'DATA_STRUCTURES',
      tags: ['Stack', 'String'],
      companies: ['Microsoft', 'Amazon', 'Bloomberg'],
      hints: ['Think about using a stack data structure'],
      starterCode: `function isValid(s) {
    // Write your code here
}`,
    },
    {
      title: 'Merge Two Sorted Lists',
      description: `You are given the heads of two sorted linked lists list1 and list2.

Merge the two lists in a one sorted list. The list should be made by splicing together the nodes of the first two lists.

Return the head of the merged linked list.

Example:
Input: list1 = [1,2,4], list2 = [1,3,4]
Output: [1,1,2,3,4,4]`,
      difficulty: 'EASY',
      category: 'DATA_STRUCTURES',
      tags: ['Linked List', 'Recursion'],
      companies: ['Apple', 'Microsoft', 'Amazon'],
      hints: ['Consider using a dummy node', 'Think about recursion vs iteration'],
      starterCode: `function mergeTwoLists(list1, list2) {
    // Write your code here
}`,
    },
    {
      title: 'Binary Tree Level Order Traversal',
      description: `Given the root of a binary tree, return the level order traversal of its nodes' values. (i.e., from left to right, level by level).

Example:
Input: root = [3,9,20,null,null,15,7]
Output: [[3],[9,20],[15,7]]`,
      difficulty: 'MEDIUM',
      category: 'DATA_STRUCTURES',
      tags: ['Tree', 'BFS', 'Binary Tree'],
      companies: ['Facebook', 'Amazon', 'Microsoft'],
      hints: ['Use BFS with a queue', 'Track the level of each node'],
      starterCode: `function levelOrder(root) {
    // Write your code here
}`,
    },
    {
      title: 'LRU Cache',
      description: `Design a data structure that follows the constraints of a Least Recently Used (LRU) cache.

Implement the LRUCache class:
- LRUCache(int capacity) Initialize the LRU cache with positive size capacity.
- int get(int key) Return the value of the key if it exists, otherwise return -1.
- void put(int key, int value) Update the value of the key if it exists. Otherwise, add the key-value pair to the cache. If the number of keys exceeds the capacity from this operation, evict the least recently used key.

The functions get and put must each run in O(1) average time complexity.`,
      difficulty: 'MEDIUM',
      category: 'DATA_STRUCTURES',
      tags: ['Hash Table', 'Linked List', 'Design'],
      companies: ['Google', 'Amazon', 'Facebook', 'Microsoft'],
      hints: ['Use a combination of HashMap and Doubly Linked List'],
      starterCode: `class LRUCache {
    constructor(capacity) {
        // Initialize your data structure here
    }
    
    get(key) {
        // Implement get
    }
    
    put(key, value) {
        // Implement put
    }
}`,
    },
    {
      title: 'Design a URL Shortener',
      description: `Design a URL shortening service like bit.ly.

Requirements:
1. Given a long URL, generate a short URL
2. Given a short URL, redirect to the long URL
3. Handle high traffic (millions of requests)
4. Custom short URLs (optional)
5. Analytics (click tracking)

Discuss:
- Database schema
- API design
- Scalability considerations
- Handling collisions
- Analytics and monitoring`,
      difficulty: 'HARD',
      category: 'SYSTEM_DESIGN',
      tags: ['System Design', 'Scalability', 'Database'],
      companies: ['Amazon', 'Google', 'Facebook', 'Uber'],
      hints: ['Consider base62 encoding', 'Think about database sharding', 'Use caching for popular URLs'],
      starterCode: `// Design the system architecture
// Discuss trade-offs and scalability`,
    },
    {
      title: 'Tell me about a challenging project',
      description: `Describe a challenging technical project you worked on.

What to cover:
1. What was the project and its goal?
2. What made it challenging?
3. What was your role?
4. How did you approach the problem?
5. What was the outcome?
6. What did you learn?

Use the STAR method:
- Situation
- Task
- Action
- Result`,
      difficulty: 'MEDIUM',
      category: 'BEHAVIORAL',
      tags: ['Communication', 'Problem Solving', 'Leadership'],
      companies: ['All Companies'],
      hints: ['Be specific with metrics', 'Show your thought process', 'Discuss trade-offs'],
      starterCode: null,
    },
    {
      title: 'SQL: Find Second Highest Salary',
      description: `Write a SQL query to find the second highest salary from the Employee table.

Employee table:
+----+--------+
| Id | Salary |
+----+--------+
| 1  | 100    |
| 2  | 200    |
| 3  | 300    |
+----+--------+

Output:
+---------------------+
| SecondHighestSalary |
+---------------------+
| 200                 |
+---------------------+

If there is no second highest salary, return null.`,
      difficulty: 'EASY',
      category: 'DATABASE',
      tags: ['SQL', 'Subquery'],
      companies: ['Amazon', 'Microsoft', 'Oracle'],
      hints: ['Use LIMIT and OFFSET', 'Handle the case where there is no second highest'],
      starterCode: `SELECT 
    -- Write your query here
FROM Employee`,
    },
  ];

  for (const questionData of questions) {
    const question = await prisma.question.create({
      data: questionData,
    });
    console.log(`Created question: ${question.title}`);
  }

  // Create streak for demo user
  await prisma.streak.create({
    data: {
      userId: user.id,
      currentStreak: 5,
      longestStreak: 12,
      lastActiveDate: new Date(),
    },
  });

  console.log('Seed completed!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
