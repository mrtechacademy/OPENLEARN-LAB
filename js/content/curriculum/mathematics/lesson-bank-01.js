/* ===== MATHEMATICS — every lesson has a worked example (part 1) ===== */
LIB.math = {
  n: 'Mathematics',
  i: '➗',
  tag: 'From counting to algebra, geometry and probability — with worked examples and practice.',
  L: [],
};
const MX = (s) => `<br><br><b>Example:</b> ${s}`;

U('math', 'Foundations', [
  [
    'Why Learn Maths?',
    `Maths is the language of patterns, amounts and shapes. We use it to shop, cook, build, code, play games and understand science.` +
      MX(`a recipe for 4 people needs 200 g of rice; for 8 people you double it to 400 g.`),
    `Maths is everywhere in daily life.`,
  ],
  [
    'Digits and Numbers',
    `Our number system uses ten digits: 0 1 2 3 4 5 6 7 8 9. Every number, however big, is written with these digits.` +
      MX(`the number 507 uses the digits 5, 0 and 7.`),
    `Ten digits make every number.`,
  ],
  [
    'Place Value',
    `The position of a digit decides its value: ones, tens, hundreds, thousands… Each place is worth 10 times the place to its right.` +
      MX(`in 4,382 the 3 is worth 300 because it is in the hundreds place.`),
    `Position gives a digit its value.`,
  ],
  [
    'Reading Large Numbers',
    `Group digits in threes from the right: thousands, millions, billions. In South Asia, lakh (100,000) and crore (10,000,000) are also used.` +
      MX(`2,500,000 is "two million five hundred thousand" — or 25 lakh.`),
    `1 crore = 10 million.`,
  ],
  [
    'Comparing and Ordering Numbers',
    `Compare numbers digit by digit from the left. Use the symbols &lt; (less than), &gt; (greater than) and = (equal).` +
      MX(`3,481 &lt; 3,518 because 4 hundreds is less than 5 hundreds.`),
    `Compare from the left-most digit.`,
  ],
  [
    'Rounding',
    `To round, look at the digit to the right of the place you are rounding to: 5 or more rounds up, 4 or less rounds down.` +
      MX(`3,467 to the nearest hundred → look at the tens digit (6) → 3,500.`),
    `5 or more rounds up.`,
  ],
  [
    'Estimating',
    `Estimating gives a quick, close answer by rounding first. It helps you check whether a calculated answer is sensible.` +
      MX(`49 × 21 ≈ 50 × 20 = 1,000 (the exact answer is 1,029).`),
    `Estimate first to check your answer.`,
  ],
  [
    'Even and Odd Numbers',
    `Even numbers end in 0, 2, 4, 6 or 8 and can be split into two equal groups. Odd numbers end in 1, 3, 5, 7 or 9.` +
      MX(`even + even = even (4 + 6 = 10); odd + odd = even (3 + 5 = 8).`),
    `Odd + odd is always even.`,
  ],
  [
    'The Number Line',
    `A number line shows numbers in order with equal spacing. Moving right means bigger, left means smaller. It also shows negative numbers left of zero.` +
      MX(`from −3 move 5 steps right → you land on 2.`),
    `Right is bigger on a number line.`,
  ],
  [
    'Roman Numerals',
    `Romans used I=1, V=5, X=10, L=50, C=100, D=500, M=1000. A smaller numeral before a bigger one is subtracted.` +
      MX(`MMXXIV = 1000+1000+10+10+4 = 2024; IX = 9.`),
    `IV = 4 because I comes before V.`,
  ],
  [
    'Bangla Numerals',
    `Bangla uses its own digits: ০ ১ ২ ৩ ৪ ৫ ৬ ৭ ৮ ৯. The place-value system works exactly the same way.` +
      MX(`২০২৪ is 2024.`),
    `Different digits, same place value.`,
  ],
  [
    'Skip Counting',
    `Counting in steps (2s, 5s, 10s) builds times-table skills and helps count groups quickly.` +
      MX(`counting in 5s: 5, 10, 15, 20, 25…`),
    `Skip counting is the first step to multiplying.`,
  ],
  [
    'Mental Maths Strategies',
    `Break numbers into easier parts: partition (split tens and ones), round and adjust, or double and halve.` +
      MX(`99 + 47 = 100 + 47 − 1 = 146.`),
    `Round and adjust makes mental maths easy.`,
  ],
  [
    'Using a Calculator Wisely',
    `Calculators are fast but only as good as what you type. Estimate first, enter carefully, and check the answer makes sense.` +
      MX(
        `if 52 × 18 shows 9,360 your estimate 50 × 20 = 1,000 tells you something is wrong (it should be 936).`,
      ),
    `Always sanity-check calculator answers.`,
  ],
  [
    'Word Problems: A Method',
    `1. Read carefully. 2. Underline the numbers and the question. 3. Choose the operation. 4. Calculate. 5. Check the answer answers the question.` +
      MX(`"Rina has 3 boxes of 12 pencils. How many pencils?" → multiply: 3 × 12 = 36 pencils.`),
    `Read twice, calculate once.`,
  ],
  [
    'Units and Labels',
    `Always write units (cm, kg, taka, seconds). A number without a unit can be meaningless.` +
      MX(`"The table is 2" — 2 metres? 2 feet? Write "2 m".`),
    `An answer needs a unit.`,
  ],
  [
    'Maths in Bangladesh Daily Life',
    `From counting taka at the bazaar to measuring rice fields in decimals and bighas, and timing trains, maths is part of everyday life.` +
      MX(`3 kg of rice at 70 taka per kg costs 3 × 70 = 210 taka.`),
    `Everyday shopping is maths practice.`,
  ],
  [
    'Problem-Solving Strategies',
    `Useful strategies: draw a picture, make a table, look for a pattern, work backwards, try a simpler case.` +
      MX(`how many handshakes if 5 people all shake hands once? Draw it: 4+3+2+1 = 10.`),
    `Drawing a picture solves many problems.`,
  ],
  [
    'Famous Mathematicians',
    `Al-Khwarizmi (algebra), Aryabhata (place value and zero), Euclid (geometry), Ramanujan (number theory), Hypatia, Emmy Noether and many more shaped maths.` +
      MX(`the word "algorithm" comes from Al-Khwarizmi's name.`),
    `Maths was built by people across the world.`,
  ],
]);

