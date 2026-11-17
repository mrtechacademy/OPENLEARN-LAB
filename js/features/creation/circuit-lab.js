/* ==================== CIRCUIT LAB: an Arduino & ESP32 simulator in the browser ====================
   Write Arduino C++ sketches and run them on virtual Arduino or ESP32 boards.
   Parts appear automatically as your code uses pins:
     • digitalWrite / analogWrite / ledcWrite → LEDs (brightness with PWM)   • digitalRead → push buttons
     • analogRead → potentiometer / sensor sliders   • tone() → buzzer (real sound)   • Servo → servo arm
     • pulseIn → ultrasonic distance sensor   • DHT → temperature & humidity   • LiquidCrystal(_I2C) → 16×2 LCD
     • touchRead → ESP32 touch pad   • WiFi + WebServer → simulated Wi-Fi and a mini browser for your web pages
   Serial Monitor: Serial.print/println/printf, and type input for Serial.read/readString/parseInt.
   How it works: the C++ is translated to JavaScript (types removed, delay() made non-blocking) and run in a
   Web Worker, so even an endless loop can't freeze the page. Stop ends it instantly. */

const CX = {
  board: 'uno',
  worker: null,
  running: false,
  parts: {},
  order: [],
  serial: '',
  lcd: null,
  routes: [],
  web: null,
  audio: null,
  osc: {},
  muted: false,
  err: null,
  raf: 0,
  pins: {},
  lineOff: 0,
};
const CX_BOARDS = CircuitBoards.boards;
const CX_EXAMPLES = {
  uno: {
    Blink: `// Blink the built-in LED once a second
void setup() {
  pinMode(LED_BUILTIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_BUILTIN, HIGH);   // LED on
  delay(1000);
  digitalWrite(LED_BUILTIN, LOW);    // LED off
  delay(1000);
}`,
    'Traffic lights': `// Red, yellow, green traffic lights
const int RED = 4, YELLOW = 3, GREEN = 2;

void setup() {
  pinMode(RED, OUTPUT); pinMode(YELLOW, OUTPUT); pinMode(GREEN, OUTPUT);
}

void light(int pin, int ms) {
  digitalWrite(pin, HIGH);
  delay(ms);
  digitalWrite(pin, LOW);
}

void loop() {
  light(RED, 2000);
  light(GREEN, 2000);
  light(YELLOW, 700);
}`,
    'Button + LED': `// Press the button to light the LED
const int buttonPin = 2;
const int ledPin = 8;

void setup() {
  pinMode(buttonPin, INPUT_PULLUP);  // pressed = LOW
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(buttonPin) == LOW) {
    digitalWrite(ledPin, HIGH);
  } else {
    digitalWrite(ledPin, LOW);
  }
}`,
    'Fade (PWM)': `// Smoothly fade an LED with analogWrite (PWM pin 9)
int brightness = 0;
int step = 5;

void setup() {
  pinMode(9, OUTPUT);
}

void loop() {
  analogWrite(9, brightness);
  brightness = brightness + step;
  if (brightness <= 0 || brightness >= 255) {
    step = -step;
  }
  delay(30);
}`,
    'Potentiometer + Serial': `// Turn the knob: the LED brightness and the Serial Monitor follow
void setup() {
  Serial.begin(9600);
  pinMode(10, OUTPUT);
}

void loop() {
  int value = analogRead(A0);              // 0 – 1023
  int pwm = map(value, 0, 1023, 0, 255);   // 0 – 255
  analogWrite(10, pwm);
  Serial.print("Knob: ");
  Serial.print(value);
  Serial.print("  LED: ");
  Serial.println(pwm);
  delay(200);
}`,
    'Night light (LDR)': `// Light sensor on A1: the LED turns on when it gets dark
const int sensorPin = A1;
const int ledPin = 7;
int threshold = 300;

void setup() {
  pinMode(ledPin, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  int light = analogRead(sensorPin);
  Serial.println(light);
  digitalWrite(ledPin, light < threshold ? HIGH : LOW);
  delay(250);
}`,
    'Buzzer melody': `// Play a tune on a buzzer (pin 8)
int melody[] = {262, 294, 330, 349, 392, 440, 494, 523};
int beats[]  = {4, 4, 4, 4, 4, 4, 4, 2};

void setup() {
  for (int i = 0; i < 8; i++) {
    int ms = 1000 / beats[i];
    tone(8, melody[i], ms);
    delay(ms * 1.3);
  }
  noTone(8);
}

void loop() {
}`,
    'Servo sweep': `#include <Servo.h>
// Sweep a servo from 0° to 180° and back
Servo myServo;

void setup() {
  myServo.attach(9);
}

void loop() {
  for (int angle = 0; angle <= 180; angle += 5) {
    myServo.write(angle);
    delay(30);
  }
  for (int angle = 180; angle >= 0; angle -= 5) {
    myServo.write(angle);
    delay(30);
  }
}`,
    'Knight Rider LEDs': `// A light that runs back and forth across 6 LEDs
int leds[] = {2, 3, 4, 5, 6, 7};
const int COUNT = sizeof(leds) / sizeof(leds[0]);

void setup() {
  for (int i = 0; i < COUNT; i++) pinMode(leds[i], OUTPUT);
}

void loop() {
  for (int i = 0; i < COUNT; i++) { digitalWrite(leds[i], HIGH); delay(80); digitalWrite(leds[i], LOW); }
  for (int i = COUNT - 2; i > 0; i--) { digitalWrite(leds[i], HIGH); delay(80); digitalWrite(leds[i], LOW); }
}`,
    'Dice (button)': `// Press the button to roll a dice; the result shows on the Serial Monitor
const int button = 2;
int last = HIGH;

void setup() {
  pinMode(button, INPUT_PULLUP);
  Serial.begin(9600);
  randomSeed(analogRead(A0));
  Serial.println("Press the button to roll!");
}

void loop() {
  int now = digitalRead(button);
  if (last == HIGH && now == LOW) {
    int roll = random(1, 7);
    Serial.print("You rolled a ");
    Serial.println(roll);
  }
  last = now;
  delay(20);
}`,
    'Distance sensor': `// HC-SR04 ultrasonic sensor: trig on 9, echo on 10
const int trig = 9, echo = 10;

void setup() {
  pinMode(trig, OUTPUT);
  pinMode(echo, INPUT);
  Serial.begin(9600);
}

void loop() {
  digitalWrite(trig, LOW);  delayMicroseconds(2);
  digitalWrite(trig, HIGH); delayMicroseconds(10);
  digitalWrite(trig, LOW);
  long duration = pulseIn(echo, HIGH);
  float cm = duration / 58.0;
  Serial.print("Distance: ");
  Serial.print(cm);
  Serial.println(" cm");
  delay(300);
}`,
    'Temperature (DHT11)': `#include <DHT.h>
// Read temperature and humidity from a DHT11 on pin 2
DHT dht(2, DHT11);

void setup() {
  Serial.begin(9600);
  dht.begin();
}

void loop() {
  float t = dht.readTemperature();
  float h = dht.readHumidity();
  Serial.print("Temp: "); Serial.print(t); Serial.print(" °C   Humidity: "); Serial.print(h); Serial.println(" %");
  if (t > 30) Serial.println("It's hot! 🔥");
  delay(1000);
}`,
    'LCD 16×2': `#include <LiquidCrystal_I2C.h>
// Show a counter on a 16x2 I2C LCD
LiquidCrystal_I2C lcd(0x27, 16, 2);
int count = 0;

void setup() {
  lcd.init();
  lcd.backlight();
  lcd.setCursor(0, 0);
  lcd.print("OPENLEARN LAB");
}

void loop() {
  lcd.setCursor(0, 1);
  lcd.print("Count: ");
  lcd.print(count);
  count++;
  delay(500);
}`,
    'Serial chat': `// Type in the Serial Monitor: the Arduino answers
void setup() {
  Serial.begin(9600);
  Serial.println("Type your name and press Send:");
}

void loop() {
  if (Serial.available() > 0) {
    String name = Serial.readStringUntil('\\n');
    name.trim();
    Serial.print("Hello, ");
    Serial.print(name);
    Serial.println("! 👋");
  }
}`,
  },
  esp32: {
    'Blink (GPIO 2)': `// Blink a virtual external LED on GPIO 2.
void setup() {
  pinMode(2, OUTPUT);
  Serial.begin(115200);
}

void loop() {
  digitalWrite(2, HIGH);
  Serial.println("LED on");
  delay(500);
  digitalWrite(2, LOW);
  Serial.println("LED off");
  delay(500);
}`,
    'Wi-Fi connect': `#include <WiFi.h>
const char* ssid = "MyHomeWiFi";
const char* password = "secret123";

void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  Serial.print("Connecting");
  while (WiFi.status() != WL_CONNECTED) {
    delay(300);
    Serial.print(".");
  }
  Serial.println();
  Serial.print("Connected! IP address: ");
  Serial.println(WiFi.localIP());
  Serial.print("Signal: ");
  Serial.print(WiFi.RSSI());
  Serial.println(" dBm");
}

void loop() {
}`,
    'Web server LED': `#include <WiFi.h>
#include <WebServer.h>
// Control an LED from a web page. Open the routes in the mini browser below.
WebServer server(80);
const int led = 2;
bool on = false;

void handleRoot() {
  String html = "<h1>ESP32 LED</h1><p>The LED is ";
  html += on ? "ON" : "OFF";
  html += "</p><a href='/on'>Turn ON</a> | <a href='/off'>Turn OFF</a>";
  server.send(200, "text/html", html);
}
void handleOn()  { on = true;  digitalWrite(led, HIGH); handleRoot(); }
void handleOff() { on = false; digitalWrite(led, LOW);  handleRoot(); }

void setup() {
  Serial.begin(115200);
  pinMode(led, OUTPUT);
  WiFi.begin("MyHomeWiFi", "secret123");
  while (WiFi.status() != WL_CONNECTED) delay(200);
  Serial.print("Open http://"); Serial.println(WiFi.localIP());
  server.on("/", handleRoot);
  server.on("/on", handleOn);
  server.on("/off", handleOff);
  server.begin();
}

void loop() {
  server.handleClient();
}`,
    'Touch sensor': `// ESP32 capacitive touch on T0 (GPIO 4): touch to light the LED
void setup() {
  Serial.begin(115200);
  pinMode(2, OUTPUT);
}

void loop() {
  int value = touchRead(T0);     // lower = touched
  Serial.println(value);
  digitalWrite(2, value < 30 ? HIGH : LOW);
  delay(200);
}`,
    'PWM fade (ledc)': `// ESP32 PWM with the LEDC peripheral
const int ledPin = 18;

void setup() {
  ledcAttach(ledPin, 5000, 8);   // pin, frequency, 8-bit resolution
}

void loop() {
  for (int d = 0; d <= 255; d += 5) { ledcWrite(ledPin, d); delay(15); }
  for (int d = 255; d >= 0; d -= 5) { ledcWrite(ledPin, d); delay(15); }
}`,
    'Sensor dashboard': `// Read a sensor on GPIO 34 (12-bit: 0–4095) and show it with printf
void setup() {
  Serial.begin(115200);
}

void loop() {
  int raw = analogRead(34);
  float volts = raw * 3.3 / 4095.0;
  Serial.printf("raw=%d  voltage=%.2f V\\n", raw, volts);
  delay(500);
}`,
    'Interrupt button': `// A button on GPIO 15 uses an interrupt to count presses
const int button = 15;
volatile int presses = 0;

void onPress() {
  presses++;
}

void setup() {
  Serial.begin(115200);
  pinMode(button, INPUT_PULLUP);
  attachInterrupt(digitalPinToInterrupt(button), onPress, FALLING);
}

void loop() {
  Serial.print("Presses: ");
  Serial.println(presses);
  delay(1000);
}`,
  },
};

