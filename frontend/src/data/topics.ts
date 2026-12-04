export interface Topic {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  objectives: string[];
  introduction: string;
  simulationType: string;
}

export interface Question {
  id: string;
  topicId: string;
  type: "multiple-choice" | "fill-in-blank" | "numeric";
  question: string;
  options?: string[];
  correctAnswer: string;
  explanation: string;
  difficulty: "easy" | "medium" | "challenging";
  hint?: string;
}

export interface QuizResult {
  topicId: string;
  correct: number;
  total: number;
  percentage: number;
  date: string;
  results: {
    questionId: string;
    isCorrect: boolean;
    correctAnswer: string;
    explanation: string;
    studentAnswer: string;
  }[];
}

export interface StudentProgress {
  completedSimulations: string[];
  quizResults: QuizResult[];
  currentModule?: string;
}

export const topics: Topic[] = [
  {
    id: "place-value",
    title: "Numbers & Place Value",
    description: "Learn about hundreds, tens and ones by building numbers with blocks!",
    icon: "blocks",
    color: "#6366f1",
    objectives: [
      "Understand numbers up to 1,000",
      "Know the value of hundreds, tens and ones",
      "Find the place value of any digit",
      "Build and break apart numbers",
      "Compare and arrange numbers",
      "Spot number patterns"
    ],
    introduction: "Every number is made up of hundreds, tens and ones. Think of it like building with blocks! A big flat block is worth 100, a long stick is worth 10, and a tiny cube is worth 1. When you put them together, you can make any number you want. Let's explore how numbers work by playing with these blocks!",
    simulationType: "base-ten-blocks"
  },
  {
    id: "addition-subtraction",
    title: "Addition & Subtraction",
    description: "Add and subtract numbers using blocks and a number line!",
    icon: "plus-minus",
    color: "#10b981",
    objectives: [
      "Add numbers within 1,000",
      "Subtract numbers within 1,000",
      "Add with regrouping (carrying)",
      "Subtract with regrouping (borrowing)",
      "Understand how addition and subtraction are related",
      "Solve simple word problems"
    ],
    introduction: "Adding means putting groups together to find the total. Subtracting means taking away to find what is left. Sometimes when we add ones together, we get more than 9 — that's when we regroup! We exchange 10 ones for 1 ten. Let's see how this works with blocks and a number line!",
    simulationType: "addition-subtraction-machine"
  },
  {
    id: "multiplication-division",
    title: "Multiplication & Division",
    description: "Discover multiplication as equal groups and division as fair sharing!",
    icon: "grid",
    color: "#f59e0b",
    objectives: [
      "Understand multiplication as repeated addition",
      "Create and count equal groups",
      "Learn basic multiplication facts",
      "Understand division as equal sharing",
      "Understand division as grouping",
      "Solve simple word problems"
    ],
    introduction: "Multiplication is a quick way to add the same number many times. If you have 3 bags with 4 apples in each bag, you can count 4 + 4 + 4 = 12 apples. That's the same as 3 × 4 = 12! Division is the opposite — it means sharing things equally. If you have 12 apples and 3 friends, each friend gets 12 ÷ 3 = 4 apples. Let's explore!",
    simulationType: "multiplication-division"
  }
];

