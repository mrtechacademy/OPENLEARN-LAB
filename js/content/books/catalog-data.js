/* ==================== BOOK LIBRARY ====================
   Each entry: [title, author, year, summary, gutenbergId?]
   Books with a Gutenberg ID link to an authentic free edition. Bundled texts also open in the site reader.
   Modern books are still under copyright: the site gives a summary and a link to borrow or find them. */
const BOOKS = [];
// Edition identifiers checked against Open Library's ISBN records.
const BOOK_EDITIONS = {
  'sapiens-yuval-noah-harari': { olid: 'OL28440487M', cover: 14369194 },
  'a-brief-history-of-time-stephen-hawking': { olid: 'OL51162205M', cover: 14589690 },
  'thinking-fast-and-slow-daniel-kahneman': { olid: 'OL26208390M', cover: 7889800 },
  'atomic-habits-james-clear': { olid: 'OL60573595M', isbn: '9780735211292' },
  'nineteen-eighty-four-george-orwell': { olid: 'OL62592675M', cover: 15257452 },
  'the-very-hungry-caterpillar-eric-carle': { olid: 'OL56971309M', isbn: '9780399226908' },
  'where-the-wild-things-are-maurice-sendak': { olid: 'OL46918311M', cover: 14827178 },
  'the-cat-in-the-hat-dr-seuss': { olid: 'OL17217658M', cover: 14827224 },
  'matilda-roald-dahl': { olid: 'OL32765147M', cover: 11392318 },
  'wonder-r-j-palacio': { olid: 'OL25025136M', cover: 14303762 },
  'the-wild-robot-peter-brown': { olid: 'OL25943710M', cover: 7443270 },
  'holes-louis-sachar': { olid: 'OL22380841M', cover: 6391276 },
  'percy-jackson-and-the-lightning-thief-rick-riordan': { olid: 'OL25747413M', isbn: '9780786856299', title: 'The Lightning Thief' },
  'smile-raina-telgemeier': { isbn: '9781338740264' },
  'one-piece-vol-1-eiichiro-oda': { isbn: '9781569319017' },
  'the-sports-book-dk': { isbn: '9781465491053' },
  'the-science-book-dk': { isbn: '9780593962060' },
};
function BK(aud, genre, list) {
  list.forEach(([t, a, y, s, pg]) => {
    const id = (t + '-' + a)
      .toLowerCase()
      .normalize('NFKD')
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 60);
    BOOKS.push({ id, t, a, y, s, pg: pg || 0, aud, g: genre });
  });
}

