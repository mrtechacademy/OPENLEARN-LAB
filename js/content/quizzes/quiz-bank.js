/* ==================== QUIZ BANK ==================== */
const QUIZ_BANK = {
  history: [
    {
      q: 'Where did the early writing system called cuneiform develop?',
      a: ['Sumer (modern Iraq)', 'Egypt', 'China', 'Greece'],
      c: 0,
    },
    {
      q: "Which empire's capital was Constantinople until 1453?",
      a: ['Byzantine (Eastern Roman)', 'Ottoman', 'Persian', 'Carthaginian'],
      c: 0,
    },
    {
      q: 'Which European seafarers reached North America around 1000 CE?',
      a: ['Norse (Vikings)', 'Portuguese', 'Chinese fleets', 'Polynesians'],
      c: 0,
    },
    {
      q: 'The 1947 Partition split British India into…',
      a: ['India and Pakistan', 'India and Bangladesh', 'India and Nepal', 'India and Ceylon'],
      c: 0,
    },
    {
      q: 'Magna Carta (1215) declared that…',
      a: [
        'The king was under the law',
        'Parliament was supreme',
        'France owned England',
        'All serfs were free',
      ],
      c: 0,
    },
    {
      q: 'The Black Death swept Europe mainly during…',
      a: ['1347–1351', '1918–1920', '541–549', '1665–1666'],
      c: 0,
    },
    {
      q: 'Who was released from prison in 1990 after 27 years?',
      a: ['Nelson Mandela', 'Jomo Kenyatta', 'Mahatma Gandhi', 'Bashir Gemayel'],
      c: 0,
    },
    {
      q: 'Compared to World War I, the Spanish Flu killed…',
      a: ['More people', 'Far fewer people', 'Exactly the same', 'Nobody outside Spain'],
      c: 0,
    },
    {
      q: 'Who invented the World Wide Web at CERN?',
      a: ['Tim Berners-Lee', 'Bill Gates', 'Steve Jobs', 'Alan Turing'],
      c: 0,
    },
    {
      q: 'The assassination that triggered WWI happened in…',
      a: ['Sarajevo', 'Berlin', 'Vienna', 'Paris'],
      c: 0,
    },
  ],
  science: [
    {
      q: 'How old is the universe?',
      a: ['~13.8 billion years', '~4.5 billion years', '~10,000 years', '~1 trillion years'],
      c: 0,
    },
    {
      q: 'The Sun shines because of…',
      a: ['Nuclear fusion', 'Chemical burning', 'Nuclear fission', 'Friction'],
      c: 0,
    },
    {
      q: 'How fast does light travel?',
      a: ['~300,000 km per second', '~300 km per second', '~3,000 km per second', 'Instantly'],
      c: 0,
    },
    {
      q: "How much of the solar system's mass is the Sun?",
      a: ['99.86%', '75%', '50%', '33%'],
      c: 0,
    },
    {
      q: 'Plants release which gas during photosynthesis?',
      a: ['Oxygen', 'Carbon dioxide', 'Nitrogen', 'Methane'],
      c: 0,
    },
    {
      q: "Roughly half of Earth's oxygen comes from…",
      a: ['Ocean plankton', 'Rainforests', 'Grasslands', 'Desert plants'],
      c: 0,
    },
    {
      q: 'A magnitude 7 earthquake releases how much more energy than a 6?',
      a: ['~32 times', '~2 times', '~10 times', '~100 times'],
      c: 0,
    },
    {
      q: "Your brain uses about how much of your body's energy?",
      a: ['~20%', '~2%', '~50%', '~5%'],
      c: 0,
    },
    {
      q: 'Most of the ordinary matter in the universe is…',
      a: ['Plasma', 'Solid', 'Liquid', 'Gas'],
      c: 0,
    },
    {
      q: "Without greenhouse gases, Earth's average temperature would be about…",
      a: ['-18°C', '15°C', '30°C', '0°C'],
      c: 0,
    },
  ],
  inventions: [
    {
      q: 'What was the wheel first used for?',
      a: ['Pottery', 'Transport', 'War machines', 'Clocks'],
      c: 0,
    },
    {
      q: 'Gunpowder was discovered by alchemists searching for…',
      a: ['An immortality elixir', 'Better steel', 'Faster ships', 'New dyes'],
      c: 0,
    },
    {
      q: 'The first product ever barcode-scanned was…',
      a: ['A pack of chewing gum', 'A can of soup', 'A newspaper', 'A cereal box'],
      c: 0,
    },
    {
      q: 'The Jikji, printed with metal movable type in 1377, came from…',
      a: ['Korea', 'Germany', 'Italy', 'Egypt'],
      c: 0,
    },
    {
      q: 'The first long-distance automobile journey was taken by…',
      a: ['Bertha Benz', 'Karl Benz', 'Henry Ford', 'Rudolf Diesel'],
      c: 0,
    },
    {
      q: 'Willis Carrier invented air conditioning to…',
      a: [
        'Control humidity in a printing plant',
        'Cool homes in summer',
        'Preserve food',
        'Cool factories',
      ],
      c: 0,
    },
    { q: 'The transistor (1947) was invented at…', a: ['Bell Labs', 'IBM', 'MIT', 'Sony'], c: 0 },
    {
      q: 'The laser was first dismissed as…',
      a: ['A solution seeking a problem', 'A death ray', 'A magic beam', 'Star light'],
      c: 0,
    },
    {
      q: 'The blue LED unlocked…',
      a: [
        'White light and backlit screens',
        'Radio broadcasting',
        'Better batteries',
        'Laser printers',
      ],
      c: 0,
    },
    {
      q: 'CRISPR gene editing borrows its tools from…',
      a: ['Bacterial immune systems', 'Viruses', 'Yeast', 'Fungi'],
      c: 0,
    },
  ],
  computers: [
    {
      q: 'Ada Lovelace is famous for…',
      a: [
        'Writing the first published algorithm',
        'Building ENIAC',
        'Inventing the transistor',
        'Founding IBM',
      ],
      c: 0,
    },
    { q: 'How many values can one bit hold?', a: ['Two (0 or 1)', 'Eight', 'Ten', '256'], c: 0 },
    { q: 'One byte equals how many bits?', a: ['8', '4', '16', '64'], c: 0 },
    {
      q: 'ENIAC is remembered as…',
      a: [
        'One of the first general-purpose electronic computers',
        'The first laptop',
        'A 1980s home PC',
        'An early phone',
      ],
      c: 0,
    },
    {
      q: "Moore's Law predicted that transistors would…",
      a: ['Double roughly every two years', 'Halve every year', 'Stay constant', 'Stop in 1970'],
      c: 0,
    },
    {
      q: 'RAM is…',
      a: ['Fast, temporary working memory', 'Permanent storage', 'A type of CPU', 'A screen'],
      c: 0,
    },
    {
      q: 'DNS does what?',
      a: ['Turns names into IP addresses', 'Sends emails', 'Encrypts files', 'Prints pages'],
      c: 0,
    },
    {
      q: "The first computer 'bug' was literally…",
      a: ['A moth', 'A cockroach', 'A broken wire', 'Spilled coffee'],
      c: 0,
    },
    {
      q: "What's the difference between the Internet and the Web?",
      a: [
        'The Web is a service running on the Internet',
        'They are the same thing',
        'The Web is older',
        'The Internet runs on the Web',
      ],
      c: 0,
    },
    {
      q: 'Public-key cryptography lets you…',
      a: [
        'Share a public key safely while keeping a private one',
        'Send messages without addresses',
        'Compress files',
        'Speed up CPUs',
      ],
      c: 0,
    },
  ],
  languages: [
    {
      q: 'How many languages exist today, roughly?',
      a: ['~7,000', '~500', '~300', '~1 million'],
      c: 0,
    },
    {
      q: "Hangul, Korea's alphabet, was…",
      a: [
        'Designed by a king in the 1440s',
        'Evolved over millennia',
        'Borrowed from China',
        'Created last century',
      ],
      c: 0,
    },
    {
      q: 'The Rosetta Stone helped decipher…',
      a: ['Egyptian hieroglyphs', 'Cuneiform', 'Linear B', 'Mayan glyphs'],
      c: 0,
    },
    {
      q: 'Which family includes English, Bengali, and Spanish?',
      a: ['Indo-European', 'Sino-Tibetan', 'Afro-Asiatic', 'Austronesian'],
      c: 0,
    },
    {
      q: 'A creole is…',
      a: [
        'A full language that grew from a pidgin',
        'A dialect of Latin',
        'An extinct tongue',
        'A writing system',
      ],
      c: 0,
    },
    {
      q: 'Turkish changed its script in 1928 to…',
      a: ['Latin letters', 'Arabic', 'Cyrillic', 'Greek'],
      c: 0,
    },
    {
      q: 'Hebrew is famous for being…',
      a: ['Revived as a daily spoken language', 'Never written down', 'Tone-based', 'Sign-only'],
      c: 0,
    },
    {
      q: 'Japanese is written with…',
      a: [
        'Three scripts mixed together',
        'One alphabet',
        'Only Chinese characters',
        'No writing system',
      ],
      c: 0,
    },
    {
      q: 'Sign languages are…',
      a: [
        'Full languages with their own grammar',
        'Gestures without grammar',
        'The same worldwide',
        'Just fingerspelling',
      ],
      c: 0,
    },
    { q: "The word 'salary' comes from Latin for…", a: ['Salt', 'Sun', 'Sail', 'Sand'], c: 0 },
  ],
  general: [
    {
      q: 'Correlation does NOT prove…',
      a: ['Causation', 'That data exists', 'That a pattern exists', 'That statistics were used'],
      c: 0,
    },
    {
      q: 'In a room of 23 people, the chance two share a birthday is about…',
      a: ['50%', '5%', '100%', '12%'],
      c: 0,
    },
    {
      q: 'On a Mercator map, which looks far too big?',
      a: ['Greenland', 'Brazil', 'India', 'Egypt'],
      c: 0,
    },
    {
      q: 'Compound interest means…',
      a: ['Interest earns interest', 'Interest disappears', 'Tax on savings', 'Bank fees'],
      c: 0,
    },
    {
      q: 'GDP measures…',
      a: [
        'The value of goods and services a country produces',
        'National happiness',
        'Money printed',
        'Land area',
      ],
      c: 0,
    },
    {
      q: 'Which country spans the most time zones?',
      a: ['France', 'Russia', 'USA', 'China'],
      c: 0,
    },
    {
      q: "Earth's population is about…",
      a: ['8 billion', '3 billion', '800 million', '12 billion'],
      c: 0,
    },
    {
      q: "The prefix 'nano' means one…",
      a: ['Billionth', 'Millionth', 'Thousandth', 'Hundredth'],
      c: 0,
    },
    {
      q: 'Which of these is a logical fallacy?',
      a: [
        'Attacking the person instead of the argument',
        'Citing data',
        'Testing twice',
        'Asking questions',
      ],
      c: 0,
    },
    {
      q: 'A leap day exists because…',
      a: [
        "Earth's year is ~365.25 days long",
        'Julius Caesar liked February',
        'Clocks run slow',
        'The Moon demands it',
      ],
      c: 0,
    },
  ],
  arduino: [
    {
      q: 'What is an Arduino program called?',
      a: ['A sketch', 'A blueprint', 'A recipe', 'A script'],
      c: 0,
    },
    {
      q: 'How many values can analogRead() return?',
      a: ['1024 (0–1023)', '256 (0–255)', '2 (0 or 1)', '100'],
      c: 0,
    },
    {
      q: 'Why do LEDs need a resistor?',
      a: [
        "To limit current so they don't burn out",
        'To make them brighter',
        'To change their color',
        'To save battery only',
      ],
      c: 0,
    },
    {
      q: 'What does PWM let you do?',
      a: [
        'Dim LEDs and control motor speed with a digital pin',
        'Connect to Wi-Fi',
        'Store files',
        'Play music',
      ],
      c: 0,
    },
    {
      q: 'Why is millis() better than delay() for multitasking?',
      a: [
        'It tracks time without freezing the whole board',
        "It's faster to type",
        'It uses less memory',
        'It works without a board',
      ],
      c: 0,
    },
    {
      q: "What causes 'ghost' button presses?",
      a: [
        'A floating pin with no pull-up resistor',
        'Too much code',
        'A broken LED',
        'A full battery',
      ],
      c: 0,
    },
  ],
  esp32: [
    {
      q: 'What makes the ESP32 special?',
      a: [
        'Built-in Wi-Fi and Bluetooth with dual cores',
        'It needs no code',
        'It has a screen',
        'It runs Windows',
      ],
      c: 0,
    },
    { q: 'What voltage does ESP32 logic use?', a: ['3.3V', '5V', '12V', '9V'], c: 0 },
    {
      q: 'What does deep sleep achieve?',
      a: [
        'Months of battery life by dropping to microamps',
        'Faster Wi-Fi',
        'Brighter LEDs',
        'More storage',
      ],
      c: 0,
    },
    {
      q: 'What is MQTT used for?',
      a: [
        'Lightweight messaging between IoT devices',
        'Rendering 3D graphics',
        'Compiling code',
        'Storing videos',
      ],
      c: 0,
    },
    {
      q: 'Which project is perfect for ESP32-CAM?',
      a: ['A Wi-Fi security camera', 'A bicycle speedometer', 'A calculator', 'A music player'],
      c: 0,
    },
    {
      q: 'How can the ESP32 control lights from your phone?',
      a: [
        'By serving a web page that controls its pins',
        'By sending a letter',
        'By a Bluetooth printer',
        'It cannot',
      ],
      c: 0,
    },
  ],
  blender: [
    {
      q: 'What is Blender?',
      a: [
        'A free open-source 3D creation suite',
        'A web browser',
        'A game console',
        'A camera app',
      ],
      c: 0,
    },
    {
      q: 'What do G, R, S do in Blender?',
      a: [
        'Grab (move), Rotate, Scale',
        'Generate, Render, Save',
        'Group, Repeat, Select',
        'Nothing',
      ],
      c: 0,
    },
    { q: 'Which is the real-time render engine?', a: ['Eevee', 'Cycles', 'Unreal', 'V-Ray'], c: 0 },
    {
      q: 'What are UV maps for?',
      a: [
        'Flattening a 3D surface so textures can be painted on it',
        'Saving files',
        'Animating bones',
        'Physics',
      ],
      c: 0,
    },
    {
      q: 'What does an armature do?',
      a: [
        'Lets you pose a character like a puppet',
        'Unwraps UVs',
        'Renders faster',
        'Adds lighting',
      ],
      c: 0,
    },
    {
      q: 'What are modifiers?',
      a: [
        'Non-destructive effects you can stack and tweak',
        'Undo history',
        'Plugins',
        'Materials',
      ],
      c: 0,
    },
  ],
  webdev: [
    {
      q: 'Which language gives a web page structure?',
      a: ['HTML', 'CSS', 'JavaScript', 'SQL'],
      c: 0,
    },
    {
      q: 'What does CSS control?',
      a: ['Style and layout', 'Structure', 'Server logic', 'Databases'],
      c: 0,
    },
    {
      q: 'What is the DOM?',
      a: [
        'The live tree of page elements JavaScript can change',
        'A web server',
        'A CSS framework',
        'A browser',
      ],
      c: 0,
    },
    {
      q: 'What does the box model describe?',
      a: ['Content, padding, border, margin', 'HTML nesting', 'JavaScript events', 'Network speed'],
      c: 0,
    },
    {
      q: 'Where can you host a simple site for free?',
      a: ['GitHub Pages / Netlify', 'Only on your own server', 'Nowhere', 'DVD'],
      c: 0,
    },
    {
      q: 'Why validate forms on the server too?',
      a: [
        'Client-side checks can be bypassed by users',
        "It's faster",
        'To use less CSS',
        'To look professional',
      ],
      c: 0,
    },
  ],
  math: [
    { q: 'What is 7 × 8?', a: ['56', '54', '63', '48'], c: 0 },
    { q: 'What is ¾ as a percentage?', a: ['75%', '34%', '70%', '43%'], c: 0 },
    { q: 'Solve: 3x + 5 = 20', a: ['x = 5', 'x = 15', 'x = 25/3', 'x = 3'], c: 0 },
    { q: 'What do the angles in a triangle add up to?', a: ['180°', '360°', '90°', '270°'], c: 0 },
    { q: 'Area of a rectangle 6 m by 4 m?', a: ['24 m²', '20 m²', '10 m²', '48 m²'], c: 0 },
    { q: 'Which is a prime number?', a: ['29', '27', '21', '33'], c: 0 },
    { q: 'What is the mean of 4, 7, 9 and 10?', a: ['7.5', '7', '8', '30'], c: 0 },
    {
      q: 'In a right triangle with legs 3 and 4, the hypotenuse is…',
      a: ['5', '7', '6', '12'],
      c: 0,
    },
    { q: 'What is 2⁵?', a: ['32', '10', '25', '16'], c: 0 },
    { q: 'Probability of rolling a 6 on a fair dice?', a: ['1/6', '1/2', '6', '1/3'], c: 0 },
  ],
  roblox: [
    {
      q: 'What language is used to script Roblox games?',
      a: ['Luau', 'Python', 'C#', 'Java'],
      c: 0,
    },
    {
      q: 'Which property stops a part from falling?',
      a: ['Anchored', 'CanCollide', 'Transparency', 'Locked'],
      c: 0,
    },
    {
      q: 'Where do server Scripts usually go?',
      a: ['ServerScriptService', 'StarterGui', 'ReplicatedFirst', 'Lighting'],
      c: 0,
    },
    {
      q: 'What must the stats folder be named to show on the leaderboard?',
      a: ['leaderstats', 'stats', 'Leaderboard', 'PlayerStats'],
      c: 0,
    },
    {
      q: 'Which service saves data between sessions?',
      a: ['DataStoreService', 'TweenService', 'RunService', 'SoundService'],
      c: 0,
    },
    {
      q: 'How does a LocalScript ask the server to do something?',
      a: ['RemoteEvent:FireServer', 'print()', 'task.wait()', 'Instance.new'],
      c: 0,
    },
    {
      q: 'Which key duplicates the selection in Studio?',
      a: ['Ctrl+D', 'Ctrl+G', 'Ctrl+P', 'Ctrl+Z'],
      c: 0,
    },
    {
      q: 'Why wrap data store calls in pcall?',
      a: [
        'The request can fail, and pcall stops the error crashing the script',
        'It makes the code shorter',
        'It saves faster',
        'It is required for print',
      ],
      c: 0,
    },
    {
      q: 'What does a debounce do?',
      a: [
        'Stops code from running again until it is ready',
        'Makes parts bounce',
        'Deletes parts',
        'Changes colours',
      ],
      c: 0,
    },
    { q: 'What is the first index of a Luau list?', a: ['1', '0', '-1', 'It depends'], c: 0 },
  ],
  gamedev: [
    {
      q: 'What is the game loop?',
      a: [
        'Read input, update world, draw — many times a second',
        'The main menu',
        'The credits',
        'The save system',
      ],
      c: 0,
    },
    {
      q: 'Which engine is free and open-source?',
      a: ['Godot', 'Unity', 'Unreal', 'Frostbite'],
      c: 0,
    },
    {
      q: "What is 'game feel' mostly about?",
      a: ['Responsive, tight controls', 'Number of levels', 'File size', 'Box art'],
      c: 0,
    },
    {
      q: 'Why is audio important?',
      a: [
        "It's half the experience — effects confirm, music sets mood",
        'It fills disk space',
        'It makes code run faster',
        "It's not important",
      ],
      c: 0,
    },
    {
      q: 'What makes level design great?',
      a: [
        'It silently teaches mechanics, then tests them',
        'It has the most enemies',
        'It is the longest',
        'It has no text',
      ],
      c: 0,
    },
    {
      q: 'What should your first published game be?',
      a: ['Small and finished', 'Huge and perfect', 'A sequel', 'A copy of a hit'],
      c: 0,
    },
  ],
};
