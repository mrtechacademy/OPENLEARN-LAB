/* ==================== WORKED EXAMPLES (part 1: computers, arduino, esp32) ==================== */
// Keyed by lesson title so examples stay attached even if lesson order changes.
// note: short explanation (translated with the page) · code: shown as-is (never translated).
const LESSON_EXAMPLES = {};

LESSON_EXAMPLES.computers = {
  'Web Browsers': {
    note: `Try it now in your own browser:<br>• Press <b>Ctrl + T</b> for a new tab, <b>Ctrl + W</b> to close it.<br>• Type <b>wikipedia.org</b> in the address bar and press Enter.<br>• Press <b>Ctrl + D</b> to bookmark it, <b>Ctrl + H</b> to see your history.<br>• <b>Ctrl + Shift + N</b> (Chrome/Edge) opens a private window.<br>• Press <b>F12</b> to open Developer Tools and see the page's HTML.`,
  },
  'How a Web Page Loads': {
    note: `This is the actual text a browser sends to ask for a page, and the start of the server's reply:`,
    code: `GET /index.html HTTP/1.1
Host: example.com
User-Agent: Chrome

HTTP/1.1 200 OK
Content-Type: text/html

<!DOCTYPE html>
<html><body><h1>Hello!</h1></body></html>`,
  },
  'RAM: Working Memory': {
    note: `<b>See your RAM:</b> on Windows press <b>Ctrl + Shift + Esc</b> → Task Manager → Performance → Memory. Open 20 browser tabs and watch the "In use" number grow; close them and it falls. On Android: Settings → About phone.<br><br>Analogy: RAM is your <b>desk</b> (fast, cleared every night); storage is your <b>cupboard</b> (slow, keeps things).`,
  },
  'ROM: Read-Only Memory': {
    note: `<b>Where you meet ROM/flash every day:</b><br>• Pressing a PC's power button runs the BIOS/UEFI from flash — press <b>F2</b> or <b>Del</b> at start-up to see it.<br>• A TV remote, washing machine or microwave runs a program stored in ROM.<br>• Arduino stores your sketch in 32 KB of flash; it keeps running after you unplug and replug it.<br><br><b>Quick comparison:</b> RAM = temporary, fast, read & write. ROM = permanent, start-up code, mostly read.`,
  },
  "Binary: The Machine's Language": {
    note: `Counting in binary: each place is worth double the one to its right.`,
    code: `Binary   Decimal
0001  =  1
0010  =  2
0101  =  4 + 1 = 5
1010  =  8 + 2 = 10
1111  =  8 + 4 + 2 + 1 = 15
"A" = 01000001 = 65`,
  },
  'Bytes, KB, and Beyond': {
    note: `Real sizes to picture:`,
    code: `1 letter of text      ≈ 1 byte
1 page of text        ≈ 2 KB
1 phone photo         ≈ 3 MB
1 song (MP3)          ≈ 4 MB
1 HD movie            ≈ 4 GB
A 1 TB drive holds about 250,000 photos`,
  },
  'Logic Gates': {
    note: `Truth table — what each gate outputs for inputs A and B:`,
    code: `A B | AND OR XOR
0 0 |  0   0   0
0 1 |  0   1   1
1 0 |  0   1   1
1 1 |  1   1   0
NOT 0 = 1,  NOT 1 = 0`,
  },
  Algorithms: {
    note: `An algorithm for finding the biggest number in a list, written in plain JavaScript:`,
    code: `function biggest(list) {
  let max = list[0];
  for (const n of list) {
    if (n > max) max = n;   // keep the larger one
  }
  return max;
}
biggest([4, 19, 7, 2]);   // → 19`,
  },
  'Binary Search': {
    note: `Guessing a number from 1–100 by halving: at most 7 guesses.`,
    code: `low = 1, high = 100
guess 50 → "higher"  → low = 51
guess 75 → "lower"   → high = 74
guess 62 → "higher"  → low = 63
guess 68 → "lower"   → high = 67
guess 65 → correct! (5 guesses)`,
  },
  'Programming Languages': {
    note: `The same "say hello" program in four languages:`,
    code: `Python:     print("Hello!")
JavaScript: console.log("Hello!");
C:          printf("Hello!\\n");
Java:       System.out.println("Hello!");`,
  },
  'IP Addresses and DNS': {
    note: `Try it: open Command Prompt (Windows) or Terminal and type:`,
    code: `nslookup wikipedia.org
→ Address: 185.15.59.224

ping google.com
→ Reply from 142.250.x.x: time=20ms`,
  },
  SQL: {
    note: `A table of students and two questions asked in SQL:`,
    code: `SELECT name FROM students WHERE age > 18;
SELECT COUNT(*) FROM students WHERE city = 'Dhaka';`,
  },
  Hashing: {
    note: `A tiny change to the input changes the whole fingerprint (SHA-256, shortened):`,
    code: `"hello"  → 2cf24dba5fb0a30e…
"Hello"  → 185f8db32271fe25…
"hello!" → ce06092fb948d9ff…`,
  },
  'Passwords and 2FA': {
    note: `Which is stronger? Length wins:`,
    code: `P@ss1!                       → cracked in seconds
correct-horse-battery-staple → centuries to guess`,
  },
  Debugging: {
    note: `A classic bug and its fix — the loop never reached the last item:`,
    code: `// Bug: skips the last element
for (let i = 0; i < list.length - 1; i++) { … }
// Fix:
for (let i = 0; i < list.length; i++) { … }`,
  },
};