/* ============================== ADULTS (100) ============================== */
BK('adults', 'Classic Novels', [
  [
    'Pride and Prejudice',
    'Jane Austen',
    '1813',
    `Elizabeth Bennet, quick-witted and proud, clashes with the reserved Mr Darcy. A sharp, funny novel about first impressions, family and marriage in Regency England.`,
    1342,
  ],
  [
    'Emma',
    'Jane Austen',
    '1815',
    `Emma Woodhouse loves matchmaking for her friends — and gets almost everything wrong. A comedy about self-knowledge and growing up.`,
    158,
  ],
  [
    'Sense and Sensibility',
    'Jane Austen',
    '1811',
    `Two sisters — calm Elinor and passionate Marianne — face heartbreak and money troubles, learning to balance reason and feeling.`,
    161,
  ],
  [
    'Persuasion',
    'Jane Austen',
    '1817',
    `Years after being persuaded to reject the man she loved, Anne Elliot meets him again. Austen's most mature story of second chances.`,
    105,
  ],
  [
    'Jane Eyre',
    'Charlotte Brontë',
    '1847',
    `An orphan becomes a governess at Thornfield Hall and falls for its mysterious master. A powerful story of independence and integrity.`,
    1260,
  ],
  [
    'Wuthering Heights',
    'Emily Brontë',
    '1847',
    `On the wild Yorkshire moors, the fierce bond between Heathcliff and Catherine turns into a cycle of revenge across two generations.`,
    768,
  ],
  [
    'Great Expectations',
    'Charles Dickens',
    '1861',
    `Orphan Pip receives a fortune from a secret benefactor and becomes a gentleman — but learns that money cannot buy worth or loyalty.`,
    1400,
  ],
  [
    'A Tale of Two Cities',
    'Charles Dickens',
    '1859',
    `Set in London and Paris during the French Revolution, it follows love, sacrifice and justice. It opens with "It was the best of times, it was the worst of times."`,
    98,
  ],
  [
    'Oliver Twist',
    'Charles Dickens',
    '1838',
    `An orphan escapes a workhouse and falls in with a gang of child thieves in London. Dickens exposes the cruelty of Victorian poverty.`,
    730,
  ],
  [
    'David Copperfield',
    'Charles Dickens',
    '1850',
    `David tells his own life from a hard childhood to success as a writer. Dickens called it his favourite of his books.`,
    766,
  ],
  [
    'Middlemarch',
    'George Eliot',
    '1872',
    `The lives of a provincial English town intertwine — idealistic Dorothea, an ambitious doctor and many more. Often called one of the greatest English novels.`,
    145,
  ],
  [
    'Moby-Dick',
    'Herman Melville',
    '1851',
    `Captain Ahab hunts the white whale that took his leg, narrated by the sailor Ishmael. An epic of obsession, the sea and the whaling world.`,
    2701,
  ],
  [
    'Dracula',
    'Bram Stoker',
    '1897',
    `Told through letters and diaries, a group of friends fights Count Dracula, who travels from Transylvania to England. The classic vampire novel.`,
    345,
  ],
  [
    'The Picture of Dorian Gray',
    'Oscar Wilde',
    '1890',
    `A young man stays beautiful while his portrait ages and shows every sin. A witty, dark tale about vanity and conscience.`,
    174,
  ],
  [
    'The Count of Monte Cristo',
    'Alexandre Dumas',
    '1844',
    `Wrongly imprisoned, Edmond Dantès escapes, finds a treasure and plans an elaborate revenge. A gripping adventure about justice and mercy.`,
    1184,
  ],
  [
    'The Three Musketeers',
    'Alexandre Dumas',
    '1844',
    `Young d'Artagnan joins the musketeers Athos, Porthos and Aramis in sword fights and royal intrigue. "All for one, one for all!"`,
    1257,
  ],
  [
    'Les Misérables',
    'Victor Hugo',
    '1862',
    `Ex-convict Jean Valjean tries to live honestly while the policeman Javert pursues him, in a vast story of poverty, mercy and revolution in France.`,
    135,
  ],
  [
    'Notre-Dame de Paris',
    'Victor Hugo',
    '1831',
    `In medieval Paris, the bell-ringer Quasimodo loves the dancer Esmeralda. Known in English as The Hunchback of Notre-Dame.`,
    2610,
  ],
  [
    'War and Peace',
    'Leo Tolstoy',
    '1869',
    `Russian families live through Napoleon's invasion of Russia. A huge novel about history, love and the meaning of life.`,
    2600,
  ],
  [
    'Anna Karenina',
    'Leo Tolstoy',
    '1878',
    `Anna's love affair defies Russian society, while Levin searches for meaning in farm life and family. It begins: "Happy families are all alike…"`,
    1399,
  ],
  [
    'Crime and Punishment',
    'Fyodor Dostoevsky',
    '1866',
    `A poor student commits a murder believing he is above morality, then is tormented by guilt. A deep psychological novel.`,
    2554,
  ],
  [
    'The Brothers Karamazov',
    'Fyodor Dostoevsky',
    '1880',
    `Three brothers and their father's murder become a drama about faith, doubt, freedom and responsibility.`,
    28054,
  ],
  [
    'Don Quixote',
    'Miguel de Cervantes',
    '1605',
    `A man who has read too many knight stories sets out to be a knight himself, with his loyal squire Sancho Panza. Often called the first modern novel.`,
    996,
  ],
  [
    'Madame Bovary',
    'Gustave Flaubert',
    '1857',
    `Emma Bovary, bored with provincial life, chases romantic dreams and debts. A landmark of realistic fiction.`,
    2413,
  ],
  [
    "Tess of the d'Urbervilles",
    'Thomas Hardy',
    '1891',
    `A poor country girl suffers from society's double standards. Hardy's tragic novel of rural England.`,
    110,
  ],
  [
    'The Scarlet Letter',
    'Nathaniel Hawthorne',
    '1850',
    `In Puritan Boston, Hester Prynne must wear a scarlet "A" for adultery. A story of sin, shame and strength.`,
    33,
  ],
  [
    'Heart of Darkness',
    'Joseph Conrad',
    '1899',
    `Marlow travels up the Congo River in search of the ivory trader Kurtz. A short, haunting novel about colonial brutality.`,
    219,
  ],
  [
    'Metamorphosis',
    'Franz Kafka',
    '1915',
    `Gregor Samsa wakes up transformed into a giant insect, and his family's reaction is the real horror. A classic short novel.`,
    5200,
  ],
  [
    'The Great Gatsby',
    'F. Scott Fitzgerald',
    '1925',
    `The mysterious millionaire Jay Gatsby throws lavish parties to win back Daisy. A portrait of the Jazz Age and the American Dream.`,
    64317,
  ],
  [
    'The Jungle',
    'Upton Sinclair',
    '1906',
    `A Lithuanian immigrant family suffers in Chicago's meatpacking industry. The book led to US food-safety laws.`,
    140,
  ],
  [
    "Uncle Tom's Cabin",
    'Harriet Beecher Stowe',
    '1852',
    `An anti-slavery novel that moved millions of readers and influenced the debate before the American Civil War.`,
    203,
  ],
  [
    'Siddhartha',
    'Hermann Hesse',
    '1922',
    `In the time of the Buddha, a young Indian man leaves home to search for enlightenment through many paths of life.`,
    2500,
  ],
]);
BK('adults', 'Short Stories', [
  [
    'Dubliners',
    'James Joyce',
    '1914',
    `Fifteen stories about ordinary lives in Dublin, ending with the famous story "The Dead".`,
    2814,
  ],
  [
    'The Fall of the House of Usher',
    'Edgar Allan Poe',
    '1839',
    `A gothic tale of a crumbling mansion and its strange, doomed owners — Poe at his most atmospheric.`,
    932,
  ],
  [
    'The Yellow Wallpaper',
    'Charlotte Perkins Gilman',
    '1892',
    `A woman confined to a room for a "rest cure" becomes obsessed with its wallpaper. An early feminist classic about mental health.`,
    1952,
  ],
  [
    'The Hungry Stones and Other Stories',
    'Rabindranath Tagore',
    '1916',
    `Tagore's short stories of Bengal in English translation, including the haunted palace of "The Hungry Stones" and the tender "Kabuliwala".`,
    2518,
  ],
]);
BK('adults', 'Drama', [
  [
    'The Importance of Being Earnest',
    'Oscar Wilde',
    '1895',
    `Two young men invent false identities to escape their duties, leading to hilarious confusion. Wilde's sparkling comedy.`,
    844,
  ],
  [
    'Hamlet',
    'William Shakespeare',
    'c. 1600',
    `Prince Hamlet seeks revenge for his father's murder but is torn by doubt. "To be, or not to be…"`,
    1524,
  ],
  [
    'Macbeth',
    'William Shakespeare',
    'c. 1606',
    `Spurred by witches' prophecies and his wife's ambition, Macbeth murders his way to the throne. A tragedy of ambition and guilt.`,
    1533,
  ],
]);
BK('adults', 'Poetry & Epics', [
  [
    'The Odyssey',
    'Homer',
    'c. 8th century BCE',
    `After the Trojan War, Odysseus spends ten years trying to get home, facing monsters, gods and temptations.`,
    1727,
  ],
  [
    'The Iliad',
    'Homer',
    'c. 8th century BCE',
    `The anger of the warrior Achilles during the Trojan War. One of the oldest works of Western literature.`,
    6130,
  ],
  [
    'The Aeneid',
    'Virgil',
    '19 BCE',
    `The Trojan hero Aeneas journeys to Italy to found the people who will become Rome.`,
    228,
  ],
  [
    'The Divine Comedy',
    'Dante Alighieri',
    '1320',
    `Dante travels through Hell, Purgatory and Paradise, guided by the poet Virgil and his beloved Beatrice.`,
    8800,
  ],
  [
    'Paradise Lost',
    'John Milton',
    '1667',
    `An epic poem about Satan's rebellion and the fall of Adam and Eve.`,
    26,
  ],
  [
    'Beowulf',
    'Unknown',
    'c. 700–1000',
    `The Old English hero Beowulf fights the monster Grendel, Grendel's mother and finally a dragon.`,
    16328,
  ],
  [
    'Leaves of Grass',
    'Walt Whitman',
    '1855',
    `Whitman's free-verse poems celebrate democracy, nature and the self, including "Song of Myself".`,
    1322,
  ],
  [
    'The Rubaiyat of Omar Khayyam',
    'Omar Khayyam (tr. Edward FitzGerald)',
    '1859',
    `Four-line verses by the Persian poet and mathematician, reflecting on life, time and enjoying the moment.`,
    246,
  ],
  [
    'The Prophet',
    'Kahlil Gibran',
    '1923',
    `A prophet shares wisdom on love, work, children, freedom and death. One of the best-selling poetry books ever.`,
    58585,
  ],
  [
    'Gitanjali',
    'Rabindranath Tagore',
    '1912',
    `Song offerings of devotion and nature. Tagore's English Gitanjali helped him win the Nobel Prize in Literature in 1913 — the first non-European to do so.`,
    7164,
  ],
]);
BK('adults', 'Philosophy & Wisdom', [
  [
    'Meditations',
    'Marcus Aurelius',
    'c. 180',
    `Private notes of a Roman emperor on self-discipline, calm and duty. A key text of Stoic philosophy.`,
    2680,
  ],
  [
    'The Republic',
    'Plato',
    'c. 375 BCE',
    `Socrates discusses justice and the ideal city, including the famous Allegory of the Cave.`,
    1497,
  ],
  [
    'The Prince',
    'Niccolò Machiavelli',
    '1532',
    `Blunt advice on how rulers gain and keep power. The origin of the word "Machiavellian".`,
    1232,
  ],
  [
    'The Art of War',
    'Sun Tzu',
    'c. 5th century BCE',
    `Ancient Chinese strategy: know yourself and your opponent, and win without fighting if possible.`,
    132,
  ],
  [
    'The Analects',
    'Confucius',
    'c. 5th century BCE',
    `Sayings of Confucius on virtue, learning, family and good government.`,
    3330,
  ],
  [
    'Tao Te Ching',
    'Laozi',
    'c. 4th century BCE',
    `Short poetic chapters on the Tao (the Way), simplicity and harmony with nature.`,
    216,
  ],
  [
    'The Bhagavad Gita',
    'Vyasa (tr. Edwin Arnold)',
    'c. 2nd century BCE',
    `On a battlefield, Krishna counsels the warrior Arjuna about duty and the self. Translated as "The Song Celestial".`,
    2388,
  ],
  [
    'The Dhammapada',
    'Buddhist scripture',
    'c. 3rd century BCE',
    `Verses attributed to the Buddha on the mind, kindness and the path to freedom from suffering.`,
    2017,
  ],
  [
    'Walden',
    'Henry David Thoreau',
    '1854',
    `Thoreau's two years in a cabin by Walden Pond, reflecting on simple living. Includes "Civil Disobedience".`,
    205,
  ],
  [
    'On Liberty',
    'John Stuart Mill',
    '1859',
    `A classic defence of free speech and individual freedom, limited only by harm to others.`,
    34901,
  ],
  [
    'A Vindication of the Rights of Woman',
    'Mary Wollstonecraft',
    '1792',
    `An early, powerful argument that women deserve the same education and rights as men.`,
    3420,
  ],
]);
BK('adults', 'Science, History & Lives', [
  [
    'On the Origin of Species',
    'Charles Darwin',
    '1859',
    `Darwin's evidence that species evolve through natural selection — one of the most important science books ever.`,
    1228,
  ],
  [
    'Narrative of the Life of Frederick Douglass',
    'Frederick Douglass',
    '1845',
    `Douglass tells how he escaped slavery and learned to read, becoming a great speaker for freedom.`,
    23,
  ],
  [
    'Up from Slavery',
    'Booker T. Washington',
    '1901',
    `From enslaved child to founder of the Tuskegee Institute — an autobiography about education and hard work.`,
    2376,
  ],
  [
    'Sapiens',
    'Yuval Noah Harari',
    '2011',
    `A brief history of humankind, from the first humans to the age of science, exploring how shared stories let people cooperate.`,
  ],
  [
    'A Brief History of Time',
    'Stephen Hawking',
    '1988',
    `Hawking explains the Big Bang, black holes and time for non-scientists.`,
  ],
  [
    'Cosmos',
    'Carl Sagan',
    '1980',
    `A journey through the universe and the history of science, written alongside the famous TV series.`,
  ],
  [
    'Silent Spring',
    'Rachel Carson',
    '1962',
    `Carson showed how pesticides like DDT harmed wildlife, helping launch the modern environmental movement.`,
  ],
  [
    'The Emperor of All Maladies',
    'Siddhartha Mukherjee',
    '2010',
    `A "biography" of cancer — its history, treatments and the people who fought it. Won the Pulitzer Prize.`,
  ],
  [
    'Guns, Germs, and Steel',
    'Jared Diamond',
    '1997',
    `Why did some societies conquer others? Diamond points to geography, crops, animals and disease.`,
  ],
  [
    'Factfulness',
    'Hans Rosling',
    '2018',
    `Ten reasons we misjudge the world, and why things are better than most people think — with data.`,
  ],
  [
    'Thinking, Fast and Slow',
    'Daniel Kahneman',
    '2011',
    `A Nobel-winning psychologist explains our two modes of thinking — fast intuition and slow reasoning — and their errors.`,
  ],
  [
    "Man's Search for Meaning",
    'Viktor Frankl',
    '1946',
    `A psychiatrist who survived Nazi concentration camps describes how finding meaning helps people endure suffering.`,
  ],
  [
    'Long Walk to Freedom',
    'Nelson Mandela',
    '1994',
    `Mandela's autobiography, from childhood through 27 years in prison to becoming South Africa's president.`,
  ],
  [
    'Atomic Habits',
    'James Clear',
    '2018',
    `A practical guide to building good habits and breaking bad ones through tiny, consistent changes.`,
  ],
]);
BK('adults', 'Bangladesh & South Asia', [
  [
    'The Home and the World',
    'Rabindranath Tagore',
    '1916',
    `During the Swadeshi movement in Bengal, a wife is torn between her gentle husband and a fiery nationalist leader.`,
    7166,
  ],
  [
    "Sultana's Dream",
    'Begum Rokeya Sakhawat Hossain',
    '1905',
    `A short feminist utopia where women run the country with science and men stay at home — written by a pioneer of women's education in Bengal.`,
  ],
  [
    'Pather Panchali',
    'Bibhutibhushan Bandyopadhyay',
    '1929',
    `Young Apu grows up in a poor village in Bengal. The novel became Satyajit Ray's famous film.`,
  ],
  [
    'Devdas',
    'Sarat Chandra Chattopadhyay',
    '1917',
    `A tragic love story of Devdas and Paro, kept apart by family and class. One of the most adapted Bengali novels.`,
  ],
  [
    'Nakshi Kanthar Math',
    'Jasimuddin',
    '1929',
    `A narrative poem about the love of Rupai and Saju, told through the patterns of an embroidered quilt (nakshi kantha). Known in English as The Field of the Embroidered Quilt.`,
  ],
  [
    'Lal Shalu (Tree Without Roots)',
    'Syed Waliullah',
    '1948',
    `A man sets up a fake shrine in a village and gains power over the people. A classic Bangladeshi novel about faith and exploitation.`,
  ],
  [
    'Nondito Noroke',
    'Humayun Ahmed',
    '1972',
    `Humayun Ahmed's first novel follows a struggling middle-class family in Dhaka with tenderness and sadness.`,
  ],
  [
    'A Golden Age',
    'Tahmima Anam',
    '2007',
    `A widowed mother in Dhaka protects her children during the 1971 Liberation War.`,
  ],
  [
    'Banker to the Poor',
    'Muhammad Yunus',
    '1999',
    `Yunus tells how small loans to poor women in Bangladesh grew into Grameen Bank and the microcredit movement.`,
  ],
  [
    'The Hungry Tide',
    'Amitav Ghosh',
    '2004',
    `A marine biologist and a translator meet in the Sundarbans, among tigers, tides and the people who live there.`,
  ],
  [
    "Midnight's Children",
    'Salman Rushdie',
    '1981',
    `Saleem Sinai, born at the exact moment of India's independence, has magical links to other "midnight's children". Won the Booker Prize.`,
  ],
  [
    'The God of Small Things',
    'Arundhati Roy',
    '1997',
    `Twins in Kerala live through a family tragedy shaped by caste and forbidden love. Won the Booker Prize.`,
  ],
  [
    'The Namesake',
    'Jhumpa Lahiri',
    '2003',
    `The son of Bengali immigrants in the USA struggles with his unusual name and his identity between two cultures.`,
  ],
]);
BK('adults', 'Modern World Fiction', [
  [
    'Things Fall Apart',
    'Chinua Achebe',
    '1958',
    `Okonkwo, a proud Igbo leader in Nigeria, faces change as colonial rule and missionaries arrive. A landmark of African literature.`,
  ],
  [
    'One Hundred Years of Solitude',
    'Gabriel García Márquez',
    '1967',
    `Seven generations of the Buendía family in the magical town of Macondo. A masterpiece of magical realism.`,
  ],
  [
    'Nineteen Eighty-Four',
    'George Orwell',
    '1949',
    `Winston Smith lives under Big Brother's total surveillance. The novel gave us "Big Brother" and "thoughtcrime".`,
  ],
  [
    'Brave New World',
    'Aldous Huxley',
    '1932',
    `A future society keeps everyone happy through engineering and drugs — at the cost of freedom and truth.`,
  ],
  [
    'The Old Man and the Sea',
    'Ernest Hemingway',
    '1952',
    `An old Cuban fisherman struggles for days with a giant marlin. A short novel about courage and endurance.`,
  ],
  [
    'The Alchemist',
    'Paulo Coelho',
    '1988',
    `A shepherd boy travels from Spain to Egypt following his dream of treasure, learning to listen to his heart.`,
  ],
  [
    'The Kite Runner',
    'Khaled Hosseini',
    '2003',
    `A story of friendship, betrayal and redemption between two boys in Kabul, across decades of Afghan history.`,
  ],
  [
    'Beloved',
    'Toni Morrison',
    '1987',
    `A formerly enslaved woman is haunted by her past after the American Civil War. Won the Pulitzer Prize.`,
  ],
  [
    'The Remains of the Day',
    'Kazuo Ishiguro',
    '1989',
    `An English butler looks back on his years of loyal service and what he gave up for it.`,
  ],
  [
    'Life of Pi',
    'Yann Martel',
    '2001',
    `An Indian boy survives a shipwreck on a lifeboat with a Bengal tiger.`,
  ],
  [
    'Half of a Yellow Sun',
    'Chimamanda Ngozi Adichie',
    '2006',
    `Several lives are changed by the Nigerian Civil War (Biafra) in the 1960s.`,
  ],
  [
    'Palace Walk',
    'Naguib Mahfouz',
    '1956',
    `The first part of the Cairo Trilogy, following a family in Cairo around 1919. Mahfouz won the Nobel Prize in 1988.`,
  ],
  [
    'My Name Is Red',
    'Orhan Pamuk',
    '1998',
    `A murder mystery among miniature painters in 16th-century Istanbul, told by many voices.`,
  ],
]);

