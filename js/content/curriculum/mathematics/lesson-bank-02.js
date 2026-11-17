/* ===== MATHEMATICS — part 2: algebra, geometry, measurement, statistics and more ===== */
U('math', 'Algebra Basics', [
  [
    'What Is Algebra?',
    `Algebra uses letters (variables) to stand for numbers we don't know yet, or numbers that can change.` +
      MX(`if x + 3 = 10, then x = 7.`),
    `A letter can stand for a number.`,
  ],
  [
    'Expressions and Terms',
    `An expression is a mix of numbers, letters and operations, like 3x + 5. Each part separated by + or − is a term.` +
      MX(`in 4a − 2b + 7 the terms are 4a, −2b and 7.`),
    `Terms are separated by + and −.`,
  ],
  [
    'Writing Expressions',
    `Turn words into algebra.` + MX(`"5 more than a number n" = n + 5; "twice a number" = 2n.`),
    `Translate words into symbols.`,
  ],
  [
    'Substitution',
    `Replace letters with numbers and calculate.` + MX(`if x = 4, then 3x + 2 = 3 × 4 + 2 = 14.`),
    `Swap the letter for its value.`,
  ],
  [
    'Collecting Like Terms',
    `Add or subtract terms with exactly the same letters.` + MX(`3a + 5b + 2a − b = 5a + 4b.`),
    `Only like terms can be combined.`,
  ],
  [
    'Multiplying Terms',
    `Multiply the numbers and the letters.` + MX(`3x × 4y = 12xy; 2a × 5a = 10a².`),
    `a × a = a².`,
  ],
  [
    'Expanding Brackets',
    `Multiply everything inside the bracket by the term outside.` + MX(`3(x + 4) = 3x + 12.`),
    `Multiply every term inside.`,
  ],
  [
    'Expanding Double Brackets',
    `Multiply each term in the first bracket by each in the second (FOIL).` +
      MX(`(x + 2)(x + 5) = x² + 5x + 2x + 10 = x² + 7x + 10.`),
    `Four multiplications for two brackets.`,
  ],
  [
    'Factorising',
    `Factorising is the reverse of expanding: take out the common factor.` +
      MX(`6x + 9 = 3(2x + 3).`),
    `Factorising puts brackets back.`,
  ],
  [
    'Factorising Quadratics',
    `Find two numbers that multiply to the constant and add to the middle number.` +
      MX(`x² + 7x + 12 = (x + 3)(x + 4), because 3 × 4 = 12 and 3 + 4 = 7.`),
    `Multiply to c, add to b.`,
  ],
  [
    'Formulae',
    `A formula connects quantities, like the area of a rectangle A = l × w.` +
      MX(`a 6 m by 4 m room has A = 24 m².`),
    `Formulae are reusable rules.`,
  ],
  [
    'Rearranging Formulae',
    `Change the subject by doing the same operation to both sides.` +
      MX(`v = u + at → t = (v − u) ÷ a.`),
    `Undo operations to change the subject.`,
  ],
  [
    'Identities vs Equations',
    `An identity is true for every value (2(x + 1) ≡ 2x + 2); an equation is true only for some values (2x = 6).` +
      MX(`x + x ≡ 2x is always true.`),
    `≡ means "always equal".`,
  ],
  [
    'Algebraic Fractions',
    `Simplify by cancelling common factors.` + MX(`(6x)/(3) = 2x; (x² + x)/x = x + 1.`),
    `Cancel factors, not terms.`,
  ],
  [
    'Indices in Algebra',
    `The laws of indices work with letters too.` + MX(`x³ × x⁴ = x⁷; (y²)³ = y⁶.`),
    `Add powers when multiplying.`,
  ],
  [
    'The Difference of Two Squares',
    `a² − b² = (a + b)(a − b).` + MX(`x² − 25 = (x + 5)(x − 5).`),
    `Two squares subtracted factorise neatly.`,
  ],
  [
    'Algebra in Everyday Life',
    `Phone bills, taxi fares and recipes follow algebraic rules.` +
      MX(`a taxi charges ৳50 plus ৳30 per km: cost = 50 + 30k; 6 km costs ৳230.`),
    `Many prices follow a formula.`,
  ],
  [
    'Practice Challenge: Think of a Number',
    `Think of a number, double it, add 6, halve it, subtract your number. You always get 3! Why? (2n + 6) ÷ 2 − n = 3.` +
      MX(`start with 10 → 20 → 26 → 13 → 3.`),
    `Algebra explains number tricks.`,
  ],
]);

