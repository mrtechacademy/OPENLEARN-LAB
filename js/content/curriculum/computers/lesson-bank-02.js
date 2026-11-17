/* ===== COMPUTERS — advanced course (lessons 251–450) part A ===== */
U('computers', 'History of Computing', [
  [
    'Counting Before Computers',
    `People counted with fingers, tally marks, pebbles and the abacus. The word "calculate" comes from the Latin for small stone.`,
    `Calculating began with pebbles.`,
  ],
  [
    "Charles Babbage's Engines",
    `Babbage designed the Difference Engine and the Analytical Engine in the 1800s — a mechanical general-purpose computer that was never completed.`,
    `A Difference Engine was finally built in 1991 — and it worked.`,
  ],
  [
    "Ada Lovelace's Program",
    `Ada Lovelace wrote notes on the Analytical Engine including an algorithm to calculate Bernoulli numbers, often called the first computer program.`,
    `Lovelace imagined computers making music.`,
  ],
  [
    'Punched Cards and Tabulators',
    `Herman Hollerith's punched-card tabulators sped up the 1890 US census; his company later became part of IBM.`,
    `Punched cards stored data for decades.`,
  ],
  [
    'Alan Turing',
    `Turing described the "Turing machine", a model of all computation, helped break wartime codes and proposed the Turing Test for machine intelligence.`,
    `Turing is a founder of computer science.`,
  ],
  [
    'Codebreaking at Bletchley Park',
    `During World War II, codebreakers used machines like the Bombe and Colossus to read enemy messages.`,
    `Colossus was an early electronic computer.`,
  ],
  [
    'ENIAC and Its Programmers',
    `ENIAC (1945) was a huge electronic computer with about 18,000 vacuum tubes; it was programmed by a team of women by setting switches and cables.`,
    `ENIAC's first programmers were six women.`,
  ],
  [
    'Stored-Program Computers',
    `Storing programs in memory alongside data (the von Neumann design) made computers flexible — the model most computers still use.`,
    `Programs and data share the same memory.`,
  ],
  [
    'The Transistor Revolution',
    `Transistors (1947) replaced vacuum tubes, making computers smaller, cheaper, cooler and more reliable.`,
    `A phone chip has billions of transistors.`,
  ],
  [
    'Mainframes',
    `Big companies and governments used mainframe computers from the 1950s; many banks still use mainframes today.`,
    `Mainframes still process many bank transactions.`,
  ],
  [
    "Moore's Law Through History",
    `Gordon Moore observed in 1965 that the number of transistors on chips was doubling regularly — roughly every two years — driving decades of progress.`,
    `Moore's Law is slowing as transistors near atomic sizes.`,
  ],
  [
    'The Home Computer Boom',
    `In the late 1970s and 1980s, computers like the Apple II, Commodore 64 and ZX Spectrum entered homes and schools.`,
    `Many programmers started on home computers.`,
  ],
  [
    'The IBM PC and Windows',
    `The IBM PC (1981) set a standard; Microsoft's operating systems, and later Windows, came to dominate personal computers.`,
    `"PC compatible" became a standard.`,
  ],
  [
    'The Macintosh and GUIs',
    `Apple's Macintosh (1984) popularised graphical interfaces with windows, icons and a mouse, ideas developed at Xerox PARC.`,
    `Xerox PARC invented many GUI ideas.`,
  ],
  [
    'The Rise of Linux',
    `Linus Torvalds released the Linux kernel in 1991; it now runs most servers, supercomputers and Android phones.`,
    `All of the top 500 supercomputers run Linux.`,
  ],
  [
    'The Dot-Com Era',
    `In the late 1990s, internet companies boomed, then many crashed in 2000 — but online shopping, search and email survived and grew.`,
    `Some survivors became giants.`,
  ],
  [
    'The Smartphone Era',
    `From 2007, smartphones put the internet, cameras and apps in billions of pockets.`,
    `Smartphones are now the main computer for many people.`,
  ],
  [
    'Computing in Bangladesh',
    `Bangladesh's first computer, an IBM 1620, arrived in 1964 at the Atomic Energy Centre in Dhaka. Today, Bangladesh has a large IT outsourcing and freelancing sector.`,
    `Bangladesh has one of the largest freelancer communities.`,
  ],
  [
    'The AI Era',
    `Since the 2010s, deep learning and large language models have made AI assistants, translation and image generation widely available.`,
    `AI is the latest computing revolution.`,
  ],
  [
    'Activity: Computing Timeline',
    `Make a timeline from the abacus to AI with 15 milestones. Add one picture or drawing for each.`,
    `Timelines show how fast change has been.`,
  ],
]);
U('computers', 'How Computers Compute', [
  [
    'Binary Numbers in Depth',
    `Binary uses only 0 and 1. Each place is worth double the one to its right: 1, 2, 4, 8, 16… So 1011 = 8+0+2+1 = 11.`,
    `1011 in binary is 11.`,
  ],
  [
    'Converting Decimal to Binary',
    `Divide by 2 repeatedly and write down remainders from bottom to top. 13 → 1101.`,
    `13 in binary is 1101.`,
  ],
  [
    'Hexadecimal',
    `Hex uses 16 symbols: 0–9 and A–F. One hex digit equals four bits. Colours like #FF0000 (red) use hex.`,
    `FF in hex is 255.`,
  ],
  [
    'Bits, Bytes and Units',
    `8 bits = 1 byte. Kilobyte, megabyte, gigabyte and terabyte are each about a thousand times larger.`,
    `A terabyte is about a million megabytes.`,
  ],
  [
    'Representing Text: ASCII and Unicode',
    `Computers store letters as numbers: in ASCII, "A" is 65. Unicode covers every script, including Bangla and emoji.`,
    `Unicode lets computers show Bangla text.`,
  ],
  [
    'Representing Images',
    `Images are grids of pixels; each pixel stores colour as red, green and blue values from 0 to 255.`,
    `More pixels means more detail.`,
  ],
  [
    'Representing Sound',
    `Sound is sampled thousands of times a second and each sample stored as a number. CDs use 44,100 samples per second.`,
    `Digital sound is a list of numbers.`,
  ],
  [
    'Logic Gates in Depth',
    `Logic gates (AND, OR, NOT, XOR) take bits as inputs and output bits. They are built from transistors.`,
    `AND outputs 1 only if both inputs are 1.`,
  ],
  [
    'Truth Tables',
    `A truth table lists all inputs and outputs for a logic circuit. For OR: 0,0→0; 0,1→1; 1,0→1; 1,1→1.`,
    `Truth tables describe logic precisely.`,
  ],
  [
    'Building an Adder',
    `Combining XOR and AND gates makes a half adder that adds two bits; chaining adders adds bigger numbers.`,
    `Computers add using logic gates.`,
  ],
  [
    'The Fetch-Decode-Execute Cycle',
    `The CPU repeatedly fetches an instruction from memory, decodes it and executes it — billions of times per second.`,
    `Every program runs through this cycle.`,
  ],
  [
    'Registers and the ALU',
    `Registers are tiny, super-fast storage inside the CPU; the Arithmetic Logic Unit (ALU) does calculations and comparisons.`,
    `The ALU is the CPU's calculator.`,
  ],
  [
    'Machine Code and Assembly',
    `Machine code is binary instructions the CPU runs. Assembly language uses short words like MOV and ADD to represent them.`,
    `High-level code is translated into machine code.`,
  ],
  [
    'Compression',
    `Compression makes files smaller. Lossless (ZIP, PNG) keeps everything; lossy (JPEG, MP3) removes less noticeable detail.`,
    `ZIP files lose nothing when unzipped.`,
  ],
  [
    'Error Detection',
    `Parity bits and checksums help detect errors when data is sent or stored.`,
    `A parity bit makes the count of 1s even or odd.`,
  ],
  [
    'Floating-Point Numbers',
    `Computers store decimals in floating point, which can cause tiny rounding errors: 0.1 + 0.2 gives 0.30000000000000004 in many languages.`,
    `Computers can't store 0.1 exactly.`,
  ],
  [
    'Boolean Logic in Programs',
    `Programs use true/false conditions with AND, OR and NOT to make decisions.`,
    `if (raining && cold) → take a coat.`,
  ],
  [
    'Clock Signals',
    `A clock signal keeps CPU parts in step. A 3 GHz clock ticks three billion times a second.`,
    `GHz means billions of cycles per second.`,
  ],
  [
    'Memory Addresses',
    `Every byte in memory has an address, like a house number, so the CPU can find data.`,
    `Pointers store memory addresses.`,
  ],
  [
    'Activity: Binary Converter',
    `This page converts a number to binary and hex. Try 13, 255 and 1000.`,
    `toString(2) gives binary.`,
    `<input id="n" type="number" value="13">
<button onclick="go()">Convert</button>
<p id="out"></p>
<script>
function go(){
  var n = parseInt(document.getElementById('n').value, 10);
  document.getElementById('out').textContent =
    'Binary: ' + n.toString(2) + '   Hex: ' + n.toString(16).toUpperCase();
}
go();
</script>`,
  ],
]);
U('computers', 'JavaScript Basics', [
  [
    'What Is JavaScript?',
    `JavaScript is the programming language of web pages. It makes pages interactive — buttons, games, forms and animations.`,
    `Every web browser runs JavaScript.`,
    `<button onclick="this.textContent='You clicked me!'">Click me</button>`,
  ],
  [
    'Variables with let and const',
    `Use let for values that change and const for values that don't.`,
    `Prefer const unless a value must change.`,
    `<p id="o"></p>
<script>
const name = 'Rina';
let score = 0;
score = score + 10;
document.getElementById('o').textContent = name + ' has ' + score + ' points';
</script>`,
  ],
  [
    'Data Types in JavaScript',
    `Main types: number, string, boolean, null, undefined, object and array. typeof tells you the type.`,
    `typeof 5 is "number".`,
    `<pre id="o"></pre>
<script>
var items = [5, 'hello', true, null, [1,2], {a:1}];
document.getElementById('o').textContent =
  items.map(function(x){ return JSON.stringify(x) + ' : ' + typeof x; }).join('\\n');
</script>`,
  ],
  [
    'Operators',
    `Arithmetic (+ - * / %), comparison (=== !== < >) and logical (&& || !) operators combine values.`,
    `Use === to compare without type conversion.`,
    `<pre id="o"></pre>
<script>
var lines = ['7 % 3 = ' + (7 % 3), '5 === "5" is ' + (5 === '5'), 'true && false is ' + (true && false)];
document.getElementById('o').textContent = lines.join('\\n');
</script>`,
  ],
  [
    'If and Else in JavaScript',
    `if runs code only when a condition is true; else handles the other case.`,
    `Conditions let programs decide.`,
    `<input id="age" type="number" value="15"> <button onclick="check()">Check</button>
<p id="o"></p>
<script>
function check(){
  var a = Number(document.getElementById('age').value);
  var msg;
  if (a >= 18) { msg = 'Adult'; } else if (a >= 13) { msg = 'Teenager'; } else { msg = 'Child'; }
  document.getElementById('o').textContent = msg;
}
check();
</script>`,
  ],
  [
    'Loops in JavaScript',
    `for and while loops repeat code. for (let i = 1; i <= 5; i++) counts from 1 to 5.`,
    `Loops save writing the same code many times.`,
    `<pre id="o"></pre>
<script>
var out = '';
for (var i = 1; i <= 10; i++) { out += '7 x ' + i + ' = ' + (7 * i) + '\\n'; }
document.getElementById('o').textContent = out;
</script>`,
  ],
  [
    'Functions in JavaScript',
    `Functions package reusable code. They take parameters and can return a value.`,
    `Name functions after what they do.`,
    `<p id="o"></p>
<script>
function area(w, h) { return w * h; }
document.getElementById('o').textContent = 'Area of 4 by 6 = ' + area(4, 6);
</script>`,
  ],
  [
    'Arrays in JavaScript',
    `Arrays hold lists. Use push to add, length to count and map/filter to transform.`,
    `Array indexes start at 0.`,
    `<pre id="o"></pre>
<script>
var marks = [72, 85, 90, 64];
marks.push(78);
var high = marks.filter(function(m){ return m >= 80; });
document.getElementById('o').textContent = 'All: ' + marks + '\\nCount: ' + marks.length + '\\n80+: ' + high;
</script>`,
  ],
  [
    'Objects in JavaScript',
    `Objects store named properties: {name: 'Rina', age: 14}. Access with dot notation.`,
    `Objects group related data.`,
    `<p id="o"></p>
<script>
var student = { name: 'Rina', age: 14, subjects: ['Maths', 'Science'] };
document.getElementById('o').textContent = student.name + ' studies ' + student.subjects.join(' and ');
</script>`,
  ],
  [
    'The DOM',
    `The Document Object Model lets JavaScript find and change page elements, e.g. document.getElementById.`,
    `JavaScript changes pages through the DOM.`,
    `<h2 id="title">Hello</h2>
<button onclick="document.getElementById('title').style.color='crimson'">Make it red</button>`,
  ],
  [
    'Events',
    `Events like click, input and keydown trigger functions with addEventListener.`,
    `Events make pages respond to users.`,
    `<input id="t" placeholder="Type here">
<p id="o"></p>
<script>
document.getElementById('t').addEventListener('input', function(e){
  document.getElementById('o').textContent = 'Characters: ' + e.target.value.length;
});
</script>`,
  ],
  [
    'Creating Elements',
    `document.createElement and appendChild add new elements to a page.`,
    `Pages can build themselves with code.`,
    `<button onclick="add()">Add item</button>
<ul id="list"></ul>
<script>
var n = 0;
function add(){ var li = document.createElement('li'); n++; li.textContent = 'Item ' + n; document.getElementById('list').appendChild(li); }
</script>`,
  ],
  [
    'Strings in JavaScript',
    `Strings have methods like toUpperCase, includes, slice and split.`,
    `Strings are immutable — methods return new strings.`,
    `<pre id="o"></pre>
<script>
var s = 'Learning is fun';
document.getElementById('o').textContent = [s.toUpperCase(), s.includes('fun'), s.slice(0, 8), s.split(' ').length + ' words'].join('\\n');
</script>`,
  ],
  [
    'Math and Random Numbers',
    `Math.random() gives a number from 0 up to 1; combine with Math.floor to roll dice.`,
    `Random numbers make games unpredictable.`,
    `<button onclick="roll()">Roll dice</button> <span id="o" style="font-size:2em"></span>
<script>
function roll(){ document.getElementById('o').textContent = Math.floor(Math.random() * 6) + 1; }
roll();
</script>`,
  ],
  [
    'Timers',
    `setTimeout runs code once after a delay; setInterval repeats it.`,
    `Timers drive clocks and animations.`,
    `<h2 id="c">0</h2>
<script>
var t = 0;
setInterval(function(){ t++; document.getElementById('c').textContent = t; }, 1000);
</script>`,
  ],
  [
    'Local Storage',
    `localStorage saves small data in the browser so it remains after reload.`,
    `Never store passwords in localStorage.`,
    `<button onclick="count()">Visit counter</button> <span id="o"></span>
<script>
function count(){
  var v = 0;
  try { v = Number(localStorage.getItem('visits') || 0) + 1; localStorage.setItem('visits', v); } catch(e) { v = 'storage blocked'; }
  document.getElementById('o').textContent = v;
}
</script>`,
  ],
  [
    'JSON',
    `JSON is a text format for data. JSON.stringify turns objects into text; JSON.parse turns text back.`,
    `APIs usually send JSON.`,
    `<pre id="o"></pre>
<script>
var obj = { city: 'Dhaka', rivers: ['Buriganga', 'Turag'] };
var text = JSON.stringify(obj);
document.getElementById('o').textContent = text + '\\n' + JSON.parse(text).rivers[0];
</script>`,
  ],
  [
    'Debugging with the Console',
    `console.log prints values in the browser's developer tools (press F12). Read error messages carefully — they show the line number.`,
    `The console is your best debugging friend.`,
  ],
  [
    'Drawing on Canvas',
    `The canvas element lets JavaScript draw shapes, lines and images — the basis of many web games.`,
    `fillRect draws a filled rectangle.`,
    `<canvas id="c" width="300" height="150" style="border:1px solid #ccc"></canvas>
<script>
var ctx = document.getElementById('c').getContext('2d');
ctx.fillStyle = '#006a4e'; ctx.fillRect(0, 0, 300, 150);
ctx.fillStyle = '#f42a41'; ctx.beginPath(); ctx.arc(135, 75, 45, 0, Math.PI * 2); ctx.fill();
</script>`,
  ],
  [
    'Project: To-Do List',
    `Combine inputs, events, arrays and the DOM to build a simple to-do list.`,
    `Small projects build real skills.`,
    `<input id="t" placeholder="New task"> <button onclick="add()">Add</button>
<ul id="l"></ul>
<script>
function add(){
  var t = document.getElementById('t');
  if (!t.value.trim()) return;
  var li = document.createElement('li');
  li.textContent = t.value;
  li.onclick = function(){ li.style.textDecoration = 'line-through'; };
  document.getElementById('l').appendChild(li);
  t.value = '';
}
</script>`,
  ],
]);
U('computers', 'Algorithms in Practice', [
  [
    'What Makes a Good Algorithm?',
    `A good algorithm is correct, finishes, is efficient and is clear enough for others to understand.`,
    `Correct first, then fast.`,
  ],
  [
    'Linear Search in Code',
    `Linear search checks each item in turn until it finds the target.`,
    `Linear search works on unsorted lists.`,
    `<p id="o"></p>
<script>
function find(list, target){ for (var i = 0; i < list.length; i++) { if (list[i] === target) return i; } return -1; }
document.getElementById('o').textContent = 'Position of 42: ' + find([5, 17, 42, 8], 42);
</script>`,
  ],
  [
    'Binary Search in Code',
    `Binary search halves a sorted list each step — finding an item among a million in about 20 steps.`,
    `Binary search needs sorted data.`,
    `<p id="o"></p>
<script>
function bsearch(a, x){
  var lo = 0, hi = a.length - 1, steps = 0;
  while (lo <= hi) { steps++; var mid = Math.floor((lo + hi) / 2);
    if (a[mid] === x) return 'found at ' + mid + ' in ' + steps + ' steps';
    if (a[mid] < x) lo = mid + 1; else hi = mid - 1; }
  return 'not found';
}
var arr = []; for (var i = 0; i < 1000; i++) arr.push(i * 2);
document.getElementById('o').textContent = bsearch(arr, 1234);
</script>`,
  ],
  [
    'Bubble Sort in Code',
    `Bubble sort repeatedly swaps neighbouring items that are in the wrong order. Simple but slow for big lists.`,
    `Bubble sort takes about n² steps.`,
    `<p id="o"></p>
<script>
var a = [5, 2, 9, 1, 7];
for (var i = 0; i < a.length; i++) for (var j = 0; j < a.length - 1 - i; j++)
  if (a[j] > a[j + 1]) { var t = a[j]; a[j] = a[j + 1]; a[j + 1] = t; }
document.getElementById('o').textContent = a.join(', ');
</script>`,
  ],
  [
    'Merge Sort',
    `Merge sort splits a list in half, sorts each half, then merges them. It takes about n log n steps — much faster for large lists.`,
    `Divide and conquer makes sorting fast.`,
  ],
  [
    'Greedy Algorithms',
    `Greedy algorithms pick the best option at each step, like giving change with the largest coins first.`,
    `Greedy is simple but not always optimal.`,
  ],
  [
    'Divide and Conquer',
    `Break a problem into smaller problems, solve them and combine results — used in merge sort and binary search.`,
    `Big problems become small ones.`,
  ],
  [
    'Shortest Path',
    `Algorithms like Dijkstra's find the shortest route in a network — used in maps and internet routing.`,
    `Map apps use shortest-path algorithms.`,
  ],
  [
    'Hashing in Practice',
    `A hash function turns data into a fixed-size number, letting dictionaries find items almost instantly.`,
    `Hash tables make lookups fast.`,
  ],
  [
    'Counting and Frequency',
    `Counting how often items appear is a common task — useful for word counts and votes.`,
    `Objects make great counters.`,
    `<textarea id="t" rows="3" cols="40">the cat and the dog and the bird</textarea><br><button onclick="go()">Count words</button>
<pre id="o"></pre>
<script>
function go(){
  var c = {};
  document.getElementById('t').value.toLowerCase().split(/\\s+/).forEach(function(w){ if (w) c[w] = (c[w] || 0) + 1; });
  document.getElementById('o').textContent = JSON.stringify(c, null, 1);
}
go();
</script>`,
  ],
  [
    'Prime Number Checker',
    `To test if n is prime, check divisors up to its square root.`,
    `Only check up to √n.`,
    `<input id="n" type="number" value="97"> <button onclick="go()">Is it prime?</button> <span id="o"></span>
<script>
function isPrime(n){ if (n < 2) return false; for (var d = 2; d * d <= n; d++) if (n % d === 0) return false; return true; }
function go(){ var n = Number(document.getElementById('n').value); document.getElementById('o').textContent = isPrime(n) ? 'Prime' : 'Not prime'; }
go();
</script>`,
  ],
  [
    'Fibonacci Numbers',
    `Each Fibonacci number is the sum of the two before: 0, 1, 1, 2, 3, 5, 8… They appear in nature and puzzles.`,
    `A loop computes Fibonacci quickly.`,
    `<p id="o"></p>
<script>
var f = [0, 1];
while (f.length < 20) f.push(f[f.length - 1] + f[f.length - 2]);
document.getElementById('o').textContent = f.join(', ');
</script>`,
  ],
  [
    'Brute Force',
    `Brute force tries every possibility. It's simple but becomes impossibly slow as problems grow — which is why long passwords are safe.`,
    `Each extra password character multiplies the possibilities.`,
  ],
  [
    'Backtracking',
    `Backtracking tries options and undoes them when they fail — used for Sudoku solvers and mazes.`,
    `Try, fail, step back, try again.`,
  ],
  [
    'Dynamic Programming',
    `Dynamic programming stores answers to smaller sub-problems to avoid repeating work.`,
    `Remember answers instead of recomputing.`,
  ],
  [
    'Randomised Algorithms',
    `Some algorithms use randomness, like shuffling a deck fairly or estimating π by random dots.`,
    `Randomness can solve problems.`,
    `<p id="o"></p>
<script>
var inside = 0, N = 100000;
for (var i = 0; i < N; i++) { var x = Math.random(), y = Math.random(); if (x * x + y * y <= 1) inside++; }
document.getElementById('o').textContent = 'Estimated pi: ' + (4 * inside / N).toFixed(4);
</script>`,
  ],
  [
    'Algorithms in Daily Life',
    `Recipes, directions and timetables are algorithms; social feeds and search engines use complex ones.`,
    `You use algorithms every day.`,
  ],
  [
    'Algorithm Efficiency in Practice',
    `Doubling the data doubles linear time but quadruples quadratic time. Choosing the right algorithm matters most for big data.`,
    `Good algorithms beat faster hardware.`,
  ],
  [
    'Testing Algorithms',
    `Test with normal, edge (empty, one item, huge) and wrong inputs to be confident an algorithm works.`,
    `Edge cases find most bugs.`,
  ],
  [
    'Project: Number Guessing Game',
    `The computer picks a number; the player guesses with "higher/lower" hints. The best strategy is binary search!`,
    `Binary search wins guessing games.`,
    `<p>Guess my number (1–100):</p><input id="g" type="number"> <button onclick="go()">Guess</button>
<p id="o"></p>
<script>
var secret = Math.floor(Math.random() * 100) + 1, tries = 0;
function go(){
  var g = Number(document.getElementById('g').value); tries++;
  var o = document.getElementById('o');
  if (g === secret) o.textContent = 'Correct in ' + tries + ' tries!';
  else o.textContent = g < secret ? 'Higher!' : 'Lower!';
}
</script>`,
  ],
]);
U('computers', 'Graphics, Media & Design', [
  [
    'Pixels and Resolution',
    `Screens are grids of pixels. Resolution like 1920×1080 tells how many. Higher pixel density looks sharper.`,
    `Full HD is 1920×1080 pixels.`,
  ],
  [
    'Colour Models: RGB and CMYK',
    `Screens mix red, green and blue light (RGB); printers mix cyan, magenta, yellow and black ink (CMYK).`,
    `Screens add light; printers subtract it.`,
  ],
  [
    'Raster and Vector Graphics',
    `Raster images are pixel grids (photos); vector images are shapes defined by maths (logos) and scale without blurring.`,
    `SVG logos stay sharp at any size.`,
    `<svg width="200" height="120" viewBox="0 0 200 120">
<rect x="10" y="10" width="80" height="80" rx="12" fill="#4f46e5"/>
<circle cx="140" cy="50" r="40" fill="#f59e0b"/>
<text x="20" y="112" font-size="14">Vector shapes</text>
</svg>`,
  ],
  [
    'Image File Formats',
    `JPEG for photos, PNG for sharp graphics with transparency, GIF for simple animations, WebP for small web images, SVG for vectors.`,
    `Pick the format for the job.`,
  ],
  [
    'Photo Editing Basics',
    `Crop, adjust brightness/contrast, fix colour and resize. Free tools include GIMP and Photopea.`,
    `Always keep the original photo.`,
  ],
  [
    'Graphic Design Principles',
    `Contrast, alignment, repetition and proximity (CARP) make designs clear and attractive.`,
    `Good design guides the eye.`,
  ],
  [
    'Typography',
    `Fonts carry tone. Serif fonts feel classic; sans-serif fonts look clean on screens. Limit designs to two fonts.`,
    `Readable text beats fancy fonts.`,
  ],
  [
    'Video Editing Basics',
    `Cut clips, arrange them on a timeline, add titles, music and transitions. Free editors include Shotcut and DaVinci Resolve.`,
    `Keep videos short and focused.`,
  ],
  [
    'Frame Rate and Video Formats',
    `Video is many images per second — 24, 30 or 60 frames per second. MP4 with H.264 is widely compatible.`,
    `Films are traditionally 24 fps.`,
  ],
  [
    'Audio Editing',
    `Audacity lets you record, trim, remove noise and mix audio for podcasts and projects.`,
    `Good audio matters more than perfect video.`,
  ],
  [
    '3D Graphics Basics',
    `3D graphics use meshes of triangles, materials and lights, rendered into 2D images by the GPU.`,
    `Everything in 3D games is made of triangles.`,
  ],
  [
    'Animation on the Web',
    `CSS animations and transitions make web pages move smoothly without JavaScript.`,
    `Use animation to guide, not distract.`,
    `<style>
.ball{width:40px;height:40px;border-radius:50%;background:#10b981;animation:bounce 1s infinite alternate}
@keyframes bounce{from{transform:translateY(0)}to{transform:translateY(80px)}}
</style>
<div class="ball"></div>`,
  ],
  [
    'Colour Accessibility',
    `About 1 in 12 men have some colour vision deficiency. Don't rely on colour alone; ensure enough contrast.`,
    `Use labels as well as colours.`,
  ],
  [
    'Icons and Logos',
    `Simple, recognisable icons help users navigate. Logos should work small and in one colour.`,
    `A good icon is understood instantly.`,
  ],
  [
    'User Interface Design',
    `Good UIs are consistent, give feedback, prevent errors and keep important actions visible.`,
    `Users shouldn't have to think hard.`,
  ],
  [
    'Digital Photography Tips',
    `Use the rule of thirds, good light, steady hands and clean lenses for better photos.`,
    `Light is the most important part of a photo.`,
  ],
  [
    'Copyright and Creative Commons',
    `Images and music are usually copyrighted. Creative Commons licences let creators share with conditions like attribution.`,
    `Always credit creators.`,
  ],
  [
    'Making Infographics',
    `Infographics combine charts, icons and short text to explain data quickly.`,
    `Show the key number big.`,
  ],
  [
    'Image Compression Trade-offs',
    `Higher compression means smaller files but lower quality. Find the balance for fast web pages.`,
    `Smaller images make faster websites.`,
  ],
  [
    'Project: Design a Poster',
    `Design a poster for a school event using CARP principles, two fonts and one main image.`,
    `Plan your layout before designing.`,
  ],
]);