/* ============================== KIDS (ages ~5–12) ============================== */
BK('kids', 'Picture Books', [
  [
    'The Very Hungry Caterpillar',
    'Eric Carle',
    '1969',
    `A caterpillar eats through more and more food each day of the week, then becomes a beautiful butterfly. Great for learning days and counting.`,
  ],
  [
    'Where the Wild Things Are',
    'Maurice Sendak',
    '1963',
    `Max sails to the land of the Wild Things and becomes their king — but home is where someone loves him best.`,
  ],
  [
    'The Gruffalo',
    'Julia Donaldson',
    '1999',
    `A clever mouse invents a scary monster to escape predators — then meets it.`,
  ],
  [
    'The Cat in the Hat',
    'Dr. Seuss',
    '1957',
    `On a rainy day, a mischievous cat brings chaos to two children's home. Written with simple words for new readers.`,
  ],
  [
    'The Tale of Peter Rabbit',
    'Beatrix Potter',
    '1902',
    `Naughty Peter sneaks into Mr McGregor's garden and has a narrow escape.`,
    14838,
  ],
  [
    'The Velveteen Rabbit',
    'Margery Williams',
    '1922',
    `A toy rabbit learns that being loved makes you Real.`,
    11757,
  ],
]);
BK('kids', 'Fairy Tales, Fables & Folk Tales', [
  [
    "Aesop's Fables",
    'Aesop',
    'c. 6th century BCE',
    `Hundreds of short animal fables with a moral, like "The Tortoise and the Hare".`,
    21,
  ],
  [
    "Grimms' Fairy Tales",
    'Jacob and Wilhelm Grimm',
    '1812',
    `Classic German tales including Hansel and Gretel, Rapunzel and Snow White.`,
    2591,
  ],
  [
    "Andersen's Fairy Tales",
    'Hans Christian Andersen',
    '1835–1872',
    `Tales like The Ugly Duckling, The Little Mermaid and The Emperor's New Clothes.`,
    1597,
  ],
  [
    'The Tales of Mother Goose',
    'Charles Perrault',
    '1697',
    `The original Cinderella, Sleeping Beauty, Little Red Riding Hood and Puss in Boots.`,
    17208,
  ],
  [
    'The Arabian Nights',
    'Andrew Lang (ed.)',
    '1898',
    `Tales told by Scheherazade, including Aladdin, Ali Baba and Sinbad the Sailor.`,
    128,
  ],
  [
    'Folk-Tales of Bengal',
    'Lal Behari Day',
    '1883',
    `Traditional Bengali stories of princes, demons (rakshasas), clever animals and magic, collected from village storytellers.`,
    38488,
  ],
  [
    'Indian Fairy Tales',
    'Joseph Jacobs',
    '1892',
    `Folk stories from across India, including tales from the Jatakas and the Panchatantra.`,
    7128,
  ],
  [
    'Jataka Tales',
    'Ellen C. Babbitt',
    '1912',
    `Short animal stories from the Buddha's earlier lives, each teaching kindness, wisdom or honesty.`,
    62514,
  ],
  [
    'Thakurmar Jhuli',
    'Dakshinaranjan Mitra Majumder',
    '1907',
    `"Grandmother's bag" of Bengali fairy tales — Lalkamal and Neelkamal, Buddhu Bhutum and many more. A childhood classic in Bangladesh and West Bengal.`,
  ],
  [
    'Just So Stories',
    'Rudyard Kipling',
    '1902',
    `Playful tales explaining how the leopard got its spots, how the elephant got its trunk, and more.`,
    2781,
  ],
  [
    'The Happy Prince and Other Tales',
    'Oscar Wilde',
    '1888',
    `A golden statue and a swallow give away everything to help the poor. Beautiful, moving fairy tales.`,
    902,
  ],
]);
BK('kids', "Classic Children's Stories", [
  [
    "Alice's Adventures in Wonderland",
    'Lewis Carroll',
    '1865',
    `Alice follows a White Rabbit down a hole into a world of nonsense, riddles and the Queen of Hearts.`,
    11,
  ],
  [
    'Through the Looking-Glass',
    'Lewis Carroll',
    '1871',
    `Alice steps through a mirror into a land laid out like a giant chessboard.`,
    12,
  ],
  [
    'Peter Pan',
    'J. M. Barrie',
    '1911',
    `Wendy and her brothers fly to Neverland with Peter Pan, the boy who never grows up, and battle Captain Hook.`,
    16,
  ],
  [
    'The Wonderful Wizard of Oz',
    'L. Frank Baum',
    '1900',
    `Dorothy is blown to Oz and travels the yellow brick road with the Scarecrow, Tin Woodman and Cowardly Lion.`,
    55,
  ],
  [
    'The Jungle Book',
    'Rudyard Kipling',
    '1894',
    `Mowgli is raised by wolves in the Indian jungle, taught by Baloo the bear and Bagheera the panther.`,
    236,
  ],
  [
    'The Secret Garden',
    'Frances Hodgson Burnett',
    '1911',
    `Lonely Mary discovers a hidden, neglected garden and brings it — and her sick cousin — back to life.`,
    113,
  ],
  [
    'A Little Princess',
    'Frances Hodgson Burnett',
    '1905',
    `Sara Crewe loses her fortune at boarding school but keeps her kindness and imagination.`,
    146,
  ],
  [
    'Black Beauty',
    'Anna Sewell',
    '1877',
    `A horse tells his own life story, showing readers why animals deserve kindness.`,
    271,
  ],
  [
    'Heidi',
    'Johanna Spyri',
    '1881',
    `An orphan girl brings joy to her grumpy grandfather in the Swiss Alps.`,
    1448,
  ],
  [
    'The Wind in the Willows',
    'Kenneth Grahame',
    '1908',
    `Mole, Rat, Badger and the boastful Mr Toad have adventures along the riverbank.`,
    289,
  ],
  [
    'The Adventures of Pinocchio',
    'Carlo Collodi',
    '1883',
    `A wooden puppet whose nose grows when he lies learns to be good and become a real boy.`,
    500,
  ],
  [
    'The Railway Children',
    'E. Nesbit',
    '1906',
    `Three children move to the countryside and make friends along the railway while their father is away.`,
    1874,
  ],
  [
    'Five Children and It',
    'E. Nesbit',
    '1902',
    `Five children find a grumpy sand-fairy who grants a wish each day — with funny results.`,
    778,
  ],
  [
    'The Story of Doctor Dolittle',
    'Hugh Lofting',
    '1920',
    `A doctor who can talk to animals sails to Africa to cure sick monkeys.`,
    501,
  ],
  [
    'Pollyanna',
    'Eleanor H. Porter',
    '1913',
    `Pollyanna's "glad game" — always finding something to be glad about — changes a whole town.`,
    1450,
  ],
  [
    'Rebecca of Sunnybrook Farm',
    'Kate Douglas Wiggin',
    '1903',
    `Lively, imaginative Rebecca goes to live with her strict aunts.`,
    498,
  ],
  [
    'The Post Office',
    'Rabindranath Tagore',
    '1912',
    `A play about Amal, a sick boy confined to his room, who dreams of the world outside and waits for a letter from the king.`,
    6523,
  ],
  [
    'The Crescent Moon',
    'Rabindranath Tagore',
    '1913',
    `Tagore's poems about childhood and the love between mother and child.`,
    6520,
  ],
]);
BK('kids', 'Modern Favourites', [
  [
    "Charlotte's Web",
    'E. B. White',
    '1952',
    `A clever spider named Charlotte saves her friend Wilbur the pig by writing words in her web.`,
  ],
  [
    'Matilda',
    'Roald Dahl',
    '1988',
    `A brilliant girl with neglectful parents and a terrifying headmistress discovers special powers.`,
  ],
  [
    'Charlie and the Chocolate Factory',
    'Roald Dahl',
    '1964',
    `Charlie wins a golden ticket to tour Willy Wonka's magical chocolate factory.`,
  ],
  [
    'The BFG',
    'Roald Dahl',
    '1982',
    `Sophie befriends the Big Friendly Giant, who catches dreams, and together they stop the child-eating giants.`,
  ],
  [
    'The Little Prince',
    'Antoine de Saint-Exupéry',
    '1943',
    `A pilot stranded in the desert meets a little prince from a tiny planet. "What is essential is invisible to the eye."`,
  ],
  [
    'The Lion, the Witch and the Wardrobe',
    'C. S. Lewis',
    '1950',
    `Four children step through a wardrobe into Narnia, frozen in winter by the White Witch.`,
  ],
  [
    'Pippi Longstocking',
    'Astrid Lindgren',
    '1945',
    `The strongest girl in the world lives alone with a horse and a monkey and does exactly as she likes.`,
  ],
  [
    'Finn Family Moomintroll',
    'Tove Jansson',
    '1948',
    `The Moomins find a magician's hat that transforms anything placed inside it.`,
  ],
  [
    'The Phantom Tollbooth',
    'Norton Juster',
    '1961',
    `Bored Milo drives through a toy tollbooth into a land of words and numbers.`,
  ],
  [
    'Diary of a Wimpy Kid',
    'Jeff Kinney',
    '2007',
    `Greg Heffley's funny illustrated diary of surviving middle school.`,
  ],
  [
    'Wonder',
    'R. J. Palacio',
    '2012',
    `Auggie, born with a facial difference, starts school for the first time. A story about kindness: "Choose kind."`,
  ],
  [
    'The Wild Robot',
    'Peter Brown',
    '2016',
    `A robot washed up on a wild island learns to survive and becomes the mother of an orphaned gosling.`,
  ],
  [
    'Abol Tabol',
    'Sukumar Ray',
    '1923',
    `Bengali nonsense rhymes full of strange creatures and silly logic, loved by generations of children.`,
  ],
  [
    'The Blue Umbrella',
    'Ruskin Bond',
    '1980',
    `Binya, a girl in the Himalayan hills, trades her lucky pendant for a beautiful blue umbrella that the whole village envies.`,
  ],
  [
    'Swami and Friends',
    'R. K. Narayan',
    '1935',
    `The adventures of schoolboy Swaminathan in the fictional South Indian town of Malgudi.`,
  ],
  [
    'Amar Bondhu Rashed',
    'Muhammed Zafar Iqbal',
    '1994',
    `A schoolboy tells of his brave friend Rashed during Bangladesh's 1971 Liberation War.`,
  ],
]);