U('math', 'Addition & Subtraction', [
  [
    'Addition Basics',
    `Addition combines amounts. The answer is the <b>sum</b>. Order does not matter: 3 + 5 = 5 + 3.` +
      MX(`7 + 8 = 15.`),
    `Changing the order doesn't change a sum.`,
  ],
  [
    'Column Addition',
    `Line up digits by place value, add from the right, and carry tens to the next column.` +
      MX(
        `  456 + 278: 6+8 = 14 (write 4, carry 1); 5+7+1 = 13 (write 3, carry 1); 4+2+1 = 7 → 734.`,
      ),
    `Carry when a column makes 10 or more.`,
  ],
  [
    'Subtraction Basics',
    `Subtraction finds the difference or takes away. Unlike addition, order matters: 9 − 4 ≠ 4 − 9.` +
      MX(`15 − 6 = 9.`),
    `Order matters in subtraction.`,
  ],
  [
    'Column Subtraction with Borrowing',
    `When the top digit is smaller, borrow (exchange) 1 ten from the next column.` +
      MX(`  503 − 268: borrow to make 13 − 8 = 5; 9 − 6 = 3; 4 − 2 = 2 → 235.`),
    `Borrow 10 from the next place when needed.`,
  ],
  [
    'Addition and Subtraction Are Opposites',
    `Subtraction undoes addition. Use this to check: if 734 − 278 = 456, then 456 + 278 = 734.` +
      MX(`check 95 − 37 = 58 by adding 58 + 37 = 95. ✓`),
    `Check subtraction by adding back.`,
  ],
  [
    'Number Bonds',
    `Pairs that make 10, 100 or 1000 make mental maths fast.` +
      MX(`63 + 37 = 100, so 100 − 63 = 37.`),
    `Know your pairs to 10 and 100.`,
  ],
  [
    'Adding Several Numbers',
    `Look for pairs that make tens first.` +
      MX(`8 + 17 + 2 + 3 = (8 + 2) + (17 + 3) = 10 + 20 = 30.`),
    `Group numbers that make tens.`,
  ],
  [
    'Adding and Subtracting Money',
    `Money uses two decimal places. Line up the decimal points.` +
      MX(`৳125.50 + ৳48.75 = ৳174.25.`),
    `Line up the decimal points with money.`,
  ],
  [
    'Change from Shopping',
    `Count up from the cost to the money paid.` +
      MX(`cost ৳365, paid ৳500: 365 → 400 is 35, 400 → 500 is 100, change = ৳135.`),
    `Count up to find change.`,
  ],
  [
    'Missing Numbers',
    `Use the opposite operation to find a missing number.` + MX(`? + 47 = 120 → 120 − 47 = 73.`),
    `Undo the operation to find what's missing.`,
  ],
  [
    'Adding Time',
    `60 minutes = 1 hour. Add minutes first, then carry hours.` +
      MX(`2 h 45 min + 1 h 30 min = 3 h 75 min = 4 h 15 min.`),
    `60 minutes make an hour.`,
  ],
  [
    'Elapsed Time',
    `Count from the start time to the end time in easy chunks.` +
      MX(
        `a train leaves at 9:40 and arrives at 13:15: 9:40→10:00 is 20 min, 10:00→13:00 is 3 h, 13:00→13:15 is 15 min → 3 h 35 min.`,
      ),
    `Jump to whole hours when finding time differences.`,
  ],
  [
    'Inverse Problems',
    `Some problems work backwards from the end.` +
      MX(`"After spending ৳150, Karim has ৳275. How much did he start with?" → 275 + 150 = ৳425.`),
    `Work backwards when you know the end.`,
  ],
  [
    'Estimation in Addition',
    `Round each number before adding for a quick check.` +
      MX(`389 + 512 ≈ 400 + 500 = 900 (exact: 901).`),
    `Round to check sums.`,
  ],
  [
    'Two-Step Problems',
    `Some problems need two operations — do them in order.` +
      MX(
        `"Buy 2 notebooks at ৳45 and a pen at ৳20. Pay ৳200. Change?" → 2×45 + 20 = 110; 200 − 110 = ৳90.`,
      ),
    `Plan the steps before calculating.`,
  ],
  [
    'Adding Large Numbers',
    `The same column method works for any size number.` + MX(`45,678 + 38,945 = 84,623.`),
    `The method works for any size.`,
  ],
  [
    'Subtracting Across Zeros',
    `Borrowing across zeros: think of 1000 as 999 + 1.` +
      MX(`1000 − 386 = (999 − 386) + 1 = 613 + 1 = 614.`),
    `999 makes subtracting from 1000 easy.`,
  ],
  [
    'Practice Challenge: Bazaar Bill',
    `Add up a real bill: rice ৳340, dal ৳135, vegetables ৳210, fish ৳480, then find change from ৳1,500.` +
      MX(`total = 340 + 135 + 210 + 480 = ৳1,165; change = 1,500 − 1,165 = ৳335.`),
    `Real bills are great practice.`,
  ],
]);

