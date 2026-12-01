/* Complete example sketches for the Arduino Maker Course.
   Target board: classic Arduino UNO R3. External LEDs use series resistors.
   Sensor and module pinouts must match the actual component being connected. */
const ARDUINO_PROJECT_SKETCHES = {
  bare: `void setup() {
  // Configure the project once after power-up or reset.
}

void loop() {
  // Perform the project's repeated work here.
}`,

  blink: `void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);
  delay(1000);
}`,

  serialHello: `void setup() {
  Serial.begin(9600);
  Serial.println("Maker Course - startup test v1");
}

void loop() {
  // Press Reset to see the startup message again.
}`,

  buttonPullup: `// Connect a button between D2 and GND.
const byte BUTTON_PIN = 2;
bool previousPressed = false;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  const bool pressed = digitalRead(BUTTON_PIN) == LOW;
  digitalWrite(LED_BUILTIN, pressed ? HIGH : LOW);
  if (pressed != previousPressed) {
    Serial.println(pressed ? "Pressed" : "Released");
    previousPressed = pressed;
  }
}`,

  buttonEdge: `// Raw edge detection. A mechanical button may still bounce.
const byte BUTTON_PIN = 2;
bool previousLevel = HIGH;
unsigned long presses = 0;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  const bool level = digitalRead(BUTTON_PIN);
  if (previousLevel == HIGH && level == LOW) {
    presses++;
    Serial.println(presses);
  }
  previousLevel = level;
}`,

  debounce: `// Connect a button between D2 and GND.
const byte BUTTON_PIN = 2;
const unsigned long DEBOUNCE_MS = 25;
bool previousRaw = HIGH;
bool stableLevel = HIGH;
unsigned long lastChange = 0;
unsigned long presses = 0;

void setup() {
  pinMode(BUTTON_PIN, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  const unsigned long now = millis();
  const bool rawLevel = digitalRead(BUTTON_PIN);
  if (rawLevel != previousRaw) {
    previousRaw = rawLevel;
    lastChange = now;
  }
  if (now - lastChange >= DEBOUNCE_MS && rawLevel != stableLevel) {
    stableLevel = rawLevel;
    if (stableLevel == LOW) {
      presses++;
      Serial.println(presses);
    }
  }
}`,

  millisBlink: `const unsigned long INTERVAL_MS = 500;
unsigned long previousChange = 0;
bool ledOn = false;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  const unsigned long now = millis();
  if (now - previousChange >= INTERVAL_MS) {
    previousChange = now;
    ledOn = !ledOn;
    digitalWrite(LED_BUILTIN, ledOn ? HIGH : LOW);
  }
  // Other responsive tasks can run on every visit to loop.
}`,

  twoTimers: `// External LED: D9 -> 1 kOhm resistor -> LED -> GND.
const byte SECOND_LED = 9;
unsigned long firstUpdate = 0;
unsigned long secondUpdate = 0;
bool firstOn = false;
bool secondOn = false;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
  pinMode(SECOND_LED, OUTPUT);
}

void loop() {
  const unsigned long now = millis();
  if (now - firstUpdate >= 250) {
    firstUpdate = now;
    firstOn = !firstOn;
    digitalWrite(LED_BUILTIN, firstOn ? HIGH : LOW);
  }
  if (now - secondUpdate >= 1000) {
    secondUpdate = now;
    secondOn = !secondOn;
    digitalWrite(SECOND_LED, secondOn ? HIGH : LOW);
  }
}`,

  stateTimer: `// D2 button to GND. Raw edges are used for this state-machine example.
enum class TimerState { IDLE, RUNNING, FINISHED };
TimerState state = TimerState::IDLE;
unsigned long startedAt = 0;
bool previousButton = HIGH;

void setup() {
  pinMode(2, INPUT_PULLUP);
  pinMode(LED_BUILTIN, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  const unsigned long now = millis();
  const bool button = digitalRead(2);
  const bool pressed = previousButton == HIGH && button == LOW;
  previousButton = button;

  if (state == TimerState::IDLE && pressed) {
    startedAt = now;
    state = TimerState::RUNNING;
    Serial.println("Running");
  } else if (state == TimerState::RUNNING && now - startedAt >= 5000) {
    state = TimerState::FINISHED;
    Serial.println("Finished - press to reset");
  } else if (state == TimerState::FINISHED && pressed) {
    state = TimerState::IDLE;
  }
  digitalWrite(LED_BUILTIN, state == TimerState::FINISHED ? HIGH : LOW);
}`,

  analogRead: `// Potentiometer outer terminals to 5V/GND, wiper to A0 on UNO R3.
unsigned long previousSample = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  const unsigned long now = millis();
  if (now - previousSample >= 100) {
    previousSample = now;
    Serial.print("reading:");
    Serial.println(analogRead(A0));
  }
}`,

  voltageRead: `// UNO R3, default 10-bit ADC. Use a measured reference for better results.
const float REFERENCE_VOLTS = 5.0;
unsigned long previousSample = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  const unsigned long now = millis();
  if (now - previousSample >= 250) {
    previousSample = now;
    const int reading = analogRead(A0);
    const float volts = reading * REFERENCE_VOLTS / 1023.0;
    Serial.print(volts, 2);
    Serial.println(" V");
  }
}`,

  potFade: `// UNO R3: potentiometer wiper to A0; resistor-protected LED to D9.
const byte LED_PIN = 9;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  const int reading = analogRead(A0);
  const int brightness = constrain(map(reading, 0, 1023, 0, 255), 0, 255);
  analogWrite(LED_PIN, brightness);
}`,

  movingAverage: `const byte WINDOW_SIZE = 4;
int samples[WINDOW_SIZE];
byte position = 0;
long sum = 0;
unsigned long previousSample = 0;

void setup() {
  Serial.begin(9600);
  const int firstReading = analogRead(A0);
  for (byte i = 0; i < WINDOW_SIZE; i++) {
    samples[i] = firstReading;
    sum += firstReading;
  }
}

void loop() {
  const unsigned long now = millis();
  if (now - previousSample >= 50) {
    previousSample = now;
    const int raw = analogRead(A0);
    sum -= samples[position];
    samples[position] = raw;
    sum += raw;
    position = (position + 1) % WINDOW_SIZE;
    Serial.print("raw:");
    Serial.print(raw);
    Serial.print(" average:");
    Serial.println(sum / WINDOW_SIZE);
  }
}`,

  lightHysteresis: `// Divider: 5V -> LDR -> A0 -> fixed resistor -> GND.
// Measure your own bright/dark values before choosing these thresholds.
const int TURN_ON_BELOW = 300;
const int TURN_OFF_ABOVE = 500;
bool lampOn = false;

void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  const int light = analogRead(A0);
  if (!lampOn && light < TURN_ON_BELOW) lampOn = true;
  if (lampOn && light > TURN_OFF_ABOVE) lampOn = false;
  digitalWrite(LED_BUILTIN, lampOn ? HIGH : LOW);
}`,

  fade: `// UNO R3 PWM output D9 -> 1 kOhm resistor -> LED -> GND.
const byte LED_PIN = 9;
int brightness = 0;
int step = 5;
unsigned long previousStep = 0;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  const unsigned long now = millis();
  if (now - previousStep >= 20) {
    previousStep = now;
    brightness += step;
    if (brightness >= 255 || brightness <= 0) step = -step;
    analogWrite(LED_PIN, brightness);
  }
}`,

  rgb: `// Common-cathode RGB LED: one 1 kOhm resistor per colour channel.
// Cathode -> GND; red -> D3, green -> D5, blue -> D6 through their resistors.
void setup() {
  pinMode(3, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  analogWrite(3, 40);
  analogWrite(5, 180);
  analogWrite(6, 90);
}

void loop() {
  // Change the three values above and upload to compare colours.
}`,

  toneButton: `// Small passive piezo between D8 and GND; button between D2 and GND.
// Use a rated driver for a sounder that exceeds GPIO current limits.
const unsigned int FREQUENCY_HZ = 880;
bool previouslyPressed = false;

void setup() {
  pinMode(2, INPUT_PULLUP);
}

void loop() {
  const bool pressed = digitalRead(2) == LOW;
  if (pressed != previouslyPressed) {
    if (pressed) tone(8, FREQUENCY_HZ);
    else noTone(8);
    previouslyPressed = pressed;
  }
}`,

  tmp36: `// UNO R3 with a TMP36 output connected to A0.
// Check the actual TMP36 package pinout before connecting supply and GND.
const float REFERENCE_VOLTS = 5.0;
unsigned long previousSample = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  const unsigned long now = millis();
  if (now - previousSample >= 500) {
    previousSample = now;
    const float volts = analogRead(A0) * REFERENCE_VOLTS / 1023.0;
    const float temperatureC = (volts - 0.5) * 100.0;
    Serial.print(temperatureC, 1);
    Serial.println(" C");
  }
}`,

  distance: `// UNO R3 + common 5V HC-SR04: TRIG D7, ECHO D8, shared GND.
// This echo signal needs appropriate conversion for most 3.3V-only boards.
const byte TRIGGER_PIN = 7;
const byte ECHO_PIN = 8;
unsigned long previousSample = 0;

void setup() {
  pinMode(TRIGGER_PIN, OUTPUT);
  pinMode(ECHO_PIN, INPUT);
  digitalWrite(TRIGGER_PIN, LOW);
  Serial.begin(9600);
}

void loop() {
  const unsigned long now = millis();
  if (now - previousSample >= 100) {
    previousSample = now;
    digitalWrite(TRIGGER_PIN, LOW);
    delayMicroseconds(2);
    digitalWrite(TRIGGER_PIN, HIGH);
    delayMicroseconds(10);
    digitalWrite(TRIGGER_PIN, LOW);
    // This bounded call can still block for up to 30 milliseconds.
    const unsigned long durationUs = pulseIn(ECHO_PIN, HIGH, 30000UL);
    if (durationUs == 0) {
      Serial.println("No complete echo");
    } else {
      const float distanceCm = durationUs * 0.0343 / 2.0;
      Serial.print(distanceCm, 1);
      Serial.println(" cm (approximate)");
    }
  }
}`,

  i2cScanner: `#include <Wire.h>

void setup() {
  Serial.begin(9600);
  Wire.begin();
  Serial.println("I2C scan - reset to scan again");
  for (byte address = 1; address < 127; address++) {
    Wire.beginTransmission(address);
    const byte result = Wire.endTransmission();
    if (result == 0) {
      Serial.print("Response at 0x");
      if (address < 16) Serial.print('0');
      Serial.println(address, HEX);
    }
  }
  Serial.println("Scan complete");
}

void loop() {
}`,

  serialCommands: `#include <string.h>

char command[8];
byte used = 0;
bool discardLine = false;

void handleCommand() {
  if (strcmp(command, "ON") == 0) digitalWrite(LED_BUILTIN, HIGH);
  else if (strcmp(command, "OFF") == 0) digitalWrite(LED_BUILTIN, LOW);
  else Serial.println("Use ON or OFF, followed by a newline.");
}

void setup() {
  Serial.begin(9600);
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  while (Serial.available() > 0) {
    const char received = (char)Serial.read();
    if (received == '\\r') continue;
    if (received == '\\n') {
      if (discardLine) Serial.println("Command too long");
      else {
        command[used] = '\\0';
        handleCommand();
      }
      used = 0;
      discardLine = false;
    } else if (!discardLine) {
      if (used < sizeof(command) - 1) command[used++] = received;
      else discardLine = true;
    }
  }
}`,

  eepromSetting: `#include <EEPROM.h>

const byte FORMAT_MARKER = 0xA7;
byte savedThreshold = 50;

void setup() {
  Serial.begin(9600);
  const byte marker = EEPROM.read(0);
  const byte stored = EEPROM.read(1);
  if (marker == FORMAT_MARKER && stored <= 100) {
    savedThreshold = stored;
  } else {
    // Initialize only an absent or invalid record.
    EEPROM.update(1, savedThreshold);
    EEPROM.update(0, FORMAT_MARKER);
  }
  Serial.print("Saved threshold: ");
  Serial.println(savedThreshold);
}

void loop() {
  // A real settings UI would validate and save only a confirmed change.
}`,
};
