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
