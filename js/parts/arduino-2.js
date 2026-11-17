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