U('math', 'Equations & Inequalities', [
  [
    'Solving One-Step Equations',
    `Do the opposite operation to both sides.` + MX(`x − 7 = 12 → x = 19.`),
    `Keep the equation balanced.`,
  ],
  [
    'Solving Two-Step Equations',
    `Undo addition/subtraction first, then multiplication/division.` +
      MX(`3x + 5 = 20 → 3x = 15 → x = 5.`),
    `Undo in reverse order.`,
  ],
  [
    'Unknowns on Both Sides',
    `Collect the letters on one side and numbers on the other.` +
      MX(`5x + 2 = 2x + 14 → 3x = 12 → x = 4.`),
    `Move letters to one side.`,
  ],
  [
    'Equations with Brackets',
    `Expand first, then solve.` + MX(`2(x + 3) = 16 → 2x + 6 = 16 → x = 5.`),
    `Expand, then solve.`,
  ],
  [
    'Equations with Fractions',
    `Multiply both sides by the denominator.` + MX(`x/4 + 3 = 7 → x/4 = 4 → x = 16.`),
    `Clear fractions by multiplying.`,
  ],
  [
    'Checking Solutions',
    `Substitute your answer back into the equation.` + MX(`x = 4 in 5x + 2 = 2x + 14: 22 = 22 ✓.`),
    `Always check by substituting.`,
  ],
  [
    'Forming Equations from Words',
    `Let a letter stand for the unknown and write an equation.` +
      MX(`"Three times a number plus 4 is 31" → 3n + 4 = 31 → n = 9.`),
    `Words become equations.`,
  ],
  [
    'Inequalities',
    `&lt; less than, &gt; greater than, ≤ at most, ≥ at least. Solve like equations, but flip the sign if you multiply or divide by a negative.` +
      MX(`2x + 1 > 9 → x > 4.`),
    `Flip the sign when dividing by a negative.`,
  ],
  [
    'Inequalities on a Number Line',
    `Use an open circle for &lt; or &gt; and a filled circle for ≤ or ≥.` +
      MX(`x ≥ −2: filled circle at −2, arrow to the right.`),
    `Filled circle means "included".`,
  ],
  [
    'Simultaneous Equations: Elimination',
    `Add or subtract equations to remove one letter.` +
      MX(`x + y = 10 and x − y = 4 → add: 2x = 14 → x = 7, y = 3.`),
    `Eliminate one unknown.`,
  ],
  [
    'Simultaneous Equations: Substitution',
    `Rearrange one equation and substitute into the other.` +
      MX(`y = 2x and x + y = 12 → x + 2x = 12 → x = 4, y = 8.`),
    `Substitute to reduce to one unknown.`,
  ],
  [
    'Quadratic Equations by Factorising',
    `Set to 0, factorise, then each bracket can be 0.` +
      MX(`x² − 5x + 6 = 0 → (x − 2)(x − 3) = 0 → x = 2 or 3.`),
    `Quadratics often have two answers.`,
  ],
  [
    'The Quadratic Formula',
    `x = (−b ± √(b² − 4ac)) ÷ 2a solves ax² + bx + c = 0.` +
      MX(`x² + 2x − 8 = 0: x = (−2 ± √36) ÷ 2 = 2 or −4.`),
    `The formula solves every quadratic.`,
  ],
  [
    'Trial and Improvement',
    `Try values and get closer to the answer step by step.` +
      MX(`x³ = 50: 3.6³ = 46.7, 3.7³ = 50.65 → x ≈ 3.68.`),
    `Get closer with each try.`,
  ],
  [
    'Equations in Real Life',
    `Use equations to answer real questions.` +
      MX(`a phone plan costs ৳200 + ৳1 per minute. With ৳500, minutes = (500 − 200) ÷ 1 = 300.`),
    `Equations answer "how many?"`,
  ],
  [
    'Age Problems',
    `Write expressions for each person's age.` +
      MX(
        `Rina is 3 times as old as her brother; in total they are 24 → b + 3b = 24 → brother is 6, Rina 18.`,
      ),
    `Choose one unknown and express the rest.`,
  ],
  [
    'Practice Challenge: Ticket Puzzle',
    `Adult tickets cost ৳200 and child tickets ৳120. A family pays ৳880 for 6 tickets. How many adults?` +
      MX(
        `a + c = 6 and 200a + 120c = 880 → 200a + 120(6 − a) = 880 → 80a = 160 → a = 2 adults, 4 children.`,
      ),
    `Simultaneous equations solve real puzzles.`,
  ],
]);