U('math', 'Multiplication & Division', [
  [
    'What Is Multiplication?',
    `Multiplication is repeated addition of equal groups. The answer is the <b>product</b>.` +
      MX(`4 groups of 6 = 6 + 6 + 6 + 6 = 4 × 6 = 24.`),
    `Multiplication is fast repeated addition.`,
  ],
  [
    'Times Tables',
    `Learning tables up to 12 × 12 makes all later maths faster. Patterns help: the 9 times table digits add up to 9 (9, 18, 27, 36…).` +
      MX(`7 × 8 = 56 ("5, 6, 7, 8": 56 = 7 × 8).`),
    `Times tables are the foundation of arithmetic.`,
  ],
  [
    'Multiplying by 10, 100, 1000',
    `Each digit moves one place left for every zero (add zeros to a whole number).` +
      MX(`37 × 100 = 3,700.`),
    `× 100 moves digits two places left.`,
  ],
  [
    'Arrays and the Commutative Law',
    `An array of rows and columns shows that 3 × 5 = 5 × 3.` +
      MX(`3 rows of 5 chairs = 5 rows of 3 chairs = 15 chairs.`),
    `Order doesn't change a product.`,
  ],
  [
    'Long Multiplication',
    `Multiply by the ones digit, then by the tens digit (add a zero), and add the results.` +
      MX(`  36 × 24: 36 × 4 = 144; 36 × 20 = 720; 144 + 720 = 864.`),
    `Multiply by each digit, then add.`,
  ],
  [
    'The Grid Method',
    `Split numbers into tens and ones, multiply each part, then add.` +
      MX(`23 × 15 = (20×10) + (20×5) + (3×10) + (3×5) = 200 + 100 + 30 + 15 = 345.`),
    `Split numbers to multiply easily.`,
  ],
  [
    'What Is Division?',
    `Division shares into equal groups or finds how many groups. The answer is the <b>quotient</b>.` +
      MX(`24 sweets shared by 4 children = 24 ÷ 4 = 6 each.`),
    `Division is fair sharing.`,
  ],
  [
    'Division and Multiplication Are Opposites',
    `If 6 × 7 = 42, then 42 ÷ 7 = 6 and 42 ÷ 6 = 7.` +
      MX(`72 ÷ 8? Think: 8 × 9 = 72, so the answer is 9.`),
    `Use times tables to divide.`,
  ],
  [
    'Remainders',
    `When a number does not divide exactly, the leftover is the remainder.` +
      MX(`29 ÷ 4 = 7 remainder 1 (because 4 × 7 = 28).`),
    `The remainder is what's left over.`,
  ],
  [
    'Short Division',
    `Divide each digit from the left, carrying remainders to the next digit.` +
      MX(`  852 ÷ 4: 8÷4 = 2; 5÷4 = 1 r1; 12÷4 = 3 → 213.`),
    `Carry the remainder to the next digit.`,
  ],
  [
    'Long Division',
    `Divide, multiply, subtract, bring down — repeat.` +
      MX(`  936 ÷ 12: 93 ÷ 12 = 7 (84), 93 − 84 = 9; bring down 6 → 96 ÷ 12 = 8 → 78.`),
    `Divide, multiply, subtract, bring down.`,
  ],
  [
    'Dividing by 10, 100, 1000',
    `Each digit moves one place right for every zero.` + MX(`4,500 ÷ 100 = 45.`),
    `÷ 100 moves digits two places right.`,
  ],
  [
    'Interpreting Remainders',
    `In word problems, decide whether to round up, round down or use the remainder.` +
      MX(`50 students, 12 per minibus → 50 ÷ 12 = 4 r2 → you need 5 minibuses.`),
    `Think about what the remainder means.`,
  ],
  [
    'Multiples',
    `Multiples of a number are its times-table answers.` + MX(`multiples of 6: 6, 12, 18, 24, 30…`),
    `Multiples come from the times table.`,
  ],
  [
    'Factors',
    `Factors divide a number exactly. They come in pairs.` +
      MX(`factors of 24: 1×24, 2×12, 3×8, 4×6 → 1, 2, 3, 4, 6, 8, 12, 24.`),
    `Factors come in pairs.`,
  ],
  [
    'Divisibility Rules',
    `Divisible by 2: even. By 3: digits add to a multiple of 3. By 5: ends in 0 or 5. By 9: digits add to a multiple of 9. By 10: ends in 0.` +
      MX(`627: 6+2+7 = 15, a multiple of 3, so 627 ÷ 3 = 209.`),
    `Digit sums test for 3 and 9.`,
  ],
  [
    'Multiplying Money',
    `Multiply as normal, keeping two decimal places.` + MX(`6 bottles at ৳35.50 = ৳213.00.`),
    `Keep two decimal places for money.`,
  ],
  [
    'Unit Price',
    `Divide the price by the amount to compare value.` +
      MX(`2 kg for ৳180 is ৳90/kg; 5 kg for ৳425 is ৳85/kg — the 5 kg bag is better value.`),
    `Divide to find the price of one unit.`,
  ],
  [
    'Order of Operations (BODMAS)',
    `Brackets, Orders (powers), Division and Multiplication (left to right), Addition and Subtraction (left to right).` +
      MX(`3 + 4 × 2 = 3 + 8 = 11, not 14.`),
    `Multiply before you add.`,
  ],
  [
    'Practice Challenge: Class Trip',
    `A trip costs ৳350 per student for 38 students plus a ৳2,000 bus fee. Find the total and the cost per student.` +
      MX(`38 × 350 = 13,300; + 2,000 = ৳15,300; ÷ 38 ≈ ৳403 each.`),
    `Real problems mix operations.`,
  ],
]);