/* ============================== TEENS (ages ~13–17) ============================== */
BK('teens', 'Adventure Classics', [
  [
    'Treasure Island',
    'Robert Louis Stevenson',
    '1883',
    `Young Jim Hawkins finds a treasure map and sails with the cunning pirate Long John Silver.`,
    120,
  ],
  [
    'Kidnapped',
    'Robert Louis Stevenson',
    '1886',
    `David Balfour is kidnapped by his uncle and escapes across the Scottish Highlands with the rebel Alan Breck.`,
    421,
  ],
  [
    'Robinson Crusoe',
    'Daniel Defoe',
    '1719',
    `A shipwrecked sailor survives alone for years on an island, through skill and determination.`,
    521,
  ],
  [
    'Swiss Family Robinson',
    'Johann David Wyss',
    '1812',
    `A shipwrecked family builds a new life — and a treehouse — on a tropical island.`,
    3836,
  ],
  [
    "Gulliver's Travels",
    'Jonathan Swift',
    '1726',
    `Gulliver visits tiny Lilliputians, giants and other strange lands — a funny satire of human foolishness.`,
    829,
  ],
  [
    'The Adventures of Tom Sawyer',
    'Mark Twain',
    '1876',
    `Tom's adventures along the Mississippi: whitewashing a fence, hunting treasure and witnessing a crime.`,
    74,
  ],
  [
    'Adventures of Huckleberry Finn',
    'Mark Twain',
    '1884',
    `Huck rafts down the Mississippi with Jim, a man escaping slavery, and questions what is right.`,
    76,
  ],
  [
    'The Call of the Wild',
    'Jack London',
    '1903',
    `Buck, a pet dog, is stolen and sent to the Yukon gold rush, where he discovers his wild nature.`,
    215,
  ],
  ['White Fang', 'Jack London', '1906', `A wild wolf-dog learns to trust humans.`, 910],
  [
    'Around the World in Eighty Days',
    'Jules Verne',
    '1872',
    `Phileas Fogg bets he can circle the globe in 80 days, racing by train, ship and elephant.`,
    103,
  ],
  [
    'Twenty Thousand Leagues Under the Sea',
    'Jules Verne',
    '1870',
    `Captain Nemo's submarine, the Nautilus, explores the wonders of the ocean.`,
    164,
  ],
  [
    'A Journey to the Centre of the Earth',
    'Jules Verne',
    '1864',
    `A professor and his nephew descend through an Icelandic volcano into an underground world.`,
    18857,
  ],
  [
    'The Merry Adventures of Robin Hood',
    'Howard Pyle',
    '1883',
    `Robin Hood and his outlaws rob the rich to help the poor in Sherwood Forest.`,
    10148,
  ],
  [
    'The Prince and the Pauper',
    'Mark Twain',
    '1881',
    `A prince and a poor boy who look alike swap places in Tudor England.`,
    1837,
  ],
  [
    'The Scarlet Pimpernel',
    'Baroness Orczy',
    '1905',
    `A secret hero rescues French aristocrats from the guillotine while pretending to be a fool.`,
    60,
  ],
  [
    'The Lost World',
    'Arthur Conan Doyle',
    '1912',
    `Explorers find dinosaurs still living on a remote South American plateau.`,
    139,
  ],
  [
    'Kim',
    'Rudyard Kipling',
    '1901',
    `An orphan in Lahore travels across India with a Tibetan lama and gets drawn into the spy game.`,
    2226,
  ],
  [
    'The Red Badge of Courage',
    'Stephen Crane',
    '1895',
    `A young soldier's fear and courage in the American Civil War.`,
    73,
  ],
  [
    'A Christmas Carol',
    'Charles Dickens',
    '1843',
    `The miser Scrooge is visited by three ghosts and learns generosity.`,
    46,
  ],
]);
BK('teens', 'Mystery, Horror & Science Fiction', [
  [
    'The Adventures of Sherlock Holmes',
    'Arthur Conan Doyle',
    '1892',
    `Twelve cases of the brilliant detective and Dr Watson, including "The Red-Headed League".`,
    1661,
  ],
  [
    'A Study in Scarlet',
    'Arthur Conan Doyle',
    '1887',
    `The first Sherlock Holmes story, in which Holmes and Watson meet and solve a murder.`,
    244,
  ],
  [
    'The Hound of the Baskervilles',
    'Arthur Conan Doyle',
    '1902',
    `A legendary demon hound haunts a family on the moors — Holmes's most famous case.`,
    2852,
  ],
  [
    'Frankenstein',
    'Mary Shelley',
    '1818',
    `A scientist creates life and abandons his creature. Often called the first science fiction novel.`,
    84,
  ],
  [
    'The Strange Case of Dr Jekyll and Mr Hyde',
    'Robert Louis Stevenson',
    '1886',
    `A respectable doctor's potion releases his evil side.`,
    43,
  ],
  [
    'The Time Machine',
    'H. G. Wells',
    '1895',
    `A traveller journeys to the year 802,701 and finds humanity split into two species.`,
    35,
  ],
  [
    'The War of the Worlds',
    'H. G. Wells',
    '1898',
    `Martians invade England with heat-rays and tripods.`,
    36,
  ],
  [
    'The Invisible Man',
    'H. G. Wells',
    '1897',
    `A scientist makes himself invisible but cannot reverse it.`,
    5230,
  ],
  [
    'A Wrinkle in Time',
    "Madeleine L'Engle",
    '1962',
    `Meg travels through space and time to rescue her father from a dark force.`,
  ],
  [
    'The Giver',
    'Lois Lowry',
    '1993',
    `In a "perfect" community without pain or choice, Jonas is chosen to receive the memories of the past.`,
  ],
]);
BK('teens', 'Coming of Age', [
  [
    'Little Women',
    'Louisa May Alcott',
    '1868',
    `The four March sisters — Meg, Jo, Beth and Amy — grow up during the American Civil War.`,
    514,
  ],
  [
    'Anne of Green Gables',
    'L. M. Montgomery',
    '1908',
    `Talkative, imaginative orphan Anne Shirley is adopted by an elderly brother and sister on Prince Edward Island.`,
    45,
  ],
  [
    'Romeo and Juliet',
    'William Shakespeare',
    'c. 1595',
    `Two young lovers from feuding families in Verona meet a tragic end.`,
    1513,
  ],
  [
    'To Kill a Mockingbird',
    'Harper Lee',
    '1960',
    `Scout watches her father, a lawyer, defend a Black man falsely accused in a racist Southern town.`,
  ],
  [
    'Animal Farm',
    'George Orwell',
    '1945',
    `Farm animals overthrow their farmer, but the pigs become tyrants. "All animals are equal, but some are more equal than others."`,
  ],
  [
    'Lord of the Flies',
    'William Golding',
    '1954',
    `Schoolboys stranded on an island try to govern themselves, with frightening results.`,
  ],
  [
    'Holes',
    'Louis Sachar',
    '1998',
    `Stanley is sent to a desert camp where boys dig holes all day — and uncovers a family curse and a mystery.`,
  ],
  [
    'Hatchet',
    'Gary Paulsen',
    '1987',
    `After a plane crash, 13-year-old Brian survives alone in the Canadian wilderness with only a hatchet.`,
  ],
  [
    'The Book Thief',
    'Markus Zusak',
    '2005',
    `Narrated by Death, the story of a girl who steals books in Nazi Germany.`,
  ],
  [
    'A Long Walk to Water',
    'Linda Sue Park',
    '2010',
    `Two stories in Sudan — a "Lost Boy" fleeing war in 1985 and a girl walking for water in 2008 — come together.`,
  ],
]);
BK('teens', 'Fantasy', [
  [
    'The Hobbit',
    'J. R. R. Tolkien',
    '1937',
    `Bilbo Baggins joins dwarves on a quest to win back their treasure from the dragon Smaug.`,
  ],
  [
    "Harry Potter and the Philosopher's Stone",
    'J. K. Rowling',
    '1997',
    `Harry discovers he is a wizard and begins life at Hogwarts School.`,
  ],
  [
    'Percy Jackson and the Lightning Thief',
    'Rick Riordan',
    '2005',
    `Percy learns he is the son of Poseidon and must find Zeus's stolen lightning bolt.`,
  ],
]);
BK('teens', 'True Stories & Ideas', [
  [
    'The Diary of a Young Girl',
    'Anne Frank',
    '1947',
    `Anne's diary from two years hiding from the Nazis in Amsterdam — honest, funny and heartbreaking.`,
  ],
  [
    'I Am Malala',
    'Malala Yousafzai',
    '2013',
    `Malala tells how she stood up for girls' education in Pakistan and survived being shot.`,
  ],
  [
    'The Boy Who Harnessed the Wind',
    'William Kamkwamba',
    '2009',
    `A Malawian teenager builds a windmill from scrap to bring electricity to his village.`,
  ],
  [
    'Hidden Figures',
    'Margot Lee Shetterly',
    '2016',
    `The Black women mathematicians who helped NASA send astronauts into space.`,
  ],
  [
    "Sophie's World",
    'Jostein Gaarder',
    '1991',
    `A girl receives mysterious letters that teach her the history of philosophy.`,
  ],
]);
BK('teens', 'Bangladesh & South Asia', [
  [
    'Stories from Tagore',
    'Rabindranath Tagore',
    '1918',
    `A school selection of Tagore's best short stories, including "The Cabuliwallah" and "The Home-Coming", with notes for young readers.`,
    33525,
  ],
  [
    "Badshahi Angti (The Emperor's Ring)",
    'Satyajit Ray',
    '1969',
    `Detective Feluda and his cousin Topshe hunt for a stolen Mughal ring in Lucknow.`,
  ],
]);

