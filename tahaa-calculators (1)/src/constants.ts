export interface CalculatorInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  minPlan: 'Free' | 'Pro' | 'Ultra' | 'Ultra Pro Max';
  category: 'Math' | 'Health' | 'Finance' | 'Other';
}

export const CALCULATORS: CalculatorInfo[] = [
  {
    id: 'basic',
    name: 'Basic Calculator',
    description: 'Simple addition, subtraction, multiplication, and division.',
    icon: 'Calculator',
    minPlan: 'Free',
    category: 'Math',
  },
  {
    id: 'scientific',
    name: 'Scientific Calculator',
    description: 'Advanced math functions including trig, logs, and powers.',
    icon: 'Sigma',
    minPlan: 'Pro',
    category: 'Math',
  },
  {
    id: 'bmi',
    name: 'BMI Calculator',
    description: 'Calculate your Body Mass Index and health status.',
    icon: 'Activity',
    minPlan: 'Free',
    category: 'Health',
  },
  {
    id: 'age',
    name: 'Age Calculator',
    description: 'Find out exactly how old you are in years, months, and days.',
    icon: 'Calendar',
    minPlan: 'Free',
    category: 'Other',
  },
  {
    id: 'emi',
    name: 'EMI / Loan Calculator',
    description: 'Calculate monthly loan repayments and total interest.',
    icon: 'DollarSign',
    minPlan: 'Pro',
    category: 'Finance',
  },
  {
    id: 'gpa',
    name: 'GPA Calculator',
    description: 'Calculate your Grade Point Average based on credits and grades.',
    icon: 'GraduationCap',
    minPlan: 'Ultra',
    category: 'Other',
  },
  {
    id: 'percentage',
    name: 'Percentage Calculator',
    description: 'Quickly calculate percentages, increases, and decreases.',
    icon: 'Percent',
    minPlan: 'Free',
    category: 'Math',
  },
  {
    id: 'unit',
    name: 'Unit Converter',
    description: 'Convert between different units of length, weight, and more.',
    icon: 'Ruler',
    minPlan: 'Ultra',
    category: 'Other',
  },
  {
    id: 'discount',
    name: 'Discount Calculator',
    description: 'Calculate the final price after a discount and tax.',
    icon: 'Tag',
    minPlan: 'Free',
    category: 'Finance',
  },
  {
    id: 'tip',
    name: 'Tip Calculator',
    description: 'Calculate the tip amount and split the bill among friends.',
    icon: 'Coffee',
    minPlan: 'Free',
    category: 'Finance',
  },
  {
    id: 'currency',
    name: 'Currency Converter',
    description: 'Convert between different world currencies with real-time rates.',
    icon: 'Globe',
    minPlan: 'Pro',
    category: 'Finance',
  },
  {
    id: 'investment',
    name: 'Investment Calculator',
    description: 'Calculate future value of investments with compound interest.',
    icon: 'TrendingUp',
    minPlan: 'Pro',
    category: 'Finance',
  },
  {
    id: 'mortgage',
    name: 'Mortgage Calculator',
    description: 'Estimate your monthly mortgage payments and total cost.',
    icon: 'Home',
    minPlan: 'Ultra',
    category: 'Finance',
  },
  {
    id: 'password',
    name: 'Password Generator',
    description: 'Generate secure, random passwords for your accounts.',
    icon: 'Lock',
    minPlan: 'Free',
    category: 'Other',
  },
  {
    id: 'binary',
    name: 'Binary/Hex Converter',
    description: 'Convert numbers between Decimal, Binary, and Hexadecimal.',
    icon: 'Binary',
    minPlan: 'Free',
    category: 'Math',
  },
  {
    id: 'bmr',
    name: 'BMR Calculator',
    description: 'Calculate your Basal Metabolic Rate and daily calorie needs.',
    icon: 'Flame',
    minPlan: 'Free',
    category: 'Health',
  },
];

export interface GameInfo {
  id: string;
  name: string;
  description: string;
  icon: string;
  minPlan: 'Free' | 'Pro' | 'Ultra' | 'Ultra Pro Max';
}