U('math', 'Fractions', [
  [
    'What Is a Fraction?',
    `A fraction is part of a whole. The bottom number (denominator) says how many equal parts; the top (numerator) says how many parts you have.` +
      MX(`a pizza cut into 8 slices, you eat 3 → 3/8.`),
    `Denominator = number of equal parts.`,
  ],
  [
    'Fractions of an Amount',
    `Divide by the denominator, multiply by the numerator.` + MX(`3/4 of 20 = 20 ÷ 4 × 3 = 15.`),
    `Divide by the bottom, times by the top.`,
  ],
  [
    'Equivalent Fractions',
    `Multiply or divide the top and bottom by the same number.` + MX(`1/2 = 2/4 = 4/8 = 50/100.`),
    `Same value, different numbers.`,
  ],
  [
    'Simplifying Fractions',
    `Divide top and bottom by their highest common factor.` + MX(`18/24: HCF is 6 → 3/4.`),
    `Simplify by dividing by the HCF.`,
  ],
  [
    'Comparing Fractions',
    `Use a common denominator, then compare numerators.` +
      MX(`2/3 vs 3/5 → 10/15 vs 9/15 → 2/3 is bigger.`),
    `Common denominators make comparing easy.`,
  ],
  [
    'Improper Fractions and Mixed Numbers',
    `An improper fraction has a top bigger than the bottom; a mixed number has a whole part.` +
      MX(`11/4 = 2 3/4 (4 goes into 11 twice, remainder 3).`),
    `11/4 = 2¾.`,
  ],
  [
    'Adding Fractions',
    `Use a common denominator, then add the numerators.` + MX(`1/3 + 1/4 = 4/12 + 3/12 = 7/12.`),
    `Add tops only after the bottoms match.`,
  ],
  [
    'Subtracting Fractions',
    `Same method as adding: common denominator first.` + MX(`5/6 − 1/4 = 10/12 − 3/12 = 7/12.`),
    `Match denominators, then subtract tops.`,
  ],
  [
    'Adding Mixed Numbers',
    `Add the whole numbers, then the fractions, and simplify.` +
      MX(`2 1/2 + 1 2/3 = 3 + (3/6 + 4/6) = 3 + 7/6 = 4 1/6.`),
    `Wholes first, then fractions.`,
  ],
  [
    'Multiplying Fractions',
    `Multiply tops together and bottoms together, then simplify.` + MX(`2/3 × 3/4 = 6/12 = 1/2.`),
    `Top × top, bottom × bottom.`,
  ],
  [
    'Multiplying a Fraction by a Whole Number',
    `Multiply the numerator by the whole number.` + MX(`3 × 2/5 = 6/5 = 1 1/5.`),
    `Only the top is multiplied by a whole number.`,
  ],
  [
    'Dividing Fractions',
    `Keep the first, change ÷ to ×, flip the second (multiply by the reciprocal).` +
      MX(`3/4 ÷ 1/2 = 3/4 × 2/1 = 6/4 = 1 1/2.`),
    `Keep, change, flip.`,
  ],
  [
    'Fractions and Division',
    `A fraction is a division: 3/4 means 3 ÷ 4.` +
      MX(`3 pizzas shared by 4 people = 3/4 of a pizza each.`),
    `a/b means a ÷ b.`,
  ],
  [
    'Unit Fractions',
    `A unit fraction has 1 on top (1/2, 1/3, 1/10). The bigger the denominator, the smaller the fraction.` +
      MX(`1/8 is smaller than 1/5.`),
    `Bigger bottom, smaller piece.`,
  ],
  [
    'Fractions on a Number Line',
    `Divide each whole into equal parts to place fractions.` +
      MX(`5/4 lies between 1 and 2, one quarter past 1.`),
    `Fractions sit between whole numbers.`,
  ],
  [
    'Fractions in Recipes',
    `Scale recipes by multiplying every amount by the same fraction.` +
      MX(`a recipe for 4 needs 3/4 cup of milk; for 2 people use half: 3/8 cup.`),
    `Scaling recipes uses fraction multiplication.`,
  ],
  [
    'Reciprocals',
    `The reciprocal of a/b is b/a. A number times its reciprocal is 1.` +
      MX(`the reciprocal of 5 is 1/5; 5 × 1/5 = 1.`),
    `Reciprocal = flip the fraction.`,
  ],
  [
    'Fraction Word Problems',
    `Draw a bar model: split a bar into equal parts.` +
      MX(`"2/5 of the 30 students walk to school. How many?" → 30 ÷ 5 × 2 = 12.`),
    `Bar models make fraction problems clear.`,
  ],
  [
    'Egyptian Fractions',
    `Ancient Egyptians wrote fractions as sums of different unit fractions.` +
      MX(`3/4 = 1/2 + 1/4.`),
    `Old maths still works today.`,
  ],
  [
    'Practice Challenge: Sharing a Field',
    `A farmer gives 1/4 of a field to rice, 1/3 to jute and the rest to vegetables. What fraction is vegetables?` +
      MX(`1/4 + 1/3 = 7/12, so vegetables get 1 − 7/12 = 5/12.`),
    `The parts of a whole add up to 1.`,
  ],
]);

