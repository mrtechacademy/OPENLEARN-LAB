/* ===== COMPUTERS — advanced course (lessons 251–450) part B ===== */
U('computers', 'Software Development', [
  [
    'The Software Development Life Cycle',
    `Software is built in stages: plan, design, build, test, release and maintain. Teams repeat the cycle to improve products.`,
    `Software is never really "finished".`,
  ],
  [
    'Agile and Scrum',
    `Agile teams build software in short cycles (sprints), show working results often and adapt to feedback.`,
    `Small steps with feedback beat big plans.`,
  ],
  [
    'Requirements',
    `Requirements describe what software must do. Clear requirements avoid building the wrong thing.`,
    `Ask users what they actually need.`,
  ],
  [
    'User Stories',
    `A user story says: "As a student, I want to save my progress, so that I can continue later."`,
    `User stories keep the user at the centre.`,
  ],
  [
    'Wireframes and Prototypes',
    `Wireframes are simple layout sketches; prototypes are clickable mock-ups to test ideas before coding.`,
    `Sketch before you code.`,
  ],
  [
    'Code Style and Readability',
    `Consistent naming, indentation and small functions make code easier to read and fix.`,
    `Code is read far more often than it is written.`,
  ],
  [
    'Comments and Documentation',
    `Comments explain why code does something; documentation explains how to use it.`,
    `Explain the why, not the obvious.`,
  ],
  [
    'Git Basics',
    `Git tracks changes. Key commands: git init, git add, git commit, git log. Each commit is a saved snapshot.`,
    `Commit small, commit often.`,
  ],
  [
    'Branches and Merging',
    `Branches let you work on features separately and merge them back when ready.`,
    `Branches keep experiments safe.`,
  ],
  [
    'GitHub and Collaboration',
    `Platforms like GitHub host code, track issues and let teams review each other's changes through pull requests.`,
    `Code review catches bugs early.`,
  ],
  [
    'Unit Testing',
    `Unit tests check small pieces of code automatically, so changes don't break existing features.`,
    `Tests are a safety net.`,
  ],
  [
    'Bugs and Bug Reports',
    `A good bug report has steps to reproduce, what you expected and what happened.`,
    `Reproducible bugs get fixed faster.`,
  ],
  [
    'APIs',
    `An API lets programs talk to each other — for example, a weather app asks a weather service's API for data.`,
    `APIs are how apps share data.`,
  ],
  [
    'Front End and Back End',
    `The front end is what users see (HTML, CSS, JavaScript); the back end runs on servers (databases, logic).`,
    `Full-stack developers do both.`,
  ],
  [
    'Frameworks and Libraries',
    `Libraries (like a charting library) and frameworks (like React) provide ready-made code to build faster.`,
    `Don't reinvent the wheel.`,
  ],
  [
    'Packages and Dependencies',
    `Package managers like npm and pip install libraries. Keep dependencies few and updated for security.`,
    `Every dependency is code you trust.`,
  ],
  [
    'Deployment',
    `Deployment puts software online for users — on servers, cloud platforms or app stores.`,
    `Automate deployment to avoid mistakes.`,
  ],
  [
    'Performance Optimisation',
    `Measure first, then fix the slowest part. Caching, smaller files and better algorithms speed things up.`,
    `Measure before optimising.`,
  ],
  [
    'Software Licences',
    `Licences say how software may be used. Open-source licences like MIT and GPL allow sharing with conditions.`,
    `Check the licence before using code.`,
  ],
  [
    'Project: Plan an App',
    `Write user stories, sketch wireframes and list features for an app that solves a problem in your community.`,
    `Good planning saves coding time.`,
  ],
]);
U('computers', 'Mobile & Apps', [
  [
    'How Apps Work',
    `Apps are programs for phones and computers. They use the device's hardware — camera, GPS, sensors — through the operating system.`,
    `Apps ask the OS for access to hardware.`,
  ],
  [
    'Native, Web and Hybrid Apps',
    `Native apps are built for one platform (Kotlin for Android, Swift for iOS); web apps run in browsers; hybrid apps share code across both.`,
    `Web apps work on any device with a browser.`,
  ],
  [
    'App Permissions',
    `Apps ask for permissions like camera or location. Only allow what an app really needs.`,
    `A torch app doesn't need your contacts.`,
  ],
  [
    'Phone Sensors',
    `Phones contain accelerometers, gyroscopes, GPS, compasses, light and proximity sensors.`,
    `The accelerometer knows when you rotate your phone.`,
  ],
  [
    'Battery Life Tips',
    `Lower screen brightness, close unused apps and avoid extreme heat. Modern batteries prefer staying between about 20% and 80%.`,
    `Heat damages batteries.`,
  ],
  [
    'Mobile Data and Wi-Fi',
    `Mobile data uses the cellular network and costs money per GB; Wi-Fi is often cheaper for big downloads.`,
    `Download big updates on Wi-Fi.`,
  ],
  [
    'App Stores',
    `Google Play and the App Store review and distribute apps. Install apps only from official stores to stay safe.`,
    `Avoid apps from unknown websites.`,
  ],
  [
    'Designing for Small Screens',
    `Mobile design uses big touch targets, simple navigation and readable text.`,
    `Fingers are less precise than mouse pointers.`,
  ],
  [
    'Responsive Web Design',
    `Responsive sites adapt to any screen size using flexible layouts and CSS media queries.`,
    `One website for every screen.`,
    `<style>
.box{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.box div{background:#c7d2fe;padding:12px;border-radius:8px}
@media (max-width:300px){.box{grid-template-columns:1fr}}
</style>
<div class="box"><div>One</div><div>Two</div><div>Three</div><div>Four</div></div>`,
  ],
  [
    'Progressive Web Apps',
    `PWAs are websites that can be installed, work offline and send notifications like apps.`,
    `PWAs combine web and app strengths.`,
  ],
  [
    'Mobile Banking and Payments',
    `Apps like bKash and Nagad let people send money and pay bills. Never share your PIN or OTP with anyone.`,
    `No real company asks for your PIN.`,
  ],
  [
    'Location Services',
    `GPS, Wi-Fi and cell towers find your location for maps and ride apps. Turn off location sharing when not needed.`,
    `Location data is sensitive.`,
  ],
  [
    'Notifications and Attention',
    `Apps use notifications to grab attention. Turn off unnecessary ones to focus better.`,
    `You control your notifications.`,
  ],
  [
    'Accessibility on Phones',
    `Screen readers (TalkBack, VoiceOver), magnification and captions make phones usable for everyone.`,
    `Accessibility helps everyone.`,
  ],
  [
    'Mobile Security',
    `Use a screen lock, keep the OS updated, avoid suspicious links and enable Find My Device.`,
    `A screen lock protects your data if your phone is lost.`,
  ],
  [
    'Building Apps Without Code',
    `Tools like MIT App Inventor let beginners build Android apps with blocks.`,
    `Block coding is a great first step.`,
  ],
  [
    'Mobile Games',
    `Mobile games are designed for short sessions and touch controls; they're the largest part of the games market.`,
    `Touch controls must be simple.`,
  ],
  [
    'Wearables',
    `Smartwatches and fitness bands track steps, heart rate and sleep, syncing with phones.`,
    `Wearables are tiny computers.`,
  ],
  [
    'Phone Storage Management',
    `Clear caches, delete unused apps and back up photos to free space.`,
    `Back up photos before deleting.`,
  ],
  [
    'Project: Design an App Screen',
    `Sketch three screens of an app — home, detail and settings — showing buttons and navigation.`,
    `Good apps are easy to navigate.`,
  ],
]);
U('computers', 'Computer Science Theory', [
  [
    'What Is Computation?',
    `Computation is following precise steps to transform inputs into outputs. Anything a computer does is computation.`,
    `Computers follow instructions exactly.`,
  ],
  [
    'Turing Machines',
    `A Turing machine is a simple imaginary machine with a tape and rules. It can compute anything any computer can.`,
    `Simple rules can compute anything.`,
  ],
  [
    'The Halting Problem',
    `Turing proved no program can always decide whether any other program will finish or run forever.`,
    `Some questions computers can never answer.`,
  ],
  [
    'Complexity Classes: P and NP',
    `P problems are quick to solve; NP problems are quick to check. Whether P equals NP is a famous unsolved question.`,
    `Checking an answer can be easier than finding it.`,
  ],
  [
    'Finite State Machines',
    `A state machine has states and transitions, like a traffic light or a vending machine. Games use them for characters.`,
    `Traffic lights are state machines.`,
  ],
  [
    'Regular Expressions',
    `Regular expressions describe text patterns, e.g. checking email formats or finding phone numbers.`,
    `Regex is a powerful search language.`,
    `<input id="e" value="student@example.com"> <button onclick="go()">Check email</button> <span id="o"></span>
<script>
function go(){ var ok = /^[^@\\s]+@[^@\\s]+\\.[a-z]{2,}$/i.test(document.getElementById('e').value); document.getElementById('o').textContent = ok ? 'Looks valid' : 'Not valid'; }
go();
</script>`,
  ],
  [
    'Grammars and Parsing',
    `Compilers use grammars to parse code into a tree structure before translating it.`,
    `Parsing finds structure in text.`,
  ],
  [
    'Data Structures Overview',
    `Arrays, linked lists, stacks, queues, hash tables, trees and graphs each suit different tasks.`,
    `Choosing the right structure makes code fast.`,
  ],
  [
    'Linked Lists',
    `A linked list stores items in nodes that point to the next node — easy to insert into, slower to search.`,
    `Each node knows where the next one is.`,
  ],
  [
    'Binary Search Trees',
    `In a BST, smaller values go left and larger go right, allowing fast searching when balanced.`,
    `Trees make search fast.`,
  ],
  [
    'Graph Algorithms',
    `Breadth-first search explores neighbours level by level; depth-first search goes deep first. Used for maps, mazes and social networks.`,
    `BFS finds the shortest path in unweighted graphs.`,
  ],
  [
    'Cryptography Basics',
    `Cryptography protects data. Symmetric encryption uses one key; public-key encryption uses a public and private key pair.`,
    `HTTPS uses public-key cryptography.`,
  ],
  [
    'Caesar Cipher in Code',
    `The Caesar cipher shifts each letter by a fixed number — easy to break, but a great first cipher.`,
    `Shift 3: A becomes D.`,
    `<input id="t" value="HELLO WORLD"> shift <input id="s" type="number" value="3" style="width:4em"> <button onclick="go()">Encrypt</button>
<p id="o"></p>
<script>
function go(){
  var s = Number(document.getElementById('s').value), out = '';
  document.getElementById('t').value.toUpperCase().split('').forEach(function(ch){
    var c = ch.charCodeAt(0);
    out += (c >= 65 && c <= 90) ? String.fromCharCode((c - 65 + s + 26) % 26 + 65) : ch;
  });
  document.getElementById('o').textContent = out;
}
go();
</script>`,
  ],
  [
    'Hash Functions and Passwords',
    `Websites store password hashes, not passwords. A good hash can't be reversed, and salting stops pre-computed attacks.`,
    `Sites should never store your real password.`,
  ],
  [
    'Concurrency',
    `Concurrent programs do several things at once using threads or async code — but must avoid conflicts when sharing data.`,
    `Shared data needs careful handling.`,
  ],
  [
    'Distributed Systems',
    `Distributed systems run on many computers working together, like search engines and cloud storage.`,
    `The internet is the biggest distributed system.`,
  ],
  [
    'Information Theory',
    `Claude Shannon measured information in bits and showed limits on compression and communication.`,
    `Shannon founded information theory.`,
  ],
  [
    'Computability vs Practicality',
    `Some problems are solvable in theory but would take longer than the age of the universe, so we use approximations.`,
    `Fast enough is often good enough.`,
  ],
  [
    'Abstraction Layers',
    `Computers are built in layers: transistors, gates, CPU, OS, apps. Each layer hides details below it.`,
    `Abstraction makes complex systems manageable.`,
  ],
  [
    'Project: Draw a State Machine',
    `Draw a state diagram for a vending machine: idle, coin inserted, selecting, dispensing.`,
    `State diagrams clarify logic.`,
  ],
]);
U('computers', 'Emerging Technologies', [
  [
    'Blockchain',
    `A blockchain is a shared, tamper-resistant record of transactions copied across many computers. Bitcoin uses one.`,
    `Each block links to the previous one.`,
  ],
  [
    'Cryptocurrency Risks',
    `Cryptocurrencies can swing wildly in value, and many scams use them. Learn before risking any money.`,
    `If it promises guaranteed profit, it's a scam.`,
  ],
  [
    'Augmented Reality',
    `AR adds digital images to the real world through phones or glasses — like furniture previews or educational overlays.`,
    `AR overlays; VR replaces.`,
  ],
  [
    'The Metaverse and Virtual Worlds',
    `Shared virtual worlds let people meet, play and work as avatars.`,
    `Virtual worlds need real-world manners.`,
  ],
  [
    'Edge Computing',
    `Edge computing processes data close to where it's created (in devices or local servers) to reduce delay.`,
    `Self-driving cars can't wait for the cloud.`,
  ],
  [
    '5G and Beyond',
    `5G offers faster speeds and lower latency, enabling remote surgery, smart factories and connected vehicles.`,
    `Low latency enables real-time control.`,
  ],
  [
    'Satellite Internet',
    `Low-Earth-orbit satellite networks can bring internet to remote areas.`,
    `Satellites can connect remote villages.`,
  ],
  [
    'Robotics Today',
    `Robots now help in warehouses, surgery, farming and disaster response.`,
    `Robots work where it's dangerous for humans.`,
  ],
  [
    'Drones and Automation',
    `Drones deliver medicines, map farms and inspect bridges.`,
    `Drones can reach places quickly.`,
  ],
  [
    'Biometric Technology',
    `Fingerprints, face recognition and iris scans identify people — convenient but raising privacy questions.`,
    `Biometrics can't be changed if stolen.`,
  ],
  [
    'Digital Twins',
    `A digital twin is a virtual model of a real object, like a factory or city, used to test changes safely.`,
    `Test in the virtual world first.`,
  ],
  [
    'Brain–Computer Interfaces',
    `BCIs read brain signals, helping paralysed people control computers or prosthetic limbs.`,
    `Thoughts can control cursors.`,
  ],
  [
    'Quantum Internet',
    `Researchers are developing quantum networks that could make some communications extremely secure.`,
    `Quantum physics could protect messages.`,
  ],
  [
    'Smart Cities',
    `Sensors and data manage traffic, lighting, waste and energy in smart cities.`,
    `Data can make cities more efficient.`,
  ],
  [
    'AI in Medicine',
    `AI helps read scans, predict diseases and discover medicines, alongside doctors.`,
    `AI assists doctors; it doesn't replace them.`,
  ],
  [
    'AI in Agriculture',
    `Apps can identify crop diseases from photos and give farmers advice.`,
    `A phone photo can diagnose a sick plant.`,
  ],
  [
    'Deepfakes',
    `AI can create realistic fake videos and voices. Check sources and be sceptical of shocking clips.`,
    `Seeing is no longer always believing.`,
  ],
  [
    'Ethics of Emerging Tech',
    `New technologies raise questions about privacy, fairness, jobs and safety that society must discuss.`,
    `Ask "should we?" not just "can we?".`,
  ],
  [
    'Technology Hype vs Reality',
    `New technologies often go through hype, disappointment and then useful maturity.`,
    `Judge technology by real results.`,
  ],
  [
    'Project: Tech of 2040',
    `Write a short report predicting one technology in 2040 and its benefits and risks.`,
    `Think about benefits and risks.`,
  ],
]);
U('computers', 'Computer Care & Repair', [
  [
    'Keeping a Computer Clean',
    `Dust blocks fans and causes overheating. Clean vents with compressed air and keep food away from keyboards.`,
    `Dust is a computer's enemy.`,
  ],
  [
    'Overheating Signs',
    `Loud fans, slowdowns and sudden shutdowns can mean overheating. Use computers on hard, flat surfaces.`,
    `Don't use laptops on beds or pillows.`,
  ],
  [
    'Slow Computer Fixes',
    `Close unused programs, remove startup apps, free disk space, update and scan for malware.`,
    `Restarting fixes many problems.`,
  ],
  [
    'Disk Space Management',
    `Use storage tools to find large files, empty the recycle bin and move old files to external or cloud storage.`,
    `Keep at least 10–15% of the disk free.`,
  ],
  [
    'Installing and Uninstalling Software',
    `Install from official sources; uninstall through system settings, not by deleting folders.`,
    `Official sources are safest.`,
  ],
  [
    'Updating Drivers',
    `Drivers let hardware work properly. Update from the manufacturer's website or system updates.`,
    `Outdated drivers can cause crashes.`,
  ],
  [
    'Upgrading RAM',
    `Adding RAM helps computers run more programs at once. Check the type (DDR4, DDR5) and maximum supported.`,
    `RAM must match your motherboard.`,
  ],
  [
    'Upgrading to an SSD',
    `Replacing a hard drive with an SSD makes old computers start and load much faster.`,
    `An SSD is the best upgrade for old PCs.`,
  ],
  [
    'Diagnosing Hardware Problems',
    `Beep codes, error lights and diagnostic tools help find faulty RAM, drives or power supplies.`,
    `Change one thing at a time when testing.`,
  ],
  [
    'Blue Screens and Crashes',
    `Crash screens show error codes; search the code to find causes like bad drivers or faulty RAM.`,
    `Note the error code before restarting.`,
  ],
  [
    'Printer Troubleshooting',
    `Check power, cables, paper, ink and the print queue; reinstall drivers if needed.`,
    `Clear the print queue when stuck.`,
  ],
  [
    'Internet Connection Fixes',
    `Restart the router, check cables, forget and rejoin Wi-Fi and test other devices.`,
    `Restart the router first.`,
  ],
  [
    'Laptop Battery Care',
    `Avoid heat, and if your laptop has a battery-care or charge-limit mode, turn it on when the laptop stays plugged in for long periods.`,
    `Heat ages batteries fastest.`,
  ],
  [
    'Data Recovery Basics',
    `Deleted files may be recoverable if you stop using the drive quickly. Backups are always better than recovery.`,
    `Backups beat recovery.`,
  ],
  [
    'Factory Reset',
    `A factory reset restores original settings and deletes data — back up first. Useful before selling a device.`,
    `Always back up before resetting.`,
  ],
  [
    'E-Waste',
    `Old electronics contain toxic and valuable materials. Recycle through proper e-waste programmes, not ordinary rubbish.`,
    `E-waste contains gold, copper and lead.`,
  ],
  [
    'Repair, Reuse and Donate',
    `Repairing and donating old computers extends their life and helps others.`,
    `The greenest computer is one you keep using.`,
  ],
  [
    'Electrical Safety',
    `Unplug before opening a computer, avoid touching power supplies and use surge protectors.`,
    `Power supplies can hold dangerous charge.`,
  ],
  [
    'Static Electricity',
    `Static can damage components; touch a grounded metal object or use an anti-static strap before handling parts.`,
    `Ground yourself before touching parts.`,
  ],
  [
    'Project: Maintenance Checklist',
    `Make a monthly checklist: update, back up, clean, check storage and review passwords.`,
    `Regular care prevents big problems.`,
  ],
]);
