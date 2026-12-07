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
    color: "#FF6B6B",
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
    color: "#4ECDC4",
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
    color: "#FFE66D",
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
  },
  {
    id: "shapes-geometry",
    title: "Shapes & Geometry",
    description: "Explore 2D and 3D shapes, count sides and corners, and build amazing figures!",
    icon: "shapes",
    color: "#A78BFA",
    objectives: [
      "Identify basic 2D shapes (circle, triangle, square, rectangle)",
      "Count sides and corners of shapes",
      "Recognise 3D shapes (cube, cone, cylinder, sphere)",
      "Find shapes inside complex figures",
      "Complete patterns with shapes",
      "Understand symmetry"
    ],
    introduction: "Shapes are all around us! A door is a rectangle, a wheel is a circle, and a dice is a cube. Each shape has special things about it — like how many sides and corners it has. Let's explore different shapes, learn their names, and discover how to spot them in everyday objects!",
    simulationType: "shapes-geometry"
  },
  {
    id: "patterns-logic",
    title: "Patterns & Logic",
    description: "Crack number patterns, shape sequences and fun logic puzzles!",
    icon: "puzzle",
    color: "#FF9F43",
    objectives: [
      "Spot and continue number patterns",
      "Complete shape pattern sequences",
      "Solve logic puzzles with clues",
      "Find missing numbers in sequences",
      "Identify what does not belong",
      "Use reasoning to solve problems"
    ],
    introduction: "Patterns are everywhere — in numbers, shapes, and even in nature! When you see 2, 4, 6, 8... can you guess what comes next? That's pattern-spotting! We'll also solve fun logic puzzles where you have to be a detective and use clues to find the answer. Let's train your brain!",
    simulationType: "patterns-logic"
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
  { id: "md-q10", topicId: "multiplication-division", type: "numeric", question: "Mia has 24 stickers. She shares them equally among 4 friends. How many stickers does each friend get?", correctAnswer: "6", explanation: "24 ÷ 4 = 6. Each friend gets 6 stickers. Check: 4 × 6 = 24. ✓ That's fair sharing!", difficulty: "medium" },

  // SHAPES & GEOMETRY (10 questions — AEIS-style)
  { id: "sg-q1", topicId: "shapes-geometry", type: "multiple-choice", question: "How many sides does a triangle have?", options: ["2", "3", "4", "5"], correctAnswer: "3", explanation: "A triangle always has exactly 3 sides. The word 'tri' means three! It also has 3 corners (vertices).", difficulty: "easy" },
  { id: "sg-q2", topicId: "shapes-geometry", type: "multiple-choice", question: "Which shape has 4 equal sides and 4 right angles?", options: ["Rectangle", "Triangle", "Square", "Circle"], correctAnswer: "Square", explanation: "A square has 4 sides that are all the same length and 4 corners that are all right angles (like the corner of a book). A rectangle has right angles too, but its sides are not all equal!", difficulty: "easy" },
  { id: "sg-q3", topicId: "shapes-geometry", type: "numeric", question: "How many corners does a rectangle have?", correctAnswer: "4", explanation: "A rectangle has 4 corners (also called vertices). Each corner is a right angle — it looks like the letter L!", difficulty: "easy" },
  { id: "sg-q4", topicId: "shapes-geometry", type: "multiple-choice", question: "Which shape has no sides and no corners?", options: ["Square", "Triangle", "Pentagon", "Circle"], correctAnswer: "Circle", explanation: "A circle is perfectly round — it has no straight sides and no corners. It's the only common shape with zero sides!", difficulty: "easy" },
  { id: "sg-q5", topicId: "shapes-geometry", type: "multiple-choice", question: "A stop sign is shaped like which polygon?", options: ["Hexagon (6 sides)", "Pentagon (5 sides)", "Octagon (8 sides)", "Square (4 sides)"], correctAnswer: "Octagon (8 sides)", explanation: "A stop sign is an octagon — it has 8 sides. 'Octo' means eight, like how an octopus has 8 arms!", difficulty: "medium" },
  { id: "sg-q6", topicId: "shapes-geometry", type: "numeric", question: "How many sides does a hexagon have?", correctAnswer: "6", explanation: "A hexagon has 6 sides. 'Hex' means six. Honeycomb cells are shaped like hexagons!", difficulty: "medium" },
  { id: "sg-q7", topicId: "shapes-geometry", type: "multiple-choice", question: "Which 3D shape looks like a ball?", options: ["Cube", "Cone", "Sphere", "Cylinder"], correctAnswer: "Sphere", explanation: "A sphere is a perfectly round 3D shape — just like a ball! It has no flat faces, no edges, and no corners.", difficulty: "easy" },
  { id: "sg-q8", topicId: "shapes-geometry", type: "multiple-choice", question: "If you draw a line across the middle of a square, you get two:", options: ["Triangles", "Circles", "Rectangles", "Pentagons"], correctAnswer: "Rectangles", explanation: "Cutting a square in half with a straight line gives you two rectangles (each is half the square). If you cut diagonally from corner to corner, you'd get two triangles!", difficulty: "medium" },
  { id: "sg-q9", topicId: "shapes-geometry", type: "multiple-choice", question: "How many triangles can you see in this figure: a big triangle divided into 4 small triangles?", options: ["4", "5", "6", "8"], correctAnswer: "5", explanation: "There are 4 small triangles plus 1 big triangle that contains them all = 5 triangles total. Sometimes shapes hide inside other shapes!", difficulty: "challenging", hint: "Don't forget to count the big triangle that's made up of all the small ones!" },
  { id: "sg-q10", topicId: "shapes-geometry", type: "multiple-choice", question: "Which shape has 5 sides?", options: ["Hexagon", "Square", "Pentagon", "Octagon"], correctAnswer: "Pentagon", explanation: "A pentagon has exactly 5 sides. 'Penta' means five — like the Pentagon building in America, which is shaped like a 5-sided polygon!", difficulty: "medium" },

  // PATTERNS & LOGIC (10 questions — AEIS-style)
  { id: "pl-q1", topicId: "patterns-logic", type: "multiple-choice", question: "What comes next in the pattern? 2, 4, 6, 8, ___", options: ["9", "10", "12", "14"], correctAnswer: "10", explanation: "This pattern adds 2 each time: 2, 4, 6, 8, 10. We are counting by twos! The next number after 8 + 2 = 10.", difficulty: "easy" },
  { id: "pl-q2", topicId: "patterns-logic", type: "numeric", question: "What comes next? 5, 10, 15, 20, ___", correctAnswer: "25", explanation: "The pattern adds 5 each time: 5, 10, 15, 20, 25. We are counting by fives! 20 + 5 = 25.", difficulty: "easy" },
  { id: "pl-q3", topicId: "patterns-logic", type: "multiple-choice", question: "Which number does NOT belong? 2, 4, 6, 9, 10", options: ["2", "6", "9", "10"], correctAnswer: "9", explanation: "All the other numbers are even (they can be divided by 2), but 9 is an odd number. It doesn't belong in this pattern of even numbers!", difficulty: "medium" },
  { id: "pl-q4", topicId: "patterns-logic", type: "multiple-choice", question: "What comes next? 1, 2, 4, 7, 11, ___", options: ["14", "15", "16", "17"], correctAnswer: "16", explanation: "The differences grow by 1 each time: +1, +2, +3, +4, +5. So after 11, add 5 to get 16!", difficulty: "challenging", hint: "Look at how much is added each time. The amount added keeps growing!" },
  { id: "pl-q5", topicId: "patterns-logic", type: "multiple-choice", question: "Tom is taller than Ali. Ali is taller than Sam. Who is the shortest?", options: ["Tom", "Ali", "Sam", "They are all the same height"], correctAnswer: "Sam", explanation: "Tom > Ali > Sam. Since Tom is taller than Ali, and Ali is taller than Sam, Sam must be the shortest. This is called ordering!", difficulty: "medium" },
  { id: "pl-q6", topicId: "patterns-logic", type: "multiple-choice", question: "What comes next? 100, 90, 80, 70, ___", options: ["50", "60", "65", "75"], correctAnswer: "60", explanation: "The pattern subtracts 10 each time: 100, 90, 80, 70, 60. We are counting backwards by tens! 70 - 10 = 60.", difficulty: "easy" },
  { id: "pl-q7", topicId: "patterns-logic", type: "multiple-choice", question: "Monday, Wednesday, Friday, ___. What day comes next following the pattern?", options: ["Saturday", "Sunday", "Tuesday", "Thursday"], correctAnswer: "Sunday", explanation: "The pattern skips every other day: Monday (skip Tue), Wednesday (skip Thu), Friday (skip Sat), Sunday! We skip one day each time.", difficulty: "medium" },
  { id: "pl-q8", topicId: "patterns-logic", type: "numeric", question: "If the pattern is: 3, 6, 9, 12, what is the next number?", correctAnswer: "15", explanation: "The pattern adds 3 each time: 3, 6, 9, 12, 15. We are counting by threes! This is the same as the 3 times table: 3×1, 3×2, 3×3, 3×4, 3×5.", difficulty: "easy" },
  { id: "pl-q9", topicId: "patterns-logic", type: "multiple-choice", question: "I have 4 legs, a flat top, and people sit at me to eat. What am I?", options: ["Chair", "Table", "Bed", "Cupboard"], correctAnswer: "Table", explanation: "A table has 4 legs, a flat top, and people sit at it to eat meals. This is a logic puzzle — you use the clues to figure out the answer!", difficulty: "easy" },
  { id: "pl-q10", topicId: "patterns-logic", type: "multiple-choice", question: "Look at the pattern: 28, 26, 24, 22, 19, 18, 16. Which number does NOT belong?", options: ["26", "22", "19", "16"], correctAnswer: "19", explanation: "The pattern subtracts 2 each time: 28, 26, 24, 22, 20, 18, 16. The number 19 doesn't fit — it should be 20! Finding the odd one out means checking the rule.", difficulty: "challenging", hint: "The pattern goes down by 2 each time. Which number breaks this rule?" }
];