U('math', 'Decimals & Percentages', [
  [
    'What Are Decimals?',
    `Decimals continue place value to the right of the decimal point: tenths, hundredths, thousandths.` +
      MX(`3.47 = 3 ones + 4 tenths + 7 hundredths.`),
    `The first place after the point is tenths.`,
  ],
  [
    'Comparing Decimals',
    `Compare place by place from the left; add zeros to make the same length.` +
      MX(`0.5 vs 0.45 → 0.50 vs 0.45 → 0.5 is bigger.`),
    `0.5 is bigger than 0.45.`,
  ],
  [
    'Adding and Subtracting Decimals',
    `Line up the decimal points and add or subtract as normal.` + MX(`12.6 + 3.75 = 16.35.`),
    `Line up the points.`,
  ],
  [
    'Multiplying Decimals',
    `Multiply without the points, then count the total decimal places in the question.` +
      MX(`0.3 × 0.4: 3 × 4 = 12, two decimal places → 0.12.`),
    `Count the decimal places to place the point.`,
  ],
  [
    'Dividing Decimals',
    `Move the point in both numbers so you divide by a whole number.` +
      MX(`4.8 ÷ 0.2 = 48 ÷ 2 = 24.`),
    `Make the divisor a whole number.`,
  ],
  [
    'Fractions to Decimals',
    `Divide the numerator by the denominator.` + MX(`3/8 = 3 ÷ 8 = 0.375.`),
    `Divide top by bottom.`,
  ],
  [
    'Recurring Decimals',
    `Some fractions give repeating decimals, shown with a dot or a bar.` +
      MX(`1/3 = 0.333… and 2/11 = 0.181818…`),
    `Thirds repeat forever.`,
  ],
  [
    'What Is a Percentage?',
    `Per cent means "out of 100". 25% = 25/100 = 0.25.` +
      MX(`a test score of 18 out of 20 = 90 out of 100 = 90%.`),
    `Percent means out of 100.`,
  ],
  [
    'Fractions, Decimals and Percentages',
    `They are three ways to write the same amount.` +
      MX(`1/2 = 0.5 = 50%; 1/4 = 0.25 = 25%; 3/4 = 0.75 = 75%.`),
    `½ = 0.5 = 50%.`,
  ],
  [
    'Percentage of an Amount',
    `Change the percentage to a decimal and multiply, or find 10% and build up.` +
      MX(`15% of 240: 10% = 24, 5% = 12 → 36.`),
    `10% is easy — divide by 10.`,
  ],
  [
    'Percentage Increase and Decrease',
    `Increase: multiply by (1 + rate). Decrease: multiply by (1 − rate).` +
      MX(`a ৳800 price rises by 15% → 800 × 1.15 = ৳920.`),
    `Multiply by 1.15 to add 15%.`,
  ],
  [
    'Discounts',
    `A discount reduces the price by a percentage.` + MX(`20% off ৳1,250 → 1,250 × 0.8 = ৳1,000.`),
    `20% off means pay 80%.`,
  ],
  [
    'Percentage Change',
    `Change ÷ original × 100.` +
      MX(`a price goes from ৳50 to ৳60: change 10 ÷ 50 × 100 = 20% increase.`),
    `Always divide by the original value.`,
  ],
  [
    'Writing One Number as a Percentage of Another',
    `Divide and multiply by 100.` + MX(`12 out of 48 = 12 ÷ 48 × 100 = 25%.`),
    `part ÷ whole × 100.`,
  ],
  [
    'VAT and Tax',
    `Tax is added as a percentage of the price.` +
      MX(`a ৳2,000 item with 15% VAT costs 2,000 × 1.15 = ৳2,300.`),
    `Tax adds a percentage.`,
  ],
  [
    'Simple Interest',
    `Interest = Principal × Rate × Time.` +
      MX(`৳10,000 at 6% per year for 3 years: 10,000 × 0.06 × 3 = ৳1,800 interest.`),
    `I = P × R × T.`,
  ],
  [
    'Compound Interest',
    `Interest is added each year and earns interest too: Amount = P × (1 + r)ⁿ.` +
      MX(`৳10,000 at 6% for 3 years: 10,000 × 1.06³ ≈ ৳11,910.`),
    `Compound interest grows faster.`,
  ],
  [
    'Reverse Percentages',
    `Find the original amount by dividing by the multiplier.` +
      MX(`after a 25% increase the price is ৳500 → original = 500 ÷ 1.25 = ৳400.`),
    `Divide by the multiplier to go back.`,
  ],
  [
    'Rounding Decimals',
    `Round to a number of decimal places like rounding whole numbers.` +
      MX(`3.14159 to 2 decimal places = 3.14.`),
    `Look at the next digit to round.`,
  ],
  [
    'Practice Challenge: Sale Shopping',
    `A shirt costs ৳1,800. It is 30% off, then 15% VAT is added. What do you pay?` +
      MX(`1,800 × 0.7 = 1,260; × 1.15 = ৳1,449.`),
    `Apply each percentage in order.`,
  ],
]);