export const GAMES: GameInfo[] = [
  {
    id: 'flappy',
    name: 'Flappy Bird',
    description: 'Navigate the bird through the pipes.',
    icon: 'Bird',
    minPlan: 'Free',
  },
  {
    id: 'snake',
    name: 'Snake Game',
    description: 'Classic snake game. Eat to grow!',
    icon: 'Zap',
    minPlan: 'Free',
  },
  {
    id: 'tictactoe',
    name: 'Tic Tac Toe',
    description: 'Play against an AI opponent.',
    icon: 'X',
    minPlan: 'Pro',
  },
  {
    id: 'memory',
    name: 'Memory Game',
    description: 'Test your memory by matching pairs.',
    icon: 'Brain',
    minPlan: 'Ultra',
  },
  {
    id: 'numberguess',
    name: 'Number Guessing',
    description: 'Guess the secret number within attempts.',
    icon: 'Hash',
    minPlan: 'Free',
  },
  {
    id: 'clicker',
    name: 'Noob Miner Clicker',
    description: 'Click to mine resources and upgrade.',
    icon: 'Pickaxe',
    minPlan: 'Ultra Pro Max',
  },
  {
    id: 'reaction',
    name: 'Reaction Test',
    description: 'Test your reflexes! Click as soon as the screen turns green.',
    icon: 'Zap',
    minPlan: 'Free',
  },
  {
    id: 'whackamole',
    name: 'Whack-a-Mole',
    description: 'Test your speed! Click the moles as they pop up.',
    icon: 'Hammer',
    minPlan: 'Free',
  },
  {
    id: 'simonsays',
    name: 'Simon Says',
    description: 'Watch the pattern and repeat it correctly.',
    icon: 'Repeat',
    minPlan: 'Pro',
  },
  {
    id: 'mathquiz',
    name: 'Math Quiz',
    description: 'Solve as many math problems as you can in 60 seconds.',
    icon: 'Calculator',
    minPlan: 'Free',
  },
  {
    id: 'wordscramble',
    name: 'Word Scramble',
    description: 'Unscramble the letters to find the hidden word.',
    icon: 'Type',
    minPlan: 'Free',
  },
  {
    id: 'colormatch',
    name: 'Color Match',
    description: 'Match the color name with the actual color.',
    icon: 'Palette',
    minPlan: 'Free',
  },
  {
    id: 'typingtest',
    name: 'Typing Test',
    description: 'How many words can you type in a minute?',
    icon: 'Keyboard',
    minPlan: 'Pro',
  },
  {
    id: 'rps',
    name: 'Rock Paper Scissors',
    description: 'Classic game against our smart AI.',
    icon: 'Hand',
    minPlan: 'Free',
  },
  {
    id: 'aimtrainer',
    name: 'Aim Trainer',
    description: 'Click the targets as fast as you can.',
    icon: 'Target',
    minPlan: 'Free',
  },
  {
    id: 'hangman',
    name: 'Hangman',
    description: 'Guess the word before the man is hanged.',
    icon: 'UserX',
    minPlan: 'Free',
  },
  {
    id: 'patternmemory',
    name: 'Pattern Memory',
    description: 'Remember the grid pattern and repeat it.',
    icon: 'Grid',
    minPlan: 'Pro',
  },
  {
    id: 'dodger',
    name: 'Dodge the Blocks',
    description: 'Move your player to avoid falling blocks.',
    icon: 'Move',
    minPlan: 'Free',
  },
  {
    id: 'higherlower',
    name: 'Higher or Lower',
    description: 'Guess if the next number is higher or lower.',
    icon: 'ArrowUpCircle',
    minPlan: 'Free',
  },
  {
    id: 'colorfind',
    name: 'Color Find',
    description: 'Find the square with a slightly different color.',
    icon: 'Eye',
    minPlan: 'Free',
  },
];

export const ARTICLES = CALCULATORS.map(calc => ({
  id: calc.id,
  title: `${calc.name} Guide`,
  content: `
    <h2>What is ${calc.name}?</h2>
    <p>${calc.description}</p>
    <h2>How it Works</h2>
    <p>This calculator uses standard algorithms to process your input and provide accurate results instantly.</p>
    <h2>Example</h2>
    <p>If you input standard values, the result will be calculated based on the specific formula for ${calc.name}.</p>
    <h2>Benefits</h2>
    <ul>
      <li>Fast and accurate calculations</li>
      <li>Easy to use interface</li>
      <li>Available on all devices</li>
      <li>Saves time on manual math</li>
    </ul>
  `
}));