LESSON_EXAMPLES.arduino = {
  'What Is Arduino?': {
    note: `Every Arduino sketch has the same two parts:`,
    code: `void setup() {
  // runs once when the board powers on
}

void loop() {
  // runs again and again, forever
}`,
    lang: 'C++',
  },
  'The Uno Board': {
    note: `<b>Pins at a glance:</b> D0–D13 digital (D3, D5, D6, D9, D10, D11 support PWM, marked ~), A0–A5 analog inputs, 5V and 3.3V power, GND ground, and a built-in LED on pin 13.`,
  },
  'Blink: Your First Sketch': {
    note: `Upload this, and the little "L" LED on the board blinks once per second:`,
    code: `void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);  // on
  delay(1000);                      // wait 1 s
  digitalWrite(LED_BUILTIN, LOW);   // off
  delay(1000);
}`,
    lang: 'C++',
  },
  'Digital vs Analog': {
    note: `Read a digital button and an analog knob side by side:`,
    code: `int button = digitalRead(2);   // 0 or 1
int knob   = analogRead(A0);   // 0 … 1023`,
    lang: 'C++',
  },
  'PWM: Faking Analog': {
    note: `Fade an LED on pin 9 up and down:`,
    code: `void loop() {
  for (int b = 0; b <= 255; b++) { analogWrite(9, b); delay(5); }
  for (int b = 255; b >= 0; b--) { analogWrite(9, b); delay(5); }
}`,
    lang: 'C++',
  },
  'Reading Sensors with analogRead': {
    note: `Turn a 0–1023 reading into volts:`,
    code: `int raw = analogRead(A0);
float volts = raw * 5.0 / 1023.0;`,
    lang: 'C++',
  },
  'The Serial Monitor': {
    note: `Print a sensor value every half second (open Tools → Serial Monitor at 9600 baud):`,
    code: `void setup() { Serial.begin(9600); }

void loop() {
  Serial.print("Light: ");
  Serial.println(analogRead(A0));
  delay(500);
}`,
    lang: 'C++',
  },
  'Logic: If, Else, and Switch': {
    note: `A night light: turn the LED on when it gets dark.`,
    code: `int light = analogRead(A0);
if (light < 300) {
  digitalWrite(13, HIGH);   // dark → on
} else {
  digitalWrite(13, LOW);    // bright → off
}`,
    lang: 'C++',
  },
  'Loops and Timing: millis()': {
    note: `Blink without delay() — the board stays free to do other jobs:`,
    code: `unsigned long last = 0;
bool on = false;

void loop() {
  if (millis() - last >= 1000) {
    last = millis();
    on = !on;
    digitalWrite(13, on);
  }
  // …other code keeps running here
}`,
    lang: 'C++',
  },
  'Buttons and Pull-up Resistors': {
    note: `Use the Arduino's built-in pull-up — no extra resistor needed. Wire the button between pin 2 and GND:`,
    code: `void setup() { pinMode(2, INPUT_PULLUP); }

void loop() {
  if (digitalRead(2) == LOW) {  // pressed = LOW
    digitalWrite(13, HIGH);
  } else {
    digitalWrite(13, LOW);
  }
}`,
    lang: 'C++',
  },
  "LEDs and Ohm's Law": {
    note: `Working out the resistor for a red LED on 5 V:`,
    code: `R = (Supply − LED voltage) / current
R = (5 V − 2 V) / 0.015 A = 200 Ω
→ use the next standard size: 220 Ω`,
  },
  'Servo Motors': {
    note: `Sweep a servo on pin 9 from 0° to 180°:`,
    code: `#include <Servo.h>
Servo s;

void setup() { s.attach(9); }

void loop() {
  for (int a = 0; a <= 180; a++) { s.write(a); delay(10); }
  for (int a = 180; a >= 0; a--) { s.write(a); delay(10); }
}`,
    lang: 'C++',
  },
  'Displays: LCD & OLED': {
    note: `Show text on a 16×2 I2C LCD (library: LiquidCrystal_I2C):`,
    code: `#include <LiquidCrystal_I2C.h>
LiquidCrystal_I2C lcd(0x27, 16, 2);

void setup() {
  lcd.init(); lcd.backlight();
  lcd.print("Hello, maker!");
}
void loop() {}`,
    lang: 'C++',
  },
  'Temperature Sensors': {
    note: `Read an LM35 on A0 (10 mV per °C):`,
    code: `float c = analogRead(A0) * 5.0 / 1023.0 * 100.0;
Serial.print(c); Serial.println(" °C");`,
    lang: 'C++',
  },
  'Ultrasonic Distance (HC-SR04)': {
    note: `Trig on pin 9, Echo on pin 10:`,
    code: `digitalWrite(9, LOW);  delayMicroseconds(2);
digitalWrite(9, HIGH); delayMicroseconds(10);
digitalWrite(9, LOW);
long t = pulseIn(10, HIGH);        // echo time in µs
float cm = t * 0.034 / 2;          // speed of sound, there and back
Serial.println(cm);`,
    lang: 'C++',
  },
  'From Prototype to Project': {
    note: `<b>A typical path:</b> breadboard → solder onto stripboard → design a PCB (free tools: KiCad, EasyEDA) → 3D-print an enclosure (Tinkercad) → power it from a USB charger or battery.`,
  },
};

