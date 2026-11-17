/* ===== ARDUINO — complete course (part 3) ===== */
U('arduino', 'Displays & Sound', [
  [
    '16x2 LCD (Parallel)',
    `The classic 16×2 character LCD shows 2 lines of 16 characters. Wired directly it needs 6 data pins plus a contrast pot. Use the built-in LiquidCrystal library.`,
    `If the screen shows nothing, turn the contrast potentiometer first.`,
    `#include <LiquidCrystal.h>
LiquidCrystal lcd(12, 11, 5, 4, 3, 2);
void setup(){ lcd.begin(16, 2); lcd.print("Hello!"); }`,
  ],
  [
    'I2C LCD Backpack',
    `An I2C backpack reduces the LCD to 4 wires: VCC, GND, SDA (A4) and SCL (A5). Common addresses are 0x27 or 0x3F — run an I2C scanner if unsure.`,
    `Two wires instead of six leaves pins free for sensors.`,
  ],
  [
    'Positioning Text on an LCD',
    `<code>lcd.setCursor(column, row)</code> moves the cursor (both start at 0). <code>lcd.clear()</code> wipes the screen — but calling it every loop causes flicker; overwrite with spaces instead.`,
    `Printing "   " over old digits prevents ghost characters.`,
    `lcd.setCursor(0, 1);
lcd.print("Temp: ");
lcd.print(t, 1);
lcd.print(" C  ");`,
  ],
  [
    'Custom LCD Characters',
    `<code>lcd.createChar(n, bytes)</code> defines up to 8 custom 5×8 pixel characters — hearts, arrows, battery icons.`,
    `Eight tiny pixels per row are enough to draw a recognisable icon.`,
  ],
  [
    'OLED Displays (SSD1306)',
    `0.96" OLED screens (128×64 pixels) are sharp, high-contrast and use I2C. With the Adafruit SSD1306 and GFX libraries you can draw text, shapes and bitmaps. Call <code>display.display()</code> to show what you drew.`,
    `OLED pixels make their own light — no backlight, true black.`,
    `display.clearDisplay();
display.setTextSize(2);
display.setCursor(0, 0);
display.println("Hi!");
display.display();`,
  ],
  [
    'Drawing Graphics',
    `The GFX library draws lines, rectangles, circles and triangles: <code>drawLine</code>, <code>drawRect</code>, <code>fillCircle</code>. Combine them with sensor data for live gauges and graphs.`,
    `A graph is just many short lines joined together.`,
  ],
  [
    'TFT Colour Screens',
    `TFT displays (like ST7735 or ILI9341) show full colour, often with touch. They use SPI and need more memory and speed — they shine on boards like the Mega, R4 or ESP32.`,
    `More pixels mean more data to send — choose a faster board for big screens.`,
  ],
  [
    'E-Paper Displays',
    `E-paper (e-ink) keeps its image with no power and is readable in sunlight, but refreshes slowly. Perfect for battery-powered weather stations and labels.`,
    `An e-paper screen can show the same image for months on no power.`,
  ],
  [
    'LED Matrix (MAX7219)',
    `An 8×8 LED matrix with a MAX7219 driver uses just 3 pins. Chain several for scrolling text using the MD_Parola library.`,
    `Scrolling shop signs are chained LED matrices.`,
  ],
  [
    'Addressable LEDs on Arduino',
    `WS2812B (NeoPixel) strips are controlled with one data pin using the Adafruit NeoPixel or FastLED library. Each LED draws up to 60 mA at full white — 30 LEDs can need 1.8 A, so use a proper 5 V supply.`,
    `Add a 330 Ω resistor on the data line and a big capacitor on power for reliable strips.`,
    `strip.setPixelColor(0, strip.Color(255, 0, 0));
strip.show();`,
  ],
  [
    'Seven-Segment with TM1637',
    `The TM1637 4-digit display needs only 2 pins (CLK and DIO). It's ideal for clocks, counters and timers.`,
    `Two wires drive 32 segments — the chip does the rest.`,
    `display.setBrightness(5);
display.showNumberDec(1234);`,
  ],
  [
    'Playing Melodies',
    `Store note frequencies and durations in arrays and loop through them with <code>tone()</code>. The "pitches.h" file in the toneMelody example defines names like NOTE_C4.`,
    `Music is just a list of frequencies and timings.`,
  ],
  [
    'DFPlayer Mini (MP3)',
    `The DFPlayer Mini plays MP3 files from a microSD card through a small speaker, controlled over serial. Great for talking projects and sound effects.`,
    `Name files 0001.mp3, 0002.mp3… and play them by number.`,
  ],
  [
    'Speakers and Amplifiers',
    `A buzzer is quiet; for real sound use a small speaker with an amplifier module like the PAM8403. Never connect a speaker directly to a pin without a resistor or amplifier.`,
    `An amplifier lets a tiny signal move a big speaker cone.`,
  ],
  [
    'Text-to-Speech Ideas',
    `The Uno can't speak well on its own, but you can play recorded voice clips with a DFPlayer, or use an ESP32 with more memory for simple speech synthesis.`,
    `Pre-recorded clips often sound better than synthetic speech anyway.`,
  ],
  [
    'Building a Digital Clock',
    `Combine an RTC module (DS3231) for accurate time with an LCD, OLED or TM1637 display. Add buttons to set the time and an alarm with a buzzer.`,
    `A good RTC drifts only about a minute a year.`,
  ],
  [
    'User Interfaces and Menus',
    `For projects with settings, build a menu: a display, a rotary encoder or buttons, and a variable for the current menu item. Keep menu logic in a switch statement.`,
    `A rotary encoder with a push button is the best single input for menus.`,
  ],
  [
    'Rotary Encoders',
    `A rotary encoder outputs two pulses (A and B) as you turn it; their order shows direction. Unlike a potentiometer it turns forever. Many have a built-in push button.`,
    `Encoders tell you how far and which way, not where.`,
  ],
]);
U('arduino', 'Communication', [
  [
    'Serial (UART) Explained',
    `<strong>UART serial</strong> sends data one bit at a time over TX (transmit) and RX (receive) wires. Both sides must use the same <strong>baud rate</strong> (bits per second), like 9600 or 115200. Connect TX to RX and RX to TX, plus GND.`,
    `TX goes to RX — talking ears to listening ears.`,
  ],
  [
    'Sending Data to the Computer',
    `<code>Serial.print()</code> sends text; <code>Serial.println()</code> adds a new line; <code>Serial.print(x, 2)</code> prints a float with 2 decimals; <code>Serial.print(x, HEX)</code> prints hexadecimal.`,
    `Serial printing is the simplest way to see inside a running program.`,
  ],
  [
    'Receiving Commands',
    `Read characters with <code>Serial.available()</code> and <code>Serial.read()</code>, or whole numbers with <code>Serial.parseInt()</code>. Type commands into the Serial Monitor to control your project.`,
    `A few lines of code turn the Serial Monitor into a remote control.`,
    `if (Serial.available()) {
  char c = Serial.read();
  if (c == '1') digitalWrite(13, HIGH);
  if (c == '0') digitalWrite(13, LOW);
}`,
  ],
  [
    'SoftwareSerial',
    `The Uno has only one hardware UART (used by USB). <strong>SoftwareSerial</strong> creates extra serial ports on other pins for GPS, Bluetooth or MP3 modules — reliable up to about 38400 baud.`,
    `Boards like the Mega have four hardware serial ports — no workaround needed.`,
    `#include <SoftwareSerial.h>
SoftwareSerial bt(10, 11);   // RX, TX
bt.begin(9600);`,
  ],
  [
    'I2C Explained',
    `<strong>I2C</strong> uses two wires — SDA (data) and SCL (clock) — shared by many devices, each with its own 7-bit address. On the Uno, SDA is A4 and SCL is A5. The bus needs pull-up resistors (most modules include them).`,
    `Up to about 100 devices could, in theory, share two I2C wires.`,
  ],
  [
    'The Wire Library',
    `The Wire library handles I2C: <code>Wire.begin()</code>, <code>beginTransmission(addr)</code>, <code>write()</code>, <code>endTransmission()</code>, and <code>requestFrom(addr, n)</code> to read.`,
    `Most sensor libraries use Wire behind the scenes.`,
  ],
  [
    'I2C Scanner',
    `An I2C scanner tries every address and prints the ones that respond — the quickest way to check wiring and find a module's address.`,
    `If the scanner finds nothing, check SDA/SCL swapped and power.`,
    `for (byte a = 1; a < 127; a++) {
  Wire.beginTransmission(a);
  if (Wire.endTransmission() == 0) Serial.println(a, HEX);
}`,
  ],
  [
    'SPI Explained',
    `<strong>SPI</strong> is a fast bus with four lines: MOSI (data out), MISO (data in), SCK (clock) and CS/SS (chip select, one per device). On the Uno: 11, 12, 13 and usually 10. SD cards, TFT screens and RFID readers use SPI.`,
    `SPI is faster than I2C but needs an extra wire for each device.`,
  ],
  [
    'SD Card Logging',
    `An SD card module (SPI) stores data in files. Use the SD library to open a file, write sensor readings as comma-separated values (CSV), and close it. Open the CSV later in a spreadsheet.`,
    `Months of sensor data fit on a tiny SD card.`,
    `File f = SD.open("log.csv", FILE_WRITE);
f.print(millis()); f.print(","); f.println(temp);
f.close();`,
  ],
  [
    'Bluetooth with HC-05',
    `The HC-05 module adds classic Bluetooth serial. Pair it with a phone (PIN 1234 or 0000) and use a Bluetooth terminal app to send commands. Its RX pin is 3.3 V — use a voltage divider from the Arduino TX.`,
    `HC-05 makes your phone a remote control in minutes.`,
  ],
  [
    'Radio with nRF24L01',
    `nRF24L01 modules send data between Arduinos over 2.4 GHz radio, tens of metres (more with antenna versions). They run on 3.3 V and need a 10 µF capacitor across power for reliability.`,
    `Two nRF24 modules make a wireless remote for a robot.`,
  ],
  [
    'LoRa Long-Range Radio',
    `LoRa modules (like SX1278) send small messages kilometres away using very little power — ideal for farm sensors and remote stations. They are slow but go far.`,
    `LoRa trades speed for incredible range.`,
  ],
  [
    '433 MHz RF Modules',
    `Cheap 433 MHz transmitter/receiver pairs send simple codes over short distances. Libraries like RadioHead or RCSwitch handle the encoding. Good for doorbells and simple remotes.`,
    `Many wireless doorbells and gate remotes use 433 MHz.`,
  ],
  [
    'Arduino to Arduino',
    `Two boards can talk over serial (TX↔RX, shared GND), I2C (one controller, others as peripherals with their own address), or radio. Choose a simple message format, like "T:24.5\n".`,
    `Splitting a big project across two boards can simplify it.`,
  ],
  [
    'Message Formats',
    `Send data in a format both sides understand: plain numbers, comma-separated values, or JSON (with the ArduinoJson library). Always end messages with a newline so the receiver knows where one ends.`,
    `A clear message format prevents half the bugs in communication projects.`,
  ],
  [
    'Arduino and Python',
    `Python on a computer can read Arduino's serial output with the <strong>pyserial</strong> library — perfect for logging, graphs and control panels.`,
    `Arduino senses the world; Python on the PC analyses it.`,
    `import serial
s = serial.Serial("COM3", 9600)
while True:
    print(s.readline().decode().strip())`,
  ],
  [
    'Arduino and Processing',
    `Processing (and p5.js) sketches can read serial data from an Arduino to draw live visuals, such as a ball that moves as you turn a potentiometer.`,
    `Arduino + Processing is a classic combo for interactive art.`,
  ],
  [
    'Ethernet and Wi-Fi Shields',
    `An Ethernet shield (W5100/W5500) connects an Uno to a wired network; Wi-Fi boards like the Uno R4 WiFi, Nano 33 IoT or an ESP32 are simpler for wireless projects.`,
    `For internet projects today, an ESP32 is usually the easiest choice.`,
  ],
  [
    'CAN Bus Basics',
    `<strong>CAN bus</strong> is a robust two-wire network used in cars and machines. With an MCP2515 module an Arduino can read data from a car's OBD-II port or build multi-board systems.`,
    `Modern cars have dozens of computers talking over CAN.`,
  ],
  [
    'Choosing a Communication Method',
    `Short wire, few devices: I2C. Fast or big data: SPI. Module talks text: UART. Phone: Bluetooth. Long range, small data: LoRa. Internet: Wi-Fi (ESP32).`,
    `Pick the simplest link that meets your distance and speed needs.`,
  ],
]);
U('arduino', 'Timing, Interrupts & Memory', [
  [
    'delay() and Its Problems',
    `<code>delay(ms)</code> pauses everything — the board can't read buttons or sensors meanwhile. It's fine for simple tests but makes bigger projects unresponsive.`,
    `A delay(5000) is five seconds of your project being deaf.`,
  ],
  [
    'Non-Blocking Timing Pattern',
    `Store when something last happened, and check if enough time has passed using <code>millis()</code>. Do this for each task to run many tasks "at once".`,
    `Every task gets its own timer variable and its own interval.`,
    `if (millis() - lastBlink >= 500) { lastBlink = millis(); toggleLed(); }
if (millis() - lastRead >= 2000) { lastRead = millis(); readSensor(); }`,
  ],
  [
    'micros()',
    `<code>micros()</code> counts microseconds since start (resolution 4 µs on a 16 MHz Uno). It overflows after about 70 minutes; millis() overflows after about 49.7 days. The subtraction pattern handles overflow correctly.`,
    `Using now - last >= interval keeps working even when the counter wraps around.`,
  ],
  [
    'State Machines',
    `A <strong>state machine</strong> keeps a variable for the current state (e.g. IDLE, RUNNING, ALARM) and decides what to do and when to change state. It replaces tangled ifs and delays with clear logic.`,
    `Vending machines, traffic lights and game menus are all state machines.`,
    `enum State { IDLE, RUNNING, DONE };
State s = IDLE;
switch (s) { case IDLE: if (pressed) s = RUNNING; break; /* … */ }`,
  ],
  [
    'Interrupts',
    `An <strong>interrupt</strong> runs a function instantly when a pin changes, even in the middle of loop(). On the Uno, pins 2 and 3 support <code>attachInterrupt()</code>. Use them for fast events like encoder pulses.`,
    `Interrupts let the board notice events it would otherwise miss.`,
    `volatile int count = 0;
void onPulse() { count++; }
attachInterrupt(digitalPinToInterrupt(2), onPulse, FALLING);`,
  ],
  [
    'Writing Good Interrupt Handlers',
    `Keep interrupt functions (ISRs) tiny: set a flag or count, then return. Don't use delay() or Serial inside them. Mark shared variables <code>volatile</code>.`,
    `The interrupt does the noticing; loop() does the work.`,
  ],
  [
    'Timer Interrupts',
    `Hardware timers can call a function at exact intervals (e.g. every 1 ms) for steady sampling or software PWM. Libraries like TimerOne make this easier.`,
    `Timer interrupts give precise rhythm no matter what loop() is doing.`,
  ],
  [
    'Watchdog Timer',
    `The <strong>watchdog</strong> resets the board if your program freezes. Enable it and "pet" it regularly with <code>wdt_reset()</code>; if the code hangs, the board restarts itself.`,
    `Unattended projects should always have a watchdog.`,
    `#include <avr/wdt.h>
wdt_enable(WDTO_2S);
// in loop:
wdt_reset();`,
  ],
  [
    'Sleep Modes',
    `AVR chips have sleep modes that cut power use dramatically. Wake them with an interrupt or the watchdog. Remove power LEDs and regulators for the biggest savings on battery projects.`,
    `An Uno board draws about 45 mA even asleep — a bare chip can draw microamps.`,
  ],
  [
    'Memory Types',
    `<strong>Flash</strong> holds your program (32 KB on Uno, survives power off). <strong>SRAM</strong> holds variables while running (2 KB, lost at power off). <strong>EEPROM</strong> holds small settings permanently (1 KB).`,
    `Running out of SRAM causes weird crashes, not error messages.`,
  ],
  [
    'Saving RAM with F() and PROGMEM',
    `Text in <code>Serial.print("…")</code> is copied into SRAM. Wrap it in <code>F("…")</code> to keep it in flash. Large tables can be stored with <code>PROGMEM</code>.`,
    `F() is the single easiest way to fix a RAM-starved sketch.`,
    `Serial.println(F("This text stays in flash memory"));`,
  ],
  [
    'EEPROM Storage',
    `The EEPROM library saves bytes that survive power loss: <code>EEPROM.update(addr, value)</code> writes only if changed; <code>EEPROM.get/put</code> store whole variables. EEPROM wears out after about 100,000 writes per cell.`,
    `Use EEPROM.update instead of write to avoid wearing it out.`,
    `EEPROM.put(0, highScore);
EEPROM.get(0, highScore);`,
  ],
  [
    'Real-Time Clocks (DS3231)',
    `An RTC keeps the real date and time, even when powered off, using a coin cell. The DS3231 is accurate and temperature-compensated; use the RTClib library.`,
    `millis() knows how long it has been running; an RTC knows what time it is.`,
    `DateTime now = rtc.now();
Serial.print(now.hour()); Serial.print(":"); Serial.println(now.minute());`,
  ],
  [
    'Measuring Frequency and Speed',
    `Count pulses from a sensor over a fixed time (or time between pulses) to measure speed, RPM or frequency. Interrupts make counting fast pulses reliable.`,
    `RPM = pulses per second × 60 ÷ pulses per revolution.`,
  ],
  [
    'Multitasking Patterns',
    `Organise bigger sketches as a list of small tasks called from loop(), each using millis() timing and its own state. This "cooperative multitasking" keeps everything responsive.`,
    `loop() should run thousands of times per second — if it doesn't, something is blocking.`,
  ],
  [
    'Debugging Techniques',
    `Debug by printing values at key points, blinking an LED to show where code reached, testing parts separately, and checking wiring with a multimeter. Change one thing at a time.`,
    `Most bugs are found by checking assumptions one at a time.`,
  ],
  [
    'Measuring Loop Speed',
    `Print how many loops run per second to find slow code — heavy Serial printing, delay() and slow sensors are common culprits.`,
    `Printing to Serial at 9600 baud takes about 1 ms per character.`,
  ],
  [
    'Code Organisation with Tabs',
    `Split big sketches into tabs (the ▾ menu → New Tab): one for sensors, one for display, one for networking. Tabs in the same sketch folder compile together.`,
    `Splitting code into tabs is the first step towards professional projects.`,
  ],
]);
U('arduino', 'Power, Boards & Projects', [
  [
    'Powering Projects with Batteries',
    `For portable projects: 4×AA (6 V) into VIN, a 9 V battery for short tests, or a Li-ion cell with a boost converter to 5 V. Calculate runtime from current draw and capacity.`,
    `A 9 V battery may last only a few hours powering an Uno.`,
  ],
  [
    'Voltage Regulators',
    `A regulator outputs a fixed voltage. Linear regulators (7805, AMS1117) are simple but waste the extra voltage as heat; switching <strong>buck</strong> (step-down) and <strong>boost</strong> (step-up) converters are much more efficient.`,
    `Dropping 12 V to 5 V linearly wastes more than half the power as heat.`,
  ],
  [
    'Solar-Powered Arduino',
    `A small solar panel, a TP4056 charger and a Li-ion cell can run a low-power project indefinitely — if you combine them with sleep modes.`,
    `Solar projects succeed by using less power, not by bigger panels.`,
  ],
  [
    'Arduino Nano and Pro Mini',
    `The <strong>Nano</strong> is an Uno in a breadboard-friendly size. The <strong>Pro Mini</strong> is even smaller with no USB chip — program it with a USB-serial adapter, and it can run at 3.3 V/8 MHz for low power.`,
    `Prototype on an Uno, then move to a Nano or Pro Mini for the final build.`,
  ],
  [
    'Arduino Mega',
    `The Mega 2560 has 54 digital pins, 16 analog inputs, 4 hardware serial ports and 256 KB flash — for 3D printers, big LED displays and projects with many sensors.`,
    `Most 3D printer controller boards descend from the Arduino Mega design.`,
  ],
  [
    'Arduino Uno R4',
    `The Uno R4 Minima and R4 WiFi use a 48 MHz 32-bit Renesas chip with more memory, a real DAC and (WiFi version) an ESP32-S3 for wireless plus a 12×8 LED matrix — while keeping the Uno shape.`,
    `R4 keeps old shields working while adding modern speed.`,
  ],
  [
    'Shields',
    `<strong>Shields</strong> are boards that plug on top of an Uno: motor shields, Ethernet shields, LCD keypad shields, relay shields. Check that two shields don't use the same pins.`,
    `Shields turn wiring jobs into plugging in.`,
  ],
  [
    'Soldering Basics',
    `Heat the joint (the pad and the leg together) with the iron for 2–3 seconds, then feed solder into the joint, not onto the iron. A good joint is shiny and cone-shaped. Work in a ventilated area and wash your hands afterwards.`,
    `Heat the parts, not the solder — the solder should flow towards the heat.`,
  ],
  [
    'From Breadboard to Perfboard',
    `Move a working circuit to perfboard or stripboard: plan the layout on paper, solder sockets for modules, and keep power and ground lines short and thick.`,
    `Sockets let you reuse expensive modules in the next project.`,
  ],
  [
    'Designing a PCB',
    `Tools like KiCad (free) and EasyEDA let you draw a schematic and lay out a custom printed circuit board, then order it online cheaply. Use wide traces for power and add mounting holes.`,
    `A custom PCB makes a project look professional and wire-free.`,
  ],
  [
    'Enclosures',
    `Protect projects with a case: a plastic project box, a 3D-printed enclosure designed in Tinkercad or Fusion 360, or laser-cut acrylic. Leave holes for USB, sensors and ventilation.`,
    `A good enclosure turns a project into a product.`,
  ],
  [
    'Project: Weather Station',
    `Combine a BME280 (temperature, humidity, pressure), a BH1750 light sensor and an OLED. Log to an SD card every minute and show min/max values.`,
    `Weather stations teach sensors, displays, timing and logging in one build.`,
  ],
  [
    'Project: Smart Plant Waterer',
    `A capacitive soil sensor triggers a small pump through a MOSFET when the soil is dry, with a minimum time between waterings and a water-level check so the pump never runs dry.`,
    `Good automation includes safety rules, not just the main action.`,
  ],
  [
    'Project: Security System',
    `Use a PIR sensor, a door reed switch, a keypad for the code, a buzzer and an LCD. Add arm/disarm states, an entry delay and a wrong-code lockout.`,
    `Security systems are state machines with sensors.`,
  ],
  [
    'Project: Digital Thermometer with Alarm',
    `A DS18B20 probe, an OLED and a buzzer: display the temperature and beep when it goes above or below limits set with buttons and saved in EEPROM.`,
    `Saving settings in EEPROM makes a project feel finished.`,
  ],
  [
    'Project: Parking Sensor',
    `An HC-SR04 plus a buzzer that beeps faster as an object gets closer, and an RGB LED that changes from green to red.`,
    `Map distance to beep interval — the closer, the faster.`,
    `int gap = map(cm, 5, 100, 50, 800);
tone(8, 1000, 40); delay(gap);`,
  ],
  [
    'Project: Simon Says Game',
    `Four coloured LEDs and buttons: the game shows a growing random sequence and the player repeats it. Store the sequence in an array and add sounds for each colour.`,
    `Simon teaches arrays, randomness, input and game state together.`,
  ],
  [
    'Project: Data Logger',
    `Log any sensor with a timestamp from an RTC to an SD card as CSV, then graph it in a spreadsheet. Add a button to start and stop logging and an LED to show status.`,
    `Data loggers turn a sensor into a scientific instrument.`,
  ],
  [
    'Sharing Your Project',
    `Document your build with a photo, a wiring diagram (Fritzing or a hand sketch), the parts list and your code on GitHub. Share it on Arduino Project Hub, Hackster or Instructables.`,
    `Writing up a project helps others — and helps you remember how it works.`,
  ],
  [
    'Next Steps After Arduino',
    `Once comfortable, explore the ESP32 (Wi-Fi and Bluetooth), Raspberry Pi Pico (MicroPython), PlatformIO (a professional editor), and real-time operating systems. Everything you learned about pins, sensors and code carries over.`,
    `Arduino skills are the foundation of the whole embedded world.`,
  ],
]);
