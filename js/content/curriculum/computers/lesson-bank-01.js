/* ===== COMPUTERS — complete course (part 1) ===== */
U('computers', 'Hardware In Depth', [
  [
    'Inside a Computer',
    `A computer's main parts: the <strong>CPU</strong> (processor), <strong>RAM</strong> (working memory), <strong>storage</strong> (SSD or hard drive), the <strong>motherboard</strong> that connects everything, a <strong>power supply</strong>, and often a <strong>GPU</strong> (graphics card). Laptops and phones pack the same parts more tightly.`,
    `Every computer, from a phone to a supercomputer, has the same basic parts.`,
  ],
  [
    'CPU Cores and Threads',
    `Modern CPUs have several <strong>cores</strong> — each can run its own tasks. <strong>Threads</strong> let one core juggle two streams of work. More cores help with video editing, games and multitasking.`,
    `A quad-core CPU is like four workers sharing one desk.`,
  ],
  [
    'Clock Speed and Performance',
    `Clock speed (GHz) is how many cycles per second a CPU runs. But performance also depends on how much work is done per cycle, the number of cores and the cache — so a newer 3 GHz CPU can beat an older 4 GHz one.`,
    `GHz alone doesn't tell you which CPU is faster.`,
  ],
  [
    'CPU Cache',
    `<strong>Cache</strong> is tiny, very fast memory inside the CPU (L1, L2, L3) holding data it is likely to need next. It hides the slowness of RAM.`,
    `Cache is the CPU's pocket — faster than reaching for the bag.`,
  ],
  [
    'Instruction Sets: x86 and ARM',
    `CPUs understand an <strong>instruction set</strong>. Most PCs use <strong>x86-64</strong> (Intel, AMD); phones, tablets and newer Macs use <strong>ARM</strong>, which is very power-efficient. Programs must be built for the right one.`,
    `Your phone and laptop may speak different machine languages.`,
  ],
  [
    'The Motherboard',
    `The motherboard connects the CPU socket, RAM slots, storage connectors (SATA, M.2), expansion slots (PCIe), USB ports and the chipset that manages communication between them.`,
    `The motherboard is the city's road network.`,
  ],
  [
    'Storage: HDD vs SSD',
    `<strong>Hard disk drives</strong> store data on spinning magnetic platters — cheap and large but slow. <strong>Solid-state drives</strong> use flash memory — many times faster, silent and more robust. NVMe SSDs connect over PCIe for even more speed.`,
    `Swapping a hard drive for an SSD is the best upgrade for an old computer.`,
  ],
  [
    'The GPU',
    `A <strong>graphics processing unit</strong> has thousands of small cores that work in parallel — perfect for drawing 3D graphics, editing video and training AI. Integrated GPUs share the CPU chip; dedicated GPUs are separate cards with their own memory (VRAM).`,
    `GPUs do many simple jobs at once; CPUs do fewer complex jobs fast.`,
  ],
  [
    'Power Supply Units',
    `The <strong>PSU</strong> converts wall AC into the DC voltages components need (12 V, 5 V, 3.3 V). Its wattage must cover the parts, especially a powerful GPU. Efficiency ratings (80 Plus Bronze, Gold…) show how little power is wasted as heat.`,
    `A cheap, failing power supply can damage everything else.`,
  ],
  [
    'Cooling',
    `Components produce heat: fans, heatsinks, thermal paste and liquid coolers move it away. Overheating CPUs slow themselves down ("thermal throttling") to stay safe.`,
    `Dust in fans makes computers hotter, louder and slower.`,
  ],
  [
    'Input Devices',
    `Keyboards, mice, touchpads, touchscreens, microphones, cameras, scanners and game controllers send information into the computer.`,
    `The QWERTY layout dates from 1870s typewriters.`,
  ],
  [
    'Output Devices',
    `Monitors, speakers, headphones and printers present results. Monitors differ in resolution (1920×1080, 4K), refresh rate (60–240 Hz) and panel type (IPS, VA, OLED).`,
    `A higher refresh rate makes motion look smoother.`,
  ],
  [
    'Ports and Connectors',
    `<strong>USB</strong> (USB-A, USB-C) connects most devices; <strong>HDMI</strong> and <strong>DisplayPort</strong> carry video; <strong>Ethernet</strong> carries wired network; the 3.5 mm jack carries audio. USB-C can carry data, video and power through one cable.`,
    `USB-C fits either way up — finally.`,
  ],
  [
    'Bits, Bus Width and Bandwidth',
    `Bandwidth is how much data moves per second. A wider bus or faster link (PCIe 4.0, USB 3.2, Thunderbolt) moves more data — important for SSDs and GPUs.`,
    `Bandwidth is the width of the motorway; latency is the travel time.`,
  ],
  [
    'Building a PC',
    `Building a PC: install the CPU, cooler and RAM on the motherboard, mount it in the case, add storage, the PSU and GPU, connect cables, then install an operating system. Handle parts carefully and avoid static electricity.`,
    `Building your own PC teaches exactly how computers fit together.`,
  ],
  [
    'Laptops vs Desktops',
    `Desktops are more powerful, cooler and upgradeable for the money; laptops are portable with batteries and built-in screens. Many laptops have soldered RAM that can't be upgraded.`,
    `Choose by where you'll use it, not just by specifications.`,
  ],
  [
    'Smartphones as Computers',
    `Phones contain a <strong>system on a chip</strong> (SoC) combining CPU, GPU, AI engine, modem and memory controller, plus many sensors — all optimised for battery life.`,
    `A system on a chip puts a whole computer's brain on one piece of silicon.`,
  ],
  [
    'Embedded Computers',
    `Most computers aren't PCs: microcontrollers run washing machines, cars, routers, toys and medical devices. Arduino and ESP32 are embedded computers you can program yourself.`,
    `A modern car can contain over 100 small computers.`,
  ],
  [
    'Supercomputers',
    `Supercomputers link thousands of processors to simulate weather, climate, medicines and the universe. Their speed is measured in FLOPS (floating-point operations per second) — the fastest reach the exascale (10¹⁸ FLOPS).`,
    `An exascale computer does a billion billion calculations per second.`,
  ],
  [
    'Choosing and Maintaining a Computer',
    `Match the computer to your needs (study, coding, gaming, editing). Keep the system updated, clean dust, back up files and uninstall programs you don't use.`,
    `Regular backups protect you from the most painful computer problems.`,
  ],
]);
U('computers', 'Operating Systems', [
  [
    'What an Operating System Does',
    `The <strong>operating system</strong> manages hardware and lets programs run: it shares the CPU between programs, manages memory and files, controls devices, and provides the user interface.`,
    `Without an OS, every program would have to control the hardware itself.`,
  ],
  [
    'Popular Operating Systems',
    `Desktop: <strong>Windows</strong>, <strong>macOS</strong>, <strong>Linux</strong> (Ubuntu, Fedora, Mint) and <strong>ChromeOS</strong>. Mobile: <strong>Android</strong> and <strong>iOS</strong>. Android is the most-used OS in the world.`,
    `Android is built on the Linux kernel.`,
  ],
  [
    'The Kernel',
    `The <strong>kernel</strong> is the OS's core: it talks directly to hardware and decides which program runs when. Programs ask the kernel for services through <strong>system calls</strong>.`,
    `The kernel is the referee between programs and hardware.`,
  ],
  [
    'Processes and Threads',
    `A running program is a <strong>process</strong> with its own memory; inside it, <strong>threads</strong> do work in parallel. Task Manager (Windows) or Activity Monitor (Mac) lists them.`,
    `Ending a frozen process in Task Manager is often faster than restarting.`,
  ],
  [
    'Memory Management',
    `The OS gives each program its own <strong>virtual memory</strong> so programs can't overwrite each other. When RAM runs low, it moves rarely used data to disk (paging/swap).`,
    `Virtual memory keeps one crashing program from taking down others.`,
  ],
  [
    'File Systems',
    `File systems organise storage: <strong>NTFS</strong> (Windows), <strong>APFS</strong> (Mac), <strong>ext4</strong> (Linux), <strong>FAT32/exFAT</strong> (USB drives and SD cards that work everywhere).`,
    `exFAT is the best choice for USB drives shared between Windows and Mac.`,
  ],
  [
    'Files, Folders and Paths',
    `Files live in folders (directories). A <strong>path</strong> describes where: <code>C:\\Users\\Ana\\Documents\\notes.txt</code> on Windows, <code>/home/ana/notes.txt</code> on Linux and Mac. File extensions (.txt, .jpg, .pdf) hint at the file type.`,
    `Organised folders save hours of searching later.`,
  ],
  [
    'Users and Permissions',
    `Operating systems separate <strong>user accounts</strong> and control <strong>permissions</strong> — who can read, change or run each file. Administrator accounts can change the whole system.`,
    `Use a standard account for daily work — malware gets less power.`,
  ],
  [
    'Drivers',
    `A <strong>driver</strong> is software that lets the OS talk to a specific device — printer, graphics card, Wi-Fi adapter. Updated drivers fix bugs and improve performance.`,
    `Missing drivers are why new devices sometimes "don't work".`,
  ],
  [
    'Updates and Patches',
    `Updates fix security holes, bugs and add features. Turning on automatic updates is one of the simplest ways to stay safe.`,
    `Many cyberattacks exploit holes that were patched months earlier.`,
  ],
  [
    'Boot Process',
    `When you press power: firmware (UEFI/BIOS) tests hardware, finds the bootloader on the disk, which loads the kernel, which starts system services and the login screen.`,
    `Booting is a relay race from firmware to your desktop.`,
  ],
  [
    'The Command Line',
    `The command line lets you control the computer by typing: <strong>PowerShell</strong> or Command Prompt on Windows, <strong>Terminal</strong> (bash/zsh) on Mac and Linux. It's powerful for automation and developer tools.`,
    `One command can rename a thousand files.`,
    `ls            # list files (Mac/Linux)
dir           # list files (Windows)
cd Documents  # change folder
mkdir project # make a folder`,
  ],
  [
    'Linux Distributions',
    `Linux comes in <strong>distributions</strong> (distros) that bundle the kernel with software: Ubuntu and Linux Mint (beginner-friendly), Fedora, Debian, Arch. Most are free and open-source.`,
    `Linux runs most of the world's servers and every top supercomputer.`,
  ],
  [
    'Virtual Machines',
    `A <strong>virtual machine</strong> runs a whole operating system inside another, using software like VirtualBox or Hyper-V — great for testing and learning Linux safely.`,
    `A virtual machine is a computer inside your computer.`,
  ],
  [
    'Mobile Operating Systems',
    `Android and iOS run apps in "sandboxes" with permission prompts for camera, location and contacts, and install apps from app stores that review them.`,
    `Check app permissions — a torch app doesn't need your contacts.`,
  ],
  [
    'Multitasking and Scheduling',
    `The OS scheduler switches between tasks many times per second, giving each a time slice. Priorities decide who goes first.`,
    `Your computer isn't doing everything at once — it switches very fast.`,
  ],
  [
    'Backups and Recovery',
    `Keep the <strong>3-2-1 rule</strong>: 3 copies of important data, on 2 different types of storage, 1 off-site (cloud or another place). Use File History, Time Machine or cloud backup.`,
    `A backup you haven't tested restoring isn't really a backup.`,
  ],
  [
    'Troubleshooting Basics',
    `Restart first; check cables and Wi-Fi; read the error message; search it online; undo the last change; check for updates; scan for malware.`,
    `"Have you tried turning it off and on again?" works surprisingly often.`,
  ],
]);
U('computers', 'Networking', [
  [
    'What Is a Network?',
    `A <strong>network</strong> connects devices so they can share data. A <strong>LAN</strong> covers a home, school or office; a <strong>WAN</strong> covers large areas — the internet is the biggest WAN of all.`,
    `Your home Wi-Fi is a small network connected to the biggest one.`,
  ],
  [
    'Routers, Switches and Modems',
    `A <strong>modem</strong> connects to your internet provider; a <strong>router</strong> directs traffic between your network and the internet and gives devices addresses; a <strong>switch</strong> connects many wired devices in a LAN. Home routers often combine all three plus Wi-Fi.`,
    `Your home "router" is usually four devices in one box.`,
  ],
  [
    'IP Addresses in Depth',
    `<strong>IPv4</strong> addresses look like 192.168.1.10 (about 4.3 billion possible). <strong>IPv6</strong> addresses are much longer (2001:db8::1) with almost unlimited space. Private addresses (192.168.x.x, 10.x.x.x) are used inside home networks.`,
    `IPv6 has enough addresses for every grain of sand on Earth — many times over.`,
  ],
  [
    'DHCP',
    `<strong>DHCP</strong> automatically gives each device an IP address, gateway and DNS server when it joins a network — no manual setup needed.`,
    `DHCP is why joining Wi-Fi "just works".`,
  ],
  [
    'NAT',
    `<strong>Network Address Translation</strong> lets many devices share one public IP address: the router rewrites addresses as traffic passes through.`,
    `NAT is a big reason the world hasn't run out of IPv4 addresses.`,
  ],
  [
    'The OSI and TCP/IP Models',
    `Networking is described in layers: physical (cables, radio), data link (Ethernet, Wi-Fi), network (IP), transport (TCP, UDP) and application (HTTP, email, DNS). Each layer relies on the one below.`,
    `Layers let Wi-Fi and fibre carry the same web pages.`,
  ],
  [
    'TCP vs UDP',
    `<strong>TCP</strong> guarantees delivery and order — used for web pages, email and files. <strong>UDP</strong> is faster with no guarantees — used for video calls, live streams and online games where speed matters more than perfection.`,
    `A video call skips a lost frame rather than freezing to resend it.`,
  ],
  [
    'Ports',
    `<strong>Ports</strong> identify services on a device: 80 (HTTP), 443 (HTTPS), 22 (SSH), 25 (email), 53 (DNS). An IP address is the building; the port is the flat number.`,
    `Firewalls work largely by allowing or blocking ports.`,
  ],
  [
    'Wi-Fi Standards',
    `Wi-Fi generations: Wi-Fi 4 (802.11n), Wi-Fi 5 (ac), Wi-Fi 6/6E (ax) and Wi-Fi 7 (be). Bands: 2.4 GHz travels further through walls; 5 GHz and 6 GHz are faster but shorter range.`,
    `Move closer to the router or use 5 GHz for faster Wi-Fi.`,
  ],
  [
    'Ethernet and Fibre',
    `Wired <strong>Ethernet</strong> is more stable and often faster than Wi-Fi. <strong>Fibre optic</strong> cables carry data as light — enormous speeds over long distances.`,
    `Undersea fibre cables carry most international internet traffic.`,
  ],
  [
    'Mobile Networks',
    `Mobile networks connect phones through cell towers: 3G, 4G LTE, and 5G with much higher speeds and lower latency. Your data travels by radio to the tower, then through fibre.`,
    `5G can be fast enough to download a film in seconds.`,
  ],
  [
    'Bandwidth, Latency and Ping',
    `<strong>Bandwidth</strong> is how much data per second (Mbps); <strong>latency</strong> (ping) is how long a round trip takes (ms). Video streaming needs bandwidth; gaming and calls need low latency.`,
    `A high-speed connection can still feel slow if latency is high.`,
  ],
  [
    'Network Troubleshooting Tools',
    `<code>ping</code> tests if a device responds, <code>tracert</code>/<code>traceroute</code> shows the path, <code>ipconfig</code>/<code>ifconfig</code> shows your address, and <code>nslookup</code> tests DNS.`,
    `ping google.com is the first test for "is the internet working?".`,
    `ping google.com
tracert google.com      (Windows)
traceroute google.com   (Mac/Linux)
ipconfig                (Windows)`,
  ],
  [
    'Firewalls',
    `A <strong>firewall</strong> allows or blocks network traffic by rules. Operating systems and routers include firewalls; keep them switched on.`,
    `A firewall is a security guard checking every network packet.`,
  ],
  [
    'VPNs',
    `A <strong>VPN</strong> creates an encrypted tunnel between your device and a VPN server — protecting you on public Wi-Fi and letting remote workers reach office networks.`,
    `A VPN hides your traffic from the café Wi-Fi, but the VPN provider can still see it.`,
  ],
  [
    'Bluetooth and Short-Range Networks',
    `Bluetooth connects nearby devices (headphones, keyboards); <strong>NFC</strong> works at a few centimetres for tap-to-pay; Zigbee and Thread connect smart-home devices.`,
    `Tap-to-pay uses NFC — the phone must be almost touching.`,
  ],
  [
    'The Internet of Things',
    `The <strong>IoT</strong> connects everyday objects — thermostats, cameras, sensors, appliances — to networks. It brings convenience and also security risks if devices aren't updated.`,
    `Change default passwords on every smart device.`,
  ],
  [
    'Cloud Networking and Data Centres',
    `Cloud services run in huge <strong>data centres</strong> with thousands of servers, connected by high-speed networks and spread around the world for reliability.`,
    `Your photos "in the cloud" live in real buildings full of servers.`,
  ],
  [
    'Home Network Security',
    `Use WPA2/WPA3 encryption, a strong Wi-Fi password, change the router's admin password, update its firmware and use a guest network for visitors and smart devices.`,
    `The router's default password is often printed on its label — change it.`,
  ],
  [
    'Network Project: Map Your Home Network',
    `List every device on your network (the router's admin page shows them), note which use Wi-Fi or cable, run speed and ping tests in different rooms, and find the weak spots.`,
    `Measuring your network turns guesses into facts.`,
  ],
]);
U('computers', 'The Internet & Web', [
  [
    'History of the Internet',
    `The internet grew from <strong>ARPANET</strong> (1969), a US research network. TCP/IP became its common language in 1983. The World Wide Web (1991) made it easy for everyone to use.`,
    `The first ARPANET message, "LO", crashed the system — it was meant to be "LOGIN".`,
  ],
  [
    'How a Website Reaches You',
    `Your browser looks up the domain with DNS, connects to the server, requests the page over HTTPS, and the server's response travels back through routers and cables in packets.`,
    `A web page may cross several countries to reach you in under a second.`,
  ],
  [
    'URLs Explained',
    `A URL like <code>https://www.example.com/products?id=5#reviews</code> has a scheme (https), domain, path (/products), query (?id=5) and fragment (#reviews).`,
    `Reading a URL carefully is the best defence against fake websites.`,
  ],
  [
    'HTTP and HTTPS',
    `<strong>HTTP</strong> is how browsers and servers talk; <strong>HTTPS</strong> adds encryption (TLS) so others can't read or change the data. The padlock icon shows HTTPS is in use.`,
    `HTTPS protects the connection — it doesn't prove a website is honest.`,
  ],
  [
    'Search Engines',
    `Search engines crawl the web with bots, build a huge index, and rank pages by relevance and quality when you search.`,
    `Google processes billions of searches every day.`,
  ],
  [
    'Searching Effectively',
    `Use specific keywords, quotes for exact phrases ("solar system"), a minus sign to exclude words, <code>site:</code> to search one website, and check several sources.`,
    `site:wikipedia.org black holes searches only Wikipedia.`,
  ],
  [
    'Evaluating Websites',
    `Ask: Who wrote it? When? What evidence? Is it trying to sell or persuade? Compare with trusted sources such as encyclopaedias, universities and established news organisations.`,
    `Anyone can publish online — check before you trust.`,
  ],
  [
    'Email',
    `Email works through mail servers using protocols like SMTP (sending) and IMAP (reading). Addresses have a user and a domain: name@example.com.`,
    `The first email was sent in 1971 by Ray Tomlinson.`,
  ],
  [
    'Social Media',
    `Social platforms connect people and share content, powered by algorithms that choose what you see. Think before posting — online content can last a very long time.`,
    `If a service is free, you and your attention are often the product.`,
  ],
  [
    'Cloud Services',
    `Cloud services store files (Google Drive, OneDrive, iCloud), run apps (Google Docs, Office online) and back up phones — accessible from any device.`,
    `The cloud lets you start work on one device and finish on another.`,
  ],
  [
    'Streaming',
    `Video and music streaming send data in small chunks and adjust quality to your connection (adaptive bitrate). A <strong>CDN</strong> keeps copies near you.`,
    `Streaming services pick a lower quality automatically when your connection slows.`,
  ],
  [
    'Online Collaboration',
    `Shared documents, video calls and chat tools let people work together across the world. Version history keeps track of changes.`,
    `Several people can edit the same document at the same time.`,
  ],
  [
    'Digital Footprint',
    `Your <strong>digital footprint</strong> is the trail of data you leave online: posts, searches, location, purchases. Some is public, some is collected by companies.`,
    `Search your own name to see your public footprint.`,
  ],
  [
    'Net Neutrality and Access',
    `<strong>Net neutrality</strong> means internet providers treat all data equally. The <strong>digital divide</strong> is the gap between people with good internet access and those without.`,
    `Billions of people still have no reliable internet access.`,
  ],
  [
    'Web 1.0, 2.0 and Beyond',
    `Web 1.0 was mostly read-only pages; Web 2.0 (2000s) added user content, social media and web apps. Today's web includes AI tools, cloud apps and mobile-first design.`,
    `Wikipedia is a Web 2.0 idea: millions of readers are also writers.`,
  ],
  [
    'Internet Project: Fact-Check a Claim',
    `Pick a surprising claim you saw online, search for its origin, check two reliable sources, and write a short verdict: true, false or misleading — with links.`,
    `Fact-checking is a skill everyone needs online.`,
  ],
]);
/* ===== COMPUTERS — complete course (part 2) ===== */
U('computers', 'Programming Concepts', [
  [
    'What Is Programming?',
    `<strong>Programming</strong> is writing precise instructions a computer can follow. Programs take input, process it, and produce output — from calculators to games to websites.`,
    `Programming is problem-solving written in a language a computer understands.`,
  ],
  [
    'Computational Thinking',
    `Four key skills: <strong>decomposition</strong> (break problems into parts), <strong>pattern recognition</strong>, <strong>abstraction</strong> (ignore unimportant details) and <strong>algorithms</strong> (step-by-step solutions).`,
    `Computational thinking helps in maths, science and everyday planning too.`,
  ],
  [
    'Pseudocode and Flowcharts',
    `Plan programs before coding: <strong>pseudocode</strong> describes steps in plain language; <strong>flowcharts</strong> draw them with boxes (steps), diamonds (decisions) and arrows.`,
    `Five minutes of planning can save an hour of debugging.`,
  ],
  [
    'Variables and Data',
    `Programs store information in <strong>variables</strong> — named values like score = 10 or name = "Ayesha". Data has types: numbers, text (strings), true/false (booleans) and lists.`,
    `A variable is a labelled box that holds a value.`,
  ],
  [
    'Sequence, Selection, Iteration',
    `Every program is built from three structures: <strong>sequence</strong> (steps in order), <strong>selection</strong> (if/else decisions) and <strong>iteration</strong> (loops that repeat).`,
    `With just these three, you can build any program.`,
  ],
  [
    'Functions and Abstraction',
    `<strong>Functions</strong> group steps under a name so they can be reused: calculateArea(width, height). They hide details so the rest of the program stays simple.`,
    `Good functions are like good tools: one clear job each.`,
  ],
  [
    'Debugging Strategies',
    `Read the error message, reproduce the bug, check assumptions with print statements, test small pieces, explain your code out loud ("rubber duck debugging") and change one thing at a time.`,
    `Explaining code to a rubber duck really does help you find bugs.`,
  ],
  [
    'Big O: How Fast Is an Algorithm?',
    `<strong>Big O notation</strong> describes how work grows with input size: O(1) constant, O(log n) like binary search, O(n) one pass, O(n²) nested loops. It predicts how programs scale.`,
    `An O(n²) program that works for 100 items may crawl with 1,000,000.`,
  ],
  [
    'Searching Algorithms',
    `<strong>Linear search</strong> checks every item (O(n)); <strong>binary search</strong> halves a sorted list each step (O(log n)).`,
    `Binary search finds a name among a million in about 20 steps.`,
  ],
  [
    'Sorting Algorithms',
    `Bubble sort and insertion sort are simple but slow (O(n²)); merge sort and quicksort are fast (O(n log n)). Most languages have an excellent built-in sort.`,
    `Use the built-in sort — but learn how sorting works.`,
  ],
  [
    'Recursion',
    `A <strong>recursive</strong> function calls itself on a smaller version of the problem until it reaches a simple base case — useful for trees, fractals and divide-and-conquer.`,
    `Every recursive function needs a stopping point, or it runs forever.`,
    `def factorial(n):
    if n <= 1:
        return 1
    return n * factorial(n - 1)

print(factorial(5))   # 120`,
  ],
  [
    'Stacks and Queues',
    `A <strong>stack</strong> is last-in, first-out (undo history, browser back button). A <strong>queue</strong> is first-in, first-out (print jobs, messages).`,
    `Ctrl+Z undoes the last thing you did — that's a stack.`,
  ],
  [
    'Trees and Graphs',
    `<strong>Trees</strong> organise hierarchies (folders, family trees, the HTML DOM). <strong>Graphs</strong> connect anything to anything (maps, social networks, the web).`,
    `Navigation apps find routes by searching a graph of roads.`,
  ],
  [
    'Object-Oriented Programming',
    `<strong>OOP</strong> organises code into objects that combine data and behaviour, created from <strong>classes</strong>. Key ideas: encapsulation, inheritance and polymorphism.`,
    `OOP models programs as things that know and do.`,
  ],
  [
    'Programming Paradigms',
    `Styles of programming: <strong>procedural</strong> (steps), <strong>object-oriented</strong> (objects), <strong>functional</strong> (pure functions, no changing data) and <strong>event-driven</strong> (react to clicks and messages).`,
    `Most modern languages mix several paradigms.`,
  ],
  [
    'Compiled and Interpreted Languages',
    `C, C++, Rust and Go are usually <strong>compiled</strong> to machine code (fast). Python and JavaScript are usually <strong>interpreted</strong> or just-in-time compiled (quick to write and test).`,
    `Compiled code trades build time for running speed.`,
  ],
  [
    'Choosing a First Language',
    `Popular first languages: <strong>Python</strong> (readable, used in AI and science), <strong>JavaScript</strong> (websites), <strong>Scratch</strong> (blocks for young learners). The concepts transfer to every other language.`,
    `Your first language matters less than finishing small projects.`,
  ],
  [
    'Testing Code',
    `Tests check that code works: <strong>unit tests</strong> check single functions; <strong>integration tests</strong> check parts working together. Automated tests catch bugs when code changes.`,
    `Write a test whenever you fix a bug, so it never returns.`,
  ],
  [
    'Version Control',
    `<strong>Git</strong> records every change to your code so you can go back, try ideas on branches and collaborate. GitHub and GitLab host projects online.`,
    `Version control is a time machine for your code.`,
  ],
  [
    'Open Source',
    `<strong>Open-source</strong> software publishes its code for anyone to read, use and improve under licences like MIT or GPL. Linux, Firefox, Python and Blender are open source.`,
    `Much of the internet runs on software written by volunteers.`,
  ],
]);
U('computers', 'Python Programming', [
  [
    'Why Python?',
    `<strong>Python</strong> is a readable, beginner-friendly language used in AI, data science, web servers, automation, science and education. Its creator, Guido van Rossum, released it in 1991.`,
    `Python is named after the comedy group Monty Python, not the snake.`,
  ],
  [
    'Installing and Running Python',
    `Install from python.org (tick "Add to PATH" on Windows) or use an online editor. Run code in IDLE, VS Code or Thonny, or type <code>python</code> in a terminal for interactive mode.`,
    `Thonny is a great Python editor for beginners.`,
  ],
  [
    'print and Input',
    `<code>print()</code> shows output; <code>input()</code> asks the user for text. Input always returns a string.`,
    `Your first program can be a conversation.`,
    `name = input("What's your name? ")
print("Hello,", name)`,
  ],
  [
    'Variables and Types in Python',
    `Python figures out types automatically: <code>age = 15</code> (int), <code>height = 1.6</code> (float), <code>name = "Rafi"</code> (str), <code>is_student = True</code> (bool). <code>type(x)</code> shows the type.`,
    `Python variables don't need type declarations.`,
  ],
  [
    'Numbers and Maths',
    `Operators: <code>+ - * /</code>, <code>//</code> (whole-number division), <code>%</code> (remainder), <code>**</code> (power). The <code>math</code> module adds sqrt, pi and more.`,
    `7 // 2 is 3, and 7 % 2 is 1.`,
    `import math
print(2 ** 10)          # 1024
print(math.sqrt(144))   # 12.0
print(round(3.14159, 2))  # 3.14`,
  ],
  [
    'Strings in Python',
    `Strings support <code>len()</code>, slicing (<code>s[0:3]</code>), <code>.upper()</code>, <code>.replace()</code>, <code>.split()</code> and f-strings: <code>f"Score: {score}"</code>.`,
    `f-strings are the easiest way to mix text and values.`,
    `city = "Dhaka"
print(city.upper())     # DHAKA
print(city[0:3])        # Dha
print(f"{city} has {len(city)} letters")`,
  ],
  [
    'Converting Types',
    `Convert with <code>int()</code>, <code>float()</code>, <code>str()</code>. Input from users must be converted before maths: <code>age = int(input("Age: "))</code>.`,
    `"5" + "5" is "55", but 5 + 5 is 10.`,
  ],
  [
    'If, Elif, Else',
    `Python uses indentation (4 spaces) to group code under conditions.`,
    `Indentation isn't decoration in Python — it's the structure.`,
    `marks = 78
if marks >= 80:
    print("A+")
elif marks >= 70:
    print("A")
else:
    print("Keep practising")`,
  ],
  [
    'While Loops in Python',
    `A <code>while</code> loop repeats while a condition is true. Use <code>break</code> to exit early and <code>continue</code> to skip to the next round.`,
    `Guessing games are perfect while-loop practice.`,
    `import random
secret = random.randint(1, 10)
guess = 0
while guess != secret:
    guess = int(input("Guess 1-10: "))
print("Correct!")`,
  ],
  [
    'For Loops and range()',
    `<code>for</code> loops go through a sequence; <code>range(5)</code> gives 0–4, <code>range(1, 11)</code> gives 1–10.`,
    `for loops in Python read almost like English.`,
    `for i in range(1, 6):
    print(i, "x 3 =", i * 3)`,
  ],
  [
    'Lists',
    `Lists hold ordered items: <code>fruits = ["mango", "banana"]</code>. Use <code>append()</code>, <code>remove()</code>, <code>sort()</code>, <code>len()</code>, indexing and slicing.`,
    `Lists are Python's most-used data structure.`,
    `scores = [72, 95, 88]
scores.append(60)
scores.sort()
print(scores, "highest:", max(scores))`,
  ],
  [
    'Dictionaries',
    `Dictionaries map keys to values: <code>student = {"name": "Nadia", "age": 14}</code>. Access with <code>student["name"]</code>; loop with <code>.items()</code>.`,
    `A dictionary is a phone book: look up a name, get a number.`,
    `capitals = {"Bangladesh": "Dhaka", "Japan": "Tokyo"}
for country, city in capitals.items():
    print(city, "is the capital of", country)`,
  ],
  [
    'Tuples and Sets',
    `<strong>Tuples</strong> are lists that can't change: <code>point = (3, 4)</code>. <strong>Sets</strong> hold unique items: <code>set([1,1,2])</code> gives {1, 2}.`,
    `Sets remove duplicates instantly.`,
  ],
  [
    'Functions in Python',
    `Define with <code>def</code>, return results with <code>return</code>, and give parameters default values.`,
    `A good function name says exactly what it does.`,
    `def area_of_circle(r, pi=3.14159):
    return pi * r * r

print(area_of_circle(5))`,
  ],
  [
    'Modules and Libraries',
    `Import modules to reuse code: <code>import random</code>, <code>from datetime import date</code>. Install extra libraries with <code>pip install requests</code>.`,
    `Python's huge library collection is one reason it's so popular.`,
  ],
  [
    'Files in Python',
    `Open files with <code>with open("notes.txt", "w") as f:</code> to write and <code>"r"</code> to read. The <code>with</code> block closes the file automatically.`,
    `Saving data to files makes programs remember things.`,
    `with open("notes.txt", "w") as f:
    f.write("Learning Python!\\n")
with open("notes.txt") as f:
    print(f.read())`,
  ],
  [
    'Errors and Exceptions',
    `Handle problems with <code>try</code> and <code>except</code> so programs don't crash on bad input.`,
    `Expecting errors is a sign of a careful programmer.`,
    `try:
    n = int(input("Number: "))
    print(100 / n)
except ValueError:
    print("That wasn't a number")
except ZeroDivisionError:
    print("Can't divide by zero")`,
  ],
  [
    'Classes in Python',
    `Classes create your own types with data and methods.`,
    `Classes let you model anything — a pet, a bank account, a game character.`,
    `class Dog:
    def __init__(self, name):
        self.name = name
    def speak(self):
        return self.name + " says woof!"

print(Dog("Tommy").speak())`,
  ],
  [
    'Turtle Graphics',
    `The built-in <code>turtle</code> module draws shapes with a moving pen — a fun way to learn loops and functions.`,
    `A for loop and turtle can draw beautiful spirals.`,
    `import turtle
t = turtle.Turtle()
for i in range(36):
    t.forward(100)
    t.left(170)
turtle.done()`,
  ],
  [
    'Python for Automation',
    `Python can rename files, fill spreadsheets (openpyxl), send emails, scrape web pages (requests, BeautifulSoup) and automate repetitive tasks.`,
    `If you do a computer task often, Python can probably do it for you.`,
  ],
  [
    'Python for Data and Science',
    `Libraries like <strong>pandas</strong> (tables), <strong>NumPy</strong> (numbers), <strong>Matplotlib</strong> (charts) and Jupyter notebooks make Python the main language of data science.`,
    `Scientists use Python to analyse everything from genes to galaxies.`,
  ],
  [
    'Python Project: Quiz Game',
    `Store questions and answers in a list of dictionaries, ask each one with input(), keep score, and show a percentage at the end.`,
    `A quiz game uses lists, dictionaries, loops and conditions together.`,
  ],
]);
U('computers', 'Data & Databases', [
  [
    'What Is Data?',
    `<strong>Data</strong> is recorded facts: numbers, text, images, sounds, measurements. Turned into useful knowledge, it helps people make decisions.`,
    `Data becomes information when it answers a question.`,
  ],
  [
    'Structured and Unstructured Data',
    `<strong>Structured</strong> data fits tables (names, dates, prices). <strong>Unstructured</strong> data doesn't (photos, videos, emails). Most of the world's data is unstructured.`,
    `A spreadsheet is structured; a photo album is not.`,
  ],
  [
    'Spreadsheets',
    `Spreadsheets (Excel, Google Sheets, LibreOffice Calc) organise data in cells and calculate with formulas like <code>=SUM(A1:A10)</code>, <code>=AVERAGE()</code> and <code>=IF()</code>.`,
    `Spreadsheets are the world's most widely used programming tool.`,
  ],
  [
    'Charts and Visualisation',
    `Charts reveal patterns: bar charts compare categories, line charts show change over time, pie charts show parts of a whole, scatter plots show relationships.`,
    `The right chart can explain in seconds what a table can't.`,
  ],
  [
    'Relational Databases',
    `A <strong>relational database</strong> stores data in tables linked by keys — a Students table and a Classes table linked by student ID. Examples: PostgreSQL, MySQL, SQLite.`,
    `Linking tables avoids storing the same information twice.`,
  ],
  [
    'Primary and Foreign Keys',
    `A <strong>primary key</strong> uniquely identifies each row (student_id). A <strong>foreign key</strong> in another table points to it, creating relationships.`,
    `Keys are how databases connect related facts.`,
  ],
  [
    'SQL Queries',
    `SQL asks questions: <code>SELECT</code> chooses columns, <code>WHERE</code> filters, <code>ORDER BY</code> sorts, <code>GROUP BY</code> summarises, <code>JOIN</code> combines tables.`,
    `SQL has been the language of data for about 50 years.`,
    `SELECT name, marks
FROM students
WHERE marks >= 80
ORDER BY marks DESC;`,
  ],
  [
    'Adding and Changing Data',
    `<code>INSERT</code> adds rows, <code>UPDATE</code> changes them and <code>DELETE</code> removes them — always use a WHERE clause, or every row changes.`,
    `UPDATE without WHERE changes every row in the table.`,
    `INSERT INTO students (name, marks) VALUES ('Ayan', 91);
UPDATE students SET marks = 93 WHERE name = 'Ayan';`,
  ],
  [
    'NoSQL Databases',
    `NoSQL databases store data as documents (MongoDB), key–value pairs (Redis), graphs (Neo4j) or wide columns — flexible for web apps and huge data.`,
    `Choose a database by the shape of your data.`,
  ],
  [
    'Big Data',
    `<strong>Big data</strong> is data too large or fast for ordinary tools — social media, sensors, transactions. Tools like Hadoop and Spark split work across many computers.`,
    `Big data is about volume, velocity and variety.`,
  ],
  [
    'Data Privacy',
    `Personal data must be protected. Laws like the EU's GDPR give people rights over their data. Collect only what you need and keep it secure.`,
    `Data about people is a responsibility, not just an asset.`,
  ],
  [
    'Data Cleaning',
    `Real data is messy: missing values, typos, duplicates and inconsistent formats. Cleaning data often takes most of a data project's time.`,
    `Bad data in means bad answers out.`,
  ],
  [
    'Statistics for Data',
    `Mean, median, mode, range and standard deviation summarise data. Correlation shows relationships — but correlation isn't causation.`,
    `Always ask whether a pattern could be coincidence.`,
  ],
  [
    'Data Formats',
    `Common formats: <strong>CSV</strong> (simple tables), <strong>JSON</strong> (web data), <strong>XML</strong>, <strong>Excel</strong> files and databases. Choosing a standard format makes data easy to share.`,
    `CSV files open in almost every program.`,
  ],
  [
    'Data Ethics and Bias',
    `Data can reflect unfair patterns from the past. Decisions based on biased data — like hiring or loans — can be unfair. Ask who is missing from the data.`,
    `Data is never perfectly neutral.`,
  ],
  [
    'Data Project: Class Survey',
    `Run a survey (favourite subject, sleep hours, travel time), collect results in a spreadsheet, clean the data, make charts and write three findings.`,
    `A small survey teaches the whole data process.`,
  ],
]);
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