U('math', 'Graphs & Functions', [
  [
    'Coordinates',
    `A point (x, y) is x across and y up from the origin (0, 0).` +
      MX(`(3, 5) is 3 right and 5 up.`),
    `Along the corridor, then up the stairs.`,
  ],
  [
    'Four Quadrants',
    `Negative x is left of the origin; negative y is below.` + MX(`(−2, −4) is 2 left and 4 down.`),
    `Negatives go left and down.`,
  ],
  [
    'Plotting Straight Lines',
    `Make a table of x values, work out y, then plot and join.` +
      MX(`y = 2x + 1: x = 0 → 1, x = 1 → 3, x = 2 → 5.`),
    `Three points make a reliable line.`,
  ],
  [
    'Gradient (Slope)',
    `Gradient = change in y ÷ change in x.` + MX(`from (1, 2) to (4, 11): (11 − 2) ÷ (4 − 1) = 3.`),
    `Gradient = rise over run.`,
  ],
  [
    'y = mx + c',
    `m is the gradient and c is where the line crosses the y-axis.` +
      MX(`y = 3x − 2 has gradient 3 and crosses the y-axis at −2.`),
    `m is steepness, c is the starting point.`,
  ],
  [
    'Parallel and Perpendicular Lines',
    `Parallel lines have the same gradient. Perpendicular gradients multiply to −1.` +
      MX(`y = 2x + 1 and y = 2x − 5 are parallel; y = −½x is perpendicular to them.`),
    `Parallel = same gradient.`,
  ],
  [
    'Functions',
    `A function is a rule that turns an input into an output: f(x) = 2x + 3.` +
      MX(`f(4) = 2 × 4 + 3 = 11.`),
    `A function is a number machine.`,
  ],
  [
    'Inverse Functions',
    `An inverse function undoes the original.` +
      MX(`f(x) = 2x + 3 → f⁻¹(x) = (x − 3) ÷ 2; f⁻¹(11) = 4.`),
    `Inverse functions run the machine backwards.`,
  ],
  [
    'Quadratic Graphs',
    `y = x² makes a U-shaped curve called a parabola.` +
      MX(`y = x² − 4 crosses the x-axis at x = −2 and x = 2.`),
    `Quadratics make U-shapes.`,
  ],
  [
    'Reading Real-Life Graphs',
    `Graphs show how things change: distance–time, temperature, prices.` +
      MX(`on a distance–time graph, a flat line means stopped.`),
    `A flat distance–time line means not moving.`,
  ],
  [
    'Distance–Time Graphs',
    `The gradient of a distance–time graph is the speed.` +
      MX(`120 km in 2 hours → gradient 60 → 60 km/h.`),
    `Steeper means faster.`,
  ],
  [
    'Conversion Graphs',
    `A straight-line graph can convert between units or currencies.` +
      MX(`a taka–dollar graph lets you read ৳600 ≈ $5 at ৳120 per dollar.`),
    `Read across, then down.`,
  ],
  [
    'Exponential Growth',
    `Exponential graphs grow faster and faster — like compound interest or bacteria doubling.` +
      MX(`2ⁿ: 1, 2, 4, 8, 16, 32…`),
    `Exponential growth doubles again and again.`,
  ],
  [
    'Solving Equations with Graphs',
    `Where two graphs cross is the solution of both equations.` +
      MX(`y = x + 1 and y = 3 − x cross at (1, 2).`),
    `Crossing points are solutions.`,
  ],
  [
    'Graphs of Inequalities',
    `Shade the region that satisfies an inequality.` +
      MX(`y > 2x: shade above the line y = 2x (dashed line because it is not included).`),
    `Dashed lines are not included.`,
  ],
  [
    'Practice Challenge: Phone Plans',
    `Plan A: ৳300 + ৳1 per GB. Plan B: ৳100 + ৳3 per GB. When do they cost the same?` +
      MX(`300 + g = 100 + 3g → g = 100 GB; for less data, Plan B is cheaper.`),
    `Graphs compare choices.`,
  ],
]);

