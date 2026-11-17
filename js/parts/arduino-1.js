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
