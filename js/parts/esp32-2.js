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
