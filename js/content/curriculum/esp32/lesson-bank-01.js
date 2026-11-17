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
/* ===== ESP32 — complete course (part 2) ===== */
U('esp32', 'HTTP, APIs & JSON', [
  [
    'HTTP Requests Explained',
    `HTTP is how devices ask web servers for things. A <strong>GET</strong> request fetches data; a <strong>POST</strong> sends data. The server replies with a status code (200 OK, 404 Not Found, 500 Server Error) and a body.`,
    `Every web page you open is a series of HTTP requests.`,
  ],
  [
    'HTTPClient Basics',
    `The HTTPClient library makes requests easy: <code>http.begin(url)</code>, <code>http.GET()</code> returns the status code, <code>http.getString()</code> returns the body. Always call <code>http.end()</code>.`,
    `Three lines fetch data from anywhere on the internet.`,
  ],
  [
    'HTTPS and Certificates',
    `For HTTPS, use <strong>WiFiClientSecure</strong>. For production, set the server's root certificate with <code>setCACert()</code>. <code>setInsecure()</code> skips checking — fine for experiments only.`,
    `HTTPS without certificate checking encrypts data but can't prove who you're talking to.`,
  ],
  [
    'What Is an API?',
    `An <strong>API</strong> (application programming interface) is a way for programs to request data from a service — weather, time, prices, news. Most web APIs return JSON, and many need a free <strong>API key</strong>.`,
    `APIs let a $5 chip use the data of huge services.`,
  ],
  [
    'Parsing JSON with ArduinoJson',
    `<strong>ArduinoJson</strong> turns JSON text into values you can read: <code>deserializeJson(doc, payload)</code>, then <code>doc["main"]["temp"]</code>. It can also build JSON to send.`,
    `ArduinoJson's website has an assistant that writes the parsing code for you.`,
    `JsonDocument doc;
deserializeJson(doc, http.getString());
float t = doc["main"]["temp"];`,
  ],
  [
    'Weather from OpenWeatherMap',
    `Get a free API key at openweathermap.org, then request <code>api.openweathermap.org/data/2.5/weather?q=Dhaka&units=metric&appid=KEY</code> and display temperature and conditions.`,
    `A weather display is the classic first API project.`,
  ],
  [
    'Sending Data with POST',
    `POST sends data to a server: set the content type header and post a JSON string. Many logging services and webhooks accept POST requests.`,
    `GET asks; POST tells.`,
    `http.begin(url);
http.addHeader("Content-Type", "application/json");
int code = http.POST("{\"temp\":24.5}");`,
  ],
  [
    'Google Sheets Logging',
    `A Google Apps Script web app can accept requests and append rows to a Google Sheet — a free way to log sensor data and view graphs anywhere.`,
    `A spreadsheet becomes your free cloud database.`,
  ],
  [
    'Webhooks and IFTTT',
    `Services like IFTTT, Zapier or Discord webhooks receive an HTTP request and trigger actions — send a phone notification, post a message, or log an event.`,
    `One HTTP request can make your phone buzz from anywhere in the world.`,
  ],
  [
    'Telegram Bots',
    `The Telegram Bot API lets your ESP32 send messages to your phone and receive commands like /status or /lighton. The UniversalTelegramBot library simplifies it.`,
    `A chat app becomes your device's remote control.`,
  ],
  [
    'Rate Limits and Polling',
    `APIs limit how often you can call them (e.g. 60 requests/minute). Cache results and fetch only as often as needed — weather every 10 minutes is plenty.`,
    `Polite devices don't hammer free services.`,
  ],
  [
    'Handling Errors',
    `Check status codes and handle failures: no Wi-Fi, timeouts, 401 (bad API key), 429 (too many requests). Retry later with a growing delay instead of crashing.`,
    `Real-world networks fail — good code expects it.`,
  ],
  [
    'Timeouts',
    `<code>http.setTimeout(ms)</code> stops a request from hanging forever. Pick a sensible value like 5–10 seconds.`,
    `A request without a timeout can freeze your device indefinitely.`,
  ],
  [
    'Downloading Files',
    `HTTPClient can stream large files (images, firmware, data) directly into LittleFS or an SD card in chunks, instead of loading everything into RAM.`,
    `Streaming in chunks lets a small device download big files.`,
  ],
  [
    'REST API Design for Your Device',
    `Give your device clean routes: <code>GET /api/status</code>, <code>POST /api/led</code>, <code>GET /api/sensors</code>. Return JSON with clear field names. Other apps can then control it.`,
    `A tidy API turns your gadget into a building block for others.`,
  ],
  [
    'Home Assistant Integration',
    `<strong>Home Assistant</strong> is popular open-source home automation software. ESP32s join it through MQTT, its REST API, or <strong>ESPHome</strong> — a tool that builds firmware from simple YAML files.`,
    `ESPHome lets you build smart-home devices with almost no code.`,
  ],
  [
    'Over-the-Air Data Updates',
    `Store settings (thresholds, messages) on a server or in a JSON file the device downloads periodically, so you can change behaviour without reflashing.`,
    `Remote configuration saves trips to every device.`,
  ],
  [
    'API Project: Crypto/Price Ticker',
    `Fetch a price or exchange rate (e.g. USD to BDT) from a free API every few minutes and show it on an OLED with an up/down arrow and colour LED.`,
    `A ticker teaches requests, JSON, timing and display together.`,
  ],
]);
U('esp32', 'MQTT & IoT Cloud', [
  [
    'What Is MQTT?',
    `<strong>MQTT</strong> is a lightweight messaging protocol for IoT. Devices <strong>publish</strong> messages to <strong>topics</strong> (like "home/kitchen/temp") on a <strong>broker</strong> server, and other devices <strong>subscribe</strong> to the topics they care about.`,
    `MQTT is like a group chat where devices only hear the channels they join.`,
  ],
  [
    'Brokers',
    `A broker relays messages. Public test brokers (broker.hivemq.com, test.mosquitto.org) are free but not private. For real use, run <strong>Mosquitto</strong> at home (e.g. on a Raspberry Pi) or use a cloud broker with a login.`,
    `Never send private data through a public test broker.`,
  ],
  [
    'PubSubClient',
    `The PubSubClient library connects to a broker: <code>setServer()</code>, <code>connect(clientId)</code>, <code>publish(topic, message)</code>, <code>subscribe(topic)</code>, and <code>loop()</code> to keep the connection alive.`,
    `client.loop() must run often, or the broker thinks the device has gone.`,
  ],
  [
    'Topics and Wildcards',
    `Topics are paths: <code>home/livingroom/temp</code>. Subscribers can use wildcards: <code>+</code> matches one level (home/+/temp), <code>#</code> matches everything below (home/#).`,
    `Good topic names make a system easy to grow.`,
  ],
  [
    'Receiving Commands',
    `Set a callback with <code>setCallback()</code>; it runs when a subscribed message arrives. Check the topic and payload to switch relays or change settings.`,
    `Subscribing turns your device into something you can command from anywhere.`,
  ],
  [
    'QoS Levels',
    `MQTT <strong>Quality of Service</strong>: 0 = at most once (fast, may lose), 1 = at least once (may duplicate), 2 = exactly once (slowest). Sensor readings usually use QoS 0.`,
    `Choose QoS by how bad a lost or duplicate message would be.`,
  ],
  [
    'Retained Messages and Last Will',
    `A <strong>retained</strong> message is stored by the broker and sent to new subscribers immediately — useful for the latest status. A <strong>Last Will</strong> message is published automatically if a device disconnects unexpectedly ("offline").`,
    `Last Will lets the system know a device died without it saying goodbye.`,
  ],
  [
    'MQTT Dashboards',
    `Apps like MQTT Explorer (desktop), IoT MQTT Panel (Android) and Node-RED dashboards display and control MQTT topics with gauges, switches and charts.`,
    `A dashboard turns topics into buttons and graphs.`,
  ],
  [
    'Node-RED',
    `<strong>Node-RED</strong> is a visual flow tool: connect boxes for MQTT input, logic, databases and notifications by dragging wires. It's widely used with ESP32 projects.`,
    `Node-RED lets you build automation logic without writing code.`,
  ],
  [
    'Arduino IoT Cloud',
    `Arduino Cloud lets you create "Things" with variables that sync between an ESP32 and online dashboards and phone apps. It generates the starting sketch for you.`,
    `Cloud platforms trade some flexibility for very fast setup.`,
  ],
  [
    'Blynk',
    `Blynk provides phone app widgets (buttons, gauges, charts) connected to your ESP32 through its cloud. Virtual pins link app widgets to your code.`,
    `Blynk builds a phone app for your project without app development.`,
  ],
  [
    'ThingSpeak',
    `ThingSpeak (by MathWorks) stores sensor data in channels via simple HTTP or MQTT and plots charts automatically. Free accounts allow updates every 15 seconds.`,
    `ThingSpeak is a quick way to graph sensor data online.`,
  ],
  [
    'AWS IoT and Professional Clouds',
    `Large deployments use AWS IoT Core, Azure IoT Hub or Google-based systems. They use MQTT over TLS with device certificates for strong security.`,
    `Professional IoT secures every device with its own certificate.`,
  ],
  [
    'Time-Series Databases',
    `Store long-term sensor data in a database like InfluxDB and graph it with Grafana — a popular combination for home labs.`,
    `Grafana dashboards make months of data easy to explore.`,
  ],
  [
    'Designing Messages',
    `Send small JSON payloads with units and IDs, e.g. <code>{"id":"greenhouse1","t":24.5,"h":61}</code>. Keep topics consistent across devices.`,
    `Consistent messages make adding the 100th device as easy as the first.`,
  ],
  [
    'Reconnection Logic',
    `If the broker connection drops, reconnect with a delay that grows each time (backoff), resubscribe to topics, and keep reading sensors meanwhile.`,
    `A device that recovers by itself is a device you don't have to visit.`,
  ],
  [
    'Security for MQTT',
    `Use a username and password, TLS encryption (port 8883), unique client IDs and topic permissions on the broker.`,
    `Unsecured brokers on the internet are scanned within hours.`,
  ],
  [
    'MQTT Project: Smart Greenhouse',
    `Sensors publish temperature, humidity and soil moisture; a dashboard shows them; commands switch a fan and pump; Last Will reports if the device goes offline.`,
    `This project uses every MQTT idea in one system.`,
  ],
]);
U('esp32', 'Bluetooth & BLE', [
  [
    'Classic Bluetooth vs BLE',
    `<strong>Bluetooth Classic</strong> streams continuous data (audio, serial). <strong>Bluetooth Low Energy (BLE)</strong> sends small amounts of data with very low power — used by fitness bands and sensors. The original ESP32 does both; the S3, C3 and C6 support BLE only.`,
    `BLE can run for months on a coin cell; Classic usually can't.`,
  ],
  [
    'BluetoothSerial',
    `On the original ESP32, BluetoothSerial makes a wireless serial port. Pair your phone, open a Bluetooth terminal app and exchange text.`,
    `It's the easiest way to add phone control to a project.`,
  ],
  [
    'BLE Concepts: GATT',
    `BLE organises data with <strong>GATT</strong>: a device offers <strong>services</strong>, each containing <strong>characteristics</strong> (values) identified by <strong>UUIDs</strong>. Characteristics can be read, written or "notify" subscribers when they change.`,
    `Think of services as folders and characteristics as files.`,
  ],
  [
    'BLE Server (Peripheral)',
    `An ESP32 BLE server advertises itself and offers characteristics — like a heart-rate sensor would. Phones connect and read or subscribe to values.`,
    `Most BLE gadgets you own are peripherals.`,
  ],
  [
    'BLE Client (Central)',
    `An ESP32 can also be a <strong>central</strong>: scan for nearby BLE devices and connect to them, for example to read a commercial thermometer or heart-rate strap.`,
    `Your ESP32 can talk to the same BLE gadgets your phone does.`,
  ],
  [
    'Notifications',
    `With <strong>notify</strong>, the server pushes new values to the connected phone automatically — efficient for streaming sensor readings.`,
    `Notifications save power compared with asking repeatedly.`,
  ],
  [
    'nRF Connect App',
    `The free <strong>nRF Connect</strong> app (Android/iOS) scans BLE devices, shows services and characteristics, and lets you read, write and subscribe — essential for testing.`,
    `nRF Connect is the multimeter of the BLE world.`,
  ],
  [
    'BLE Beacons',
    `A <strong>beacon</strong> just broadcasts a small packet (iBeacon or Eddystone format) that phones can detect — used for indoor positioning and presence detection.`,
    `Shops use beacons to know which aisle your phone is near.`,
  ],
  [
    'BLE Scanning for Presence',
    `Scan for known devices' MAC addresses or beacon IDs and use RSSI to estimate distance — e.g. unlock a door when your phone or tag is near.`,
    `Signal strength gives a rough sense of distance, not an exact one.`,
  ],
  [
    'BLE Keyboards and Gamepads',
    `Libraries like ESP32-BLE-Keyboard make the ESP32 appear as a Bluetooth keyboard, mouse or gamepad to phones and computers.`,
    `A few buttons and an ESP32 make a custom media controller.`,
  ],
  [
    'Web Bluetooth',
    `Chrome-based browsers can connect to BLE devices from a web page with the Web Bluetooth API — a web app can control your ESP32 with no installed app.`,
    `Web Bluetooth makes a website into a device controller.`,
  ],
  [
    'NimBLE',
    `<strong>NimBLE-Arduino</strong> is a lighter BLE library that uses much less flash and RAM than the default one — useful when combining BLE with Wi-Fi.`,
    `Switching to NimBLE can free over 100 KB of memory.`,
  ],
  [
    'BLE Security and Pairing',
    `BLE supports pairing with passkeys and encryption. For anything sensitive (locks, health data), require pairing and bonding.`,
    `An unprotected BLE characteristic can be written by anyone nearby.`,
  ],
  [
    'Bluetooth Audio (A2DP)',
    `The original ESP32 can receive Bluetooth audio from a phone (A2DP sink) and play it through an I2S amplifier — a DIY Bluetooth speaker.`,
    `An ESP32, an I2S amp and a speaker make a wireless speaker.`,
  ],
  [
    'Bluetooth and Wi-Fi Together',
    `Wi-Fi and Bluetooth share one radio, so using both reduces performance and needs more memory. Keep BLE light (NimBLE) and choose a partition with enough app space.`,
    `One antenna, two jobs — the ESP32 takes turns.`,
  ],
  [
    'BLE Mesh',
    `Bluetooth Mesh lets many BLE nodes relay messages across a building — used in smart lighting. ESP-IDF includes BLE Mesh support.`,
    `Mesh lighting systems use BLE so every bulb extends the network.`,
  ],
  [
    'Choosing Bluetooth or Wi-Fi',
    `Use BLE for phone-near, low-power, small data; Wi-Fi for internet access, larger data and long-term logging. Many projects use BLE for setup and Wi-Fi for running.`,
    `Pick the radio by distance, data size and battery life.`,
  ],
  [
    'BLE Project: Phone-Controlled Robot',
    `Create a BLE characteristic for direction and speed, write to it from a phone app or Web Bluetooth page, and drive motors accordingly.`,
    `Your phone becomes the robot's remote with no extra hardware.`,
  ],
]);
U('esp32', 'FreeRTOS & Dual Core', [
  [
    'What Is an RTOS?',
    `A <strong>real-time operating system</strong> runs several tasks by switching between them quickly and predictably. The ESP32 uses FreeRTOS, so you can run independent tasks — e.g. one for Wi-Fi, one for sensors, one for display.`,
    `An RTOS lets one chip juggle many jobs on time.`,
  ],
  [
    'Creating Tasks',
    `<code>xTaskCreate(function, "name", stackSize, parameter, priority, &handle)</code> starts a new task. Each task is a function with an endless loop and a delay inside.`,
    `Each task feels like its own little loop().`,
    `void blinkTask(void *p){
  for(;;){ digitalWrite(2, !digitalRead(2)); vTaskDelay(500 / portTICK_PERIOD_MS); }
}
xTaskCreate(blinkTask, "blink", 2048, NULL, 1, NULL);`,
  ],
  [
    'vTaskDelay vs delay',
    `<code>vTaskDelay()</code> pauses only the current task and lets others run. On ESP32, Arduino's <code>delay()</code> also calls it internally, so it doesn't block other tasks.`,
    `On ESP32, delay() pauses your task — not the whole chip.`,
  ],
  [
    'Pinning Tasks to Cores',
    `<code>xTaskCreatePinnedToCore(…, core)</code> runs a task on core 0 or 1. Wi-Fi and Bluetooth usually run on core 0; Arduino's loop() runs on core 1.`,
    `Two cores mean real parallel work, not just fast switching.`,
  ],
  [
    'Task Priorities',
    `Higher-priority tasks run first when ready. Give time-critical tasks (motor control) higher priority than slow ones (logging).`,
    `Priorities decide who goes first when everyone is waiting.`,
  ],
  [
    'Stack Size and Stack Overflow',
    `Each task needs its own stack memory. Too small and it crashes; too big wastes RAM. <code>uxTaskGetStackHighWaterMark()</code> shows how much stack was never used.`,
    `Measure stack use, then trim — don't guess.`,
  ],
  [
    'Queues',
    `A <strong>queue</strong> safely passes data between tasks: one task sends readings, another receives and displays them. <code>xQueueSend()</code> and <code>xQueueReceive()</code>.`,
    `Queues are the safe mailboxes between tasks.`,
    `QueueHandle_t q = xQueueCreate(10, sizeof(float));
xQueueSend(q, &temp, 0);
xQueueReceive(q, &t, portMAX_DELAY);`,
  ],
  [
    'Semaphores and Mutexes',
    `A <strong>mutex</strong> lets only one task use a shared resource (like Serial or an I2C bus) at a time. A <strong>binary semaphore</strong> signals one task from another or from an interrupt.`,
    `Without a mutex, two tasks printing at once produce jumbled text.`,
  ],
  [
    'Race Conditions',
    `A <strong>race condition</strong> happens when two tasks change the same variable at the same time and results depend on timing. Protect shared data with mutexes or critical sections.`,
    `Race bugs appear randomly — that's what makes them hard to find.`,
  ],
  [
    'Software Timers',
    `FreeRTOS software timers call a function after a delay or repeatedly, without writing a whole task — good for periodic checks.`,
    `Timers are lightweight tasks for simple repeating jobs.`,
  ],
  [
    'Task Notifications',
    `Task notifications are a fast, lightweight way for one task (or an interrupt) to wake another task — faster than a semaphore.`,
    `Notifications are FreeRTOS's quickest way to say "your turn".`,
  ],
  [
    'Event Groups',
    `Event groups let a task wait until several conditions are true — e.g. Wi-Fi connected AND time synced AND sensor ready.`,
    `Event groups coordinate start-up steps cleanly.`,
  ],
  [
    'Interrupts and Tasks',
    `Keep interrupt routines short; use "FromISR" functions (like <code>xQueueSendFromISR</code>) to hand work to a task.`,
    `Interrupts notice; tasks work.`,
  ],
  [
    'The Watchdog in FreeRTOS',
    `The ESP32's task watchdog resets the chip if a task hogs a core without yielding. Long loops should call <code>vTaskDelay(1)</code> or <code>yield()</code>.`,
    `"Task watchdog got triggered" means a task forgot to pause.`,
  ],
  [
    'Measuring Task Performance',
    `<code>vTaskList()</code> and runtime statistics (enabled in ESP-IDF) show each task's state and CPU use — great for finding slow tasks.`,
    `Measure before you optimise.`,
  ],
  [
    'Designing a Multitask Program',
    `Typical split: a sensor task (reads every second → queue), a network task (sends data), a display task (updates screen), and loop() for buttons. Each task does one job.`,
    `One task per job keeps complex projects understandable.`,
  ],
  [
    'Memory: Heap and Fragmentation',
    `The ESP32's heap can fragment when many Strings are created and destroyed. Prefer fixed buffers, reuse objects and watch <code>ESP.getMaxAllocHeap()</code>.`,
    `A device that crashes after days often has heap fragmentation.`,
  ],
  [
    'Dual-Core Project: Data Logger',
    `Core 1 samples a sensor 100 times per second into a queue; core 0 batches the data and uploads it every minute — sampling never pauses for the network.`,
    `Splitting fast work from slow work is the key to smooth systems.`,
  ],
]);
/* ===== ESP32 — complete course (part 3) ===== */
U('esp32', 'Power & Sleep', [
  [
    'How Much Power an ESP32 Uses',
    `Roughly: Wi-Fi transmitting 160–260 mA, active CPU with radio off 20–70 mA, light sleep about 0.8 mA, deep sleep about 10 µA for the chip alone. Development boards draw more because of their regulator and USB chip.`,
    `The chip in deep sleep uses thousands of times less power than when transmitting.`,
  ],
  [
    'Sleep Modes Overview',
    `<strong>Modem sleep</strong>: radio off between beacons. <strong>Light sleep</strong>: CPU paused, RAM kept, quick wake. <strong>Deep sleep</strong>: almost everything off, RAM lost (except RTC memory), program restarts on wake. <strong>Hibernation</strong>: even less, very few wake sources.`,
    `Deeper sleep saves more power but takes longer to wake.`,
  ],
  [
    'Timer Wake-up',
    `<code>esp_sleep_enable_timer_wakeup(microseconds)</code> then <code>esp_deep_sleep_start()</code>. The board restarts from setup() after the time passes.`,
    `Deep sleep turns the ESP32 into a device that wakes, works and sleeps.`,
  ],
  [
    'Touch and Button Wake-up',
    `Wake from deep sleep with a touch pad (<code>esp_sleep_enable_touchpad_wakeup()</code>) or a pin level using <strong>ext0</strong> (one pin) or <strong>ext1</strong> (several pins). Only RTC-capable GPIOs can wake the chip.`,
    `A doorbell button can wake a sleeping ESP32 instantly.`,
  ],
  [
    'RTC Memory',
    `Variables marked <code>RTC_DATA_ATTR</code> survive deep sleep (in 8 KB of RTC memory) — use them for counters and the last reading.`,
    `RTC memory lets a sleeping device remember what it was doing.`,
    `RTC_DATA_ATTR int bootCount = 0;
void setup(){ bootCount++; Serial.println(bootCount); }`,
  ],
  [
    'Why Did It Wake?',
    `<code>esp_sleep_get_wakeup_cause()</code> tells you whether the timer, a button, touch or power-on woke the chip, so setup() can behave differently.`,
    `Different wake reasons can trigger different jobs.`,
  ],
  [
    'The ULP Co-processor',
    `The original ESP32 and S2/S3 include an <strong>ultra-low-power co-processor</strong> that can read sensors while the main cores sleep and wake them only when needed.`,
    `The ULP is a tiny night guard that wakes the main CPU only for important events.`,
  ],
  [
    'Light Sleep',
    `<code>esp_light_sleep_start()</code> pauses the CPU but keeps RAM and continues after the call — wake-up takes about a millisecond. Good when you need frequent short naps.`,
    `Light sleep is a pause button; deep sleep is a reboot.`,
  ],
  [
    'Choosing a Low-Power Board',
    `Standard DevKits waste power through LEDs and inefficient regulators. Boards designed for batteries (e.g. FireBeetle, TinyPICO, LOLIN D32, many ESP32-C3/C6 boards) reach deep-sleep currents near 10–30 µA.`,
    `The board design matters as much as the chip.`,
  ],
  [
    'Batteries for ESP32',
    `A 3.7 V Li-ion or LiPo cell plus a low-dropout (LDO) regulator is common. Lithium iron phosphate (LiFePO4, 3.2 V) cells can power the ESP32 directly. Use protected cells and proper chargers.`,
    `Never charge lithium cells without a proper charging circuit.`,
  ],
  [
    'Measuring Battery Level',
    `Use a voltage divider into an ADC1 pin and convert to volts. A Li-ion cell is about 4.2 V full and should not be discharged much below about 3.0 V.`,
    `Show battery level as a percentage so users know when to charge.`,
  ],
  [
    'Estimating Battery Life',
    `Average current = (awake current × awake time + sleep current × sleep time) ÷ total time. Battery life (hours) ≈ capacity (mAh) ÷ average current (mA).`,
    `Waking for 5 seconds every 10 minutes keeps average current very low.`,
  ],
  [
    'Solar Charging',
    `A small solar panel with a charging module (TP4056 or a solar-specific charger like CN3791) keeps a battery topped up for outdoor sensors.`,
    `Size the panel for cloudy weeks, not sunny days.`,
  ],
  [
    'Reducing Wi-Fi Time',
    `Connect faster with a static IP, the saved channel and BSSID, then send data and sleep. Reconnecting can drop from several seconds to under one second.`,
    `Every second of Wi-Fi saved is battery life gained.`,
  ],
  [
    'Brownouts and Power Stability',
    `Add a 100–470 µF capacitor near the ESP32's power pins to handle Wi-Fi current spikes and prevent brownout resets.`,
    `A capacitor is a tiny reserve tank for current spikes.`,
  ],
  [
    'Power Project: Year-Long Sensor',
    `A sensor that wakes every 15 minutes, reads temperature, sends it with ESP-NOW (fast, no router join) and sleeps can run for a year or more on a good battery.`,
    `Low-power design is mostly about time asleep.`,
  ],
]);
U('esp32', 'Storage & Files', [
  [
    'Storage Options',
    `The ESP32 can store data in: <strong>NVS/Preferences</strong> (small key-value settings), <strong>LittleFS</strong> (files in flash), <strong>SD cards</strong> (large data) and <strong>RTC memory</strong> (survives sleep only).`,
    `Choose storage by size and how often you write.`,
  ],
  [
    'Preferences (NVS)',
    `The Preferences library stores values by name in flash: settings, calibration, Wi-Fi details. They survive power loss and re-uploads (unless you erase flash).`,
    `Preferences is the simplest permanent memory on ESP32.`,
    `Preferences p;
p.begin("app", false);
p.putInt("threshold", 30);
int t = p.getInt("threshold", 25);   // 25 if missing
p.end();`,
  ],
  [
    'LittleFS File System',
    `LittleFS stores real files in flash with directories, safe against power loss. Mount with <code>LittleFS.begin(true)</code>, then open, read and write files.`,
    `LittleFS replaced the older SPIFFS — it's faster and more reliable.`,
    `File f = LittleFS.open("/log.txt", "a");
f.println("hello");
f.close();`,
  ],
  [
    'Uploading Files to LittleFS',
    `Use the LittleFS upload plugin for the Arduino IDE (or PlatformIO's "Upload Filesystem Image") to copy a <code>data</code> folder — HTML, CSS, images, JSON — into flash.`,
    `Keeping web files in LittleFS separates design from code.`,
  ],
  [
    'Reading and Listing Files',
    `Open a directory and loop through files to list names and sizes; read files line by line with <code>readStringUntil('\\n')</code>.`,
    `A file browser page is a great debugging tool for logging devices.`,
  ],
  [
    'Flash Wear',
    `Flash cells wear out after about 10,000–100,000 writes. LittleFS and NVS spread writes around (wear levelling), but avoid writing every second — buffer data and write in batches.`,
    `Writing less often is the best way to make flash last.`,
  ],
  [
    'SD Cards on ESP32',
    `Use SPI or the faster SD_MMC (SDIO) interface. SD cards hold gigabytes — ideal for long logs, audio files and camera photos.`,
    `An SD card can store years of sensor data.`,
  ],
  [
    'CSV Logging',
    `Write one line per reading: timestamp, values separated by commas. Spreadsheets and Python open CSV directly.`,
    `CSV is the universal format for data loggers.`,
  ],
  [
    'JSON Config Files',
    `Store settings as a JSON file in LittleFS and load them with ArduinoJson at start-up — easier to edit and back up than many separate keys.`,
    `One config.json file can describe the whole device's behaviour.`,
  ],
  [
    'Partition Tables',
    `The partition table decides how much flash goes to apps, OTA and the file system. Custom CSV partition files give fine control for large web apps or data.`,
    `More file space means less app space — balance them.`,
  ],
  [
    'Encrypting Stored Data',
    `ESP32 supports <strong>flash encryption</strong> and encrypted NVS so stolen hardware doesn't reveal secrets like Wi-Fi passwords or keys. Enabling it is mostly one-way, so test carefully.`,
    `Physical access is a security risk for IoT devices.`,
  ],
  [
    'EEPROM Emulation',
    `The ESP32 has no real EEPROM; the EEPROM library emulates it in flash with <code>EEPROM.begin(size)</code> and <code>EEPROM.commit()</code>. Preferences is the recommended replacement.`,
    `Old Arduino code using EEPROM can run with small changes.`,
  ],
  [
    'Data Buffering',
    `Keep recent readings in a RAM buffer (array or ring buffer) and save or upload them in groups — fewer writes and fewer network connections.`,
    `Batching saves battery, bandwidth and flash life.`,
  ],
  [
    'Ring Buffers',
    `A ring (circular) buffer keeps the last N readings: when full, the newest overwrites the oldest. Perfect for "last 24 hours" graphs.`,
    `A ring buffer never runs out of space — it just forgets the oldest.`,
    `buf[head] = reading;
head = (head + 1) % N;`,
  ],
  [
    'Backup and Restore',
    `Add routes to download and upload config files through the web interface, so users can back up settings before updates.`,
    `Users trust devices that let them save their settings.`,
  ],
  [
    'Storage Project: Offline Logger',
    `Log readings to LittleFS when Wi-Fi is down, then upload the saved backlog when the connection returns — no data lost.`,
    `Store-and-forward makes IoT reliable on bad networks.`,
  ],
]);
U('esp32', 'OTA, Security & Reliability', [
  [
    'What Is OTA?',
    `<strong>Over-the-air (OTA)</strong> updates install new firmware through Wi-Fi instead of USB. The new program is written to a second app partition, checked, and then booted — the old one stays as a fallback.`,
    `OTA means you never have to unscrew a device to update it.`,
  ],
  [
    'ArduinoOTA',
    `The ArduinoOTA library lets the Arduino IDE upload to your ESP32 over the network — it appears as a network port. Protect it with a password.`,
    `Wireless uploads speed up development of mounted devices.`,
    `ArduinoOTA.setPassword("secret");
ArduinoOTA.begin();
// in loop():
ArduinoOTA.handle();`,
  ],
  [
    'Web-Based OTA',
    `A web page with a file upload (using the Update library, or ElegantOTA) lets users install a .bin firmware file from a browser.`,
    `A firmware upload page makes updates easy for non-programmers.`,
  ],
  [
    'Automatic OTA from a Server',
    `Devices can check a server for a newer version number and download firmware over HTTPS with <code>httpUpdate</code>. Sign or verify firmware to prevent tampering.`,
    `Fleets of devices update themselves this way.`,
  ],
  [
    'Rollback Protection',
    `If new firmware crashes, the bootloader can roll back to the previous version — the app must mark itself "valid" after starting successfully.`,
    `Rollback turns a bad update from a disaster into a hiccup.`,
  ],
  [
    'Secure Boot',
    `<strong>Secure Boot</strong> makes the ESP32 run only firmware signed with your private key, preventing attackers from loading their own code.`,
    `Secure boot is how products stop counterfeit firmware.`,
  ],
  [
    'Protecting Secrets',
    `Don't put passwords and API keys in plain code. Use NVS (ideally encrypted), provisioning at setup, and per-device credentials.`,
    `Every device sharing one password means one leak exposes all.`,
  ],
  [
    'TLS and Certificates',
    `TLS encrypts connections. Devices verify the server with a root CA certificate; servers can verify devices with client certificates (used by AWS IoT).`,
    `Encryption protects data; certificates prove identity.`,
  ],
  [
    'Input Validation',
    `Check every value that arrives from the web, MQTT or Bluetooth: ranges, lengths and types. Never trust input to be sensible.`,
    `Validating input prevents both crashes and attacks.`,
  ],
  [
    'Watchdogs and Self-Healing',
    `Use the task watchdog and periodic health checks; if Wi-Fi or a sensor fails repeatedly, restart that part or reboot the device with <code>ESP.restart()</code>.`,
    `Self-healing devices fix themselves before users notice.`,
  ],
  [
    'Logging Errors',
    `Keep a small error log in NVS or LittleFS (reset reasons, error counts) and show it on a status page — it helps diagnose problems in the field.`,
    `Devices you can't see should tell you what went wrong.`,
  ],
  [
    'Versioning Firmware',
    `Put a version string in your code (e.g. "1.4.2"), show it on the status page and send it with data. Semantic versioning: major.minor.patch.`,
    `Knowing which version a device runs saves hours of confusion.`,
  ],
  [
    'Testing Before Release',
    `Test new firmware on one device for days, check memory doesn't shrink, simulate Wi-Fi loss and power cuts, then roll out gradually.`,
    `Gradual roll-outs limit the damage of a hidden bug.`,
  ],
  [
    'Privacy by Design',
    `Collect only the data you need, tell users what you collect, keep it on the local network when possible, and let users delete it.`,
    `Respecting privacy builds trust in your devices.`,
  ],
  [
    'Physical Robustness',
    `Use proper enclosures, strain relief on cables, conformal coating in humid places, and protection against static and reversed power.`,
    `Most field failures are physical, not software.`,
  ],
  [
    'Reliability Checklist',
    `A reliable device: reconnects automatically, recovers from power loss, has a watchdog, logs errors, can be updated OTA, protects secrets and is tested for days.`,
    `Reliability is a feature users notice only when it's missing.`,
  ],
]);
U('esp32', 'ESP32 Family & MicroPython', [
  [
    'ESP32-S2',
    `The S2 has a single core, Wi-Fi only (no Bluetooth), and native USB — it can act as a USB keyboard, mouse or storage device.`,
    `Native USB means no separate USB-serial chip is needed.`,
  ],
  [
    'ESP32-S3',
    `The S3 has two cores, Wi-Fi and BLE 5, native USB, more GPIO and vector instructions that speed up AI and signal processing — popular for cameras and voice projects.`,
    `The S3 is the go-to ESP32 for camera and AI projects.`,
  ],
  [
    'ESP32-C3',
    `The C3 uses a single RISC-V core with Wi-Fi and BLE 5. It's small, cheap and low-power — a modern replacement for the ESP8266.`,
    `RISC-V is an open instruction set — no licence fees.`,
  ],
  [
    'ESP32-C6 and H2',
    `The C6 adds Wi-Fi 6 and the 802.15.4 radio for <strong>Thread</strong> and <strong>Zigbee</strong>; the H2 has 802.15.4 and BLE without Wi-Fi. They support <strong>Matter</strong>, the new smart-home standard.`,
    `Matter lets devices from different brands work together.`,
  ],
  [
    'ESP32-P4',
    `The ESP32-P4 is a high-performance chip (dual RISC-V up to 400 MHz) for screens, cameras and multimedia, usually paired with a separate wireless chip.`,
    `Espressif's chips now range from tiny sensors to multimedia processors.`,
  ],
  [
    'Choosing the Right Chip',
    `General Wi-Fi + Bluetooth Classic: ESP32. Camera/AI/USB: S3. Small and cheap: C3. Smart home Matter/Thread/Zigbee: C6 or H2. Audio from phones (A2DP): original ESP32.`,
    `Pick the chip by the features you actually need.`,
  ],
  [
    'Popular Boards',
    `Beyond DevKits: <strong>ESP32-CAM</strong>, <strong>M5Stack</strong> (cases with screens), <strong>TTGO T-Display</strong> (built-in screen), <strong>LILYGO</strong> LoRa boards, <strong>Seeed XIAO</strong> (tiny), and <strong>Adafruit Feather</strong> boards with battery chargers.`,
    `Boards with built-in screens and batteries speed up prototypes.`,
  ],
  [
    'MicroPython Setup',
    `Flash MicroPython firmware with esptool or the <strong>Thonny</strong> editor (Tools → Options → Interpreter → install). Then type Python at the REPL or save a <code>main.py</code> file that runs at boot.`,
    `Thonny makes MicroPython as easy as Python on a PC.`,
  ],
  [
    'MicroPython Pins and PWM',
    `The <code>machine</code> module controls hardware: <code>Pin</code>, <code>PWM</code>, <code>ADC</code>, <code>I2C</code>, <code>SPI</code>.`,
    `Python code on a microcontroller reads almost like pseudocode.`,
    `from machine import Pin, PWM
led = PWM(Pin(2), freq=1000)
led.duty(512)   # about 50%`,
  ],
  [
    'MicroPython Wi-Fi',
    `The <code>network</code> module connects to Wi-Fi in a few lines; <code>urequests</code> (or <code>requests</code>) makes HTTP calls.`,
    `Python makes web requests and JSON handling very short.`,
    `import network
w = network.WLAN(network.STA_IF)
w.active(True)
w.connect("MyWiFi", "password")`,
  ],
  [
    'MicroPython Timing',
    `Use <code>time.sleep()</code>, <code>time.ticks_ms()</code> and <code>time.ticks_diff()</code> for timing, and <code>machine.Timer</code> for periodic callbacks.`,
    `ticks_diff() handles counter wrap-around safely.`,
  ],
  [
    'MicroPython Files',
    `MicroPython has a file system: <code>open('data.txt','a')</code> works like normal Python. <code>boot.py</code> runs first, then <code>main.py</code>.`,
    `Your settings can live in a simple text or JSON file.`,
  ],
  [
    'CircuitPython',
    `<strong>CircuitPython</strong> (by Adafruit) is a beginner-friendly MicroPython variant: boards with native USB (like the S2/S3) appear as a USB drive — edit code.py and it runs instantly.`,
    `CircuitPython feels like editing a document that controls hardware.`,
  ],
  [
    'Arduino vs MicroPython',
    `Arduino (C++) runs faster and uses less memory; MicroPython is quicker to write and test interactively. Many learners prototype in Python and move to C++ for performance.`,
    `Choose speed of coding or speed of running — both are valid.`,
  ],
  [
    'ESPHome',
    `<strong>ESPHome</strong> builds ESP32 firmware from a YAML description (sensors, switches, displays) and integrates it with Home Assistant automatically — often with zero code.`,
    `Describe the device; ESPHome writes the program.`,
  ],
  [
    'Tasmota and Ready Firmware',
    `Ready-made firmwares like <strong>Tasmota</strong> and <strong>WLED</strong> (for LED strips) turn ESP chips into polished devices with web interfaces — great for learning what's possible.`,
    `WLED turns an ESP32 and an LED strip into a professional light show.`,
  ],
]);
U('esp32', 'IoT Projects', [
  [
    'Planning an IoT Project',
    `Define: what to sense, what to control, how often, where data goes, how users interact (web, app, MQTT), power source and enclosure. Sketch the system before writing code.`,
    `A one-page plan prevents weeks of rework.`,
  ],
  [
    'Project: Wi-Fi Weather Station',
    `BME280 + rain sensor + wind sensor publishing to MQTT or ThingSpeak every 5 minutes, with a web dashboard and deep sleep between readings.`,
    `Weather stations combine sensors, networking and low power.`,
  ],
  [
    'Project: Smart Relay Switch',
    `Control a relay from a web page, MQTT, a physical button and a schedule — with the state saved in NVS so it restores after power cuts.`,
    `Commercial smart plugs are exactly this inside.`,
  ],
  [
    'Project: Air Quality Monitor',
    `A particulate sensor (PMS5003 or SDS011) and CO₂ sensor (SCD40) measure air quality, show colour-coded status on an LED ring and log to the cloud.`,
    `PM2.5 particles are small enough to enter the lungs deeply.`,
  ],
  [
    'Project: Plant Monitor with Alerts',
    `Soil moisture, light and temperature sensors report to Telegram; you get a message when the plant needs water.`,
    `Alerts turn data into action.`,
  ],
  [
    'Project: Smart Doorbell',
    `A button wakes the ESP32 from deep sleep, it sends a phone notification and, with an ESP32-CAM, a photo of the visitor.`,
    `Deep sleep plus a button makes battery doorbells possible.`,
  ],
  [
    'Project: ESP32-CAM Security Camera',
    `Stream video on the local network, take photos on motion (PIR) and save them to the SD card or send them to Telegram. Use a good 5 V supply — the camera draws bursts of current.`,
    `Most ESP32-CAM problems are weak power supplies.`,
  ],
  [
    'Project: Internet Radio',
    `Stream MP3 internet radio over Wi-Fi and play it through an I2S amplifier (MAX98357A) and speaker, with buttons for stations and volume.`,
    `A $10 set of parts can play thousands of stations.`,
  ],
  [
    'Project: LED Matrix Clock',
    `An NTP-synced clock on a MAX7219 or WS2812 matrix that also scrolls the weather from an API.`,
    `Internet time means the clock is never wrong.`,
  ],
  [
    'Project: Energy Monitor',
    `A non-invasive current clamp (SCT-013) measures appliance current; the ESP32 calculates power and energy and graphs it in Grafana. Mains work must be done safely by qualified adults.`,
    `Seeing energy use in real time helps people save electricity.`,
  ],
  [
    'Project: Water Tank Level',
    `An ultrasonic or waterproof JSN-SR04T sensor measures water level in a tank, shows percentage on a web page and warns when it's low.`,
    `Remote tank monitoring saves daily trips to the roof.`,
  ],
  [
    'Project: GPS Tracker',
    `A GPS module plus an ESP32 logs positions to SD, or sends them over LoRa or a cellular module for live tracking.`,
    `Trackers combine positioning, storage and long-range radio.`,
  ],
  [
    'Project: Smart Home Hub',
    `Use an ESP32 with Home Assistant (ESPHome or MQTT) to bring sensors, lights and switches into one dashboard with automations.`,
    `A hub makes many simple devices behave like one smart home.`,
  ],
  [
    'Project: Bluetooth Presence Detector',
    `Scan for your phone's or tag's BLE signal and turn lights on when you arrive home, off when you leave.`,
    `Presence detection makes automation feel magical.`,
  ],
  [
    'Project: Remote Control Car over Wi-Fi',
    `A web page with a joystick (WebSockets) controls two motors through a TB6612 driver; an ESP32-CAM can add live video.`,
    `WebSockets give smooth, low-latency control.`,
  ],
  [
    'Project: ESP-NOW Sensor Network',
    `Several battery sensors send readings via ESP-NOW to one gateway ESP32, which forwards everything to MQTT over Wi-Fi.`,
    `A gateway lets cheap sensors reach the internet without each joining Wi-Fi.`,
  ],
  [
    'Project: Voice-Controlled Lights',
    `An ESP32-S3 with an I2S microphone can recognise a few spoken commands using Espressif's ESP-SR or a small TinyML model.`,
    `TinyML runs machine learning on chips with only kilobytes of memory.`,
  ],
  [
    'Project: Attendance System',
    `RFID cards tapped on an RC522 reader are logged with time (NTP) to a Google Sheet, with a green or red LED for allowed or unknown cards.`,
    `Schools and offices use systems like this every day.`,
  ],
  [
    'Taking a Project to Product',
    `To make a product: design a custom PCB, choose a certified module (WROOM/MINI), add OTA, security and a setup portal, test reliability, and check radio certification rules in your country.`,
    `Using pre-certified modules saves a lot of certification cost.`,
  ],
  [
    'Your ESP32 Learning Path',
    `You've covered GPIO, Wi-Fi, web servers, APIs, MQTT, Bluetooth, FreeRTOS, power, storage, OTA and real projects. Next: ESP-IDF, Matter devices, TinyML, and building your own product.`,
    `The best way to keep learning is to build something you'll actually use.`,
  ],
]);
