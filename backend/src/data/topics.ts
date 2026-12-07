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