U('math', 'Geometry: Shapes & Angles', [
  [
    'Points, Lines and Angles',
    `A line goes on forever; a line segment has two ends; an angle is the turn between two lines, measured in degrees.` +
      MX(`a full turn is 360°, a right angle is 90°.`),
    `A full turn is 360°.`,
  ],
  [
    'Types of Angles',
    `Acute (less than 90°), right (90°), obtuse (90°–180°), straight (180°), reflex (more than 180°).` +
      MX(`120° is obtuse.`),
    `Acute angles are sharp and small.`,
  ],
  [
    'Measuring Angles',
    `Use a protractor: put the centre on the vertex, line up zero with one arm, read the other arm.` +
      MX(`the hands of a clock at 3:00 make 90°.`),
    `Start from zero on the protractor.`,
  ],
  [
    'Angles on a Line and at a Point',
    `Angles on a straight line add to 180°; angles around a point add to 360°.` +
      MX(`if one angle on a line is 130°, the other is 50°.`),
    `Straight line = 180°.`,
  ],
  [
    'Vertically Opposite Angles',
    `When two lines cross, opposite angles are equal.` +
      MX(`if one angle is 70°, the opposite one is 70° and the others are 110°.`),
    `Opposite angles are equal.`,
  ],
  [
    'Parallel Lines and Angles',
    `Alternate angles (Z) are equal, corresponding angles (F) are equal, co-interior angles (C) add to 180°.` +
      MX(`if a corresponding angle is 65°, the matching one is 65°.`),
    `Look for Z, F and C shapes.`,
  ],
  [
    'Triangles',
    `Angles in a triangle add up to 180°. Types: equilateral (all sides equal), isosceles (two equal), scalene (none equal), right-angled.` +
      MX(`angles 50° and 60° → the third is 70°.`),
    `Triangle angles total 180°.`,
  ],
  [
    'Quadrilaterals',
    `Four-sided shapes: square, rectangle, rhombus, parallelogram, trapezium, kite. Their angles add to 360°.` +
      MX(`three angles 90°, 90°, 120° → the fourth is 60°.`),
    `Quadrilateral angles total 360°.`,
  ],
  [
    'Polygons',
    `Interior angles of an n-sided polygon add to (n − 2) × 180°.` +
      MX(`a hexagon: (6 − 2) × 180 = 720°; each angle of a regular hexagon is 120°.`),
    `(n − 2) × 180°.`,
  ],
  [
    'Exterior Angles',
    `The exterior angles of any polygon add to 360°.` +
      MX(`a regular octagon has exterior angles of 360 ÷ 8 = 45°.`),
    `Exterior angles always total 360°.`,
  ],
  [
    'Circles',
    `Radius (centre to edge), diameter (2 × radius), circumference (distance around), chord, arc, sector and tangent.` +
      MX(`a radius of 7 cm means a diameter of 14 cm.`),
    `Diameter = 2 × radius.`,
  ],
  [
    'Symmetry',
    `Line symmetry: a shape folds onto itself. Rotational symmetry: it looks the same after turning.` +
      MX(`a square has 4 lines of symmetry and rotational symmetry of order 4.`),
    `Count lines and turns.`,
  ],
  [
    'Transformations',
    `Translation (slide), reflection (flip), rotation (turn) and enlargement (resize).` +
      MX(`reflect (3, 2) in the y-axis → (−3, 2).`),
    `Four ways to move a shape.`,
  ],
  [
    'Congruent and Similar Shapes',
    `Congruent shapes are identical; similar shapes have the same angles but different sizes.` +
      MX(`two triangles with sides 3-4-5 and 6-8-10 are similar (scale factor 2).`),
    `Similar = same shape, different size.`,
  ],
  [
    '3D Shapes',
    `Faces, edges and vertices: a cube has 6 faces, 12 edges, 8 vertices. Euler: F + V − E = 2.` +
      MX(`a triangular prism: 5 faces + 6 vertices − 9 edges = 2.`),
    `F + V − E = 2 for many solids.`,
  ],
  [
    'Nets',
    `A net is a flat shape that folds into a 3D shape.` +
      MX(`six squares in a cross shape fold into a cube.`),
    `Nets fold into solids.`,
  ],
  [
    'Bearings',
    `Bearings are angles measured clockwise from north, written with three digits.` +
      MX(`east is 090°, south is 180°, west is 270°.`),
    `Bearings start from north, clockwise.`,
  ],
  [
    'Constructions',
    `With a compass and ruler you can bisect angles, draw perpendicular bisectors and construct triangles accurately.` +
      MX(`to bisect a line, draw equal arcs from both ends and join the crossing points.`),
    `Compass and ruler make exact shapes.`,
  ],
  [
    'Practice Challenge: Angle Detective',
    `In an isosceles triangle, one angle is 40°. What could the other angles be?` +
      MX(`either 40° and 100° (if 40° is a base angle) or 70° and 70° (if 40° is the top angle).`),
    `Some problems have two answers.`,
  ],
]);