/* ---------- C++ → JavaScript ---------- */
CX_EXAMPLES.nano = {
  ...CX_EXAMPLES.uno,
  'Read Nano A6': `// Connect a potentiometer wiper to A6.
void setup() { Serial.begin(9600); }
void loop() {
  Serial.println(analogRead(A6));
  delay(250);
}`,
};
CX_EXAMPLES.mega = {
  ...CX_EXAMPLES.uno,
  'Blink on expansion pin 22': `// Blink an external LED on D22.
void setup() { pinMode(22, OUTPUT); }
void loop() {
  digitalWrite(22, HIGH);
  delay(500);
  digitalWrite(22, LOW);
  delay(500);
}`,
  'Read Mega A15': `// Connect a potentiometer wiper to A15.
void setup() { Serial.begin(9600); }
void loop() {
  Serial.println(analogRead(A15));
  delay(250);
}`,
};

const CX_TYPE_BASE =
  '(?:(?:const|static|volatile|unsigned|signed|extern|inline)\\s+)*(?:void|int|long|short|float|double|bool|boolean|byte|char|word|String|size_t|auto|u?int(?:8|16|32|64)_t)(?:\\s+(?:long|int))*\\s*[*&]?';
const CX_CLASSES = [
  'Servo',
  'DHT',
  'LiquidCrystal_I2C',
  'LiquidCrystal',
  'WebServer',
  'WiFiServer',
];
function cxTranspile(src) {
  // enum Colour { RED, GREEN };  →  const RED = 0, GREEN = 1;   (the enum's name becomes a type; line count is kept)
  const enumTypes = [];
  let text = src
    .replace(/\r/g, '')
    .replace(/\benum\s+(?:class\s+)?(\w+)?\s*\{([^}]*)\}\s*;?/g, (all, name, body) => {
      if (name) enumTypes.push(name);
      let n = -1;
      const items = body
        .split(',')
        .map((s) => s.replace(/\/\/.*$/gm, '').trim())
        .filter(Boolean)
        .map((s) => {
          const m = s.match(/^(\w+)\s*(?:=\s*(.+))?$/);
          if (!m) return null;
          n = m[2] !== undefined ? Number(m[2]) : n + 1;
          return `${m[1]} = ${n}`;
        })
        .filter(Boolean);
      return `const ${items.join(', ')};` + '\n'.repeat((all.match(/\n/g) || []).length);
    });
  const CX_TYPE = enumTypes.length
    ? CX_TYPE_BASE.replace('(?:void|', '(?:' + enumTypes.join('|') + '|void|')
    : CX_TYPE_BASE;
  const fnNames = new Set(),
    intNames = new Set();
  const fnRe = new RegExp('^\\s*' + CX_TYPE + '\\s+(\\w+)\\s*\\(([^;{]*)\\)\\s*(?:\\{.*)?$', 'gm');
  let m;
  while ((m = fnRe.exec(text))) fnNames.add(m[1]);
  fnNames.delete('if');
  fnNames.delete('while');
  fnNames.delete('for');
  fnNames.delete('switch');
  const intDecl = new RegExp(
    '\\b(?:(?:const|static|volatile|unsigned|signed)\\s+)*(?:int|long|short|byte|word|u?int(?:8|16|32|64)_t)\\s+(\\w+)',
    'g',
  );
  while ((m = intDecl.exec(text))) if (!fnNames.has(m[1])) intNames.add(m[1]);
  const unsupported = [];
  let arrDepth = 0;
  const lines = text.split('\n').map((line, n) => {
    let l = line;
    if (/^\s*#\s*include/.test(l)) return '';
    m = l.match(/^\s*#\s*define\s+(\w+)\s+(.+?)\s*(\/\/.*)?$/);
    if (m) return `const ${m[1]} = ${m[2]};`;
    if (/^\s*#/.test(l)) return '';
    if (/->|\bstruct\s+\w+\s*\{|\bclass\s+\w+|\btemplate\s*</.test(l)) unsupported.push(n + 1);
    // array initialisers that span lines: { … } → [ … ]
    if (arrDepth > 0) {
      l = l.replace(/[{}]/g, (c) => {
        if (c === '{') {
          arrDepth++;
          return '[';
        }
        arrDepth--;
        return ']';
      });
      return l;
    }
    // function definitions and prototypes
    m = l.match(
      new RegExp('^(\\s*)' + CX_TYPE + '\\s+(\\w+)\\s*\\(([^;{]*)\\)\\s*(;|\\{?)\\s*(.*)$'),
    );
    if (m && fnNames.has(m[2])) {
      if (m[4] === ';') return '';
      const params = m[3]
        .split(',')
        .map((p) => {
          p = p.replace(/\[[^\]]*\]/g, '').trim();
          if (!p || p === 'void') return null;
          const d = p.match(/=(.*)$/);
          p = p.replace(/=.*$/, '').trim();
          const name = p.split(/[\s*&]+/).pop();
          return name + (d ? ' =' + d[1] : '');
        })
        .filter(Boolean);
      l = `${m[1]}async function ${m[2]}(${params.join(', ')}) ${m[4]} ${m[5] || ''}`;
    }
    // library objects: Servo s;  DHT dht(2, DHT11);
    l = l.replace(
      new RegExp('^(\\s*)(' + CX_CLASSES.join('|') + ')\\s+(\\w+)\\s*(?:\\(([^)]*)\\))?\\s*;'),
      (_, sp, cls, name, args) => `${sp}let ${name} = new ${cls}(${args || ''});`,
    );
    // casts
    l = l.replace(
      /\(\s*(?:unsigned\s+)?(?:int|long|byte|short|word|u?int(?:8|16|32)_t)\s*\)\s*(\w+(?:\.\w+)*(?:\[[^\]]*\])?(?:\([^()]*\))?|\([^()]*\))/g,
      '__i($1)',
    );
    l = l.replace(/\(\s*(?:float|double|char|bool)\s*\)\s*/g, '');
    // declarations → let / const
    l = l.replace(
      new RegExp('(^\\s*|[;({,]\\s*|\\bfor\\s*\\(\\s*)' + CX_TYPE + '\\s+(?=[A-Za-z_])', 'g'),
      (all, pre) => pre + (/\bconst\b/.test(all) ? 'const ' : 'let '),
    );
    // arrays
    l = l.replace(
      /\b(let|const)\s+(\w+)\s*\[\s*\w*\s*\](?:\s*\[\s*\w*\s*\])?\s*=\s*"/g,
      '$1 $2 = "',
    );
    l = l.replace(
      /\b(let|const)\s+(\w+)\s*\[\s*\w*\s*\](?:\s*\[\s*\w*\s*\])?\s*=\s*\{/g,
      (_, kw, name) => {
        arrDepth = 1;
        return `${kw} ${name} = [`;
      },
    );
    if (arrDepth > 0) {
      const i = l.indexOf('= [') + 3;
      l =
        l.slice(0, i) +
        l.slice(i).replace(/[{}]/g, (c) => {
          if (c === '{') {
            arrDepth++;
            return '[';
          }
          arrDepth--;
          return ']';
        });
    }
    l = l.replace(
      /\b(let|const)\s+(\w+)\s*\[\s*([^\]]+)\s*\]\s*\[\s*([^\]]+)\s*\]\s*;/g,
      '$1 $2 = __arr($3, $4);',
    );
    l = l.replace(/\b(let|const)\s+(\w+)\s*\[\s*([^\]]+)\s*\]\s*;/g, '$1 $2 = __arr($3);');
    // whole-number maths for int variables:  int x = a / b;  x = a / b;  x /= 2;
    l = l.replace(/\b(\w+)\s*\/=\s*([^;]+);/g, (all, v, e) =>
      intNames.has(v) ? `${v} = __i(${v} / (${e}));` : all,
    );
    l = l.replace(/\b((?:let|const)\s+)?(\w+)\s*=(?!=)\s*([^;]*\/[^;]*);/g, (all, kw, v, e) =>
      intNames.has(v) && !/^\s*["'\[]/.test(e) ? `${kw || ''}${v} = __i(${e});` : all,
    );
    // literals and small C++-isms
    l = l.replace(
      /\[[^\]]*\]\s*\(([^)]*)\)\s*(?:->\s*\w+\s*)?\{/g,
      (_, ps) =>
        'async (' +
        ps
          .split(',')
          .map((p) =>
            p
              .trim()
              .split(/[\s*&]+/)
              .pop(),
          )
          .filter(Boolean)
          .join(', ') +
        ') => {',
    ); // C++ lambdas
    l = l
      .replace(/\b(\d+)(?:ULL|ull|UL|ul|LL|ll|L|l|U|u)\b/g, '$1')
      .replace(/\b(\d+\.\d*|\.\d+)[fF]\b/g, '$1');
    l = l
      .replace(/(==|!=|[-+<>]=?)\s*'(\\.|[^'\\])'/g, (_, op, ch) => `${op} ${cxChar(ch)}`)
      .replace(/\bcase\s+'(\\.|[^'\\])'\s*:/g, (_, ch) => `case ${cxChar(ch)}:`);
    l = l.replace(
      /sizeof\s*\(\s*(\w+)\s*\)\s*\/\s*sizeof\s*\(\s*(?:\1\s*\[\s*0\s*\]|\w+)\s*\)/g,
      '$1.length',
    );
    l = l
      .replace(/\.length\(\)/g, '.length')
      .replace(/\bboolean\b/g, 'let')
      .replace(/\bNULL\b/g, 'null');
    // timing and user functions must be awaited
    l = l.replace(/(?<![\w.])(delay|delayMicroseconds)\s*\(/g, 'await $1(');
    fnNames.forEach((f) => {
      l = l.replace(new RegExp('(?<!function\\s)(?<![\\w.])' + f + '\\s*\\(', 'g'), `await ${f}(`);
    });
    // let long loops breathe so buttons, sliders and Stop keep working
    l = l.replace(/\bfor\s*\(\s*(let|const)\s+(\w+)\s*:\s*/g, 'for ($1 $2 of ');
    l = cxLoopYield(l).replace(/\bdo\s*\{/g, 'do { await __y();');
    return l;
  });
  return { js: lines.join('\n'), unsupported, fns: [...fnNames] };
}
// Put "await __y();" inside every while/for loop on a line (brace body, single statement or empty body).
function cxLoopYield(l) {
  const skipStr = (s, i) => {
    const q = s[i];
    i++;
    while (i < s.length && s[i] !== q) {
      if (s[i] === '\\') i++;
      i++;
    }
    return i;
  };
  const re = /\b(while|for)\s*\(/g;
  let m,
    out = l;
  const heads = [];
  while ((m = re.exec(l))) heads.push({ kw: m.index, open: m.index + m[0].length - 1 });
  // Right to left, so earlier positions never move.
  for (const h of heads.reverse()) {
    let i = h.open,
      depth = 0;
    for (; i < out.length; i++) {
      const c = out[i];
      if (c === '"' || c === "'") {
        i = skipStr(out, i);
        continue;
      }
      if (c === '(') depth++;
      else if (c === ')' && --depth === 0) break;
    }
    if (i >= out.length) continue; // header continues on the next line: leave it
    let j = i + 1;
    while (j < out.length && /\s/.test(out[j])) j++;
    if (out[j] === '{') out = out.slice(0, j + 1) + ' await __y();' + out.slice(j + 1);
    else if (out[j] === ';') {
      if (!/\}\s*$/.test(out.slice(0, h.kw)))
        out = out.slice(0, j) + ' await __y();' + out.slice(j + 1);
    } // "} while (x);" ends a do-loop: leave it
    else if (j < out.length) {
      // single statement: wrap it in braces
      let k = j,
        d = 0;
      for (; k < out.length; k++) {
        const c = out[k];
        if (c === '"' || c === "'") {
          k = skipStr(out, k);
          continue;
        }
        if ('([{'.includes(c)) d++;
        else if (')]}'.includes(c)) d--;
        else if (c === ';' && d === 0) break;
      }
      if (k < out.length)
        out = out.slice(0, j) + '{ await __y(); ' + out.slice(j, k + 1) + ' }' + out.slice(k + 1);
    }
  }
  return out;
}
function cxChar(ch) {
  const map = { '\\n': 10, '\\r': 13, '\\t': 9, '\\0': 0, "\\'": 39, '\\\\': 92 };
  return map[ch] != null ? map[ch] : ch.charCodeAt(0);
}