export const questions: Question[] = [
  // PLACE VALUE (10 questions)
  { id: "pv-q1", topicId: "place-value", type: "multiple-choice", question: "What is the value of the digit 4 in the number 243?", options: ["4", "40", "400", "24"], correctAnswer: "40", explanation: "The digit 4 is in the tens place, so its value is 4 tens = 40. Remember: the second digit from the right tells us how many tens there are!", difficulty: "easy" },
  { id: "pv-q2", topicId: "place-value", type: "multiple-choice", question: "Which number has 3 hundreds, 5 tens and 7 ones?", options: ["375", "357", "537", "753"], correctAnswer: "357", explanation: "3 hundreds = 300, 5 tens = 50, and 7 ones = 7. Put them together: 300 + 50 + 7 = 357!", difficulty: "easy" },
  { id: "pv-q3", topicId: "place-value", type: "numeric", question: "How many tens are there in the number 482?", correctAnswer: "8", explanation: "In 482, the digit 8 is in the tens place. So there are 8 tens (which equals 80). The tens digit is always the second digit from the right!", difficulty: "easy" },
  { id: "pv-q4", topicId: "place-value", type: "multiple-choice", question: "Which number is the biggest: 198, 219, 189, or 291?", options: ["198", "219", "189", "291"], correctAnswer: "291", explanation: "Compare the hundreds first: 291 has 2 hundreds, 219 also has 2 hundreds, but 198 and 189 only have 1 hundred. Between 291 and 219, compare the tens: 9 tens > 1 ten. So 291 is the biggest!", difficulty: "medium" },
  { id: "pv-q5", topicId: "place-value", type: "numeric", question: "What number is 10 more than 356?", correctAnswer: "366", explanation: "Adding 10 more means adding 1 more ten. 356 has 5 tens. 5 tens + 1 ten = 6 tens. So 356 + 10 = 366. Only the tens digit changes!", difficulty: "medium" },
  { id: "pv-q6", topicId: "place-value", type: "multiple-choice", question: "What is 500 + 30 + 8?", options: ["835", "538", "583", "308"], correctAnswer: "538", explanation: "500 is 5 hundreds, 30 is 3 tens, and 8 is 8 ones. Together they make 538!", difficulty: "easy" },
  { id: "pv-q7", topicId: "place-value", type: "multiple-choice", question: "In the number 716, the digit 7 is in which place?", options: ["Ones", "Tens", "Hundreds", "Thousands"], correctAnswer: "Hundreds", explanation: "The digit 7 is the leftmost digit in 716. The first digit from the left in a 3-digit number is the hundreds place. 7 hundreds = 700!", difficulty: "easy" },
  { id: "pv-q8", topicId: "place-value", type: "numeric", question: "What number is 100 less than 450?", correctAnswer: "350", explanation: "Taking away 100 means removing 1 hundred. 450 has 4 hundreds. 4 hundreds - 1 hundred = 3 hundreds. So 450 - 100 = 350!", difficulty: "medium" },
  { id: "pv-q9", topicId: "place-value", type: "multiple-choice", question: "What comes next in this pattern? 220, 230, 240, ___", options: ["241", "245", "250", "300"], correctAnswer: "250", explanation: "The pattern goes up by 10 each time: 220, 230, 240... The next number is 240 + 10 = 250. We are counting by tens!", difficulty: "medium" },
  { id: "pv-q10", topicId: "place-value", type: "multiple-choice", question: "Amy has 4 hundred-blocks, 12 ten-blocks and 3 one-blocks. What number did she make?", options: ["4123", "523", "415", "4153"], correctAnswer: "523", explanation: "4 hundreds = 400. But 12 tens = 120, and 10 of those tens make another hundred! So 400 + 120 + 3 = 523. When we have 10 or more in any place, we regroup!", difficulty: "challenging" },

  // ADDITION & SUBTRACTION (10 questions)
  { id: "as-q1", topicId: "addition-subtraction", type: "numeric", question: "What is 34 + 25?", correctAnswer: "59", explanation: "Add the ones: 4 + 5 = 9 ones. Add the tens: 3 + 2 = 5 tens. Put them together: 59! No regrouping needed here because 4 + 5 is less than 10.", difficulty: "easy" },
  { id: "as-q2", topicId: "addition-subtraction", type: "numeric", question: "What is 47 + 36?", correctAnswer: "83", explanation: "Add the ones: 7 + 6 = 13. That's more than 9, so we regroup! We keep 3 ones and exchange 10 ones for 1 ten. Add the tens: 4 + 3 + 1 (extra) = 8 tens. The answer is 83!", difficulty: "medium" },
  { id: "as-q3", topicId: "addition-subtraction", type: "numeric", question: "What is 78 - 35?", correctAnswer: "43", explanation: "Subtract the ones: 8 - 5 = 3 ones. Subtract the tens: 7 - 3 = 4 tens. The answer is 43! No borrowing needed because 8 is bigger than 5.", difficulty: "easy" },
  { id: "as-q4", topicId: "addition-subtraction", type: "numeric", question: "What is 63 - 28?", correctAnswer: "35", explanation: "Look at the ones: 3 - 8... we can't do that! We need to regroup. Borrow 1 ten from the 6 tens, making it 5 tens. Now we have 13 ones. 13 - 8 = 5 ones. 5 - 2 = 3 tens. The answer is 35!", difficulty: "medium" },
  { id: "as-q5", topicId: "addition-subtraction", type: "multiple-choice", question: "Sam had 56 stickers. He gave 19 stickers to his friend. How many stickers does Sam have left?", options: ["37", "47", "35", "75"], correctAnswer: "37", explanation: "This is a subtraction problem: 56 - 19. Ones: 6 - 9... we need to regroup! Borrow 1 ten: 16 - 9 = 7 ones. Tens: 4 - 1 = 3 tens. Sam has 37 stickers left!", difficulty: "medium" },
  { id: "as-q6", topicId: "addition-subtraction", type: "numeric", question: "What is 245 + 132?", correctAnswer: "377", explanation: "Add ones: 5 + 2 = 7 ones. Add tens: 4 + 3 = 7 tens. Add hundreds: 2 + 1 = 3 hundreds. The answer is 377!", difficulty: "easy" },
  { id: "as-q7", topicId: "addition-subtraction", type: "numeric", question: "What is 358 + 167?", correctAnswer: "525", explanation: "Ones: 8 + 7 = 15. Regroup! Keep 5 ones, carry 1 ten. Tens: 5 + 6 + 1 = 12. Regroup! Keep 2 tens, carry 1 hundred. Hundreds: 3 + 1 + 1 = 5. The answer is 525!", difficulty: "challenging" },
  { id: "as-q8", topicId: "addition-subtraction", type: "multiple-choice", question: "A baker made 85 muffins in the morning and 47 more in the afternoon. How many muffins in total?", options: ["122", "132", "42", "128"], correctAnswer: "132", explanation: "We need to add: 85 + 47. Ones: 5 + 7 = 12. Regroup! Keep 2 ones, carry 1 ten. Tens: 8 + 4 + 1 = 13 tens = 130. Total: 132 muffins!", difficulty: "medium" },
  { id: "as-q9", topicId: "addition-subtraction", type: "numeric", question: "What is 500 - 236?", correctAnswer: "264", explanation: "Ones: 0 - 6... we need to borrow! But the tens is also 0, so borrow from hundreds first. 5 hundreds becomes 4 hundreds and 10 tens. Then borrow from tens: 10 tens becomes 9 tens and 10 ones. Now: 10 - 6 = 4, 9 - 3 = 6, 4 - 2 = 2. Answer: 264!", difficulty: "challenging" },
  { id: "as-q10", topicId: "addition-subtraction", type: "multiple-choice", question: "If 45 + ___ = 72, what is the missing number?", options: ["27", "37", "17", "47"], correctAnswer: "27", explanation: "To find the missing number, we subtract: 72 - 45 = 27. We can check: 45 + 27 = 72. ✓ Addition and subtraction are opposites!", difficulty: "medium", hint: "Think: what do I add to 45 to get 72? You can subtract to find out!" },

  // MULTIPLICATION & DIVISION (10 questions)
  { id: "md-q1", topicId: "multiplication-division", type: "numeric", question: "There are 3 groups with 4 stars in each group. How many stars in total?", correctAnswer: "12", explanation: "3 groups of 4 means 4 + 4 + 4 = 12. We can also write this as 3 × 4 = 12. Multiplication is a quick way to add equal groups!", difficulty: "easy" },
  { id: "md-q2", topicId: "multiplication-division", type: "multiple-choice", question: "Which number sentence matches: 5 + 5 + 5 = 15?", options: ["5 × 5 = 15", "3 × 5 = 15", "5 × 1 = 15", "15 × 3 = 15"], correctAnswer: "3 × 5 = 15", explanation: "We added 5 three times: 5 + 5 + 5. That's 3 groups of 5, which we write as 3 × 5 = 15!", difficulty: "easy" },
  { id: "md-q3", topicId: "multiplication-division", type: "numeric", question: "What is 4 × 5?", correctAnswer: "20", explanation: "4 × 5 means 4 groups of 5: 5 + 5 + 5 + 5 = 20. You can also think of it as 5 groups of 4: 4 + 4 + 4 + 4 + 4 = 20!", difficulty: "easy" },
  { id: "md-q4", topicId: "multiplication-division", type: "numeric", question: "12 sweets are shared equally among 3 children. How many sweets does each child get?", correctAnswer: "4", explanation: "12 ÷ 3 = 4. Each child gets 4 sweets. We can check: 3 × 4 = 12. ✓ Division is sharing equally!", difficulty: "easy" },
  { id: "md-q5", topicId: "multiplication-division", type: "multiple-choice", question: "15 pencils are put into groups of 5. How many groups are there?", options: ["2", "3", "5", "10"], correctAnswer: "3", explanation: "15 ÷ 5 = 3. There are 3 groups of 5 pencils. This is division as grouping — we find how many groups we can make!", difficulty: "easy" },
  { id: "md-q6", topicId: "multiplication-division", type: "numeric", question: "What is 2 × 8?", correctAnswer: "16", explanation: "2 × 8 means 2 groups of 8: 8 + 8 = 16. Or think of it as 8 groups of 2: 2 + 2 + 2 + 2 + 2 + 2 + 2 + 2 = 16!", difficulty: "easy" },
  { id: "md-q7", topicId: "multiplication-division", type: "multiple-choice", question: "A farmer has 5 rows of apple trees. Each row has 3 trees. How many trees does the farmer have?", options: ["8", "15", "12", "53"], correctAnswer: "15", explanation: "5 rows of 3 trees means 5 × 3 = 15 trees. That's 3 + 3 + 3 + 3 + 3 = 15!", difficulty: "medium" },
  { id: "md-q8", topicId: "multiplication-division", type: "numeric", question: "20 children need to form groups of 4. How many groups will there be?", correctAnswer: "5", explanation: "20 ÷ 4 = 5 groups. We can check: 5 × 4 = 20. ✓ Each group has exactly 4 children!", difficulty: "medium" },
  { id: "md-q9", topicId: "multiplication-division", type: "multiple-choice", question: "Which of these shows 2 × 6?", options: ["2 groups of 6 objects", "6 groups of 6 objects", "2 groups of 2 objects", "1 group of 8 objects"], correctAnswer: "2 groups of 6 objects", explanation: "2 × 6 means 2 groups with 6 in each group. So the picture should show 2 groups of 6 objects, giving us 12 in total!", difficulty: "medium" },
  { id: "md-q10", topicId: "multiplication-division", type: "numeric", question: "Mia has 24 stickers. She shares them equally among 4 friends. How many stickers does each friend get?", correctAnswer: "6", explanation: "24 ÷ 4 = 6. Each friend gets 6 stickers. Check: 4 × 6 = 24. ✓ That's fair sharing!", difficulty: "medium" }
];