U('math', 'Measurement: Perimeter, Area & Volume', [
  [
    'Metric Units',
    `Length: mm, cm, m, km. Mass: g, kg. Capacity: ml, l. 1 km = 1000 m, 1 m = 100 cm, 1 kg = 1000 g, 1 l = 1000 ml.` +
      MX(`2.5 km = 2,500 m.`),
    `Metric units go up in tens, hundreds and thousands.`,
  ],
  [
    'Perimeter',
    `Perimeter is the distance around a shape — add all the sides.` +
      MX(`a 6 m × 4 m rectangle has perimeter 6 + 4 + 6 + 4 = 20 m.`),
    `Perimeter = distance around.`,
  ],
  [
    'Area of Rectangles',
    `Area = length × width, in square units.` + MX(`a 6 m × 4 m room = 24 m².`),
    `Area is measured in square units.`,
  ],
  [
    'Area of Triangles',
    `Area = ½ × base × height (the perpendicular height).` +
      MX(`base 10 cm, height 6 cm → 30 cm².`),
    `A triangle is half a rectangle.`,
  ],
  [
    'Area of Parallelograms and Trapeziums',
    `Parallelogram: base × height. Trapezium: ½ × (a + b) × h.` +
      MX(`a trapezium with parallel sides 5 and 9 and height 4 → ½ × 14 × 4 = 28.`),
    `Average the parallel sides for a trapezium.`,
  ],
  [
    'Circumference of a Circle',
    `C = π × d = 2πr, with π ≈ 3.14.` +
      MX(`a wheel of diameter 50 cm travels 3.14 × 50 = 157 cm per turn.`),
    `C = πd.`,
  ],
  ['Area of a Circle', `A = πr².` + MX(`radius 7 cm → 3.14 × 49 ≈ 153.9 cm².`), `A = πr².`],
  [
    'Compound Shapes',
    `Split into rectangles and triangles, then add (or subtract) areas.` +
      MX(`an L-shape can be split into two rectangles.`),
    `Split complex shapes into simple ones.`,
  ],
  [
    'Volume of Cuboids',
    `Volume = length × width × height, in cubic units.` + MX(`a 5 cm × 4 cm × 3 cm box = 60 cm³.`),
    `Volume uses cubic units.`,
  ],
  [
    'Volume of Prisms and Cylinders',
    `Volume = area of cross-section × length. Cylinder: πr²h.` +
      MX(`a can of radius 4 cm and height 10 cm ≈ 3.14 × 16 × 10 ≈ 502 cm³.`),
    `Cross-section area × length.`,
  ],
  [
    'Surface Area',
    `Add the areas of all the faces.` +
      MX(`a 2 × 3 × 4 cuboid: 2(2×3 + 2×4 + 3×4) = 2(6 + 8 + 12) = 52.`),
    `Surface area = total of all faces.`,
  ],
  [
    'Capacity and Volume',
    `1 cm³ = 1 ml and 1000 cm³ = 1 litre.` +
      MX(`a 20 cm × 10 cm × 10 cm tank holds 2,000 cm³ = 2 litres.`),
    `1000 cm³ = 1 litre.`,
  ],
  [
    'Converting Area Units',
    `1 m² = 10,000 cm² (because 100 × 100).` + MX(`3 m² = 30,000 cm².`),
    `Square the conversion for area.`,
  ],
  [
    'Land Measurement in Bangladesh',
    `Traditional units include the decimal (shotangsho, about 40.5 m², 1/100 acre) and bigha (varies by region, often about 33 decimals).` +
      MX(`an acre is about 4,047 m², so 1 decimal ≈ 40.47 m².`),
    `Local land units vary by region.`,
  ],
  [
    'Time Units',
    `60 seconds = 1 minute, 60 minutes = 1 hour, 24 hours = 1 day, 365 days = 1 year (366 in a leap year).` +
      MX(`3.5 hours = 3 hours 30 minutes = 210 minutes.`),
    `0.5 hours is 30 minutes, not 50.`,
  ],
  [
    'Temperature',
    `Celsius to Fahrenheit: F = C × 9/5 + 32.` + MX(`30°C = 30 × 1.8 + 32 = 86°F.`),
    `Multiply by 1.8 and add 32.`,
  ],
  [
    'Practice Challenge: Paint a Room',
    `A room is 5 m × 4 m with 3 m high walls. One litre of paint covers 10 m². How much paint for the walls?` +
      MX(`perimeter 18 m × 3 m = 54 m² ÷ 10 = 5.4 litres → buy 6 litres.`),
    `Round up when buying materials.`,
  ],
]);

