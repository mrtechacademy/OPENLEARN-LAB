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