/* ---------- the runtime that runs inside the Web Worker ---------- */
function cxRuntime(board) {
  const B = CX_BOARDS[board];
  const pins = Object.entries({ ...B.apin, ...B.buses }).map(([name, pin]) => name + '=' + pin).join(', ');
  return `"use strict";
const __B = ${JSON.stringify({ led: B.led, adcMax: B.adcMax, interrupts: B.interrupts, inputOnly: B.inputOnly || [] })};
const HIGH=1, LOW=0, INPUT=0, OUTPUT=1, INPUT_PULLUP=2, INPUT_PULLDOWN=3, CHANGE=1, FALLING=2, RISING=3, LED_BUILTIN=__B.led;
const DEC=10, HEX=16, BIN=2, OCT=8, PI=Math.PI, HALF_PI=Math.PI/2, TWO_PI=Math.PI*2, DEG_TO_RAD=Math.PI/180, RAD_TO_DEG=180/Math.PI, LSBFIRST=0, MSBFIRST=1;
const ${pins};
const T0=4, T1=0, T2=2, T3=15, T4=13, T5=12, T6=14, T7=27, T8=33, T9=32;
const WL_IDLE_STATUS=0, WL_NO_SSID_AVAIL=1, WL_CONNECTED=3, WL_CONNECT_FAILED=4, WL_DISCONNECTED=6, WIFI_STA=1, WIFI_AP=2, WIFI_AP_STA=3, DHT11=11, DHT22=22, DHT21=21;
let __run = true; const __t0 = performance.now(); let __last = __t0;
const __mode = {}, __out = {}, __pwm = {}, __in = {}, __an = {}, __touch = {}, __used = {}, __irq = {}, __sin = [];
let __ultra = 50, __dht = { t:24, h:55 }, __sbuf = '', __sfl = 0;
const __post = m => postMessage(m);
const __use = (kind, p, extra) => { const k = kind+':'+p; if(!__used[k]){ __used[k] = 1; __post(Object.assign({ t:'use', kind, p }, extra||{})); } };
function __flush(){ if(__sbuf){ __post({ t:'serial', s:__sbuf }); __sbuf = ''; } __sfl = 0; }
function __write(s){ __sbuf += s; if(__sbuf.length > 4000) __flush(); else if(!__sfl) __sfl = setTimeout(__flush, 40); }
const __i = x => Math.trunc(Number(x));
const __arr = (n, m) => Array.from({ length:n }, () => m ? new Array(m).fill(0) : 0);
function __y(force){ const n = performance.now(); if(force || n - __last > 12){ __last = n; return new Promise(r=>setTimeout(r, 0)); } }
function delay(ms){ __flush(); return new Promise(r=>setTimeout(r, Math.max(0, Number(ms)||0))); }
function delayMicroseconds(us){ return us > 2000 ? delay(us/1000) : undefined; }
const millis = () => Math.floor(performance.now() - __t0), micros = () => Math.floor((performance.now() - __t0) * 1000);
function __checkOutput(p){ if(__B.inputOnly.includes(p)) throw new Error('Pin ' + p + ' is input-only on this board. Choose an output pin.'); }
function pinMode(p, m){ if(m === OUTPUT) __checkOutput(p); __mode[p] = m; if(m === INPUT_PULLUP && __in[p] === undefined) __in[p] = 1; __post({ t:'mode', p, m }); }
function digitalWrite(p, v){ __checkOutput(p); v = v ? 1 : 0; if(__out[p] !== v || __pwm[p] != null){ __out[p] = v; delete __pwm[p]; __post({ t:'pin', p, v }); } }
function digitalRead(p){
  if(__mode[p] === OUTPUT) return __out[p] || 0;
  __use('button', p, { pull: __mode[p] === INPUT_PULLUP });
  const v = __in[p]; return v === undefined ? (__mode[p] === INPUT_PULLUP ? 1 : 0) : v;
}
function analogRead(p){ __use('pot', p, { max:__B.adcMax }); const v = __an[p]; return v === undefined ? Math.round(__B.adcMax/2) : v; }
function __pwmOut(p, frac){ __checkOutput(p); frac = Math.max(0, Math.min(1, frac)); if(__pwm[p] !== frac){ __pwm[p] = frac; __out[p] = frac > 0 ? 1 : 0; __post({ t:'pwm', p, v:frac }); } }
function analogWrite(p, v){ __pwmOut(p, Number(v)/255); }
const __ledc = {}, __ledcPin = {}, __pinRes = {};
function ledcSetup(ch, f, res){ __ledc[ch] = { res: res||8 }; return f; }
function ledcAttachPin(p, ch){ __ledcPin[ch] = p; }
function ledcAttach(p, f, res){ __pinRes[p] = res||8; return true; }
function ledcAttachChannel(p, f, res, ch){ __pinRes[p] = res||8; return true; }
function ledcWrite(x, d){ let p = x, res = __pinRes[x] || 8; if(__ledcPin[x] !== undefined){ p = __ledcPin[x]; res = (__ledc[x]||{}).res || 8; } __pwmOut(p, d / (Math.pow(2, res) - 1)); }
function ledcWriteTone(x, f){ const p = __ledcPin[x] !== undefined ? __ledcPin[x] : x; f ? tone(p, f) : noTone(p); }
function dacWrite(p, v){ __pwmOut(p, v/255); }
function tone(p, f, d){ __post({ t:'tone', p, f:Number(f), d:Number(d)||0 }); }
function noTone(p){ __post({ t:'notone', p }); }
function pulseIn(p, state, timeout){ __use('ultra', p); return Math.round(__ultra * 58.2); }
function touchRead(p){ __use('touch', p); const v = __touch[p]; return v === undefined ? 70 : v; }
function hallRead(){ return 12; }
let __wake = 0;
function esp_sleep_enable_timer_wakeup(us){ __wake = Number(us); }
function esp_deep_sleep_start(){ __write('\\nEntering deep sleep' + (__wake ? ' for ' + Math.round(__wake/1e6) + ' s' : '') + ' (the simulation stops here; a real ESP32 restarts after waking).\\n'); __flush(); __run = false; throw { message:'__sleep' }; }
function esp_sleep_enable_ext0_wakeup(){}
function temperatureRead(){ return 46.5; }
function digitalPinToInterrupt(p){ return __B.interrupts ? __B.interrupts.indexOf(p) : p; }
function attachInterrupt(n, fn, mode){ const p = __B.interrupts?.[n] ?? n; if(p < 0) return; __irq[p] = { fn, mode }; __use('button', p, { pull: __mode[p] === INPUT_PULLUP }); }
function detachInterrupt(n){ const p = __B.interrupts?.[n] ?? n; delete __irq[p]; }
function noInterrupts(){} function interrupts(){}
function map(x, a, b, c, d){ return Math.trunc((x - a) * (d - c) / (b - a) + c); }
const constrain = (x, a, b) => Math.min(Math.max(x, a), b), min = Math.min, max = Math.max, abs = Math.abs, sqrt = Math.sqrt, pow = Math.pow,
  sin = Math.sin, cos = Math.cos, tan = Math.tan, atan2 = Math.atan2, atan = Math.atan, asin = Math.asin, acos = Math.acos, exp = Math.exp, log = Math.log, log10 = Math.log10,
  floor = Math.floor, ceil = Math.ceil, round = Math.round, fabs = Math.abs, sq = x => x*x, radians = x => x*Math.PI/180, degrees = x => x*180/Math.PI;
function random(a, b){ if(b === undefined){ b = a; a = 0; } return Math.floor(a + Math.random() * (b - a)); }
function randomSeed(){} function esp_random(){ return Math.floor(Math.random() * 4294967296); }
const bitRead = (x, n) => (x >> n) & 1, bit = n => 1 << n, lowByte = x => x & 255, highByte = x => (x >> 8) & 255;
function bitSet(x, n){ return x | (1 << n); } function bitClear(x, n){ return x & ~(1 << n); } function bitWrite(x, n, b){ return b ? x | (1 << n) : x & ~(1 << n); }
const isDigit = c => c >= 48 && c <= 57, isAlpha = c => /[A-Za-z]/.test(String.fromCharCode(c)), isSpace = c => c === 32 || (c >= 9 && c <= 13);
const F = s => s;
function __fmt(x, f){
  if(typeof x === 'boolean') return x ? '1' : '0';
  if(typeof x === 'number'){
    if(f === HEX) return (x >>> 0).toString(16).toUpperCase(); if(f === BIN) return (x >>> 0).toString(2); if(f === OCT) return (x >>> 0).toString(8);
    if(typeof f === 'number' && f !== DEC) return x.toFixed(f);
    return Number.isInteger(x) ? String(x) : x.toFixed(2);
  }
  return x === undefined || x === null ? '' : String(x);
}
function __printf(fmt, ...a){ let i = 0; return String(fmt).replace(/%([-0+ #]*)(\\d*)(?:\\.(\\d+))?([dsifcuxXlu%]+)/g, (all, fl, w, pr, c) => { if(c === '%') return '%'; const v = a[i++]; c = c.replace(/l/g,'');
  let s = c === 'f' ? Number(v).toFixed(pr === undefined ? 6 : +pr) : c === 'x' ? (v>>>0).toString(16) : c === 'X' ? (v>>>0).toString(16).toUpperCase() : c === 'c' ? String.fromCharCode(v) : (c === 'd' || c === 'i' || c === 'u') ? String(Math.trunc(v)) : String(v);
  if(w && s.length < +w) s = (fl.includes('-') ? s.padEnd(+w) : s.padStart(+w, fl.includes('0') ? '0' : ' ')); return s; }); }
const Serial = { baud:0,
  begin(b){ this.baud = b; __post({ t:'baud', b }); }, end(){}, flush(){ __flush(); }, setTimeout(){}, valueOf(){ return 1; },
  print(x, f){ __write(__fmt(x, f)); }, println(x, f){ __write((x === undefined ? '' : __fmt(x, f)) + '\\n'); },
  printf(fmt, ...a){ __write(__printf(fmt, ...a)); }, write(x){ __write(typeof x === 'number' ? String.fromCharCode(x) : String(x)); },
  available(){ return __sin.length; }, read(){ return __sin.length ? __sin.shift() : -1; }, peek(){ return __sin.length ? __sin[0] : -1; },
  readString(){ const s = String.fromCharCode(...__sin); __sin.length = 0; return s; },
  readStringUntil(c){ c = typeof c === 'number' ? c : String(c).charCodeAt(0); let i = __sin.indexOf(c); if(i < 0) i = __sin.length; const s = String.fromCharCode(...__sin.slice(0, i)); __sin.splice(0, i + 1); return s; },
  parseInt(){ const s = Serial.readString(); const m = s.match(/-?\\d+/); return m ? parseInt(m[0]) : 0; },
  parseFloat(){ const s = Serial.readString(); const m = s.match(/-?\\d+(\\.\\d+)?/); return m ? parseFloat(m[0]) : 0; },
};
const Serial1 = Serial, Serial2 = Serial, Serial3 = Serial, Wire = { begin(){}, beginTransmission(){}, endTransmission(){ return 0; }, write(){}, requestFrom(){ return 0; }, read(){ return 0; }, available(){ return 0; } };
String.prototype.toInt = function(){ return parseInt(this) || 0; };
String.prototype.toFloat = function(){ return parseFloat(this) || 0; };
String.prototype.equals = function(s){ return this == String(s); };
String.prototype.equalsIgnoreCase = function(s){ return this.toLowerCase() == String(s).toLowerCase(); };
String.prototype.c_str = function(){ return String(this); };
const EEPROM = { _m:new Array(4096).fill(255), begin(){ return true; }, read(a){ return this._m[a]; }, write(a, v){ this._m[a] = v & 255; }, update(a, v){ this._m[a] = v & 255; }, commit(){ return true; }, get(a, v){ return this._m[a]; }, put(a, v){ this._m[a] = v; }, length(){ return 4096; } };
const ESP = { restart(){ __post({ t:'serial', s:'\\nrst: software restart\\n' }); __run = false; }, getFreeHeap(){ return 280000; }, getChipModel(){ return 'ESP32-D0WD'; }, getCpuFreqMHz(){ return 240; } };
class Servo { attach(p){ this.p = p; this.a = 90; __use('servo', p); __post({ t:'servo', p, a:90 }); return 1; } write(a){ a = constrain(Math.round(a), 0, 180); this.a = a; __post({ t:'servo', p:this.p, a }); }
  writeMicroseconds(us){ this.write((us - 544) / (2400 - 544) * 180); } read(){ return this.a || 0; } attached(){ return this.p != null; } detach(){} setPeriodHertz(){} }
class DHT { constructor(p, type){ this.p = p; this.type = type; } begin(){ __use('dht', this.p); } readTemperature(f){ const t = __dht.t; return f ? t*9/5 + 32 : t; } readHumidity(){ return __dht.h; } computeHeatIndex(t){ return t; } }
class LiquidCrystal_I2C { constructor(a, c, r){ this.cols = c || 16; this.rows = r || 2; this.x = 0; this.y = 0; this.bl = true; this.lines = Array.from({ length:this.rows }, () => ' '.repeat(this.cols)); __use('lcd', 0, { cols:this.cols, rows:this.rows }); }
  _send(){ __post({ t:'lcd', lines:this.lines.slice(), bl:this.bl }); } init(){ this._send(); } begin(c, r){ this._send(); } backlight(){ this.bl = true; this._send(); } noBacklight(){ this.bl = false; this._send(); }
  clear(){ this.lines = this.lines.map(() => ' '.repeat(this.cols)); this.x = this.y = 0; this._send(); } home(){ this.x = this.y = 0; } setCursor(x, y){ this.x = x; this.y = Math.min(y, this.rows - 1); }
  print(v, f){ const s = __fmt(v, f); for(const ch of s){ if(this.x < this.cols){ const L = this.lines[this.y]; this.lines[this.y] = L.slice(0, this.x) + ch + L.slice(this.x + 1); } this.x++; } this._send(); }
  write(c){ this.print(typeof c === 'number' ? String.fromCharCode(c) : c); } display(){} noDisplay(){} cursor(){} noCursor(){} blink(){} noBlink(){} createChar(){} scrollDisplayLeft(){} scrollDisplayRight(){} }
class LiquidCrystal extends LiquidCrystal_I2C { constructor(){ super(0, 16, 2); } begin(c, r){ this.cols = c || 16; this.rows = r || 2; this.lines = Array.from({ length:this.rows }, () => ' '.repeat(this.cols)); this._send(); } }
const __ip = { toString(){ return '192.168.1.42'; } };
const WiFi = { _s:null, _t:0,
  begin(ssid){ this._s = ssid; this._t = millis(); __post({ t:'wifi', state:'connecting', ssid:String(ssid) }); setTimeout(() => __post({ t:'wifi', state:'connected', ssid:String(ssid), ip:'192.168.1.42' }), 1500); return WL_DISCONNECTED; },
  status(){ return this._s != null && millis() - this._t >= 1500 ? WL_CONNECTED : WL_DISCONNECTED; }, isConnected(){ return this.status() === WL_CONNECTED; },
  localIP(){ return __ip; }, macAddress(){ return '24:6F:28:AB:CD:EF'; }, RSSI(i){ return i === undefined ? -52 : [-48, -61, -70, -83][i] ?? -90; },
  SSID(i){ return i === undefined ? String(this._s) : ['MyHomeWiFi', 'Neighbour_5G', 'CoffeeShop', 'SchoolNet'][i] ?? ''; }, scanNetworks(){ return 4; }, encryptionType(){ return 3; },
  mode(){}, disconnect(){ this._s = null; __post({ t:'wifi', state:'off' }); }, setHostname(){}, softAP(s){ __post({ t:'wifi', state:'ap', ssid:String(s), ip:'192.168.4.1' }); return true; }, softAPIP(){ return { toString(){ return '192.168.4.1'; } }; } };
const __routes = {};
class WebServer { constructor(port){ this.port = port || 80; this._args = {}; } on(path, a, b){ __routes[path] = typeof a === 'function' ? a : b; __post({ t:'routes', list:Object.keys(__routes) }); }
  onNotFound(fn){ __routes['*'] = fn; } begin(){ __post({ t:'routes', list:Object.keys(__routes).filter(r => r !== '*') }); } handleClient(){ return __y(); }
  send(code, type, body){ __post({ t:'web', code, type:String(type||''), body:String(body === undefined ? '' : body) }); }
  arg(n){ return this._args[n] ?? ''; } hasArg(n){ return n in this._args; } uri(){ return this._uri || '/'; } sendHeader(){} }
const WiFiServer = WebServer;
async function __visit(path){
  const [p, q] = String(path).split('?'); const fn = __routes[p] || __routes['*'];
  for(const k in __routes) {} const srv = __srv(); if(srv){ srv._args = Object.fromEntries(new URLSearchParams(q || '')); srv._uri = p; }
  if(!fn){ __post({ t:'web', code:404, type:'text/plain', body:'Not found: ' + p }); return; }
  try{ await fn(); }catch(e){ __err(e); }
}
let __srvRef = null; const __srv = () => __srvRef;
const __OrigWS = WebServer;
onmessage = e => { const m = e.data;
  if(m.t === 'in'){ const old = __in[m.p] === undefined ? (__mode[m.p] === INPUT_PULLUP ? 1 : 0) : __in[m.p]; __in[m.p] = m.v; const irq = __irq[m.p];
    if(irq && old !== m.v && (irq.mode === CHANGE || (irq.mode === RISING && m.v) || (irq.mode === FALLING && !m.v))) Promise.resolve(irq.fn()).catch(__err); }
  else if(m.t === 'an') __an[m.p] = m.v;
  else if(m.t === 'touch') __touch[m.p] = m.v;
  else if(m.t === 'ultra') __ultra = m.v;
  else if(m.t === 'dht'){ __dht.t = m.temp; __dht.h = m.hum; }
  else if(m.t === 'serialIn'){ for(const ch of m.s) __sin.push(ch.charCodeAt(0)); }
  else if(m.t === 'visit') __visit(m.path);
};
function __err(e){ __flush(); if(e && e.message === '__sleep'){ __post({ t:'done' }); return; } let line = 0; const st = String(e && e.stack || ''); const mm = st.match(/(?:blob:[^\\n]*?|<anonymous>):(\\d+):\\d+/); if(mm) line = +mm[1]; __post({ t:'err', msg: String(e && e.message || e), line }); __run = false; }
`;
}