U('math', 'Pythagoras & Trigonometry', [
  [
    "Pythagoras' Theorem",
    `In a right-angled triangle, a² + b² = c², where c is the hypotenuse (longest side).` +
      MX(`legs 3 and 4 → c² = 9 + 16 = 25 → c = 5.`),
    `a² + b² = c².`,
  ],
  [
    'Finding a Shorter Side',
    `Subtract: a² = c² − b².` + MX(`hypotenuse 13, one side 5 → a² = 169 − 25 = 144 → a = 12.`),
    `Subtract to find a shorter side.`,
  ],
  [
    'Pythagorean Triples',
    `Whole-number right triangles: 3-4-5, 5-12-13, 8-15-17, 7-24-25.` +
      MX(`6-8-10 is 3-4-5 doubled.`),
    `3-4-5 is the most famous triple.`,
  ],
  [
    'Pythagoras in Real Life',
    `Ladders, ramps, TV sizes and shortest routes use Pythagoras.` +
      MX(`a 5 m ladder 3 m from a wall reaches 4 m up.`),
    `Ladders make right triangles.`,
  ],
  [
    'Distance Between Two Points',
    `Use Pythagoras on the coordinate grid.` + MX(`from (1, 2) to (4, 6): √(3² + 4²) = 5.`),
    `Distance formula is Pythagoras.`,
  ],
  [
    'Naming Triangle Sides',
    `For an angle θ: the hypotenuse is opposite the right angle, the opposite side faces θ, the adjacent side is next to θ.` +
      MX(`label O, A and H before using trigonometry.`),
    `Label sides first.`,
  ],
  [
    'SOH CAH TOA',
    `sin θ = O/H, cos θ = A/H, tan θ = O/A.` + MX(`H = 10, θ = 30°: O = 10 × sin 30° = 5.`),
    `SOH CAH TOA.`,
  ],
  [
    'Finding Angles',
    `Use inverse trig: θ = sin⁻¹(O/H), etc.` + MX(`O = 5, A = 5 → tan θ = 1 → θ = 45°.`),
    `Inverse trig finds angles.`,
  ],
  [
    'Exact Trig Values',
    `sin 30° = ½, cos 60° = ½, tan 45° = 1, sin 90° = 1, cos 0° = 1.` +
      MX(`a 30° ramp of length 8 m rises 4 m.`),
    `Learn the key angles.`,
  ],
  [
    'Angles of Elevation and Depression',
    `Elevation is looking up from horizontal; depression is looking down.` +
      MX(
        `standing 20 m from a tree, the top is at 40° elevation → height ≈ 20 × tan 40° ≈ 16.8 m.`,
      ),
    `Trig measures heights you can't climb.`,
  ],
  [
    'The Sine Rule',
    `For any triangle: a/sin A = b/sin B = c/sin C.` +
      MX(`useful when you know two angles and one side.`),
    `Sine rule works for any triangle.`,
  ],
  [
    'The Cosine Rule',
    `a² = b² + c² − 2bc cos A.` + MX(`b = 5, c = 7, A = 60° → a² = 25 + 49 − 35 = 39 → a ≈ 6.24.`),
    `Cosine rule extends Pythagoras.`,
  ],
  [
    'Area Using Sine',
    `Area = ½ab sin C.` + MX(`sides 6 and 8 with 30° between → ½ × 6 × 8 × ½ = 12.`),
    `½ab sin C.`,
  ],
  [
    'Practice Challenge: Kite Height',
    `A kite string is 50 m long at 60° to the ground. How high is the kite?` +
      MX(`50 × sin 60° ≈ 50 × 0.866 ≈ 43.3 m.`),
    `Opposite = hypotenuse × sin θ.`,
  ],
]);