LESSON_EXAMPLES.esp32 = {
  'What Is ESP32?': {
    note: `<b>Popular boards:</b> ESP32 DevKit V1 (most tutorials), ESP32-C3 (tiny & cheap), ESP32-S3 (camera & AI), ESP32-CAM (built-in camera).`,
  },
  'ESP32 vs Arduino': {
    note: `Side by side:`,
    code: `               Arduino Uno   ESP32
Speed          16 MHz        240 MHz (2 cores)
RAM            2 KB          520 KB
Flash          32 KB         4 MB
Wi-Fi / BT     no            yes
Logic level    5 V           3.3 V`,
  },
  '3.3V Logic — A Warning': {
    note: `A voltage divider safely drops a 5 V signal to ~3.3 V:`,
    code: `5V signal ── 1kΩ ──┬── ESP32 pin
                   │
                  2kΩ
                   │
                  GND      (5 × 2/3 ≈ 3.3 V)`,
  },
  'Programming the ESP32': {
    note: `<b>Setup in the Arduino IDE:</b> File → Preferences → add the board URL <code>https://espressif.github.io/arduino-esp32/package_esp32_index.json</code> → Tools → Board Manager → install "esp32" → choose "ESP32 Dev Module". Then the Blink sketch works with <code>LED_BUILTIN</code> or pin 2.`,
  },
  'Connecting to Wi-Fi': {
    note: `Join your network and print the address:`,
    code: `#include <WiFi.h>

void setup() {
  Serial.begin(115200);
  WiFi.begin("MyWiFi", "password");
  while (WiFi.status() != WL_CONNECTED) { delay(500); Serial.print("."); }
  Serial.println(WiFi.localIP());
}
void loop() {}`,
    lang: 'C++',
  },
  'HTTP Requests': {
    note: `Fetch a web page after connecting to Wi-Fi:`,
    code: `#include <HTTPClient.h>

HTTPClient http;
http.begin("http://example.com/");
int code = http.GET();
if (code == 200) Serial.println(http.getString());
http.end();`,
    lang: 'C++',
  },
  'A Web Server on Your Chip': {
    note: `Visit the ESP32's IP address in your phone's browser to toggle an LED:`,
    code: `#include <WebServer.h>
WebServer server(80);

void setup() {
  // …connect to Wi-Fi first…
  pinMode(2, OUTPUT);
  server.on("/", []() {
    server.send(200, "text/html", "<a href='/on'>ON</a> <a href='/off'>OFF</a>");
  });
  server.on("/on",  []() { digitalWrite(2, HIGH); server.send(200, "text/plain", "on"); });
  server.on("/off", []() { digitalWrite(2, LOW);  server.send(200, "text/plain", "off"); });
  server.begin();
}
void loop() { server.handleClient(); }`,
    lang: 'C++',
  },
  'WebSockets: Live Data': {
    note: `The browser side of a live dashboard — every message updates the page instantly:`,
    code: `const ws = new WebSocket("ws://192.168.1.50/ws");
ws.onmessage = e => {
  document.getElementById("temp").textContent = e.data + " °C";
};`,
    lang: 'JavaScript',
  },
  'Bluetooth and BLE': {
    note: `Send text to your phone over classic Bluetooth (use any "Serial Bluetooth Terminal" app):`,
    code: `#include <BluetoothSerial.h>
BluetoothSerial bt;

void setup() { bt.begin("MyESP32"); }
void loop() { bt.println("Hello from ESP32"); delay(1000); }`,
    lang: 'C++',
  },
  'Deep Sleep': {
    note: `Wake every 10 minutes, do the job, sleep again:`,
    code: `void setup() {
  // …read sensor, send data…
  esp_sleep_enable_timer_wakeup(10ULL * 60 * 1000000);  // µs
  esp_deep_sleep_start();
}
void loop() {}   // never reached`,
    lang: 'C++',
  },
  'MQTT: The IoT Language': {
    note: `Publish a temperature (library: PubSubClient):`,
    code: `client.setServer("broker.hivemq.com", 1883);
client.connect("esp32-demo");
client.publish("home/livingroom/temp", "24.5");`,
    lang: 'C++',
  },
  'Touch Pins and ADC': {
    note: `Touch pin T0 (GPIO 4) — the value drops when you touch it:`,
    code: `void loop() {
  int v = touchRead(T0);
  if (v < 30) Serial.println("Touched!");
  delay(100);
}`,
    lang: 'C++',
  },
  'Addressable LED Strips': {
    note: `Light 30 NeoPixels in a rainbow (library: Adafruit_NeoPixel):`,
    code: `#include <Adafruit_NeoPixel.h>
Adafruit_NeoPixel strip(30, 5, NEO_GRB + NEO_KHZ800);

void setup() { strip.begin(); }
void loop() {
  for (int i = 0; i < 30; i++)
    strip.setPixelColor(i, strip.ColorHSV(i * 2184));
  strip.show();
}`,
    lang: 'C++',
  },
  'I2C and SPI Sensors': {
    note: `Find every I2C device on the bus (SDA = GPIO 21, SCL = GPIO 22):`,
    code: `#include <Wire.h>
void setup() {
  Serial.begin(115200); Wire.begin();
  for (byte a = 1; a < 127; a++) {
    Wire.beginTransmission(a);
    if (Wire.endTransmission() == 0) Serial.printf("Found 0x%02X\\n", a);
  }
}
void loop() {}`,
    lang: 'C++',
  },
  'ESP32-CAM': {
    note: `<b>Quick start:</b> in the Arduino IDE open File → Examples → ESP32 → Camera → CameraWebServer, pick "AI Thinker ESP32-CAM", enter your Wi-Fi name and password, upload, then open the printed IP address to see live video.`,
  },
  'Your First IoT Project': {
    note: `<b>Weather station shopping list:</b> ESP32 + DHT22 sensor + 18650 battery + holder. <b>Code plan:</b> wake → read temperature & humidity → connect Wi-Fi → send to a free dashboard (ThingSpeak or Adafruit IO) → deep sleep 15 min → repeat.`,
  },
};
