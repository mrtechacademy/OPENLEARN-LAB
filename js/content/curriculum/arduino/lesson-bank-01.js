/* ===== ARDUINO — complete course (part 1) ===== */
U('arduino', 'Electronics Basics', [
  [
    'What Is Electricity?',
    `Electricity is the flow of tiny charged particles called <strong>electrons</strong> through a material. Metals like copper let electrons move easily, so we use them for wires. In every Arduino circuit, electricity flows from the power supply, through parts like LEDs and sensors, and back to <strong>GND</strong> (ground).`,
    `Electricity always needs a complete loop — a "circuit" — to flow at all.`,
  ],
  [
    'Voltage',
    `<strong>Voltage (V)</strong> is the electrical "push" that moves electrons, like water pressure in a pipe. An Arduino Uno works at <strong>5 V</strong>; an ESP32 at <strong>3.3 V</strong>; an AA battery gives 1.5 V. Voltage is always measured between two points, usually a pin and GND.`,
    `Voltage is a difference: "5 V" really means "5 V higher than ground".`,
  ],
  [
    'Current',
    `<strong>Current (I)</strong> is how much electricity flows, measured in <strong>amperes (A)</strong> or milliamps (mA). An LED needs about 10–20 mA. Each Arduino Uno pin can safely supply about 20 mA (40 mA absolute maximum) — motors need far more, so they need driver circuits.`,
    `Voltage pushes, current flows — too much current is what burns parts out.`,
  ],
  [
    'Resistance',
    `<strong>Resistance (R)</strong> slows current down, measured in <strong>ohms (Ω)</strong>. Resistors are made to give an exact resistance, such as 220 Ω or 10 kΩ (10,000 Ω). They protect LEDs, set sensor levels and divide voltages.`,
    `A resistor is a deliberate traffic jam that keeps the rest of the circuit safe.`,
  ],
  [
    "Ohm's Law in Practice",
    `Ohm's law links the three: <strong>V = I × R</strong>. Rearranged: I = V / R and R = V / I. Example: 5 V across a 1 kΩ resistor gives I = 5 / 1000 = 0.005 A = 5 mA.`,
    `With Ohm's law, any one value can be worked out from the other two.`,
  ],
  [
    'Power and Watts',
    `<strong>Power (P)</strong> is how fast energy is used: <strong>P = V × I</strong>, measured in watts (W). A 5 V, 0.5 A USB port supplies 2.5 W. Resistors have power ratings too — common ones handle ¼ W.`,
    `If a part gets hot, it is turning electrical power into heat — check P = V × I.`,
  ],
  [
    'AC and DC',
    `<strong>DC (direct current)</strong> flows one way — batteries, USB and Arduino use DC. <strong>AC (alternating current)</strong> switches direction many times a second — wall sockets use AC (220–240 V at 50 Hz in Bangladesh, India and Europe). Never connect an Arduino to mains AC.`,
    `Phone chargers are small converters that turn dangerous AC into safe 5 V DC.`,
  ],
  [
    'Series Circuits',
    `In a <strong>series</strong> circuit, parts are connected one after another in a single path. The same current flows through all of them, and the voltages add up. Resistors in series add: 220 Ω + 330 Ω = 550 Ω.`,
    `Old fairy lights were wired in series — one dead bulb darkened the whole string.`,
  ],
  [
    'Parallel Circuits',
    `In a <strong>parallel</strong> circuit, parts sit side by side on separate branches. Each branch gets the same voltage, and the currents add up. Your home's sockets are wired in parallel so each device gets full voltage.`,
    `Two equal resistors in parallel give half the resistance of one.`,
  ],
  [
    'Short Circuits',
    `A <strong>short circuit</strong> is an accidental low-resistance path, for example a wire directly from 5V to GND. Current rushes through, things get hot, and a USB port or board can be damaged. Always double-check wiring before plugging in.`,
    `Most beginner damage comes from one stray jumper wire — check twice, power once.`,
  ],
  [
    'Ground (GND)',
    `<strong>Ground</strong> is the 0 V reference point that all voltages are measured from. Every part of your circuit must share the same ground — if a sensor has its own power supply, connect its GND to the Arduino's GND.`,
    `"It doesn't work" is very often "the grounds aren't connected".`,
  ],
  [
    'Using a Breadboard',
    `A <strong>breadboard</strong> lets you build circuits without soldering. The long side rails are for power (+) and ground (−). In the middle, each short row of 5 holes is connected together; the centre gap separates the two halves, which is where chips sit.`,
    `Breadboards make mistakes free — change a wire in seconds and try again.`,
  ],
  [
    'Jumper Wires',
    `Jumper wires connect parts on a breadboard. Types: <strong>male–male</strong> (breadboard to breadboard), <strong>male–female</strong> (breadboard to module pins) and <strong>female–female</strong>. A colour habit helps: red for power, black for ground, other colours for signals.`,
    `Colour-coding wires is free and saves hours of debugging.`,
  ],
  [
    'Reading Schematics',
    `A <strong>schematic</strong> is a circuit drawn with symbols: a zigzag or box for a resistor, a triangle with a line and arrows for an LED, parallel lines for a battery, and a downward set of lines for ground. Lines are wires; a dot means wires are joined.`,
    `Schematics show how parts connect, not where they physically sit.`,
  ],
  [
    'Using a Multimeter',
    `A <strong>multimeter</strong> measures voltage (V), current (A) and resistance (Ω), and has a <strong>continuity</strong> beep mode to check if two points are connected. To measure voltage, put the black probe on GND and the red probe on the point you want to test.`,
    `A multimeter turns guessing into knowing — it is the maker's most useful tool.`,
  ],
  [
    'Measuring Voltage Safely',
    `Set the multimeter to DC volts (V⎓) with a range above what you expect (e.g. 20 V). Measure across a part, never break the circuit for voltage. To measure current you must break the circuit and put the meter in series — and move the red lead to the A or mA socket.`,
    `Measuring current in the voltage socket is how many meters blow their fuse.`,
  ],
  [
    'Batteries',
    `Batteries supply DC. Common choices: AA alkaline (1.5 V), 9 V (small capacity), Li-ion 18650 cells (3.7 V, rechargeable) and LiPo packs. Capacity is in <strong>mAh</strong>: a 2000 mAh battery could supply 100 mA for about 20 hours.`,
    `Battery life ≈ capacity (mAh) ÷ current draw (mA).`,
  ],
  [
    'Voltage Dividers',
    `Two resistors in series split a voltage: <strong>Vout = Vin × R2 / (R1 + R2)</strong>. With R1 = 10 kΩ and R2 = 10 kΩ, 5 V becomes 2.5 V. Dividers are used to read sensors and to lower 5 V signals to 3.3 V.`,
    `Many sensors (like light sensors) are simply one half of a voltage divider.`,
  ],
  [
    'Electronics Safety',
    `Arduino projects use safe low voltages, but stay careful: never touch mains electricity, don't short Li-ion batteries (they can catch fire), let soldering irons cool on their stand, and unplug power before changing wiring.`,
    `Low voltage is safe to touch; big batteries and mains are not — respect stored energy.`,
  ],
  [
    'Your Electronics Toolkit',
    `A good starter kit: an Arduino Uno, a breadboard, jumper wires, assorted resistors, LEDs, push buttons, a potentiometer, a buzzer, a few sensors, a servo, a USB cable and a cheap multimeter. Later: a soldering iron, wire strippers and side cutters.`,
    `You can learn most of electronics with parts that fit in a lunchbox.`,
  ],
]);
U('arduino', 'Components', [
  [
    'Resistor Colour Codes',
    `Resistors show their value with coloured bands. For 4 bands: digits, digit, multiplier, tolerance. Colours: black 0, brown 1, red 2, orange 3, yellow 4, green 5, blue 6, violet 7, grey 8, white 9. Red-red-brown = 22 × 10 = <strong>220 Ω</strong>.`,
    `A phrase helps remember the order: "Bad Beer Rots Our Young Guts But Vodka Goes Well".`,
  ],
  [
    'LEDs',
    `An <strong>LED</strong> (light-emitting diode) lights when current flows from its <strong>anode</strong> (long leg, +) to its <strong>cathode</strong> (short leg, flat side, −). It only works one way round, and always needs a series resistor (220–330 Ω on 5 V).`,
    `If an LED doesn't light, try turning it around before anything else.`,
  ],
  [
    'RGB LEDs',
    `An RGB LED has red, green and blue LEDs in one package with 4 legs. A <strong>common cathode</strong> type shares GND; a <strong>common anode</strong> type shares +5V. Mixing brightness with PWM makes any colour — red + green = yellow.`,
    `Every colour on your screen is made the same way: red, green and blue mixed.`,
    `analogWrite(9, 255);  // red full
analogWrite(10, 128); // green half
analogWrite(11, 0);   // blue off  → orange`,
  ],
  [
    'Push Buttons',
    `A momentary push button connects its two sides only while pressed. The common 4-leg button has two pairs of legs that are always connected; pressing joins the pairs. Buttons need a pull-up or pull-down resistor to read reliably.`,
    `Most "broken button" problems are actually a missing pull-up resistor.`,
  ],
  [
    'Switches',
    `Switches stay in position: <strong>slide switches</strong>, <strong>toggle switches</strong> and <strong>DIP switches</strong> (tiny banks used for settings). SPST means one circuit on/off; SPDT switches one input between two outputs.`,
    `A switch remembers; a button forgets as soon as you let go.`,
  ],
  [
    'Potentiometers',
    `A <strong>potentiometer</strong> (pot) is a knob-controlled variable resistor with 3 legs. Connect the outer legs to 5V and GND, and the middle leg (the wiper) to an analog pin: turning the knob gives 0–1023 with <code>analogRead()</code>.`,
    `A volume knob is just a potentiometer reading.`,
  ],
  [
    'Capacitors',
    `A <strong>capacitor</strong> stores and releases electric charge, measured in farads (often µF or nF). They smooth power supplies, filter noise and debounce buttons. <strong>Electrolytic</strong> capacitors have polarity — the stripe marks the negative leg.`,
    `A 100 nF capacitor next to a chip's power pins quietly prevents many random glitches.`,
  ],
  [
    'Diodes',
    `A <strong>diode</strong> lets current flow only one way, from anode to cathode (the striped end). Uses: protecting circuits from reversed batteries, and the <strong>flyback diode</strong> across motors and relays that absorbs voltage spikes.`,
    `A diode is a one-way valve for electricity.`,
  ],
  [
    'Transistors as Switches',
    `A <strong>transistor</strong> lets a small current control a big one. With an NPN transistor (like the 2N2222 or BC547), a small current into the base (through a 1 kΩ resistor) lets a large current flow from collector to emitter — perfect for driving motors or LED strips from an Arduino pin.`,
    `An Arduino pin whispers; a transistor turns the whisper into a shout.`,
  ],
  [
    'MOSFETs',
    `A <strong>MOSFET</strong> is a transistor controlled by voltage rather than current, and can switch large loads with little heat. "Logic-level" MOSFETs such as the IRLZ44N turn fully on at 5 V and can switch amps of current for LED strips, pumps and motors.`,
    `Choose a logic-level MOSFET — a normal one may stay half-on at 5 V and overheat.`,
  ],
  [
    'Relays',
    `A <strong>relay</strong> is an electrically controlled switch: a small coil moves a contact that can switch a separate, bigger circuit. Relay modules include the transistor and diode, so you can connect them straight to an Arduino pin.`,
    `Relays can switch mains appliances — but that wiring is only for trained adults.`,
  ],
  [
    'Buzzers',
    `An <strong>active buzzer</strong> beeps by itself when given power. A <strong>passive buzzer</strong> (or small speaker) needs a changing signal — use <code>tone(pin, frequency)</code> to play notes.`,
    `tone(8, 440) plays the note A — the same pitch orchestras tune to.`,
    `tone(8, 440, 500);   // pin 8, 440 Hz, half a second`,
  ],
  [
    'Light Sensors (LDR)',
    `A <strong>photoresistor</strong> (LDR) has lower resistance in bright light. Put it in a voltage divider with a 10 kΩ resistor and read the middle point with <code>analogRead()</code> — the number rises or falls with light level.`,
    `Street lights that switch on at dusk use this exact idea.`,
  ],
  [
    'Thermistors',
    `A <strong>thermistor</strong> changes resistance with temperature. NTC thermistors have lower resistance when hot. Used in a voltage divider, they give an analog reading that a formula (the Steinhart–Hart or Beta equation) converts to °C.`,
    `Your phone has thermistors that slow it down when it gets too hot.`,
  ],
  [
    'Integrated Circuits',
    `An <strong>integrated circuit (IC)</strong> or chip contains many components in one package. Pins are numbered anticlockwise from the notch or dot. Common ICs for Arduino projects: 74HC595 shift register, L293D motor driver, LM7805 regulator, NE555 timer.`,
    `The Arduino's own brain, the ATmega328P, is an IC with 28 pins.`,
  ],
  [
    'Modules and Breakout Boards',
    `A <strong>module</strong> (or breakout board) puts a sensor or chip on a small board with labelled pins and supporting parts already added. Pins are usually marked VCC, GND and signal names like SDA/SCL or TX/RX — making connections simple.`,
    `Modules let you use advanced chips without designing their circuits yourself.`,
  ],
  [
    'Datasheets',
    `A <strong>datasheet</strong> is the official document for a part: pin diagram, voltage limits, current limits and timing. Look first at the "Absolute Maximum Ratings" table — exceeding those values can destroy the part.`,
    `Engineers read datasheets the way cooks read recipes.`,
  ],
  [
    'Seven-Segment Displays',
    `A 7-segment display shows digits using 7 LED bars (labelled a–g) plus a dot. Like RGB LEDs, they come in common-cathode and common-anode types. Multi-digit displays usually use a driver chip such as the TM1637 to save pins.`,
    `Every digital clock of the 1980s was built from seven little bars.`,
  ],
  [
    'Shift Registers (74HC595)',
    `A <strong>74HC595</strong> turns 3 Arduino pins into 8 outputs. You send 8 bits one at a time with <code>shiftOut()</code>, then "latch" them to the outputs. Several can be chained for 16, 24 or more outputs.`,
    `Shift registers are how a small board controls a huge LED wall.`,
    `digitalWrite(latch, LOW);
shiftOut(data, clock, MSBFIRST, 0b10101010);
digitalWrite(latch, HIGH);`,
  ],
  [
    'Choosing Components',
    `When choosing a part, check: operating voltage (5 V or 3.3 V?), current needed, how it communicates (digital, analog, I2C, SPI), whether an Arduino library exists, and price. Buying popular parts means more tutorials and help.`,
    `The best part is often the most popular one — because everyone has solved its problems.`,
  ],
]);
U('arduino', 'Arduino IDE & First Steps', [
  [
    'Installing the Arduino IDE',
    `Download the free <strong>Arduino IDE</strong> from arduino.cc/en/software (Windows, macOS, Linux). Install it, connect your board with a USB cable, and it will install the drivers. There is also a browser-based Arduino Cloud Editor.`,
    `Your first upload takes 5 minutes; every one after that takes seconds.`,
  ],
  [
    'Choosing Board and Port',
    `Before uploading, pick your board in <strong>Tools → Board</strong> (e.g. Arduino Uno) and the USB connection in <strong>Tools → Port</strong> (COM3 on Windows, /dev/ttyUSB0 or /dev/cu.usbmodem on Mac/Linux). Wrong board or port is the most common upload error.`,
    `If no port appears, try a different USB cable — many cables only charge and carry no data.`,
  ],
  [
    'Verify and Upload',
    `<strong>Verify</strong> (✓) compiles your code and checks for errors. <strong>Upload</strong> (→) compiles and sends it to the board; the TX/RX LEDs flicker, then your sketch starts running. Your sketch stays on the board until you upload a new one.`,
    `Uploading replaces the old program completely — the board runs only one sketch at a time.`,
  ],
  [
    'Understanding Error Messages',
    `Compiler errors appear in orange at the bottom. Read the <strong>first</strong> error — later ones are often caused by it. Common ones: "expected ';' before" (missing semicolon), "was not declared in this scope" (misspelled name or missing variable).`,
    `The error line is often the line after the real mistake.`,
  ],
  [
    'Sketch Structure',
    `Every sketch needs two functions. <code>setup()</code> runs once when the board starts — use it to set pin modes and start Serial. <code>loop()</code> then runs forever, over and over, thousands of times a second.`,
    `setup() is getting dressed; loop() is living the rest of the day.`,
    `void setup() {
  pinMode(13, OUTPUT);
}
void loop() {
  // runs forever
}`,
  ],
  [
    'Comments',
    `Comments are notes for humans that the compiler ignores. <code>//</code> comments the rest of a line; <code>/* … */</code> comments a block. Good comments explain <em>why</em>, not what.`,
    `You will thank yourself for comments when you reopen a project in six months.`,
    `// Turn on the warning LED when it gets too hot
/* This sketch reads a temperature sensor
   and controls a fan. */`,
  ],
  [
    'Libraries',
    `A <strong>library</strong> is ready-made code for a sensor or feature. Install from <strong>Sketch → Include Library → Manage Libraries</strong>, search (e.g. "DHT sensor library"), and click Install. Then add <code>#include &lt;DHT.h&gt;</code> at the top of your sketch.`,
    `Libraries let you use a complex sensor with three lines of code.`,
  ],
  [
    'Example Sketches',
    `The IDE includes dozens of working examples: <strong>File → Examples</strong>. Installed libraries add their own examples too. Opening an example is the fastest way to test new hardware.`,
    `Professional engineers start from examples too — there's no prize for typing it all yourself.`,
  ],
  [
    'The Serial Plotter',
    `<strong>Tools → Serial Plotter</strong> draws live graphs of numbers sent with <code>Serial.println()</code>. Print several values separated by commas or spaces to plot several lines at once.`,
    `Graphs reveal sensor noise and patterns that a column of numbers hides.`,
    `Serial.print(analogRead(A0)); Serial.print(" ");
Serial.println(analogRead(A1));`,
  ],
  [
    'Arduino Board Family',
    `Popular boards: <strong>Uno</strong> (classic beginner board), <strong>Nano</strong> (same chip, tiny), <strong>Mega 2560</strong> (54 digital pins, lots of memory), <strong>Leonardo</strong> (can act as a USB keyboard/mouse), <strong>Uno R4</strong> (faster 32-bit chip, Wi-Fi version available).`,
    `Most code written for the Uno runs unchanged on the Nano and Mega.`,
  ],
  [
    'Clones and Compatible Boards',
    `Arduino is open-source, so many companies make compatible boards. Cheap clones often use a <strong>CH340</strong> USB chip, which may need a driver on older Windows or Mac versions. They work the same in the IDE.`,
    `"Arduino" is both a company and an open design anyone may copy.`,
  ],
  [
    'The ATmega328P Chip',
    `The Uno's brain is the <strong>ATmega328P</strong> microcontroller: 16 MHz, 32 KB flash (for your program), 2 KB SRAM (for variables) and 1 KB EEPROM (permanent storage for small settings).`,
    `2 KB of RAM is tiny — about the size of this lesson's text.`,
  ],
  [
    'Power Options for the Uno',
    `The Uno can be powered by USB (5 V), the barrel jack (7–12 V recommended), or the VIN pin (7–12 V). The on-board regulator makes 5 V and 3.3 V for your circuits. Never feed more than 5 V into the 5V pin.`,
    `USB power is the simplest — and the safest while learning.`,
  ],
  [
    'The Reset Button',
    `Pressing <strong>RESET</strong> restarts your sketch from the beginning of setup(). Opening the Serial Monitor also resets most boards, which is why messages from setup() appear again.`,
    `Reset doesn't erase your program — it just starts it over.`,
  ],
  [
    'Pin Numbers and Names',
    `Digital pins are numbered 0–13; analog inputs are A0–A5 (they can also act as digital pins 14–19). Pins 0 and 1 are used for USB serial communication — avoid them in projects that use the Serial Monitor.`,
    `Using pin 0 or 1 for an LED is a classic reason uploads mysteriously fail.`,
  ],
  [
    'The Built-in LED',
    `Most boards have an LED connected to pin 13, available as <code>LED_BUILTIN</code>. It's perfect for testing code without wiring anything.`,
    `LED_BUILTIN works on every board, even ones where the LED isn't on pin 13.`,
  ],
  [
    'Arduino Cloud and Online Simulators',
    `You can practise without hardware: <strong>Wokwi</strong> (wokwi.com) and <strong>Tinkercad Circuits</strong> simulate Arduino boards, LEDs, sensors and displays in the browser — free.`,
    `A simulator lets you test a risky circuit before risking real parts.`,
  ],
  [
    'Uploading Problems Checklist',
    `If upload fails: check the USB cable carries data, choose the right board and port, close other programs using the port, unplug wires from pins 0/1, press reset just before upload, and reinstall CH340 drivers for clones.`,
    `Nine out of ten upload problems are the cable, the board setting or the port.`,
  ],
  [
    'Organising Your Sketches',
    `Sketches are saved in your <strong>Sketchbook</strong> folder (File → Preferences shows where). Each sketch lives in a folder with the same name. Use clear names like <code>night_light_v2</code> and save a copy before big changes.`,
    `Version numbers in file names are a simple, powerful habit.`,
  ],
  [
    'How Code Becomes Machine Code',
    `When you upload, the IDE uses the <strong>avr-gcc</strong> compiler to translate your C++ into machine code, then a tool called <strong>avrdude</strong> sends it over USB to a small program on the chip called the <strong>bootloader</strong>, which writes it into flash memory.`,
    `The bootloader is why an Arduino needs no special programmer hardware.`,
  ],
]);
U('arduino', 'C++ for Arduino', [
  [
    'Variables',
    `A <strong>variable</strong> is a named box that stores a value. You declare its type and name: <code>int count = 0;</code>. Variables declared outside functions are <strong>global</strong> (used everywhere); inside a function they are <strong>local</strong> (used only there).`,
    `Good variable names make code read like a sentence.`,
    `int ledPin = 13;
int brightness = 128;`,
  ],
  [
    'Data Types',
    `Common types: <code>int</code> (whole numbers, −32,768 to 32,767 on Uno), <code>long</code> (bigger whole numbers), <code>float</code> (decimals), <code>bool</code> (true/false), <code>char</code> (one character), <code>byte</code> (0–255) and <code>unsigned long</code> (used for millis()).`,
    `Choosing int when you needed long is how counters mysteriously go negative.`,
  ],
  [
    'Constants',
    `Use <code>const</code> for values that never change, such as pin numbers: <code>const int LED = 13;</code>. The compiler stops you from changing them by accident. <code>#define LED 13</code> also works but has no type.`,
    `Constants turn magic numbers into readable names.`,
  ],
  [
    'Arithmetic',
    `Operators: <code>+ - * /</code> and <code>%</code> (remainder). Integer division drops decimals: <code>7 / 2</code> is 3. Use floats for decimals: <code>7.0 / 2</code> is 3.5. Shortcuts: <code>x++</code>, <code>x += 5</code>.`,
    `If your maths gives 0 instead of 0.5, you divided two integers.`,
    `int a = 7 / 2;      // 3
float b = 7.0 / 2;  // 3.5
int r = 7 % 2;      // 1`,
  ],
  [
    'Comparison and Logic',
    `Comparisons: <code>==</code> equal, <code>!=</code> not equal, <code>&lt; &gt; &lt;= &gt;=</code>. Combine with <code>&amp;&amp;</code> (and), <code>||</code> (or), <code>!</code> (not). Beware: <code>=</code> assigns, <code>==</code> compares.`,
    `if (x = 5) is a famous bug: it sets x to 5 and is always true.`,
  ],
  [
    'If and Else',
    `<code>if</code> runs code only when a condition is true; <code>else</code> runs otherwise; <code>else if</code> checks more conditions in order.`,
    `Every smart behaviour starts with one if statement.`,
    `if (temp > 30) {
  fanOn();
} else if (temp > 25) {
  fanSlow();
} else {
  fanOff();
}`,
  ],
  [
    'Switch Case',
    `<code>switch</code> picks one of many paths by value — cleaner than many else-ifs. Each <code>case</code> ends with <code>break</code>.`,
    `switch is ideal for menus and modes.`,
    `switch (mode) {
  case 0: allOff(); break;
  case 1: blink(); break;
  default: rainbow();
}`,
  ],
  [
    'For Loops',
    `A <code>for</code> loop repeats a set number of times: start; condition; step. It's perfect for counting, fading and stepping through arrays.`,
    `for loops turn 100 lines of repeated code into 3.`,
    `for (int i = 0; i < 10; i++) {
  Serial.println(i);   // prints 0 to 9
}`,
  ],
  [
    'While Loops',
    `A <code>while</code> loop repeats as long as its condition is true. <code>do…while</code> always runs at least once. Be careful: a while loop that never ends freezes everything else.`,
    `while (!buttonPressed) {} waits — but nothing else can happen meanwhile.`,
    `while (digitalRead(2) == HIGH) {
  // wait until the button is pressed
}`,
  ],
  [
    'Functions',
    `A <strong>function</strong> is a named block of code you can reuse. It can take inputs (parameters) and return a value. <code>void</code> means it returns nothing.`,
    `If you copy-paste code twice, it probably wants to be a function.`,
    `int doubleIt(int x) {
  return x * 2;
}
void blinkTimes(int n) {
  for (int i = 0; i < n; i++) { /* … */ }
}`,
  ],
  [
    'Arrays',
    `An <strong>array</strong> stores a list of values of one type. Indexes start at 0. Arrays are great for groups of pins or a melody of notes.`,
    `An array of pins plus a for loop controls ten LEDs in three lines.`,
    `int leds[] = {3, 5, 6, 9};
for (int i = 0; i < 4; i++) {
  pinMode(leds[i], OUTPUT);
}`,
  ],
  [
    'Strings and Characters',
    `Text can be stored as a <code>char</code> array (<code>char name[] = "Ada";</code>) or the <code>String</code> class (<code>String msg = "Hi";</code>), which is easier but uses more memory. On boards with little RAM, prefer char arrays and the <code>F()</code> macro.`,
    `Serial.println(F("text")) keeps fixed text in flash and saves precious RAM.`,
  ],
  [
    'Scope',
    `<strong>Scope</strong> is where a variable can be used. Local variables vanish when their function ends. A <code>static</code> local variable keeps its value between calls — handy for counters inside loop().`,
    `static gives a local variable a memory without making it global.`,
    `void loop() {
  static int count = 0;
  count++;   // keeps counting up
}`,
  ],
  [
    'Bits and Bytes',
    `A byte has 8 bits. Write binary with <code>0b</code>: <code>0b00001111</code> = 15, hex with <code>0x</code>: <code>0xFF</code> = 255. Bitwise operators: <code>&amp; | ^ ~ &lt;&lt; &gt;&gt;</code> — used to control individual bits in registers.`,
    `1 << 3 means "a 1 shifted three places left" = 8.`,
  ],
  [
    'map() and constrain()',
    `<code>map(value, fromLow, fromHigh, toLow, toHigh)</code> rescales numbers — e.g. a 0–1023 reading to 0–255 brightness. <code>constrain(x, a, b)</code> keeps x between a and b.`,
    `map() is the translator between sensors and outputs.`,
    `int b = map(analogRead(A0), 0, 1023, 0, 255);
b = constrain(b, 10, 250);`,
  ],
  [
    'random()',
    `<code>random(min, max)</code> gives a random whole number from min up to max−1. Call <code>randomSeed(analogRead(A0))</code> in setup() using an unconnected pin, so you get different numbers each time the board starts.`,
    `Without randomSeed, "random" numbers repeat in the same order every reset.`,
    `randomSeed(analogRead(A5));
int dice = random(1, 7);   // 1 to 6`,
  ],
  [
    'Math Functions',
    `Useful built-ins: <code>abs()</code>, <code>min()</code>, <code>max()</code>, <code>pow(base, exp)</code>, <code>sqrt()</code>, and trig functions <code>sin()</code>, <code>cos()</code> (in radians). They are handy for smoothing, distance and animations.`,
    `sin() makes smooth "breathing" LED effects.`,
  ],
  [
    'Structs',
    `A <code>struct</code> groups related values under one name — like a small record. It keeps code tidy when each item has several properties.`,
    `Structs are the first step towards organising bigger programs.`,
    `struct Reading { float temp; float humidity; };
Reading r = {24.5, 60.0};
Serial.println(r.temp);`,
  ],
  [
    'Classes and Objects',
    `Libraries use <strong>classes</strong>: a blueprint that bundles data and functions. You create an object and call its methods with a dot: <code>Servo s; s.attach(9); s.write(90);</code>.`,
    `Every library object (Servo, LiquidCrystal, DHT) is an instance of a class.`,
  ],
  [
    'Writing Clean Code',
    `Habits of good Arduino code: name pins with constants, keep loop() short by calling well-named functions, avoid long delay() calls, format with <strong>Tools → Auto Format</strong> (Ctrl+T), and test one part at a time.`,
    `Clean code is code a friend can understand without asking you.`,
  ],
]);
/* ===== ARDUINO — complete course (part 2) ===== */
U('arduino', 'Digital Input & Output', [
  [
    'pinMode()',
    `<code>pinMode(pin, mode)</code> sets a pin as <code>OUTPUT</code> (to drive LEDs, buzzers), <code>INPUT</code> (to read), or <code>INPUT_PULLUP</code> (input with a built-in pull-up resistor). Call it in setup().`,
    `Pins start as inputs — forgetting pinMode makes LEDs glow dimly.`,
    `pinMode(13, OUTPUT);
pinMode(2, INPUT_PULLUP);`,
  ],
  [
    'digitalWrite()',
    `<code>digitalWrite(pin, HIGH)</code> sets an output to 5 V; <code>LOW</code> sets it to 0 V. That's all an LED needs to turn on and off.`,
    `HIGH and LOW are just names for 1 and 0.`,
    `digitalWrite(13, HIGH);   // on
digitalWrite(13, LOW);    // off`,
  ],
  [
    'digitalRead()',
    `<code>digitalRead(pin)</code> returns HIGH or LOW depending on the voltage at an input pin. Above about 3 V reads HIGH on a 5 V board; below about 1.5 V reads LOW.`,
    `A digital input only ever answers yes or no.`,
    `int state = digitalRead(2);
if (state == LOW) Serial.println("Pressed");`,
  ],
  [
    'Pull-up vs Pull-down',
    `A <strong>pull-up</strong> resistor holds an input HIGH until a button connects it to GND (pressed = LOW). A <strong>pull-down</strong> holds it LOW until the button connects it to 5V (pressed = HIGH). <code>INPUT_PULLUP</code> uses an internal ~20–50 kΩ pull-up — no extra parts.`,
    `With INPUT_PULLUP, "pressed" means LOW — the logic is upside down but the wiring is simpler.`,
  ],
  [
    'Debouncing Buttons',
    `A button's metal contacts bounce for a few milliseconds, so one press can read as several. <strong>Debouncing</strong> ignores changes that happen too quickly — check that the new state lasts, e.g. 50 ms.`,
    `Without debouncing, one press can count as five.`,
    `if (reading != lastReading) lastChange = millis();
if (millis() - lastChange > 50) stable = reading;
lastReading = reading;`,
  ],
  [
    'Detecting a Press (Edge Detection)',
    `To act once per press, compare the current state with the previous one: a change from HIGH to LOW is a new press (with INPUT_PULLUP).`,
    `Detect changes, not states, to count events.`,
    `int now = digitalRead(2);
if (last == HIGH && now == LOW) presses++;
last = now;`,
  ],
  [
    'Toggle with a Button',
    `A toggle flips a value each press: on, off, on… Combine edge detection with <code>ledOn = !ledOn;</code>.`,
    `One button and one boolean make a light switch.`,
    `if (last == HIGH && now == LOW) {
  ledOn = !ledOn;
  digitalWrite(13, ledOn);
}`,
  ],
  [
    'Traffic Light Project',
    `Wire red, yellow and green LEDs (each with a 220 Ω resistor) to pins 10, 11, 12. Program the sequence: green 5 s → yellow 2 s → red 5 s → repeat. Then add a pedestrian button.`,
    `Traffic lights are state machines — the same idea runs lifts, games and robots.`,
    `digitalWrite(12, HIGH); delay(5000); digitalWrite(12, LOW);
digitalWrite(11, HIGH); delay(2000); digitalWrite(11, LOW);
digitalWrite(10, HIGH); delay(5000); digitalWrite(10, LOW);`,
  ],
  [
    'LED Chaser',
    `Light LEDs one after another for a "Knight Rider" effect, using an array of pins and a for loop forward then backward.`,
    `Animation is just changing state over time.`,
    `int pins[] = {2,3,4,5,6,7};
for (int i = 0; i < 6; i++) {
  digitalWrite(pins[i], HIGH); delay(80);
  digitalWrite(pins[i], LOW);
}`,
  ],
  [
    'Reaction Timer Game',
    `Light an LED after a random delay, then measure how fast the player presses a button with <code>millis()</code>. Print the time in milliseconds. Detect cheaters who press too early.`,
    `Average human reaction time to light is about 250 milliseconds.`,
    `delay(random(2000, 5000));
digitalWrite(13, HIGH);
unsigned long t = millis();
while (digitalRead(2) == HIGH) {}
Serial.println(millis() - t);`,
  ],
  [
    'Reading Many Buttons',
    `For several buttons, use an array of pins and loop through them. For many buttons on few pins, use a <strong>keypad matrix</strong> or a resistor ladder on one analog pin.`,
    `A 4×4 keypad has 16 buttons but needs only 8 pins.`,
  ],
  [
    'Keypad Matrix',
    `A 4×4 membrane keypad connects rows and columns. The <strong>Keypad</strong> library scans them and returns the pressed character — great for passwords and calculators.`,
    `Scanning rows and columns is the same trick computer keyboards use.`,
    `char key = keypad.getKey();
if (key) Serial.println(key);`,
  ],
  [
    'Logic Levels',
    `A 5 V Arduino outputs 5 V HIGH; 3.3 V boards output 3.3 V. Sending 5 V into a 3.3 V device can damage it — use a <strong>level shifter</strong> or voltage divider. A 3.3 V signal is usually read correctly as HIGH by a 5 V Arduino.`,
    `Check every module's voltage before wiring — it's the most expensive mistake to skip.`,
  ],
  [
    'Sinking and Sourcing Current',
    `A pin <strong>sources</strong> current when it outputs HIGH to a load connected to GND, and <strong>sinks</strong> current when it outputs LOW with the load connected to 5V. Either way, keep each pin under about 20 mA and the whole chip under about 200 mA.`,
    `An LED can be wired either way — just flip the logic in code.`,
  ],
  [
    'Driving Bigger Loads',
    `Pins can't power motors, LED strips or pumps directly. Use a transistor, MOSFET, relay module or motor driver between the pin and the load, with a separate power supply and shared GND.`,
    `The Arduino should give orders, never carry the heavy load itself.`,
  ],
  [
    'Port Manipulation',
    `Advanced: you can read and write 8 pins at once through registers like <code>PORTD</code> and <code>PIND</code> on AVR boards — much faster than digitalWrite, but less portable and harder to read.`,
    `digitalWrite takes about 4 microseconds; writing a port register takes about 0.06.`,
    `PORTD |= (1 << 5);   // pin 5 HIGH
PORTD &= ~(1 << 5);  // pin 5 LOW`,
  ],
  [
    'Tilt and Reed Switches',
    `A <strong>tilt switch</strong> closes when tipped; a <strong>reed switch</strong> closes near a magnet (used in door alarms). Both are read exactly like buttons with INPUT_PULLUP.`,
    `A magnet on a door and a reed switch on the frame make a simple burglar alarm.`,
  ],
  [
    'Digital Input Project: Door Alarm',
    `Combine a reed switch (door sensor), a buzzer and an LED: when the door opens, sound the alarm until a hidden button is pressed. Add a 10-second exit delay for a realistic system.`,
    `Real alarm systems are mostly digital inputs and timers.`,
  ],
]);
U('arduino', 'Analog & PWM', [
  [
    'analogRead() in Depth',
    `<code>analogRead(A0)</code> converts 0–5 V into a number 0–1023 using the board's 10-bit <strong>ADC</strong> (analog-to-digital converter). Each step is about 4.9 mV. A reading takes about 100 microseconds.`,
    `10 bits means 2¹⁰ = 1024 possible values.`,
    `int raw = analogRead(A0);
float v = raw * (5.0 / 1023.0);`,
  ],
  [
    'Analog Reference (AREF)',
    `<code>analogReference()</code> changes the top of the ADC range. <code>INTERNAL</code> uses a built-in 1.1 V reference on the Uno, giving finer steps for small signals like the LM35's 10 mV/°C output.`,
    `A smaller range means more precision for small voltages.`,
  ],
  [
    'Smoothing Noisy Readings',
    `Analog readings jitter. Average several samples, or use a running average or an <strong>exponential filter</strong> (new = old × 0.9 + reading × 0.1) to smooth the value.`,
    `Smoothing trades speed for calm — tune the factor to taste.`,
    `float smooth = 0;
void loop() {
  smooth = smooth * 0.9 + analogRead(A0) * 0.1;
}`,
  ],
  [
    'Calibration',
    `Sensors vary. <strong>Calibrate</strong> by recording the lowest and highest readings during the first few seconds, then <code>map()</code> live readings into that range.`,
    `Calibration makes a cheap sensor behave like a good one.`,
    `int v = analogRead(A0);
if (v < lo) lo = v;
if (v > hi) hi = v;
int level = map(v, lo, hi, 0, 100);`,
  ],
  [
    'What Is PWM?',
    `<strong>Pulse-Width Modulation</strong> switches a pin on and off very fast. The percentage of time it's on is the <strong>duty cycle</strong>. A 50% duty cycle averages to about 2.5 V — enough to dim an LED or slow a motor.`,
    `PWM fakes "in-between" voltages with pure on/off switching.`,
  ],
  [
    'analogWrite()',
    `<code>analogWrite(pin, value)</code> outputs PWM with value 0 (always off) to 255 (always on). On the Uno it works on pins 3, 5, 6, 9, 10 and 11 (marked ~).`,
    `analogWrite has nothing to do with analog pins — it's PWM on digital pins.`,
    `analogWrite(9, 64);   // 25% brightness`,
  ],
  [
    'Breathing LED',
    `Use <code>sin()</code> with time to make an LED fade in and out smoothly, like a sleeping laptop's light.`,
    `Human eyes see brightness non-linearly — curves look smoother than straight fades.`,
    `float t = millis() / 1000.0;
int b = (sin(t * 2) + 1) * 127;
analogWrite(9, b);`,
  ],
  [
    'PWM Frequency',
    `Uno PWM runs at about 490 Hz (pins 5 and 6 at about 980 Hz). That's fine for LEDs; motors can whine at those frequencies. Advanced users change timer settings for higher frequencies.`,
    `Changing timer 0's settings also breaks millis() and delay() — be careful.`,
  ],
  [
    'Gamma Correction',
    `Our eyes notice changes in dim light more than in bright light, so a linear fade looks uneven. <strong>Gamma correction</strong> squares (or raises to 2.2) the brightness value for a natural-looking fade.`,
    `The difference between 0 and 10 looks bigger than between 245 and 255.`,
    `int out = pow(level / 255.0, 2.2) * 255;`,
  ],
  [
    'Dimmer with a Potentiometer',
    `Read a pot on A0, map 0–1023 to 0–255, and analogWrite it to an LED: a simple dimmer.`,
    `Two lines connect a knob to a light.`,
    `int b = analogRead(A0) / 4;
analogWrite(9, b);`,
  ],
  [
    'Mood Lamp',
    `Combine an RGB LED with three pots — one each for red, green and blue — or cycle through colours automatically with sine waves offset by 120°.`,
    `Three numbers can describe 16.7 million colours.`,
  ],
  [
    'Analog Joystick',
    `A thumb joystick module has two pots (X and Y) and a push button. Read X and Y on two analog pins: about 512 is the centre.`,
    `Game controllers' sticks are exactly this — two potentiometers.`,
    `int x = analogRead(A0);  // 0 … 1023
int y = analogRead(A1);
bool pressed = digitalRead(2) == LOW;`,
  ],
  [
    'Analog Thresholds and Hysteresis',
    `When switching on a threshold (e.g. fan on above 30 °C), use two thresholds — on at 30, off at 28 — so the output doesn't flicker when the value hovers at the edge. This is <strong>hysteresis</strong>.`,
    `Home thermostats use hysteresis so the heater doesn't click on and off every second.`,
    `if (t > 30) fan = true;
if (t < 28) fan = false;`,
  ],
  [
    'Measuring Battery Voltage',
    `To read a battery above 5 V, use a voltage divider so the pin never sees more than 5 V. Then multiply the reading back up in code.`,
    `Never put more than 5 V on an Uno's analog pin.`,
    `// 10k + 10k divider halves the voltage
float vbat = analogRead(A0) * 5.0 / 1023.0 * 2;`,
  ],
  [
    'Resistor Ladder Buttons',
    `Several buttons can share one analog pin: each connects a different resistor, producing a different voltage. Read the value and decide which button is pressed.`,
    `LCD keypad shields read five buttons with a single analog pin.`,
  ],
  [
    'Digital-to-Analog (DAC)',
    `The Uno has no true DAC — PWM plus a resistor-capacitor (RC) filter makes a smooth voltage. Boards like the Arduino Due, R4 and ESP32 have real DAC pins for audio and signals.`,
    `An RC filter turns PWM's fast pulses into a steady average.`,
  ],
  [
    'Making Sounds with PWM',
    `<code>tone(pin, frequency, duration)</code> plays square-wave notes on a passive buzzer. Store a melody as arrays of notes and durations to play songs.`,
    `Middle C is 262 Hz; each octave doubles the frequency.`,
    `int melody[] = {262, 294, 330, 349, 392};
for (int n : melody) { tone(8, n, 200); delay(250); }`,
  ],
  [
    'Analog Project: Light Meter',
    `Use an LDR on A0 and a row of 5 LEDs as a bar graph: more light lights more LEDs. Add the Serial Plotter to watch the light level change.`,
    `Bar graphs make sensor values understandable at a glance.`,
  ],
]);
U('arduino', 'Sensors', [
  [
    'How Sensors Work',
    `A sensor turns something physical — light, heat, distance, motion — into an electrical signal. Outputs are <strong>analog</strong> (a changing voltage), <strong>digital</strong> (on/off), or <strong>data</strong> sent over I2C, SPI or one-wire protocols.`,
    `Every sensor answers one question about the world, in volts or in data.`,
  ],
  [
    'DHT11 and DHT22',
    `These sensors measure temperature and humidity and send data on one pin. DHT22 is more accurate (±0.5 °C) than DHT11 (±2 °C). Read at most every 2 seconds. Use the "DHT sensor library" by Adafruit.`,
    `Humidity affects comfort as much as temperature does.`,
    `#include <DHT.h>
DHT dht(2, DHT22);
void setup(){ dht.begin(); }
float t = dht.readTemperature();
float h = dht.readHumidity();`,
  ],
  [
    'DS18B20 Waterproof Temperature',
    `The DS18B20 uses the <strong>OneWire</strong> protocol and is often sold in a waterproof probe — ideal for liquids and soil. It needs a 4.7 kΩ pull-up on the data line. Several can share one pin.`,
    `Each DS18B20 has a unique 64-bit address, so dozens can share a single wire.`,
    `sensors.requestTemperatures();
float c = sensors.getTempCByIndex(0);`,
  ],
  [
    'PIR Motion Sensor',
    `A <strong>PIR</strong> (passive infrared) sensor detects the heat of moving people and animals. Its output goes HIGH when motion is detected. Two small pots set sensitivity and how long it stays on.`,
    `PIR sensors detect changes in infrared heat — a perfectly still person is invisible to them.`,
    `if (digitalRead(7) == HIGH) Serial.println("Motion!");`,
  ],
  [
    'HC-SR04 in Depth',
    `The ultrasonic sensor sends a 40 kHz chirp and times the echo. Distance (cm) = time (µs) × 0.0343 / 2. Range is about 2–400 cm; soft or angled surfaces may not reflect well.`,
    `Sound travels about 343 metres per second in air at 20 °C.`,
  ],
  [
    'Infrared Obstacle Sensor',
    `An IR obstacle module shines invisible infrared light and detects reflections, giving a digital LOW when something is close (adjustable with a pot). Used in line-following and obstacle-avoiding robots.`,
    `Black surfaces absorb infrared — that's how line-follower robots see the line.`,
  ],
  [
    'IR Remote Control',
    `An IR receiver (like the VS1838B) decodes TV remote signals. With the IRremote library, each button gives a unique code you can use to control your project.`,
    `An old TV remote becomes a free wireless controller.`,
    `if (IrReceiver.decode()) {
  Serial.println(IrReceiver.decodedIRData.command);
  IrReceiver.resume();
}`,
  ],
  [
    'Soil Moisture Sensor',
    `A soil moisture probe gives an analog value that changes with water content. Capacitive probes last much longer than resistive ones, which corrode. Calibrate by reading dry and wet soil.`,
    `Automatic plant watering starts with one moisture reading.`,
  ],
  [
    'Water Level and Rain Sensors',
    `Water-level strips and rain boards give a higher analog reading as more of their surface gets wet. They are simple, but power them only while reading to slow corrosion.`,
    `Switching a sensor on only when needed can make it last years longer.`,
  ],
  [
    'Gas Sensors (MQ series)',
    `MQ sensors detect gases: MQ-2 (smoke, LPG), MQ-7 (carbon monoxide), MQ-135 (air quality). They heat up internally and need a warm-up time; their analog output rises with gas concentration. They show trends, not exact lab values.`,
    `MQ sensors are for learning and alerts — real safety alarms need certified detectors.`,
  ],
  [
    'Sound Sensor',
    `A microphone module gives an analog signal and often a digital output that triggers above a set loudness. Use it for clap switches and noise meters.`,
    `A clap switch is a sound sensor plus a toggle.`,
  ],
  [
    'Accelerometers and Gyroscopes (MPU6050)',
    `The <strong>MPU6050</strong> combines a 3-axis accelerometer (tilt, shake) and a 3-axis gyroscope (rotation) over I2C. It powers balancing robots, gesture controls and step counters.`,
    `Your phone knows which way is up thanks to the same kind of sensor.`,
  ],
  [
    'Compass (Magnetometer)',
    `A magnetometer such as the QMC5883L measures Earth's magnetic field to find heading. Keep it away from motors and speakers, and calibrate by rotating it in all directions.`,
    `Magnetometers detect the same field a compass needle follows.`,
  ],
  [
    'Barometric Pressure (BMP280 / BME280)',
    `The BMP280 measures air pressure and temperature; the BME280 adds humidity. Pressure changes with weather and altitude — about 12 Pa per metre near sea level.`,
    `A pressure sensor can tell which floor of a building you're on.`,
  ],
  [
    'Light Intensity (BH1750)',
    `The BH1750 measures light in <strong>lux</strong> over I2C — far more accurate than an LDR. Indoor light is roughly 100–500 lux; daylight can exceed 10,000 lux.`,
    `Lux readings let you compare light between places precisely.`,
  ],
  [
    'Colour Sensor (TCS3200 / TCS34725)',
    `Colour sensors measure red, green and blue light reflected from an object. Use them to sort sweets by colour or detect coloured markers.`,
    `Colour sorting machines in factories use the same principle at high speed.`,
  ],
  [
    'Flex and Force Sensors',
    `A flex sensor's resistance rises as it bends; a force-sensitive resistor (FSR) drops as it's pressed. Read either with a voltage divider — great for data gloves and pressure pads.`,
    `A data glove is five flex sensors and a little maths.`,
  ],
  [
    'Hall Effect Sensors',
    `A Hall sensor detects magnetic fields. Digital types (like the A3144) switch near a magnet — used to count wheel rotations for speedometers.`,
    `Bicycle computers count magnet passes to measure speed.`,
  ],
  [
    'Heart Rate Sensors',
    `Pulse sensors shine light into your fingertip and detect tiny changes as blood pumps. The MAX30102 also estimates blood oxygen. These are for learning, not medical use.`,
    `Your heartbeat is visible as a rhythm of light.`,
  ],
  [
    'GPS Modules',
    `GPS modules like the NEO-6M send position data as text "NMEA sentences" over serial. The TinyGPS++ library extracts latitude, longitude, speed and time. They need a clear view of the sky.`,
    `A GPS module receives time signals from satellites about 20,000 km above Earth.`,
    `while (gpsSerial.available()) gps.encode(gpsSerial.read());
if (gps.location.isUpdated()) Serial.println(gps.location.lat(), 6);`,
  ],
  [
    'RFID Readers (RC522)',
    `The RC522 reads 13.56 MHz RFID cards and key fobs over SPI. Each card has a unique ID (UID) you can check to build door locks and attendance systems.`,
    `The same technology is in contactless bus cards and library books.`,
  ],
  [
    'Choosing and Combining Sensors',
    `Pick sensors by what you measure, accuracy needed, interface and voltage. When combining many, prefer I2C (many devices on 2 wires) and check that each I2C device has a different address.`,
    `A weather station is just five sensors sharing two wires.`,
  ],
]);
U('arduino', 'Motors & Actuators', [
  [
    'Types of Motors',
    `<strong>DC motors</strong> spin continuously; <strong>servos</strong> move to a set angle; <strong>stepper motors</strong> move in precise steps. All need more current than an Arduino pin can give — use drivers and a separate power supply.`,
    `Never power a motor from an Arduino pin — use a driver.`,
  ],
  [
    'DC Motors and Transistors',
    `Drive a small DC motor with an NPN transistor or logic-level MOSFET, a flyback diode across the motor, and PWM on the gate/base to control speed.`,
    `The flyback diode protects your circuit from the voltage spike when a motor stops.`,
    `analogWrite(5, 180);   // ~70% speed`,
  ],
  [
    'H-Bridges and the L298N',
    `An <strong>H-bridge</strong> can reverse a motor's direction. The L298N module drives two DC motors: IN1/IN2 set direction, ENA (PWM) sets speed. It wastes about 2 V as heat; newer drivers like the TB6612FNG are more efficient.`,
    `Switching which side gets + and − is all it takes to reverse a motor.`,
    `digitalWrite(IN1, HIGH); digitalWrite(IN2, LOW);  // forward
analogWrite(ENA, 200);`,
  ],
  [
    'Servo Motors in Depth',
    `A hobby servo has three wires: brown/black (GND), red (power, usually 5 V) and orange/yellow (signal). The Servo library sends pulses of about 1–2 ms every 20 ms; the servo moves to the matching angle (0–180°).`,
    `A servo is a motor, gearbox and position sensor in one box.`,
  ],
  [
    'Continuous Rotation Servos',
    `A continuous rotation servo spins instead of holding an angle: <code>write(90)</code> stops it, lower values spin one way, higher the other. Handy for small robot wheels.`,
    `It looks like a servo but behaves like a geared DC motor.`,
  ],
  [
    'Stepper Motors',
    `Steppers move in exact steps — the common 28BYJ-48 takes about 2048 steps per revolution. Use a ULN2003 driver board and the Stepper library. Larger NEMA 17 steppers (in 3D printers) need drivers like the A4988.`,
    `3D printers and CNC machines rely on steppers for precise positions.`,
    `#include <Stepper.h>
Stepper st(2048, 8, 10, 9, 11);
st.setSpeed(10);
st.step(512);   // a quarter turn`,
  ],
  [
    'A4988 and DRV8825 Drivers',
    `These drivers control NEMA 17 steppers with just two pins: STEP (one pulse = one step) and DIR. A small pot sets the current limit; microstepping pins give smoother motion.`,
    `Set the current limit correctly or the motor will overheat or skip steps.`,
  ],
  [
    'Relays for Switching',
    `A relay module lets an Arduino switch lamps, pumps or fans on a separate circuit. Most modules are "active LOW" (LOW = relay on). Mains wiring must only be done by qualified adults.`,
    `Learn with low-voltage loads like 12 V pumps before anything else.`,
  ],
  [
    'Solenoids',
    `A solenoid is an electromagnet that pushes or pulls a metal plunger — used in door locks and valves. Drive it with a MOSFET and a flyback diode, like a motor.`,
    `Electric door locks are often just a solenoid and a spring.`,
  ],
  [
    'Water Pumps',
    `Small 3–6 V submersible pumps move water for plant watering projects. Control them with a MOSFET or relay; never let them run dry for long.`,
    `Moisture sensor + pump + Arduino = a garden that waters itself.`,
  ],
  [
    'Vibration Motors',
    `Tiny coin vibration motors (like in phones) give haptic feedback. Drive them with a transistor and PWM for different strengths.`,
    `A buzz you can feel is often better than a beep you can hear.`,
  ],
  [
    'Motor Power Supplies',
    `Motors need their own supply: AA packs, Li-ion cells or a bench supply. Connect the motor supply's GND to the Arduino's GND. Add a large capacitor (100–470 µF) near the motor driver to absorb surges.`,
    `Shared ground, separate power: the golden rule of motor projects.`,
  ],
  [
    'Building a Robot Car',
    `A basic robot car: 2 DC gear motors with wheels, a caster wheel, an L298N or TB6612 driver, a battery pack and an Arduino. Write functions forward(), back(), left(), right() and stop().`,
    `Turning is just running the two wheels at different speeds.`,
  ],
  [
    'Line-Following Robot',
    `Mount two or three IR sensors under the car. If the left sensor sees the line, turn left; if the right one does, turn right; if centred, go straight.`,
    `Simple rules, repeated fast, look like intelligent behaviour.`,
  ],
  [
    'Obstacle-Avoiding Robot',
    `Put an HC-SR04 on a servo at the front. Drive forward; if something is closer than 20 cm, stop, look left and right, and turn towards the side with more space.`,
    `Robots don't need to understand the world — just measure and react.`,
  ],
  [
    'PID Control Basics',
    `<strong>PID</strong> (proportional, integral, derivative) control adjusts an output to reach a target smoothly — used in line followers, balancing robots and temperature controllers. P reacts to the error now, I to past errors, D to how fast the error changes.`,
    `Cruise control in cars is a PID controller.`,
    `error = target - reading;
integral += error;
output = Kp*error + Ki*integral + Kd*(error - lastError);
lastError = error;`,
  ],
  [
    'Robot Arms',
    `A simple robot arm uses 4–6 servos: base, shoulder, elbow, wrist and gripper. Control each with a potentiometer, or record and replay movements stored in arrays.`,
    `Factory robot arms follow recorded positions in exactly this way.`,
  ],
  [
    'Linear Actuators',
    `Linear actuators push and pull in a straight line using a motor and screw. Control direction with an H-bridge; many have built-in limit switches to stop at each end.`,
    `Adjustable desks and hospital beds move with linear actuators.`,
  ],
  [
    'Fans and Cooling Projects',
    `Use a temperature sensor plus a MOSFET-driven fan for an automatic cooler. PWM controls speed; 4-wire PC fans have a separate PWM control pin and a speed (tachometer) output.`,
    `Your computer adjusts its fan speed with the same loop: read temperature, set PWM.`,
  ],
  [
    'Motor Safety and Troubleshooting',
    `If a motor jerks, resets the Arduino or doesn't move: check the separate supply, shared GND, driver wiring, current rating and add capacitors. Keep fingers away from gears and propellers when testing.`,
    `Random Arduino resets usually mean the motor is starving the board of power.`,
  ],
]);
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