U('math', 'Statistics & Probability', [
  [
    'Collecting Data',
    `Data can be collected with surveys, experiments and observation. Tally charts help count.` +
      MX(`a tally of favourite fruits: mango ||||| ||, banana |||.`),
    `Tallies make counting easy.`,
  ],
  [
    'Types of Data',
    `Qualitative (words, like colours) or quantitative (numbers). Numbers can be discrete (counts) or continuous (measurements).` +
      MX(`shoe size is discrete; height is continuous.`),
    `Counts are discrete; measurements are continuous.`,
  ],
  [
    'Bar Charts and Pictograms',
    `Bar charts compare categories; pictograms use symbols.` +
      MX(`a pictogram where 🍎 = 4 votes: 🍎🍎🍎 = 12 votes.`),
    `Always include a key.`,
  ],
  [
    'Pie Charts',
    `Each slice is a fraction of 360°.` + MX(`10 out of 40 students → 10/40 × 360 = 90°.`),
    `Slice angle = fraction × 360°.`,
  ],
  [
    'Line Graphs',
    `Line graphs show change over time.` +
      MX(`monthly rainfall in Dhaka rises sharply in June and July.`),
    `Line graphs show trends.`,
  ],
  [
    'The Mean',
    `Add all the values and divide by how many there are.` +
      MX(`4, 7, 9, 10 → mean = 30 ÷ 4 = 7.5.`),
    `Mean = total ÷ count.`,
  ],
  [
    'The Median',
    `The middle value when the data is in order.` +
      MX(`3, 5, 8, 9, 12 → median 8; for an even count, average the two middle values.`),
    `Order the data first.`,
  ],
  ['The Mode', `The most common value.` + MX(`2, 3, 3, 5, 7 → mode 3.`), `Mode = most often.`],
  [
    'The Range',
    `Range = largest − smallest. It measures how spread out data is.` +
      MX(`12, 5, 9, 20 → range = 20 − 5 = 15.`),
    `Range shows spread.`,
  ],
  [
    'Choosing an Average',
    `The mean uses all data but is affected by extreme values; the median is better when there are outliers.` +
      MX(`salaries ৳20k, 22k, 25k, 300k → median 23.5k is fairer than mean 91.75k.`),
    `Outliers distort the mean.`,
  ],
  [
    'Scatter Graphs and Correlation',
    `Scatter graphs show relationships: positive, negative or no correlation.` +
      MX(`hours studied and test scores usually show positive correlation.`),
    `Correlation is not causation.`,
  ],
  [
    'Misleading Graphs',
    `Watch for axes that don't start at zero, uneven scales and 3D effects that exaggerate.` +
      MX(`a bar chart starting at 90 can make 92 vs 95 look like a huge difference.`),
    `Check the axis before believing a graph.`,
  ],
  [
    'Probability Basics',
    `Probability = favourable outcomes ÷ total outcomes, from 0 (impossible) to 1 (certain).` +
      MX(`rolling a 6 on a dice: 1/6.`),
    `0 is impossible, 1 is certain.`,
  ],
  [
    'Complementary Events',
    `P(not A) = 1 − P(A).` + MX(`P(rain) = 0.3 → P(no rain) = 0.7.`),
    `Probabilities of all outcomes add to 1.`,
  ],
  [
    'Listing Outcomes',
    `Use lists or sample space diagrams for combined events.` +
      MX(`two coins: HH, HT, TH, TT → P(two heads) = 1/4.`),
    `List every possible outcome.`,
  ],
  [
    'Independent Events',
    `For independent events, multiply probabilities.` + MX(`P(6 then 6) = 1/6 × 1/6 = 1/36.`),
    `AND means multiply (for independent events).`,
  ],
  [
    'Tree Diagrams',
    `Tree diagrams show two-step events; multiply along branches, add between outcomes.` +
      MX(
        `a bag with 3 red and 2 blue, picking twice with replacement: P(red, red) = 3/5 × 3/5 = 9/25.`,
      ),
    `Multiply along branches.`,
  ],
  [
    'Expected Results',
    `Expected number = probability × number of trials.` +
      MX(`flip a coin 50 times → expect about 25 heads.`),
    `Expect probability × trials.`,
  ],
  [
    'Relative Frequency',
    `Experimental probability = times it happened ÷ number of trials. More trials give better estimates.` +
      MX(`a drawing pin lands point-up 37 times in 100 → about 0.37.`),
    `More trials, better estimates.`,
  ],
  [
    'Practice Challenge: Class Survey',
    `Survey 20 classmates on hours of sleep, then find the mean, median, mode and range and draw a bar chart.` +
      MX(`data 7, 8, 8, 9, 6… → compare mean and median.`),
    `Real data makes statistics meaningful.`,
  ],
]);

