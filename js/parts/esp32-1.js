/* ===== ESP32 — complete course (part 1) ===== */
U('esp32', 'Getting Started', [
  [
    'Who Makes the ESP32?',
    `The ESP32 is made by <strong>Espressif Systems</strong>, a company based in Shanghai, China. It was released in 2016 as the successor to the hugely popular ESP8266, adding Bluetooth, a second processor core and many more peripherals.`,
    `The ESP8266 proved cheap Wi-Fi chips could change hobby electronics; the ESP32 took it further.`,
  ],
  [
    "What's Inside an ESP32",
    `The classic ESP32 has two Xtensa LX6 cores at up to 240 MHz, 520 KB of SRAM, Wi-Fi (802.11 b/g/n, 2.4 GHz), Bluetooth Classic and BLE, about 34 GPIO pins, 18 ADC channels, 2 DAC channels, touch sensors, and hardware for PWM, I2C, SPI, UART, I2S and CAN.`,
    `One small chip contains what used to need five separate boards.`,
  ],
  [
    'The ESP32 DevKit Board',
    `The common <strong>ESP32 DevKit V1</strong> (30 or 38 pins) adds a USB-serial chip (CP2102 or CH340), a 3.3 V regulator, BOOT and EN (reset) buttons and an LED (often on GPIO 2) to the ESP32-WROOM module.`,
    `The metal can on the board hides the chip and its flash memory; the squiggle is the Wi-Fi antenna.`,
  ],
  [
    'Installing ESP32 Support',
    `In the Arduino IDE: File → Preferences → add the URL <code>https://espressif.github.io/arduino-esp32/package_esp32_index.json</code> to "Additional boards manager URLs". Then Tools → Board → Boards Manager → search "esp32" by Espressif → Install.`,
    `Once installed, almost all Arduino code and many libraries run on the ESP32.`,
  ],
  [
    'First Upload: Blink',
    `Choose <strong>ESP32 Dev Module</strong>, select the port, and upload Blink using GPIO 2. If upload hangs at "Connecting…", hold the BOOT button until uploading begins.`,
    `Holding BOOT puts the chip into its download mode.`,
    `void setup(){ pinMode(2, OUTPUT); }
void loop(){
  digitalWrite(2, HIGH); delay(500);
  digitalWrite(2, LOW);  delay(500);
}`,
  ],
  [
    'Serial at 115200',
    `ESP32 sketches usually use <code>Serial.begin(115200)</code>. Set the Serial Monitor to the same speed. On reset, the chip prints boot messages at 115200 too.`,
    `Garbled text in the monitor almost always means a baud-rate mismatch.`,
  ],
  [
    'ESP32 Pinout Essentials',
    `Not every GPIO is equal. GPIO 6–11 are used by flash — never use them. GPIO 34–39 are input-only with no pull-ups. Strapping pins (0, 2, 5, 12, 15) affect booting. Safe general pins include 4, 13, 14, 16–19, 21–23, 25–27, 32 and 33.`,
    `Keep a pinout diagram next to you — it prevents most ESP32 headaches.`,
  ],
  [
    '3.3 V Power and Current',
    `The ESP32 runs on 3.3 V and its pins are not 5 V tolerant. Wi-Fi transmissions draw current spikes of several hundred mA, so power it from a good USB supply or regulator. Weak power causes "brownout" resets.`,
    `"Brownout detector was triggered" means the power supply sagged.`,
  ],
  [
    'Boot Modes and Strapping Pins',
    `At power-up the chip reads strapping pins to decide how to boot. GPIO 0 LOW means download mode; GPIO 12 HIGH can set the wrong flash voltage. Avoid pulling these pins at boot with sensors or buttons.`,
    `A board that only boots with a sensor unplugged is usually a strapping-pin problem.`,
  ],
  [
    'The ESP32 Arduino Core',
    `The ESP32 Arduino core (by Espressif) is built on <strong>ESP-IDF</strong>, Espressif's official framework, and runs on <strong>FreeRTOS</strong>. Your setup() and loop() actually run inside a FreeRTOS task.`,
    `You get Arduino's simplicity with a professional operating system underneath.`,
  ],
  [
    'ESP-IDF and PlatformIO',
    `For larger projects, developers use <strong>ESP-IDF</strong> (C, full control) or <strong>PlatformIO</strong> in VS Code (Arduino or IDF, with better editing, libraries and debugging).`,
    `Many professionals prototype with Arduino and ship with ESP-IDF.`,
  ],
  [
    'MicroPython on ESP32',
    `ESP32 can also run <strong>MicroPython</strong>: flash the firmware with esptool or Thonny, then type Python commands live over USB. Great for quick experiments.`,
    `With MicroPython, you can blink an LED by typing one line into a live prompt.`,
    `from machine import Pin
led = Pin(2, Pin.OUT)
led.value(1)`,
  ],
  [
    'Flash Memory and Partitions',
    `ESP32 boards usually have 4 MB of flash, split into <strong>partitions</strong>: the app, OTA space, NVS settings and a file system. Tools → Partition Scheme changes the split, e.g. "Huge APP" for big programs.`,
    `If your sketch is "too big", try a different partition scheme.`,
  ],
  [
    'PSRAM',
    `Some modules (WROVER, many S3 boards) include extra <strong>PSRAM</strong> (2–8 MB) for images, audio and big buffers. Enable it in Tools → PSRAM. The ESP32-CAM needs PSRAM for high-resolution photos.`,
    `PSRAM is slower than internal RAM but far larger.`,
  ],
  [
    'Reading Boot Messages',
    `If the board keeps restarting, open the Serial Monitor: the reset reason (POWERON, BROWNOUT, PANIC, WDT) and a "backtrace" explain what went wrong.`,
    `Guru Meditation Error is the ESP32's dramatic name for a crash.`,
  ],
  [
    'esptool and Erasing Flash',
    `<strong>esptool</strong> is Espressif's flashing tool. "Erase All Flash Before Sketch Upload" (Tools menu) or <code>esptool.py erase_flash</code> clears old Wi-Fi credentials, files and settings.`,
    `Erasing flash is the factory reset of the ESP32 world.`,
  ],
  [
    'ESP32 vs ESP8266',
    `The ESP8266 has one core, about 80 KB of user RAM, Wi-Fi only and one ADC pin. The ESP32 has two cores, much more RAM, Bluetooth, many ADC pins, touch, DAC and more. The ESP32 is the better choice for new projects.`,
    `The ESP8266 is still great for tiny, cheap Wi-Fi switches.`,
  ],
  [
    'Common Beginner Problems',
    `Typical issues: charge-only USB cables, missing CH340/CP2102 drivers, wrong board selected, needing to hold BOOT, using flash pins 6–11, 5 V sensors on 3.3 V pins, and weak power causing brownouts.`,
    `Check cable, driver, board, BOOT, pins and power — in that order.`,
  ],
]);
U('esp32', 'GPIO & Peripherals', [
  [
    'Digital Pins on ESP32',
    `<code>pinMode</code>, <code>digitalWrite</code> and <code>digitalRead</code> work as on Arduino. Most pins support <code>INPUT_PULLUP</code> and <code>INPUT_PULLDOWN</code> — but GPIO 34–39 have no internal pulls.`,
    `ESP32 pins have both pull-up and pull-down built in — Arduino Unos only have pull-up.`,
  ],
  [
    'Pin Drive Strength',
    `ESP32 pins can supply roughly 20–40 mA; keep LEDs at about 10 mA with a resistor. Use transistors or drivers for anything bigger.`,
    `Treat ESP32 pins as signals, never as power supplies.`,
  ],
  [
    'The ESP32 ADC',
    `The ADC reads 0–3.3 V as 0–4095 (12-bit). ADC2 pins can't be used while Wi-Fi is on — use ADC1 pins (GPIO 32–39) for Wi-Fi projects. The ESP32 ADC is somewhat non-linear near the ends of its range.`,
    `For Wi-Fi projects, always put analog sensors on ADC1 pins.`,
    `int raw = analogRead(34);          // 0 … 4095
int mv = analogReadMilliVolts(34);   // calibrated millivolts`,
  ],
  [
    'ADC Attenuation',
    `Attenuation sets the ADC's input range. The default (11 dB) reads up to about 3.1 V. <code>analogSetAttenuation()</code> or per-pin settings trade range for accuracy.`,
    `analogReadMilliVolts() applies factory calibration — usually the best choice.`,
  ],
  [
    'PWM with LEDC',
    `The ESP32's <strong>LEDC</strong> hardware gives PWM on almost any output pin with adjustable frequency and resolution. In core 3.x: <code>ledcAttach(pin, freq, bits)</code> then <code>ledcWrite(pin, duty)</code>. <code>analogWrite()</code> also works.`,
    `Any output pin can do PWM — no special ~ pins needed.`,
    `ledcAttach(4, 5000, 8);   // pin 4, 5 kHz, 8-bit
ledcWrite(4, 128);         // 50% duty`,
  ],
  [
    'Servos on ESP32',
    `The standard Servo library doesn't work on ESP32 — install <strong>ESP32Servo</strong>. Its API matches: attach(), write(angle).`,
    `Same code, different library — check library compatibility first.`,
  ],
  [
    'The DAC',
    `The original ESP32 has two 8-bit DAC pins (GPIO 25 and 26) that output real voltages from 0 to 3.3 V: <code>dacWrite(25, 128)</code> gives about 1.65 V. The S2 has DACs too; the S3 and C3 do not.`,
    `A DAC makes true analog voltages — useful for simple audio.`,
  ],
  [
    'Capacitive Touch Pins',
    `Ten pins (T0–T9) sense touch through any conductive surface — foil, a coin, even fruit. <code>touchRead()</code> returns a lower value when touched (on the original ESP32).`,
    `You can make a piano from bananas with touch pins.`,
    `if (touchRead(T0) < 30) Serial.println("Touched");`,
  ],
  [
    'Touch Interrupts',
    `<code>touchAttachInterrupt(T0, callback, threshold)</code> calls a function when a pad is touched, and touch can also wake the chip from deep sleep.`,
    `A hidden touch pad behind plastic makes a sleek button.`,
  ],
  [
    'Hall Effect Sensor',
    `The original ESP32 has a built-in Hall sensor that detects magnets near the chip with <code>hallRead()</code>. It was removed in core 3.x and newer chips, so use an external sensor for new projects.`,
    `Built-in features change between chip versions — check your model.`,
  ],
  [
    'Hardware Serial Ports',
    `The ESP32 has three UARTs. <code>Serial2.begin(9600, SERIAL_8N1, RX, TX)</code> lets you choose almost any pins — great for GPS and other serial modules.`,
    `Flexible pin mapping means fewer wiring compromises.`,
  ],
  [
    'I2C on ESP32',
    `Default I2C pins are SDA 21 and SCL 22, but <code>Wire.begin(SDA, SCL)</code> can use others. The ESP32 has two I2C buses.`,
    `Two I2C buses solve address conflicts between identical sensors.`,
    `Wire.begin(21, 22);`,
  ],
  [
    'SPI on ESP32',
    `The ESP32 has VSPI (default MOSI 23, MISO 19, SCK 18, CS 5) and HSPI buses for SD cards, displays and LoRa modules. Pins can be remapped.`,
    `SPI displays run much faster on ESP32 than on an Uno.`,
  ],
  [
    'I2S Audio',
    `<strong>I2S</strong> is a digital audio bus. The ESP32 can play sound through an I2S amplifier like the MAX98357A and record with an I2S microphone like the INMP441 — enabling internet radios and voice projects.`,
    `I2S carries clean digital audio — no hiss from analog wires.`,
  ],
  [
    'Pulse Counter (PCNT)',
    `The PCNT hardware counts pulses without using the CPU — perfect for rotary encoders, flow meters and wind speed sensors.`,
    `Hardware counters never miss pulses, even when the CPU is busy.`,
  ],
  [
    'RMT for Precise Signals',
    `The <strong>RMT</strong> peripheral generates and reads exact pulse patterns. It drives WS2812 LEDs and IR remote signals reliably while Wi-Fi is busy.`,
    `RMT is why NeoPixels work well on ESP32 even with Wi-Fi running.`,
  ],
  [
    'Hardware Timers',
    `The ESP32 has four 64-bit hardware timers. In core 3.x use <code>timerBegin(frequency)</code>, <code>timerAttachInterrupt()</code> and <code>timerAlarm()</code> to run code at exact intervals.`,
    `Timers give rock-steady sampling rates.`,
  ],
  [
    'Interrupts on Any Pin',
    `Every GPIO can trigger <code>attachInterrupt()</code>. Mark interrupt functions with <code>IRAM_ATTR</code> so they live in fast internal RAM.`,
    `IRAM_ATTR prevents crashes when an interrupt fires during flash access.`,
    `void IRAM_ATTR onPress(){ pressed = true; }
attachInterrupt(4, onPress, FALLING);`,
  ],
  [
    'Level Shifting for 5 V Modules',
    `To connect 5 V modules, use a bi-directional level shifter (for I2C) or a voltage divider (for signals going into the ESP32). Many modules also work at 3.3 V if powered from the 3V3 pin.`,
    `Protecting a pin costs cents; replacing a board costs more.`,
  ],
  [
    'Built-in Temperature and Chip Info',
    `<code>ESP.getChipModel()</code>, <code>ESP.getFreeHeap()</code>, <code>ESP.getFlashChipSize()</code> and <code>temperatureRead()</code> (newer chips) report information about the chip itself — handy for debugging.`,
    `Watching free heap over time reveals memory leaks.`,
    `Serial.println(ESP.getChipModel());
Serial.println(ESP.getFreeHeap());`,
  ],
]);
U('esp32', 'Wi-Fi', [
  [
    'How Wi-Fi Works',
    `Wi-Fi sends data by radio, usually at 2.4 GHz for the ESP32 (the ESP32-C5 adds 5 GHz). Devices join a network (SSID) using a password; the router gives each an IP address with <strong>DHCP</strong>.`,
    `Your ESP32 is a tiny Wi-Fi device just like your phone.`,
  ],
  [
    'Station Mode',
    `In <strong>station (STA)</strong> mode the ESP32 joins an existing network like a phone does. Call <code>WiFi.begin(ssid, password)</code> and wait for <code>WL_CONNECTED</code>.`,
    `Station mode connects your project to the internet through your router.`,
  ],
  [
    'Access Point Mode',
    `In <strong>AP</strong> mode the ESP32 creates its own Wi-Fi network: <code>WiFi.softAP("MyESP32", "password123")</code>. Phones join it directly at 192.168.4.1 — no router needed.`,
    `AP mode is perfect for setup pages and projects in the field.`,
    `WiFi.softAP("Robot-Control", "12345678");
Serial.println(WiFi.softAPIP());`,
  ],
  [
    'AP + Station Together',
    `<code>WiFi.mode(WIFI_AP_STA)</code> runs both modes at once: the ESP32 joins your router and also offers its own network.`,
    `Dual mode lets a device be configured locally while online.`,
  ],
  [
    'Scanning for Networks',
    `<code>WiFi.scanNetworks()</code> lists nearby networks with their name, signal strength (RSSI) and security type.`,
    `A Wi-Fi scanner is a great first Wi-Fi sketch.`,
    `int n = WiFi.scanNetworks();
for (int i = 0; i < n; i++)
  Serial.println(WiFi.SSID(i) + " " + WiFi.RSSI(i));`,
  ],
  [
    'Signal Strength (RSSI)',
    `<strong>RSSI</strong> is signal strength in dBm: −30 is excellent, −67 is good, −80 is weak, −90 is barely usable. Move the board or use an external antenna if it's low.`,
    `Every 3 dB is double or half the signal power.`,
  ],
  [
    'Handling Disconnections',
    `Networks drop out. Check <code>WiFi.status()</code> periodically and reconnect, or enable <code>WiFi.setAutoReconnect(true)</code>. Never block forever waiting for Wi-Fi.`,
    `Robust IoT devices assume the network will fail sometimes.`,
  ],
  [
    'Wi-Fi Events',
    `<code>WiFi.onEvent()</code> calls your function when the ESP32 connects, gets an IP or disconnects — cleaner than polling.`,
    `Event-driven code reacts at exactly the right moment.`,
  ],
  [
    'Static IP Addresses',
    `<code>WiFi.config(ip, gateway, subnet, dns)</code> gives the ESP32 a fixed address so you always know where to find its web page. Alternatively, reserve an address in your router.`,
    `A fixed IP means your bookmark to the device never breaks.`,
  ],
  [
    'mDNS: Friendly Names',
    `With <strong>mDNS</strong>, reach your device at <code>http://myesp.local</code> instead of an IP address: <code>MDNS.begin("myesp")</code>. Works on most computers and phones.`,
    `Names are easier to remember than numbers.`,
  ],
  [
    'WiFiManager',
    `The <strong>WiFiManager</strong> library opens a setup portal (AP mode) the first time the device starts, so users choose their Wi-Fi from a phone — no passwords in the code.`,
    `Hard-coding passwords is fine for learning, never for products.`,
  ],
  [
    'Storing Credentials Safely',
    `Keep Wi-Fi passwords out of code you share: put them in a separate secrets.h file (excluded from Git) or save them in NVS with Preferences.`,
    `Many leaked passwords on GitHub came from Arduino sketches.`,
  ],
  [
    'Getting the Time with NTP',
    `<code>configTime()</code> syncs the clock from internet time servers (NTP). Then <code>getLocalTime()</code> gives the real date and time — no RTC needed while online.`,
    `NTP keeps millions of devices on the same time to within milliseconds.`,
    `configTime(6 * 3600, 0, "pool.ntp.org");   // UTC+6 (Dhaka)
struct tm t; getLocalTime(&t);
Serial.println(&t, "%H:%M:%S");`,
  ],
  [
    'Wi-Fi Power Saving',
    `Wi-Fi is the biggest power user. Modem-sleep (default in station mode) saves some power; for batteries, connect, send data quickly, and deep sleep.`,
    `The fastest way to save power is to finish the Wi-Fi job quickly.`,
  ],
  [
    'Wi-Fi Range Tips',
    `Improve range by placing the board high and away from metal, using a module with an external antenna connector (u.FL), and setting <code>WiFi.setTxPower()</code> as needed.`,
    `Metal enclosures block Wi-Fi — use plastic or an external antenna.`,
  ],
  [
    'ESP-NOW',
    `<strong>ESP-NOW</strong> lets ESP32s send short messages (up to 250 bytes) directly to each other using MAC addresses — no router, very fast, low power, ranges of 100+ m outdoors.`,
    `ESP-NOW is perfect for remote controls and sensor networks.`,
    `esp_now_send(peerMac, (uint8_t*)&data, sizeof(data));`,
  ],
  [
    'Finding the MAC Address',
    `Every ESP32 has a unique <strong>MAC address</strong>: <code>WiFi.macAddress()</code>. ESP-NOW and router allow-lists use it.`,
    `A MAC address identifies the hardware; an IP address identifies its place on a network.`,
  ],
  [
    'Wi-Fi Mesh',
    `<strong>ESP-WIFI-MESH</strong> and the painlessMesh library connect many ESP32s into a self-healing network that spreads across a building, each node relaying for others.`,
    `Mesh networks keep working even if one node fails.`,
  ],
  [
    'Ping and Network Checks',
    `Check internet access by making a small HTTP request or using a ping library; show status with an LED (e.g. blue = connected).`,
    `A status LED saves you from opening the Serial Monitor every time.`,
  ],
  [
    'Wi-Fi Security Basics',
    `Use WPA2/WPA3 networks, don't hard-code passwords in public code, use HTTPS where possible, and keep your firmware updated.`,
    `Connected devices are part of the internet — secure them like computers.`,
  ],
]);
U('esp32', 'Web Servers', [
  [
    'What Is a Web Server?',
    `A web server waits for requests from browsers and sends back pages or data. An ESP32 can be a small web server: you open its IP address in a phone's browser and control it from there.`,
    `Your device's control panel can be a web page — no app store needed.`,
  ],
  [
    'The WebServer Library',
    `The built-in <strong>WebServer</strong> library handles requests: <code>server.on("/", handler)</code> sets routes, <code>server.send(200, "text/html", html)</code> replies, and <code>server.handleClient()</code> must run in loop().`,
    `Each route is like a door to a different function.`,
  ],
  [
    'Serving HTML Pages',
    `Store a page as a string (raw strings <code>R"rawliteral(…)rawliteral"</code> make multi-line HTML easy) and send it. Add buttons that link to control routes like /on and /off.`,
    `Raw strings let you paste normal HTML into C++ untouched.`,
  ],
  [
    'Reading URL Parameters',
    `Requests like <code>/set?brightness=120</code> carry parameters. Read them with <code>server.arg("brightness")</code> and <code>server.hasArg()</code>.`,
    `Parameters turn one route into many commands.`,
    `int b = server.arg("brightness").toInt();
ledcWrite(4, b);
server.send(200, "text/plain", "OK");`,
  ],
  [
    'HTML Forms',
    `An HTML form with <code>method="POST"</code> sends input fields to the ESP32 — useful for settings pages (Wi-Fi name, thresholds, names).`,
    `Forms are the simplest way to get user input into a device.`,
  ],
  [
    'Sending Sensor Data as JSON',
    `Return data as JSON (<code>{"temp":24.5}</code>) from a route like /data. JavaScript on the page can fetch it every few seconds and update numbers without reloading.`,
    `JSON is the common language between devices and web pages.`,
    `server.on("/data", [](){
  server.send(200, "application/json", "{\"temp\":" + String(t) + "}");
});`,
  ],
  [
    'Live Updates with fetch()',
    `On the web page, JavaScript's <code>fetch('/data')</code> plus <code>setInterval()</code> refreshes values every few seconds — a live dashboard.`,
    `A few lines of JavaScript make a static page feel alive.`,
    `setInterval(async () => {
  const d = await (await fetch('/data')).json();
  document.getElementById('t').textContent = d.temp;
}, 2000);`,
  ],
  [
    'ESPAsyncWebServer',
    `<strong>ESPAsyncWebServer</strong> handles many requests at once without blocking loop(), and supports WebSockets and Server-Sent Events. It's the most popular choice for serious ESP32 web projects.`,
    `Async servers keep your sensors and motors responsive while serving pages.`,
  ],
  [
    'WebSockets in Practice',
    `WebSockets keep a connection open so the ESP32 can push updates instantly and the page can send commands without new requests — ideal for robot controls and live charts.`,
    `WebSockets make web pages as responsive as apps.`,
  ],
  [
    'Server-Sent Events',
    `<strong>SSE</strong> is a simpler one-way stream from the ESP32 to the browser — great for sensor readings that just need to flow to the page.`,
    `Use SSE when the browser only listens, WebSockets when it also talks.`,
  ],
  [
    'Serving Files from LittleFS',
    `Instead of HTML in strings, upload real index.html, style.css and script.js files to the ESP32's flash file system (LittleFS) and serve them — cleaner and easier to edit.`,
    `Separate files mean you can design the page in a normal editor.`,
  ],
  [
    'Styling the Interface',
    `Use CSS for big buttons, sliders and cards that work on phones. Keep pages small: the ESP32 has limited memory, so avoid huge frameworks or load them from a CDN.`,
    `A clean phone-friendly page makes a DIY gadget feel like a product.`,
  ],
  [
    'Sliders and Colour Pickers',
    `HTML <code>&lt;input type="range"&gt;</code> and <code>&lt;input type="color"&gt;</code> send values to the ESP32 for brightness and LED colour control.`,
    `An input element plus one fetch call makes a remote dimmer.`,
  ],
  [
    'Captive Portals',
    `A <strong>captive portal</strong> makes any page a phone opens redirect to your ESP32's setup page — like hotel Wi-Fi login screens. The DNSServer library answers all DNS queries with the ESP32's address.`,
    `Captive portals make device setup automatic for users.`,
  ],
  [
    'Basic Authentication',
    `Protect control pages with a username and password: <code>if (!server.authenticate(user, pass)) return server.requestAuthentication();</code>. Use it at least on your home network.`,
    `Even simple passwords stop accidental button presses by others.`,
  ],
  [
    'HTTPS on the ESP32',
    `The ESP32 can serve HTTPS with certificates, but it's slower and complex. Usually devices stay on the local network or connect outward to secure cloud services.`,
    `Local-only devices plus secure cloud links is the common professional pattern.`,
  ],
  [
    'Controlling GPIO from the Web',
    `A full example: buttons for each relay, a slider for an LED, a live temperature reading, and a status bar — all served by the ESP32.`,
    `This one project teaches routes, forms, JSON and fetch together.`,
  ],
  [
    'Remote Access Options',
    `To reach a device from outside your home, avoid opening router ports. Use a cloud service (MQTT broker, Blynk, Arduino Cloud, Home Assistant Cloud) or a VPN instead.`,
    `Port forwarding exposes your device to the whole internet — use safer options.`,
  ],
  [
    'Debugging Web Projects',
    `Use the browser's DevTools (F12) Network tab to see requests and responses, and print requests in the ESP32 Serial Monitor. Check the IP address and that phone and ESP32 are on the same network.`,
    `Most "page won't load" problems are a wrong IP or a different network.`,
  ],
  [
    'Web Project: Smart Light Controller',
    `Build a page with on/off, brightness slider, colour picker for an RGB strip and a schedule — saving settings in NVS so they survive restarts.`,
    `A finished web controller combines everything in this unit.`,
  ],
]);