U('math', 'Ratio, Proportion & Rates', [
  [
    'What Is a Ratio?',
    `A ratio compares amounts, written with a colon.` + MX(`3 girls to 2 boys is 3 : 2.`),
    `Ratios compare parts.`,
  ],
  [
    'Simplifying Ratios',
    `Divide all parts by the highest common factor.` + MX(`12 : 18 = 2 : 3.`),
    `Simplify like fractions.`,
  ],
  [
    'Sharing in a Ratio',
    `Add the parts, find one part, then multiply.` +
      MX(`share ৳500 in the ratio 2 : 3 → 5 parts, 1 part = ৳100 → ৳200 and ৳300.`),
    `Total ÷ number of parts = one part.`,
  ],
  [
    'Direct Proportion',
    `When one amount doubles, the other doubles too.` +
      MX(`3 pens cost ৳45, so 1 pen costs ৳15 and 7 pens cost ৳105.`),
    `Find the cost of one first (the unitary method).`,
  ],
  [
    'Inverse Proportion',
    `When one amount goes up, the other goes down.` +
      MX(`4 workers take 6 days; 8 workers take 3 days (4 × 6 = 8 × 3 = 24 worker-days).`),
    `More workers, fewer days.`,
  ],
  [
    'Scale and Maps',
    `A map scale like 1 : 50,000 means 1 cm on the map is 50,000 cm (500 m) in real life.` +
      MX(`4 cm on a 1 : 50,000 map = 200,000 cm = 2 km.`),
    `Multiply map distance by the scale.`,
  ],
  [
    'Recipes and Ratios',
    `Keep the ratio the same when making more.` +
      MX(`rice : water = 1 : 2; for 3 cups of rice use 6 cups of water.`),
    `Scale every part by the same amount.`,
  ],
  [
    'Speed, Distance and Time',
    `Speed = Distance ÷ Time; Distance = Speed × Time; Time = Distance ÷ Speed.` +
      MX(`a bus travels 150 km in 3 hours → 50 km/h.`),
    `S = D ÷ T.`,
  ],
  [
    'Rates',
    `A rate compares two different units: km per hour, taka per kg, words per minute.` +
      MX(`typing 360 words in 6 minutes = 60 words per minute.`),
    `A rate is "per" something.`,
  ],
  [
    'Converting Units with Ratios',
    `Use the conversion as a ratio.` + MX(`1 inch = 2.54 cm, so 10 inches = 25.4 cm.`),
    `Multiply by the conversion rate.`,
  ],
  [
    'Currency Exchange',
    `Multiply or divide by the exchange rate.` + MX(`if US$1 = ৳120, then US$25 = ৳3,000.`),
    `Exchange rates are ratios.`,
  ],
  [
    'Best Buy Problems',
    `Compare unit prices to find the better deal.` +
      MX(
        `500 ml for ৳60 (৳12 per 100 ml) vs 1 L for ৳110 (৳11 per 100 ml) → the 1 L bottle is better value.`,
      ),
    `Compare the price per unit.`,
  ],
  [
    'Golden Ratio',
    `The golden ratio ≈ 1.618 appears in art, architecture and some patterns in nature.` +
      MX(`a rectangle 10 cm by 16.18 cm has golden proportions.`),
    `φ ≈ 1.618.`,
  ],
  [
    'Proportion in Similar Shapes',
    `Similar shapes have sides in the same ratio.` +
      MX(`a 2 m tall stick casts a 3 m shadow; a tree with a 15 m shadow is 10 m tall.`),
    `Similar shapes share ratios.`,
  ],
  [
    'Percentages and Ratios Together',
    `Convert ratios to fractions to find percentages.` +
      MX(`a class with boys : girls = 3 : 5 has 5/8 = 62.5% girls.`),
    `Ratio parts become fractions of the total.`,
  ],
  [
    'Population Density',
    `People per square kilometre = population ÷ area.` +
      MX(`a district of 2,000,000 people on 1,000 km² has 2,000 people per km².`),
    `Density = amount ÷ area.`,
  ],
  [
    'Fuel Efficiency',
    `km per litre = distance ÷ fuel used.` + MX(`240 km on 16 litres = 15 km per litre.`),
    `Efficiency is a rate.`,
  ],
  [
    'Practice Challenge: Road Trip',
    `Dhaka to Chattogram is about 250 km. At an average of 50 km/h, with a 30-minute stop, how long does the trip take?` +
      MX(`250 ÷ 50 = 5 hours + 0.5 hours = 5 hours 30 minutes.`),
    `Add stops to travel time.`,
  ],
]);