U('math', 'Number Theory, Sequences & Problem Solving', [
  [
    'Sequences',
    `A sequence is an ordered list following a rule.` + MX(`3, 7, 11, 15… adds 4 each time.`),
    `Find the rule between terms.`,
  ],
  [
    'The nth Term of Linear Sequences',
    `For a sequence that adds d each time: nth term = dn + (first term − d).` +
      MX(`3, 7, 11, 15… → 4n − 1; the 10th term is 39.`),
    `nth term = dn + c.`,
  ],
  [
    'Geometric Sequences',
    `Each term is multiplied by the same number.` + MX(`2, 6, 18, 54… × 3 each time.`),
    `Multiply by the common ratio.`,
  ],
  [
    'Fibonacci Numbers',
    `Each term is the sum of the two before: 1, 1, 2, 3, 5, 8, 13, 21… They appear in sunflowers and pine cones.` +
      MX(`the next term after 13, 21 is 34.`),
    `Add the two previous terms.`,
  ],
  [
    'Triangular and Square Numbers',
    `Triangular numbers: 1, 3, 6, 10, 15 (n(n + 1)/2). Square numbers: 1, 4, 9, 16, 25.` +
      MX(`the 10th triangular number is 10 × 11 ÷ 2 = 55.`),
    `Shapes make number patterns.`,
  ],
  [
    "Number Patterns in Pascal's Triangle",
    `Each number is the sum of the two above it. It contains counting numbers, triangular numbers and powers of 2 (row sums).` +
      MX(`row 4: 1 4 6 4 1 adds to 16 = 2⁴.`),
    `Pascal's triangle is full of patterns.`,
  ],
  [
    'Binary Numbers',
    `Computers use base 2: places are 1, 2, 4, 8, 16…` + MX(`1011₂ = 8 + 0 + 2 + 1 = 11.`),
    `Binary uses only 0 and 1.`,
  ],
  [
    'Sets and Venn Diagrams',
    `A set is a collection; Venn diagrams show overlaps (intersection ∩) and combinations (union ∪).` +
      MX(`15 like tea, 10 like coffee, 4 like both → 21 like at least one.`),
    `Don't count the overlap twice.`,
  ],
  [
    'Logic Puzzles',
    `Use clues one at a time, ruling out impossible options with a grid.` +
      MX(`"Ali isn't first; Bina is before Ali; Chandra is last" → Bina, Ali, Chandra.`),
    `Eliminate impossibilities.`,
  ],
  [
    'Proof',
    `A proof shows something is always true, not just in examples.` +
      MX(`the sum of two even numbers 2a + 2b = 2(a + b) is always even.`),
    `Examples aren't proof — algebra is.`,
  ],
  [
    'Counting Principle',
    `If one choice has m options and another has n, together there are m × n.` +
      MX(`3 shirts and 4 trousers → 12 outfits.`),
    `Multiply the choices.`,
  ],
  [
    'Permutations',
    `Arrangements where order matters: n! = n × (n − 1) × … × 1.` +
      MX(`4 people in a line: 4! = 24 ways.`),
    `n! counts arrangements.`,
  ],
  [
    'Money Maths: Budgeting',
    `Income − spending = saving. Track needs, wants and savings.` +
      MX(`৳5,000 pocket money, ৳3,200 spent → ৳1,800 saved (36%).`),
    `Budgeting is everyday maths.`,
  ],
  [
    'Maths Puzzles and Riddles',
    `Puzzles build reasoning.` +
      MX(
        `"A bat and ball cost ৳110; the bat costs ৳100 more than the ball. The ball costs?" → ৳5, not ৳10.`,
      ),
    `Check puzzle answers carefully.`,
  ],
  [
    'Big Ideas: Infinity',
    `There are infinitely many whole numbers and primes; some infinities are even bigger than others (Georg Cantor).` +
      MX(`there is always a bigger number: just add 1.`),
    `Numbers never end.`,
  ],
  [
    'Maths Careers',
    `Engineers, data scientists, economists, architects, programmers, doctors and pilots all use maths every day.` +
      MX(`a pilot calculates fuel from distance and fuel use per hour.`),
    `Maths opens many careers.`,
  ],
  [
    'Practice Challenge: Chessboard Rice',
    `Put 1 grain of rice on the first square of a chessboard, 2 on the next, 4 on the next… How many on the 64th square?` +
      MX(`2⁶³ ≈ 9.2 × 10¹⁸ grains — more rice than the world has ever grown!`),
    `Doubling grows unbelievably fast.`,
  ],
]);