// Reclassify existing books without changing their IDs or saved reading progress.
const GENRE_OVERRIDES = new Map([
  [345, 'Horror & Ghost Stories'], [932, 'Horror & Ghost Stories'], [1952, 'Horror & Ghost Stories'],
  [84, 'Horror & Ghost Stories'], [43, 'Horror & Ghost Stories'],
  [1661, 'Mystery & Detective Fiction'], [244, 'Mystery & Detective Fiction'], [2852, 'Mystery & Detective Fiction'],
  [35, 'Science Fiction & Dystopia'], [36, 'Science Fiction & Dystopia'], [5230, 'Science Fiction & Dystopia'],
  [164, 'Science Fiction & Dystopia'],
]);
for (const book of BOOKS) {
  book.g = GENRE_OVERRIDES.get(book.pg) || book.g;
  if (book.t === 'A Wrinkle in Time' || book.t === 'The Giver') book.g = 'Science Fiction & Dystopia';
}

BK('kids', 'Horror & Ghost Stories', [
  ['The Canterville Ghost', 'Oscar Wilde', '1887', 'An American family moves into a haunted house and puzzles its ghost by refusing to take his scares seriously. A funny ghost story with a sad side.', 14522],
]);
BK('teens', 'Horror & Ghost Stories', [
  ['The Legend of Sleepy Hollow', 'Washington Irving', '1820', 'A schoolteacher hears local legends about a headless rider and takes a dangerous ride home at night.', 41],
  ["The Monkey’s Paw", 'W. W. Jacobs', '1902', 'A family discovers that a charm granting wishes can exact a terrible price. A short story about grief and consequences.', 12122],
  ['The Willows', 'Algernon Blackwood', '1907', 'Two canoeists camp on an island in the Danube, where wind and water begin to feel like signs of something uncanny.', 11438],
  ['Ghost Stories of an Antiquary', 'M. R. James', '1904', 'Old books, strange pictures and ancient buildings conceal threats in this collection of supernatural stories.', 8486],
]);
BK('adults', 'Horror & Ghost Stories', [
  ['Carmilla', 'Joseph Sheridan Le Fanu', '1872', 'In a secluded castle, Laura grows close to a mysterious guest as an unexplained illness spreads through the countryside.', 10007],
  ['The Turn of the Screw', 'Henry James', '1898', 'A governess sees unsettling figures at a country estate and struggles to decide what is happening to the children in her care.', 209],
  ['The King in Yellow', 'Robert W. Chambers', '1895', 'A collection of strange stories, several linked by a play whose pages seem to unravel the lives of its readers.', 8492],
  ['The Mysteries of Udolpho', 'Ann Radcliffe', '1794', 'Emily St. Aubert is taken to an isolated castle where family secrets, imprisonment and frightening rumors surround her.', 3268],
]);
BK('adults', 'Romance & Relationships', [
  ['A Room with a View', 'E. M. Forster', '1908', 'A young traveler returns from Italy questioning the conventions that shape her engagement and her future.', 2641],
  ['Ethan Frome', 'Edith Wharton', '1911', 'In a snowbound New England town, a farmer’s affection for a young woman clashes with family duty. A tragic romance.', 4517],
]);
BK('teens', 'Science Fiction & Dystopia', [
  ['Journey into the Interior of the Earth', 'Jules Verne', '1864', 'A professor follows an old message through an Icelandic volcano into a world beneath the surface.', 3748],
]);
BK('adults', 'Politics & Society', [
  ['The Souls of Black Folk', 'W. E. B. Du Bois', '1903', 'Essays on education, history and the experience of Black Americans after emancipation, including Du Bois’s idea of double consciousness.', 408],
  ['The Iron Heel', 'Jack London', '1908', 'A fictional memoir imagines a struggle against an authoritarian ruling class in the United States.', 1164],
]);
BK('adults', 'Travel & Exploration', [
  ['Travels with a Donkey in the Cévennes', 'Robert Louis Stevenson', '1879', 'Stevenson crosses a region of southern France on foot with a donkey named Modestine and records the places and people he meets.', 535],
]);
BK('adults', 'Cooking & Home', [
  ['The Boston Cooking-School Cook Book', 'Fannie Merritt Farmer', '1896', 'An influential historical cookbook that explains measurements, ingredients and everyday dishes.', 65061],
  ['The Book of Household Management', 'Isabella Beeton', '1861', 'A window into Victorian domestic life, with recipes and advice that reflect the customs of its time.', 10136],
]);
BK('teens', 'Art & Drawing', [
  ['The Practice and Science of Drawing', 'Harold Speed', '1913', 'An illustrated guide to line, tone, observation and composition by a painter and teacher.', 14264],
]);
BK('teens', 'Math, Puzzles & Games', [
  ['Amusements in Mathematics', 'Henry Ernest Dudeney', '1917', 'A collection of number, logic and arrangement puzzles. Try a problem before checking its solution.', 16713],
]);
BK('teens', 'Biography & Memoir', [
  ['Autobiography of Benjamin Franklin', 'Benjamin Franklin', '1791', 'Franklin looks back on his early work as a printer, his self-education and the habits he wanted to develop.', 20203],
]);
BK('teens', 'Comics, Graphic Novels & Manga', [
  ['Smile', 'Raina Telgemeier', '2010', 'A graphic memoir about dental treatment, changing friendships and getting through middle school.'],
  ['One Piece, Vol. 1', 'Eiichiro Oda', '1997', 'A young pirate named Luffy sets out to build a crew and search for a legendary treasure.'],
]);
BK('teens', 'Sports & Fitness', [
  ['The Sports Book', 'DK', '2020', 'An illustrated reference to how different sports are played, with rules, equipment and diagrams.'],
]);
BK('teens', 'Science & Technology', [
  ['The Science Book', 'DK', '2025', 'An illustrated introduction to major scientific ideas and the discoveries behind them.'],
]);
BK('adults', 'Humor & Satire', [
  ["The Devil’s Dictionary", 'Ambrose Bierce', '1911', 'A satirical dictionary that turns familiar words into sharp observations about society and human habits.', 972],
]);

// Free editions opened at Project Gutenberg. Other Gutenberg texts are bundled locally.
const BOOK_EXTERNAL_EDITIONS = new Set([
  8486, 209, 8492, 3268, 2641, 4517, 3748, 408, 1164, 65061, 10136, 14264, 16713, 20203, 972,
]);