/* ---------- running ---------- */
function cxRun() {
  cxStop(true);
  const code = document.getElementById('cx-code').value;
  try {
    localStorage.setItem('cx_code_' + CX.board, code);
  } catch (e) {}
  CX.parts = {};
  CX.order = [];
  CX.serial = '';
  CX.lcd = null;
  CX.routes = [];
  CX.web = null;
  CX.err = null;
  CX.wifi = null;
  CX.pins = {};
  const { js, unsupported } = cxTranspile(code);
  if (unsupported.length) {
    CX.err = {
      msg: `Line ${unsupported[0]}: pointers (->), structs, classes and templates aren't supported in the simulator yet. Use plain variables, arrays and functions.`,
      line: unsupported[0],
    };
    cxRender();
    return;
  }
  const rt = cxRuntime(CX.board);
  const head = rt + '\n(async () => { try {\n';
  CX.lineOff = head.split('\n').length - 1;
  const fns = js.match(/async function (\w+)/g) || [];
  if (/WebServer\s+(\w+)/.test(code)) {
    const sv = code.match(/WebServer\s+(\w+)/)[1];
  }
  const srvName = (code.match(/\bWebServer\s+(\w+)/) || [])[1];
  const tail = `\n;${srvName ? `__srvRef = ${srvName};` : ''}\nif (typeof setup === 'function') await setup();\n__flush();\nwhile (__run) { if (typeof loop === 'function') await loop(); else break; await __y(); }\n__flush(); __post({ t:'done' });\n} catch (e) { __err(e); } })();`;
  const blob = new Blob([head + js + tail], { type: 'text/javascript' });
  const url = URL.createObjectURL(blob);
  let w;
  try {
    w = new Worker(url);
  } catch (e) {
    CX.err = { msg: 'Your browser could not start the simulator: ' + e.message };
    cxRender();
    return;
  }
  CX.worker = w;
  CX.running = true;
  CX.started = Date.now();
  w.onmessage = (e) => cxMsg(e.data);
  w.onerror = (e) => {
    e.preventDefault();
    const line = e.lineno ? e.lineno - CX.lineOff : 0;
    CX.err = { msg: cxFriendly(e.message || 'Error'), line: line > 0 ? line : 0 };
    cxStop(true);
    cxRender();
  };
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  const board = CX_BOARDS[CX.board];
  if (board.onboardLed) cxEnsurePart('led', board.led, { builtin: true });
  cxRender();
}
function cxFriendly(msg) {
  msg = String(msg).replace(/^Uncaught\s+/, '');
  let m = msg.match(/(\w+) is not defined/);
  if (m)
    return `“${m[1]}” is not known. Check the spelling (Arduino is case-sensitive: digitalWrite, not digitalwrite), or this library function isn't simulated yet.`;
  m = msg.match(
    /Unexpected token|missing \) |Unexpected identifier|Unexpected end of input|Invalid or unexpected token/,
  );
  if (m) return `Syntax problem: ${msg}. Look for a missing ; ( ) { } or quote near this line.`;
  if (/Assignment to constant/.test(msg))
    return 'You changed a value that was declared const. Remove “const” if it needs to change.';
  if (/has already been declared/.test(msg)) return msg + ' — the same name is declared twice.';
  return msg;
}
function cxStop(quiet) {
  if (CX.worker) {
    CX.worker.terminate();
    CX.worker = null;
  }
  CX.running = false;
  Object.keys(CX.osc).forEach((p) => cxNoTone(p));
  if (!quiet) cxRender();
}
function cxSend(m) {
  if (CX.worker) CX.worker.postMessage(m);
}

