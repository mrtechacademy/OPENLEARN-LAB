/* ===== COMPUTERS — complete course (part 3) ===== */
U('computers', 'Cybersecurity', [
  [
    'What Is Cybersecurity?',
    `<strong>Cybersecurity</strong> protects computers, networks and data from theft, damage and misuse. Its three goals (the CIA triad): <strong>confidentiality</strong> (only the right people see data), <strong>integrity</strong> (data isn't changed wrongly) and <strong>availability</strong> (systems work when needed).`,
    `Security is about protecting people, not just machines.`,
  ],
  [
    'Strong Passwords',
    `Use long passphrases (four or more random words), a different password for every account, and a <strong>password manager</strong> to remember them. Never reuse your email password.`,
    `One reused password can unlock many of your accounts.`,
  ],
  [
    'Two-Factor Authentication',
    `<strong>2FA</strong> adds a second check — an authenticator app code, a security key or a text message — so a stolen password alone isn't enough. Authenticator apps are safer than SMS.`,
    `Turning on 2FA blocks the vast majority of account takeovers.`,
  ],
  [
    'Passkeys',
    `<strong>Passkeys</strong> replace passwords with cryptographic keys stored on your device, unlocked by fingerprint, face or PIN. They can't be phished or reused.`,
    `Passkeys may make passwords a thing of the past.`,
  ],
  [
    'Phishing in Depth',
    `Phishing messages pretend to be banks, schools or friends to steal passwords or money. Warning signs: urgency, threats, spelling mistakes, odd sender addresses and links that don't match the real site.`,
    `When in doubt, go to the website yourself instead of clicking the link.`,
  ],
  [
    'Malware Types',
    `<strong>Viruses</strong> attach to files; <strong>worms</strong> spread by themselves; <strong>trojans</strong> pretend to be useful; <strong>ransomware</strong> locks files for payment; <strong>spyware</strong> watches you; <strong>adware</strong> shows unwanted ads.`,
    `Most malware arrives through downloads and email attachments.`,
  ],
  [
    'Protecting Against Malware',
    `Keep software updated, use built-in antivirus (like Microsoft Defender), download only from official stores and sites, and don't open unexpected attachments.`,
    `Updates close the doors malware uses.`,
  ],
  [
    'Social Engineering',
    `Attackers trick people instead of computers: fake phone calls from "IT support", pretending to be a boss, or leaving infected USB sticks. Verify requests through another channel.`,
    `The easiest system to hack is often a person.`,
  ],
  [
    'Encryption in Everyday Life',
    `Encryption protects messages (WhatsApp, Signal use end-to-end encryption), websites (HTTPS), phones (device encryption) and Wi-Fi (WPA2/WPA3).`,
    `End-to-end encryption means even the app company can't read your messages.`,
  ],
  [
    'Public Wi-Fi Safety',
    `On public Wi-Fi, use HTTPS sites, avoid banking if possible, turn off file sharing, and consider a VPN. Beware of fake hotspots with official-looking names.`,
    `"Free_Airport_WiFi" might not belong to the airport.`,
  ],
  [
    'Privacy Settings',
    `Review app permissions and social media privacy settings: who can see posts, location sharing, ad tracking. Share less personal information publicly.`,
    `Your birthday and pet's name are common security-question answers — keep them private.`,
  ],
  [
    'Safe Online Behaviour',
    `Think before sharing photos and locations, be careful meeting online contacts, report bullying, and talk to a trusted adult about anything that feels wrong.`,
    `If something online makes you uncomfortable, it's always OK to stop and tell someone.`,
  ],
  [
    'Scams and Fraud',
    `Common scams: fake prizes, investment "opportunities", fake shops, romance scams and fake tech support. If it sounds too good to be true, it probably is.`,
    `Legitimate companies never ask for your password or OTP code.`,
  ],
  [
    'Backups Against Ransomware',
    `Regular offline or cloud backups mean ransomware can't hold your files hostage — you can restore them instead of paying.`,
    `A good backup is the best answer to ransomware.`,
  ],
  [
    'How Hackers Think',
    `Ethical hackers ("penetration testers") look for weaknesses with permission so they can be fixed. Common weaknesses: unpatched software, weak passwords, misconfigured systems and careless users.`,
    `Ethical hacking is a respected career — with permission, always.`,
  ],
  [
    'Firewalls, Antivirus and Updates Together',
    `Security works in layers ("defence in depth"): firewall, antivirus, updates, strong authentication, backups and user awareness. If one layer fails, others still protect you.`,
    `No single tool makes you safe — layers do.`,
  ],
  [
    'Cybersecurity Laws and Ethics',
    `Unauthorised access to computers is illegal in most countries. Learn security skills only on your own systems, practice labs and Capture The Flag (CTF) competitions.`,
    `Practise hacking only where you have permission — CTFs are made for it.`,
  ],
  [
    'Digital Identity',
    `Your digital identity includes accounts, profiles and how others see you online. Protect it with strong security and a positive, honest presence.`,
    `Employers and universities may look at your online presence.`,
  ],
  [
    'Incident Response',
    `If an account is hacked: change the password from a safe device, sign out of all sessions, turn on 2FA, check recovery email and phone, and warn contacts if messages were sent.`,
    `Acting fast limits the damage of a hacked account.`,
  ],
  [
    'Security Project: Account Check-Up',
    `List your important accounts, check each has a unique strong password and 2FA, review recovery options and privacy settings, and check haveibeenpwned.com for leaked emails.`,
    `An hour of check-up can prevent months of trouble.`,
  ],
]);
U('computers', 'Artificial Intelligence', [
  [
    'What Is Artificial Intelligence?',
    `<strong>AI</strong> is the field of making computers do tasks that normally need human intelligence: recognising images, understanding language, making decisions and playing games.`,
    `AI is a toolkit of techniques, not a single thinking machine.`,
  ],
  [
    'History of AI',
    `The term "artificial intelligence" was coined for the 1956 Dartmouth workshop. AI went through hype and "AI winters"; deep learning (2010s) and large language models (2020s) brought huge progress.`,
    `AI has had several booms and busts over 70 years.`,
  ],
  [
    'Rule-Based Systems',
    `Early AI used hand-written rules ("if fever and cough, then maybe flu"). Expert systems worked in narrow areas but couldn't handle the messy real world.`,
    `Writing rules for everything turned out to be impossible.`,
  ],
  [
    'Machine Learning Types',
    `<strong>Supervised</strong> learning learns from labelled examples; <strong>unsupervised</strong> learning finds patterns in unlabelled data; <strong>reinforcement</strong> learning learns by trial, error and rewards.`,
    `Spam filters learn from emails people marked as spam.`,
  ],
  [
    'Training Data',
    `ML models learn from data. More, better and more diverse data usually gives better models. Biased or narrow data produces biased results.`,
    `A model is only as good as the data it learned from.`,
  ],
  [
    'Training, Testing and Overfitting',
    `Data is split into training and test sets. A model that memorises training data but fails on new data is <strong>overfitting</strong> — like a student who memorised answers without understanding.`,
    `Good models generalise to examples they've never seen.`,
  ],
  [
    'Neural Networks Explained',
    `A neural network passes numbers through layers of simple units; each connection has a weight. Training adjusts weights to reduce mistakes (backpropagation and gradient descent).`,
    `Training is millions of tiny adjustments towards fewer mistakes.`,
  ],
  [
    'Deep Learning',
    `<strong>Deep learning</strong> uses neural networks with many layers. It powers image recognition, speech recognition, translation and image generation.`,
    `"Deep" refers to the number of layers.`,
  ],
  [
    'Computer Vision',
    `Computer vision lets machines interpret images and video: face unlock, medical scan analysis, self-driving perception, plant disease detection.`,
    `Your phone recognises your face using computer vision.`,
  ],
  [
    'Natural Language Processing',
    `<strong>NLP</strong> helps computers understand and produce human language: translation, chatbots, spell-checkers, voice assistants and summaries.`,
    `This website's translator uses NLP.`,
  ],
  [
    'How Large Language Models Work',
    `<strong>LLMs</strong> like Claude are trained on vast amounts of text to predict the next word, which lets them answer questions, write, summarise and code. They can still make confident mistakes, so check important facts.`,
    `Always double-check important facts an AI tells you.`,
  ],
  [
    'Generative AI',
    `Generative AI creates new content: text, images, music, video and code. It raises questions about creativity, copyright and misinformation (like deepfakes).`,
    `Generated images can look real — check sources before believing them.`,
  ],
  [
    'Recommendation Systems',
    `Recommendation systems suggest videos, songs and products based on what you and similar people liked. They shape what billions of people see.`,
    `Your video feed is chosen by an AI that learns what keeps you watching.`,
  ],
  [
    'Robotics and AI',
    `Robots combine sensors, AI and motors: warehouse robots, robot vacuums, surgical robots and self-driving cars.`,
    `Robots are AI with a body.`,
  ],
  [
    'AI Bias and Fairness',
    `AI can be unfair if trained on biased data — for example, recognising some faces less accurately. Fair AI requires diverse data, testing and human oversight.`,
    `Ask whom an AI system might treat unfairly.`,
  ],
  [
    'Using AI Responsibly',
    `Use AI as a helper: check facts, don't share private information, credit AI help when required, and don't use it to cheat or deceive. Learn the skills yourself, too.`,
    `AI is a great tutor when you use it to understand, not just to copy.`,
  ],
  [
    'AI and Jobs',
    `AI automates some tasks and creates new jobs. Skills that stay valuable include creativity, critical thinking, communication, empathy and knowing how to work with AI tools.`,
    `People who use AI well will be in demand.`,
  ],
  [
    'AI Project: Teachable Machine',
    `Use Google's free Teachable Machine website to train an image or sound classifier with your webcam or microphone in minutes, then test how well it works and why it fails.`,
    `Training your own model shows how AI learns from examples.`,
  ],
]);
U('computers', 'Digital Skills & Productivity', [
  [
    'Typing Skills',
    `Touch typing (using all fingers without looking) makes you much faster. Practise daily with free sites like typing.com or Monkeytype; the home row is ASDF JKL;.`,
    `Good typists reach 60+ words per minute.`,
  ],
  [
    'Keyboard Shortcuts',
    `Essential shortcuts: Ctrl+C copy, Ctrl+V paste, Ctrl+X cut, Ctrl+Z undo, Ctrl+Y redo, Ctrl+F find, Ctrl+S save, Ctrl+A select all, Alt+Tab switch windows (Cmd on Mac).`,
    `Shortcuts save hours over a year.`,
  ],
  [
    'Word Processing',
    `Word processors (Word, Google Docs, LibreOffice Writer) create documents. Use headings styles, bullet lists, tables and spell check; export as PDF to share.`,
    `Heading styles let you build an automatic table of contents.`,
  ],
  [
    'Presentations',
    `Good slides (PowerPoint, Google Slides) use few words, large images, one idea per slide and readable fonts. Practise speaking — the slides support you, not replace you.`,
    `If your slide has a paragraph, the audience reads instead of listening.`,
  ],
  [
    'Spreadsheet Formulas',
    `Useful formulas: SUM, AVERAGE, MIN, MAX, COUNT, IF, VLOOKUP/XLOOKUP. Absolute references ($A$1) stay fixed when copying formulas.`,
    `XLOOKUP finds values in a table like a phone book.`,
  ],
  [
    'Email Etiquette',
    `Write a clear subject, greeting, short paragraphs and a polite closing. Check recipients before sending, use CC openly, and reply within a reasonable time.`,
    `Read an important email once more before you press send.`,
  ],
  [
    'File Management',
    `Use clear folder structures and file names (2026-10-08_science_report_v2.docx), and keep important work in the cloud or backed up.`,
    `Dates at the start of file names sort them automatically.`,
  ],
  [
    'Cloud Productivity',
    `Google Workspace and Microsoft 365 let you edit documents online, share with permissions (view, comment, edit) and see version history.`,
    `Version history can recover yesterday's work after a mistake.`,
  ],
  [
    'Digital Wellbeing',
    `Balance screen time with sleep, exercise and offline time. Use focus modes, turn off unnecessary notifications and avoid screens before bed.`,
    `Notifications are designed to grab your attention — you can take it back.`,
  ],
  [
    'Online Learning Skills',
    `Learn effectively online: set goals, take notes, practise actively, take breaks, join study groups and teach others what you learn.`,
    `Teaching someone else is one of the best ways to learn.`,
  ],
  [
    'Image and Video Basics',
    `Free tools like Canva, GIMP, Photopea and CapCut edit images and videos. Learn cropping, resizing, contrast and simple cuts.`,
    `Cropping alone can make an ordinary photo look professional.`,
  ],
  [
    'Accessibility Features',
    `Computers include accessibility tools: screen readers, magnifiers, captions, voice typing, high-contrast modes and sticky keys. They help everyone in different situations.`,
    `Voice typing is great when your hands are busy.`,
  ],
  [
    'Using AI Tools for Study',
    `AI tools can explain topics, quiz you and help plan work. Ask follow-up questions, check facts, and always do your own thinking and writing.`,
    `Ask AI to quiz you instead of giving answers.`,
  ],
  [
    'Digital Citizenship',
    `Be respectful online, credit others' work, respect copyright, stand up against cyberbullying and think about how your actions affect others.`,
    `Treat people online the way you would face to face.`,
  ],
]);
U('computers', 'Careers & the Future', [
  [
    'Careers in Computing',
    `Computing careers include software developer, web developer, data scientist, cybersecurity analyst, network engineer, game developer, AI engineer, UX designer, IT support and teacher.`,
    `Almost every industry now needs computing skills.`,
  ],
  [
    'Software Engineering',
    `Software engineers design, build and maintain software in teams using planning, version control, code review and testing.`,
    `Most professional coding is reading and improving existing code.`,
  ],
  [
    'Data Science',
    `Data scientists collect, clean and analyse data with statistics, Python or R and machine learning to answer questions and guide decisions.`,
    `Data scientists are part statistician, part programmer, part storyteller.`,
  ],
  [
    'Cybersecurity Careers',
    `Security roles include analysts, penetration testers, incident responders and security engineers. Certifications and CTF experience help beginners start.`,
    `Security professionals are in demand worldwide.`,
  ],
  [
    'UX and UI Design',
    `UX designers research how people use products; UI designers create clear, attractive interfaces. Tools: Figma, user testing and prototypes.`,
    `Good design is invisible — users just find things easy.`,
  ],
  [
    'Building a Portfolio',
    `Show what you can do with real projects on GitHub or a personal website, explaining the problem, your solution and what you learned.`,
    `A small finished project impresses more than a big unfinished one.`,
  ],
  [
    'Learning Paths and Certificates',
    `Free resources: CS50 (Harvard), freeCodeCamp, Khan Academy, MDN, Python.org tutorials and this library. Certificates help, but skills and projects matter most.`,
    `Consistency beats intensity — a little every day.`,
  ],
  [
    'Quantum Computing Future',
    `Quantum computers may transform chemistry, materials science and cryptography. Researchers are building more stable qubits; useful large-scale machines are still being developed.`,
    `Quantum computing is a race to build stable qubits.`,
  ],
  [
    'The Future of the Internet',
    `Trends include faster mobile networks, satellite internet reaching remote areas, smarter AI assistants, more privacy protection, and new interfaces like AR glasses.`,
    `Satellite internet can connect villages without cables.`,
  ],
  [
    'Green Computing',
    `Data centres and devices use lots of energy. Green computing means efficient hardware, renewable-powered data centres, repairing and recycling devices, and efficient software.`,
    `Keeping a phone a year longer saves significant carbon emissions.`,
  ],
  [
    'Technology and Society',
    `Technology changes how we work, learn, vote and connect. Citizens need to think about privacy, misinformation, fairness and who controls powerful technology.`,
    `Understanding technology helps you shape how it's used.`,
  ],
  [
    'Your Computing Journey',
    `You've covered hardware, operating systems, networks, the internet, programming, Python, data, security, AI and digital skills. Next: choose a project you care about and build it.`,
    `The best way to learn computing is to make something.`,
  ],
]);