U('math', 'Integers, Powers & Roots', [
  [
    'Negative Numbers',
    `Numbers below zero are negative: temperatures below freezing, debts, floors below ground.` +
      MX(`if it is 3°C and drops 5°C, it becomes −2°C.`),
    `Negative numbers are below zero.`,
  ],
  [
    'Adding and Subtracting Negatives',
    `Adding a negative is like subtracting; subtracting a negative is like adding.` +
      MX(`5 + (−3) = 2; 5 − (−3) = 8.`),
    `Two minuses next to each other make a plus.`,
  ],
  [
    'Multiplying and Dividing Negatives',
    `Same signs give a positive answer; different signs give a negative.` +
      MX(`(−4) × (−3) = 12; (−12) ÷ 4 = −3.`),
    `Same signs → positive.`,
  ],
  [
    'Squares',
    `A square number is a number times itself.` + MX(`7² = 7 × 7 = 49.`),
    `n² means n × n.`,
  ],
  [
    'Square Roots',
    `The square root undoes squaring.` + MX(`√81 = 9 because 9 × 9 = 81.`),
    `√ undoes squaring.`,
  ],
  [
    'Cubes and Cube Roots',
    `A cube number is n × n × n; the cube root undoes it.` + MX(`4³ = 64 and ∛64 = 4.`),
    `n³ means n × n × n.`,
  ],
  [
    'Powers (Indices)',
    `A power tells you how many times to multiply a number by itself.` +
      MX(`2⁵ = 2 × 2 × 2 × 2 × 2 = 32.`),
    `The small number counts the multiplications.`,
  ],
  [
    'Laws of Indices',
    `aᵐ × aⁿ = aᵐ⁺ⁿ; aᵐ ÷ aⁿ = aᵐ⁻ⁿ; (aᵐ)ⁿ = aᵐⁿ; a⁰ = 1.` + MX(`3⁴ × 3² = 3⁶ = 729.`),
    `Add powers when multiplying the same base.`,
  ],
  [
    'Negative and Zero Powers',
    `a⁰ = 1 and a⁻ⁿ = 1/aⁿ.` + MX(`2⁻³ = 1/8 and 5⁰ = 1.`),
    `A negative power means a fraction.`,
  ],
  [
    'Standard Form (Scientific Notation)',
    `Write very big or small numbers as a × 10ⁿ with 1 ≤ a < 10.` +
      MX(`300,000,000 = 3 × 10⁸; 0.00045 = 4.5 × 10⁻⁴.`),
    `Scientists write huge numbers in standard form.`,
  ],
  [
    'Prime Numbers',
    `A prime has exactly two factors: 1 and itself. 2 is the only even prime.` +
      MX(`primes up to 30: 2, 3, 5, 7, 11, 13, 17, 19, 23, 29.`),
    `1 is not a prime number.`,
  ],
  [
    'Prime Factorisation',
    `Break a number into a product of primes using a factor tree.` +
      MX(`60 = 2 × 2 × 3 × 5 = 2² × 3 × 5.`),
    `Every whole number has one prime factorisation.`,
  ],
  [
    'Highest Common Factor (HCF)',
    `The biggest number that divides two numbers.` + MX(`HCF of 24 and 36 is 12.`),
    `HCF is used to simplify fractions.`,
  ],
  [
    'Lowest Common Multiple (LCM)',
    `The smallest number both numbers divide into.` + MX(`LCM of 4 and 6 is 12.`),
    `LCM is used for common denominators.`,
  ],
  [
    'Surds',
    `A surd is a root that cannot be simplified to a whole number, like √2. Simplify using square factors.` +
      MX(`√50 = √(25 × 2) = 5√2.`),
    `Take out square factors from roots.`,
  ],
  [
    'Order of Operations with Powers',
    `Powers come before multiplication and division.` +
      MX(`2 + 3 × 4² = 2 + 3 × 16 = 2 + 48 = 50.`),
    `Powers come before × and ÷.`,
  ],
  [
    'Estimating Roots',
    `Find the square numbers either side.` +
      MX(`√50 is between √49 = 7 and √64 = 8, close to 7.07.`),
    `Use nearby squares to estimate roots.`,
  ],
  [
    'Practice Challenge: Big Numbers',
    `Light travels about 3 × 10⁵ km per second. How far does it travel in a minute?` +
      MX(`3 × 10⁵ × 60 = 1.8 × 10⁷ km (18 million km).`),
    `Standard form keeps big numbers tidy.`,
  ],
]);