/* ---------- parts ---------- */
const CX_COLORS = ['#ef4444', '#22c55e', '#eab308', '#3b82f6', '#f97316', '#a855f7', '#ffffff'];
function cxEnsurePart(kind, p, extra) {
  const key = kind + ':' + p;
  if (
    kind !== 'led' &&
    CX.parts['led:' + p] &&
    !CX.parts['led:' + p].builtin &&
    ['buzzer', 'servo'].includes(kind)
  ) {
    delete CX.parts['led:' + p];
    CX.order = CX.order.filter((k) => k !== 'led:' + p);
  }
  if (kind === 'led' && (CX.parts['buzzer:' + p] || CX.parts['servo:' + p])) return null;
  if (!CX.parts[key]) {
    const n = CX.order.filter((k) => k.startsWith('led:') && !CX.parts[k].builtin).length;
    CX.parts[key] = Object.assign(
      { kind, p, v: 0, color: kind === 'led' ? CX_COLORS[n % CX_COLORS.length] : null },
      extra || {},
    );
    CX.order.push(key);
    if (kind === 'pot') {
      CX.parts[key].val = Math.round(((extra && extra.max) || 1023) / 2);
    }
    if (kind === 'touch') CX.parts[key].val = 70;
  }
  return CX.parts[key];
}
function cxMsg(m) {
  const board = CX_BOARDS[CX.board];
  const builtIn = board.onboardLed && m.p === board.led ? { builtin: true } : null;
  switch (m.t) {
    case 'mode':
      if (m.m === 1 && !CX.parts['buzzer:' + m.p] && !CX.parts['servo:' + m.p])
        cxEnsurePart('led', m.p, builtIn);
      else if (m.m !== 1) cxEnsurePart('button', m.p, { pull: m.m === 2 });
      break;
    case 'pin': {
      CX.pins[m.p] = m.v;
      const pt = cxEnsurePart(
        'led',
        m.p,
        builtIn,
      );
      if (pt) pt.v = m.v;
      break;
    }
    case 'pwm': {
      CX.pins[m.p] = m.v;
      const pt = cxEnsurePart(
        'led',
        m.p,
        builtIn,
      );
      if (pt) pt.v = m.v;
      break;
    }
    case 'use':
      if (m.kind === 'button') {
        const b = CX.parts['button:' + m.p];
        if (b) b.pull = m.pull;
        else cxEnsurePart('button', m.p, { pull: m.pull });
      } else if (m.kind === 'pot') cxEnsurePart('pot', m.p, { max: m.max });
      else if (m.kind === 'ultra') {
        delete CX.parts['button:' + m.p];
        CX.order = CX.order.filter((k) => k !== 'button:' + m.p);
        cxEnsurePart('ultra', m.p, { val: 50 });
      } else if (m.kind === 'dht') {
        cxEnsurePart('dht', m.p, { temp: 24, hum: 55 });
      } else if (m.kind === 'lcd') {
        CX.lcd = CX.lcd || {
          lines: [' '.repeat(m.cols || 16), ' '.repeat(m.cols || 16)],
          bl: true,
        };
      } else if (m.kind === 'touch') cxEnsurePart('touch', m.p);
      else if (m.kind === 'servo') cxEnsurePart('servo', m.p, { a: 90 });
      break;
    case 'servo': {
      const s = cxEnsurePart('servo', m.p, { a: 90 });
      s.a = m.a;
      break;
    }
    case 'tone': {
      const b = cxEnsurePart('buzzer', m.p);
      b.v = 1;
      b.f = m.f;
      cxTone(m.p, m.f, m.d);
      break;
    }
    case 'notone': {
      const b = CX.parts['buzzer:' + m.p];
      if (b) b.v = 0;
      cxNoTone(m.p);
      break;
    }
    case 'lcd':
      CX.lcd = { lines: m.lines, bl: m.bl };
      break;
    case 'serial':
      CX.serial = (CX.serial + m.s).slice(-30000);
      cxSerialPaint();
      return;
    case 'baud':
      CX.baud = m.b;
      break;
    case 'wifi':
      CX.wifi = m;
      break;
    case 'routes':
      CX.routes = m.list;
      break;
    case 'web':
      CX.web = m;
      cxWebPaint();
      return;
    case 'err':
      CX.err = { msg: cxFriendly(m.msg), line: m.line ? m.line - CX.lineOff : 0 };
      cxStop(true);
      break;
    case 'done':
      CX.running = false;
      break;
  }
  cxQueue();
}
function cxQueue() {
  if (!CX.raf)
    CX.raf = requestAnimationFrame(() => {
      CX.raf = 0;
      cxPaintBench();
    });
}
function cxTone(p, f, d) {
  if (CX.muted) return;
  try {
    CX.audio = CX.audio || new (window.AudioContext || window.webkitAudioContext)();
    cxNoTone(p, true);
    const o = CX.audio.createOscillator(),
      g = CX.audio.createGain();
    o.type = 'square';
    o.frequency.value = Math.max(20, Math.min(20000, f || 440));
    g.gain.value = 0.04;
    o.connect(g).connect(CX.audio.destination);
    o.start();
    CX.osc[p] = o;
    if (d)
      setTimeout(() => {
        if (CX.osc[p] === o) {
          cxNoTone(p);
          const b = CX.parts['buzzer:' + p];
          if (b) {
            b.v = 0;
            cxQueue();
          }
        }
      }, d);
  } catch (e) {}
}
function cxNoTone(p, keep) {
  const o = CX.osc[p];
  if (o) {
    try {
      o.stop();
    } catch (e) {}
    delete CX.osc[p];
  }
}

