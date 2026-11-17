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