/* ---------- screen ---------- */
function openCircuitLab(code, board) {
  if (board && board !== CX.board) cxSetBoard(board);
  else showScreen('circuit');
  if (code) {
    document.getElementById('cx-code').value = code;
    cxGutter();
    cxRun();
  }
}
function cxSaveDraft() {
  const editor = document.getElementById('cx-code');
  const screen = document.getElementById('screen-circuit');
  if (!editor || screen?.dataset.board !== CX.board) return;
  try {
    localStorage.setItem('cx_code_' + CX.board, editor.value);
  } catch (error) {}
}
function cxSetBoard(b, focusPicker = false) {
  if (!Object.hasOwn(CX_BOARDS, b)) return;
  cxSaveDraft();
  cxStop(true);
  CX.board = b;
  CX.parts = {};
  CX.order = [];
  CX.serial = '';
  CX.err = null;
  CX.lcd = null;
  CX.routes = [];
  CX.web = null;
  CX.wifi = null;
  CX.pins = {};
  showScreen('circuit');
  if (focusPicker) document.getElementById('cx-board-choice').focus();
}
function cxLoadExample(name) {
  if (!name) return;
  cxStop(true);
  document.getElementById('cx-code').value = CX_EXAMPLES[CX.board][name];
  cxGutter();
  cxRun();
}
function renderCircuitLab() {
  const el = document.getElementById('screen-circuit'),
    B = CX_BOARDS[CX.board];
  if (!el.dataset.built || el.dataset.board !== CX.board) {
    let saved = null;
    try {
      saved = localStorage.getItem('cx_code_' + CX.board);
    } catch (e) {}
    el.dataset.built = '1';
    el.dataset.board = CX.board;
    el.innerHTML = `
    <div class="bg-gradient-to-br from-teal-700 to-slate-900 text-white">
      <div class="max-w-7xl mx-auto px-4 py-5 flex flex-wrap items-center gap-3">
        <div class="flex-1 min-w-[14rem]"><h1 class="text-2xl font-extrabold">${moduleIcon('plug', 'md')} Circuit Lab — Arduino & ESP32 simulator</h1><p class="text-white/80 text-sm">Write real Arduino code and run it on a virtual board. LEDs, buttons, sensors, a buzzer, a servo, an LCD and the Serial Monitor appear as your code uses them.</p></div>
        <div class="w-full sm:w-auto">
          <label for="cx-board-choice" class="block text-sm font-bold mb-1">Development board</label>
          <select id="cx-board-choice" onchange="cxSetBoard(this.value, true)" class="w-full rounded-lg bg-white text-slate-900 px-3 py-2 border border-slate-300">${Object.entries(
          CX_BOARDS,
        )
          .map(
            ([k, b]) =>
              `<option value="${k}" ${CX.board === k ? 'selected' : ''}>${b.name}</option>`,
          )
          .join('')}</select></div>
      </div>
    </div>
    <div class="max-w-7xl mx-auto px-4 py-5 grid lg:grid-cols-2 gap-5">
      <div class="min-w-0">
        <div class="flex flex-wrap items-center gap-2 mb-2">
          <button id="cx-run" onclick="cxRun()" class="bg-emerald-600 hover:bg-emerald-700 text-white font-bold px-5 py-2 rounded-xl text-sm">▶ Run</button>
          <button onclick="cxStop()" class="bg-rose-600 hover:bg-rose-700 text-white font-bold px-4 py-2 rounded-xl text-sm">⏹ Stop</button>
          <select aria-label="Sketch examples" onchange="cxLoadExample(this.value);this.value=''" class="border border-slate-200 rounded-xl px-2 py-2 text-sm bg-white"><option value="">📂 Examples…</option>${Object.keys(
            CX_EXAMPLES[CX.board],
          )
            .map((n) => `<option>${n}</option>`)
            .join('')}</select>
          <span class="flex-1"></span>
          <button onclick="cxDownload()" class="pbtn" title="Download as an .ino sketch for the real Arduino IDE">⬇️ .ino</button>
          <button onclick="CX.muted=!CX.muted;this.textContent=CX.muted?'🔇':'🔊';if(CX.muted)Object.keys(CX.osc).forEach(p=>cxNoTone(p))" class="pbtn" title="Buzzer sound">${CX.muted ? '🔇' : '🔊'}</button>
        </div>
        <div class="flex rounded-2xl overflow-hidden border border-slate-700 bg-slate-950 shadow-lg" style="height:min(62vh,560px)">
          <pre id="cx-gutter" class="select-none text-right text-slate-600 text-xs leading-5 font-mono py-3 pl-2 pr-2 overflow-hidden bg-slate-900 m-0" aria-hidden="true"></pre>
          <textarea id="cx-code" aria-label="Arduino sketch editor" spellcheck="false" autocapitalize="off" autocomplete="off" data-notr class="flex-1 min-w-0 resize-none bg-transparent text-slate-100 text-xs leading-5 font-mono p-3 outline-none whitespace-pre overflow-auto" oninput="cxGutter()" onscroll="document.getElementById('cx-gutter').scrollTop=this.scrollTop" onkeydown="cxKey(event)"></textarea>
        </div>
        <div id="cx-error"></div>
        <p class="text-[11px] text-slate-400 mt-2">Tip: Ctrl+Enter runs your code. Supported: setup/loop, variables, arrays, functions, if/for/while/switch, pinMode, digitalWrite/Read, analogWrite/Read, delay, millis, Serial, tone, map, random, interrupts, Servo, DHT, LiquidCrystal(_I2C), EEPROM, and on ESP32: WiFi, WebServer, ledc, touchRead. <a href="https://wokwi.com/projects/new/${B.wokwi}" target="_blank" rel="noopener" class="underline">Open Wokwi ↗</a></p>
      </div>
      <div class="min-w-0 space-y-4">
        <div id="cx-board-model"></div>
        <div id="cx-bench"></div>
        <div class="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
          <div class="flex items-center gap-2 px-3 py-2 border-b border-slate-100 bg-slate-50"><span class="font-bold text-sm text-slate-800 flex-1">🖥️ Serial Monitor <span id="cx-baud" class="text-xs text-slate-400 font-normal"></span></span><button onclick="CX.serial='';cxSerialPaint()" class="text-xs font-bold text-slate-500 hover:text-slate-800">Clear</button></div>
          <pre id="cx-serial" class="h-48 overflow-auto bg-slate-950 text-emerald-300 text-xs font-mono p-3 m-0 whitespace-pre-wrap" data-notr></pre>
          <form onsubmit="event.preventDefault();cxSerialSend()" class="flex gap-2 p-2 border-t border-slate-100" data-notr><input id="cx-serial-in" placeholder="Type a message for Serial.read()…" class="flex-1 min-w-0 border border-slate-200 rounded-lg px-2 py-1.5 text-sm font-mono"><button class="bg-slate-900 text-white text-sm font-bold px-3 rounded-lg">Send</button></form>
        </div>
        <div id="cx-web"></div>
      </div>
    </div>`;
    document.getElementById('cx-code').value =
      saved ?? Object.values(CX_EXAMPLES[CX.board])[0];
    cxGutter();
  }
  cxRender();
}
function cxRender() {
  const err = document.getElementById('cx-error');
  if (!err) return;
  err.innerHTML = CX.err
    ? `<div class="mt-2 rounded-xl bg-rose-50 border border-rose-200 p-3 text-sm text-rose-800"><b>⚠️ ${CX.err.line ? 'Line ' + CX.err.line + ': ' : ''}</b>${escHtml(CX.err.msg)}</div>`
    : '';
  const rb = document.getElementById('cx-run');
  if (rb) rb.textContent = CX.running ? '↻ Restart' : '▶ Run';
  cxGutter();
  cxPaintBench();
  cxSerialPaint();
  cxWebPaint();
}
function cxGutter() {
  const t = document.getElementById('cx-code'),
    g = document.getElementById('cx-gutter');
  if (!t || !g) return;
  const n = t.value.split('\n').length,
    bad = CX.err && CX.err.line;
  g.innerHTML = Array.from({ length: n }, (_, i) =>
    i + 1 === bad ? `<span class="text-rose-400 font-bold">▶${i + 1}</span>` : String(i + 1),
  ).join('\n');
  g.scrollTop = t.scrollTop;
}
function cxKey(e) {
  const t = e.target;
  if (e.key === 'Tab') {
    e.preventDefault();
    const s = t.selectionStart;
    t.setRangeText('  ', s, t.selectionEnd, 'end');
    cxGutter();
  } else if (e.key === 'Enter' && (e.ctrlKey || e.metaKey)) {
    e.preventDefault();
    cxRun();
  } else if (e.key === 'Enter') {
    const s = t.selectionStart,
      line = t.value.slice(0, s).split('\n').pop(),
      ind = (line.match(/^\s*/) || [''])[0] + (/\{\s*$/.test(line) ? '  ' : '');
    e.preventDefault();
    t.setRangeText('\n' + ind, s, t.selectionEnd, 'end');
    cxGutter();
  }
}
function cxDownload() {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(
    new Blob([document.getElementById('cx-code').value], { type: 'text/plain' }),
  );
  a.download = 'sketch.ino';
  a.click();
}
function cxSerialPaint() {
  const s = document.getElementById('cx-serial');
  if (!s) return;
  const atEnd = s.scrollTop + s.clientHeight >= s.scrollHeight - 20;
  s.textContent = CX.serial || (CX.running ? '' : 'Serial output appears here. Press ▶ Run.');
  if (atEnd) s.scrollTop = s.scrollHeight;
  const b = document.getElementById('cx-baud');
  if (b) b.textContent = CX.baud ? '· ' + CX.baud + ' baud' : '';
}
function cxSerialSend() {
  const i = document.getElementById('cx-serial-in');
  if (!i.value) return;
  cxSend({ t: 'serialIn', s: i.value + '\n' });
  CX.serial += '> ' + i.value + '\n';
  cxSerialPaint();
  i.value = '';
}
function cxWebPaint() {
  const w = document.getElementById('cx-web');
  if (!w) return;
  if (CX.board !== 'esp32' || (!CX.wifi && !CX.routes.length)) {
    w.innerHTML = '';
    return;
  }
  const st = CX.wifi
    ? CX.wifi.state === 'connected'
      ? `🟢 Connected to “${escHtml(CX.wifi.ssid)}” · IP ${CX.wifi.ip}`
      : CX.wifi.state === 'ap'
        ? `📶 Access point “${escHtml(CX.wifi.ssid)}” · ${CX.wifi.ip}`
        : CX.wifi.state === 'connecting'
          ? `🟡 Connecting to “${escHtml(CX.wifi.ssid)}”…`
          : '⚪ Wi-Fi off'
    : '';
  w.innerHTML = `<div class="rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden">
    <div class="px-3 py-2 border-b border-slate-100 bg-slate-50 text-sm"><b>📡 Wi-Fi & web server</b> <span class="text-xs text-slate-500 ml-2">${st}</span></div>
    ${
      CX.routes.length
        ? `<div class="p-3"><p class="text-xs text-slate-500 mb-2">Your ESP32 serves these pages. Click one to open it in the mini browser (simulated network):</p>
      <div class="flex flex-wrap gap-2">${CX.routes.map((r) => `<button onclick="cxVisit('${escHtml(r)}')" class="pbtn font-mono">http://192.168.1.42${escHtml(r)}</button>`).join('')}</div>
      ${
        CX.web
          ? `<div class="mt-3 rounded-xl border border-slate-300 overflow-hidden"><div class="bg-slate-100 px-2 py-1 text-[11px] font-mono text-slate-600">${CX.web.code} · ${escHtml(CX.web.type)}</div>
        ${/html/i.test(CX.web.type) ? `<iframe id="cx-web-frame" sandbox="allow-same-origin" class="w-full h-56 bg-white"></iframe>` : `<pre class="p-3 text-xs m-0 whitespace-pre-wrap">${escHtml(CX.web.body)}</pre>`}</div>`
          : ''
      }</div>`
        : ''
    }
  </div>`;
  const fr = document.getElementById('cx-web-frame');
  if (fr) {
    fr.srcdoc =
      '<base target="_self"><style>body{font-family:system-ui,sans-serif;padding:10px}</style>' +
      CX.web.body;
    fr.onload = () => {
      try {
        fr.contentDocument.querySelectorAll('a[href]').forEach((a) =>
          a.addEventListener('click', (ev) => {
            ev.preventDefault();
            const h = a.getAttribute('href');
            cxVisit(h.replace(/^https?:\/\/[^/]+/, '') || '/');
          }),
        );
        fr.contentDocument.querySelectorAll('form').forEach((f) =>
          f.addEventListener('submit', (ev) => {
            ev.preventDefault();
            const q = new URLSearchParams(new FormData(f)).toString();
            cxVisit((f.getAttribute('action') || '/') + (q ? '?' + q : ''));
          }),
        );
      } catch (e) {}
    };
  }
}
function cxVisit(path) {
  if (!CX.running) {
    CX.web = { code: 0, type: 'text/plain', body: 'The ESP32 is not running. Press ▶ Run first.' };
    cxWebPaint();
    return;
  }
  cxSend({ t: 'visit', path });
}

/* ---------- the bench: board + parts ---------- */
function cxPaintBench() {
  const el = document.getElementById('cx-bench');
  if (!el) return;
  const B = CX_BOARDS[CX.board];
  CircuitBoards.paint(document.getElementById('cx-board-model'), CX.board, CX.running, CX.pins);
  const parts = CX.order.map((k) => CX.parts[k]).filter((p) => p && !p.builtin);
  const pin = (p) => {
    if (CX.board === 'esp32') return 'GPIO ' + p;
    const a = Object.entries(B.apin).find(([, n]) => n === p);
    return a ? a[0] : 'pin ' + p;
  };
  const card = (inner, title) =>
    `<div class="rounded-xl border border-slate-200 bg-white p-3 text-center shadow-sm"><div class="min-h-[64px] flex items-center justify-center">${inner}</div><p class="text-[11px] font-bold text-slate-600 mt-1">${title}</p></div>`;
  const html = parts
    .map((pt) => {
      const k = pt.kind + ':' + pt.p;
      if (pt.kind === 'led') {
        const on = pt.v > 0,
          c = pt.color;
        return card(
          `<button onclick="cxLedColor('${k}')" title="Click to change colour" class="w-10 h-10 rounded-full border-2 border-black/10 transition" style="background:${on ? c : '#e2e8f0'};opacity:${on ? 0.35 + pt.v * 0.65 : 1};box-shadow:${on ? `0 0 ${8 + pt.v * 22}px ${c}` : 'none'}"></button>`,
          `💡 LED · ${pin(pt.p)}${pt.v > 0 && pt.v < 1 ? ' · ' + Math.round(pt.v * 100) + '%' : ''}`,
        );
      }
      if (pt.kind === 'button')
        return card(
          `<button onpointerdown="cxPress(${pt.p},1)" onpointerup="cxPress(${pt.p},0)" onpointerleave="cxPress(${pt.p},0)" class="w-14 h-14 rounded-full ${pt.down ? 'bg-rose-600 scale-95 shadow-inner' : 'bg-rose-500 shadow-lg'} border-4 border-slate-300 transition text-white text-[10px] font-bold select-none touch-none">${pt.down ? 'ON' : 'PUSH'}</button>`,
          `🔘 Button · ${pin(pt.p)}${pt.pull ? ' (pull-up)' : ''}`,
        );
      if (pt.kind === 'pot')
        return card(
          `<div class="w-full"><input type="range" min="0" max="${pt.max || 1023}" value="${pt.val}" oninput="cxAnalog(${pt.p},+this.value)" class="w-full accent-teal-600"><div class="text-sm font-mono font-bold text-slate-800">${pt.val}</div></div>`,
          `🎛️ Knob / sensor · ${pin(pt.p)}`,
        );
      if (pt.kind === 'touch')
        return card(
          `<button onpointerdown="cxTouch(${pt.p},12)" onpointerup="cxTouch(${pt.p},70)" onpointerleave="cxTouch(${pt.p},70)" class="w-14 h-14 rounded-xl ${pt.val < 30 ? 'bg-amber-400' : 'bg-amber-200'} border-2 border-amber-500 text-lg select-none touch-none">👆</button>`,
          `Touch pad · ${pin(pt.p)} = ${pt.val}`,
        );
      if (pt.kind === 'buzzer')
        return card(
          `<div class="text-4xl ${pt.v ? 'animate-pulse' : ''}">${pt.v ? '🔊' : '🔈'}</div>`,
          `Buzzer · ${pin(pt.p)}${pt.v && pt.f ? ' · ' + Math.round(pt.f) + ' Hz' : ''}`,
        );
      if (pt.kind === 'servo')
        return card(
          `<svg width="70" height="60" viewBox="0 0 70 60"><rect x="15" y="30" width="40" height="24" rx="4" fill="#1e3a8a"/><circle cx="35" cy="34" r="6" fill="#e2e8f0"/><g transform="rotate(${-(pt.a || 0)} 35 34)"><rect x="35" y="31" width="30" height="6" rx="3" fill="#f8fafc" stroke="#94a3b8"/></g></svg>`,
          `⚙️ Servo · ${pin(pt.p)} · ${pt.a || 0}°`,
        );
      if (pt.kind === 'ultra')
        return card(
          `<div class="w-full"><div class="text-2xl">📏</div><input type="range" min="2" max="400" value="${pt.val}" oninput="cxUltra(${pt.p},+this.value)" class="w-full accent-sky-600"><div class="text-sm font-mono font-bold">${pt.val} cm</div></div>`,
          `Distance sensor · echo ${pin(pt.p)}`,
        );
      if (pt.kind === 'dht')
        return card(
          `<div class="w-full text-left text-xs"><label>🌡️ ${pt.temp} °C<input type="range" min="-10" max="50" value="${pt.temp}" oninput="cxDht('${k}','temp',+this.value)" class="w-full accent-rose-500"></label><label>💧 ${pt.hum} %<input type="range" min="0" max="100" value="${pt.hum}" oninput="cxDht('${k}','hum',+this.value)" class="w-full accent-sky-500"></label></div>`,
          `DHT sensor · ${pin(pt.p)}`,
        );
      return '';
    })
    .join('');
  const lcd = CX.lcd
    ? `<div class="rounded-xl bg-emerald-900 p-3 shadow-inner"><div class="rounded-md ${CX.lcd.bl ? 'bg-lime-300' : 'bg-lime-900'} p-2 font-mono text-[15px] leading-6 text-slate-900 tracking-[0.18em] whitespace-pre overflow-hidden" data-notr>${CX.lcd.lines.map((l) => escHtml(l)).join('\n')}</div><p class="text-[11px] text-emerald-100 mt-1 text-center font-bold">LCD 16×2</p></div>`
    : '';
  el.innerHTML =
    `<div class="mt-3 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-3">
    <p class="text-xs font-bold text-slate-500 mb-2">🧩 Breadboard — parts connect automatically when your code uses a pin</p>
    ${lcd}
    ${parts.length ? `<div class="grid grid-cols-2 sm:grid-cols-3 gap-2 ${lcd ? 'mt-2' : ''}">${html}</div>` : lcd ? '' : `<p class="text-sm text-slate-400 text-center py-4">${CX.running ? 'No parts used yet.' : 'Press ▶ Run to start the board.'}</p>`}
  </div>`;
}
function cxLedColor(k) {
  const p = CX.parts[k];
  p.color = CX_COLORS[(CX_COLORS.indexOf(p.color) + 1) % CX_COLORS.length];
  cxQueue();
}
function cxPress(p, down) {
  const b = CX.parts['button:' + p];
  if (!b || !!b.down === !!down) return;
  b.down = !!down;
  cxSend({ t: 'in', p, v: b.pull ? (down ? 0 : 1) : down ? 1 : 0 });
  cxQueue();
}
function cxAnalog(p, v) {
  const a = CX.parts['pot:' + p];
  if (a) a.val = v;
  cxSend({ t: 'an', p, v });
  cxQueue();
}
function cxTouch(p, v) {
  const a = CX.parts['touch:' + p];
  if (!a || a.val === v) return;
  a.val = v;
  cxSend({ t: 'touch', p, v });
  cxQueue();
}
function cxUltra(p, v) {
  const a = CX.parts['ultra:' + p];
  if (a) a.val = v;
  cxSend({ t: 'ultra', v });
  cxQueue();
}
function cxDht(k, f, v) {
  const a = CX.parts[k];
  a[f] = v;
  cxSend({ t: 'dht', temp: a.temp, hum: a.hum });
  cxQueue();
}

// Does this code translate into something the simulator can run? (checked once per snippet)
const CX_OK = {};
function cxCompiles(code, board) {
  const key = board + '|' + code;
  if (key in CX_OK) return CX_OK[key];
  let ok = false;
  try {
    const t = cxTranspile(code);
    if (!t.unsupported.length) {
      new Function(
        'return (async()=>{' + cxRuntime(board).replace('"use strict";', '') + '\n' + t.js + '\n})',
      );
      ok = true;
    }
  } catch (e) {}
  return (CX_OK[key] = ok);
}

/* ---------- wiring into the site ---------- */
SCREENS.circuit = 'screen-circuit';
if (typeof NAV_FOR !== 'undefined') NAV_FOR.circuit = 'circuit';
const _showScreenCX = showScreen;
showScreen = function (name) {
  if (name !== 'circuit') {
    const screen = document.getElementById('screen-circuit');
    if (screen && !screen.classList.contains('hidden')) cxSaveDraft();
    if (CX.running) cxStop(true);
  }
  _showScreenCX.apply(this, arguments);
  if (name === 'circuit') renderCircuitLab();
};
window.addEventListener('pagehide', cxSaveDraft);
// "Run in the Circuit Lab" on Arduino and ESP32 lesson examples
const _renderLessonCX = renderLesson;
renderLesson = function () {
  const r = _renderLessonCX.apply(this, arguments);
  const k = state.topic,
    L = LIB[k] && LIB[k].L[state.idx],
    run = document.getElementById('lesson-example-run');
  let b = document.getElementById('lesson-example-cx');
  if (!b && run) {
    b = document.createElement('button');
    b.id = 'lesson-example-cx';
    b.className = 'hover:text-white font-bold text-teal-300 ml-3';
    run.parentNode.insertBefore(b, run.nextSibling);
  }
  if (b) {
    const ok =
      (k === 'arduino' || k === 'esp32') &&
      L &&
      L.x &&
      L.x.code &&
      /\w+\s*\(/.test(L.x.code) &&
      cxCompiles(L.x.code, k === 'esp32' ? 'esp32' : 'uno');
    b.classList.toggle('hidden', !ok);
    b.innerHTML = `${moduleIcon('plug')} Run in Circuit Lab`;
    b.onclick = () => openCircuitLab(L.x.code, k === 'esp32' ? 'esp32' : 'uno');
  }
  return r;
};
// a button on the Arduino and ESP32 subject pages
const _renderTopicCX = renderTopic;
renderTopic = function () {
  _renderTopicCX.apply(this, arguments);
  const bar = document.getElementById('hub-bar');
  if (!bar || !['arduino', 'esp32'].includes(state.topic)) return;
  const b = document.createElement('button');
  b.className =
    'bg-teal-400/90 hover:bg-teal-300 text-slate-900 border border-white/40 font-extrabold text-xs px-3 py-2 rounded-xl';
  b.innerHTML = `${moduleIcon('plug')} Try it in the simulator`;
  b.onclick = () => openCircuitLab(null, state.topic === 'esp32' ? 'esp32' : 'uno');
  bar.prepend(b);
};
if (typeof GUIDE !== 'undefined')
  GUIDE.splice(Math.min(4, GUIDE.length), 0, {
    id: 'circuit',
    icon: '🔌',
    title: 'Circuit Lab (Arduino & ESP32 simulator)',
    screen: 'circuit',
    what: 'Explore virtual Arduino Uno, Nano, Mega 2560 and ESP32 boards. Rotate the 3D board, select a pin to see its purpose, and run Arduino C++ sketches with virtual parts and a Serial Monitor.',
    steps: [
      'Open 🔌 Circuit Lab in the top bar (or 🔌 Try it in the simulator on the Arduino / ESP32 pages).',
      'Pick a development board and inspect its pins, voltage and wiring notes. Choose an example or write your own sketch.',
      'Press ▶ Run (Ctrl+Enter). Parts appear on the breadboard as your code uses pins.',
      'Hold the red buttons, drag the sliders and watch your code react. Type in the Serial Monitor to send text to Serial.read().',
      'Mistakes show the line number and a friendly hint. ⏹ Stop ends the program at once.',
      '⬇️ .ino downloads your sketch for the real Arduino IDE. On any Arduino/ESP32 lesson, 🔌 Run in Circuit Lab runs its example.',
    ],
    example:
      'Arduino Uno → Examples → Potentiometer + Serial → Run → drag the knob slider: the LED gets brighter and the Serial Monitor prints the values.',
  });
