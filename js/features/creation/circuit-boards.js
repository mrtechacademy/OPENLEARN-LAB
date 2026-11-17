/* Pin labels follow the manufacturer diagrams linked in each board's reference. */
const CircuitBoards = (() => {
  const range = (from, to, prefix = '') =>
    Array.from({ length: to - from + 1 }, (_, index) => prefix + (from + index));
  const analogMap = (count, offset) =>
    Object.fromEntries(range(0, count - 1, 'A').map((name, index) => [name, offset + index]));
  const row = (name, x, y, length, labels, vertical = false) => ({ name, x, y, length, labels, vertical });
  const power = ['NC', 'IOREF', 'RESET', '3V3', '5V', 'GND', 'GND', 'VIN'];
  const digital = ['SCL', 'SDA', 'AREF', 'GND', ...range(8, 13, 'D').reverse()];
  const avrPwm = [3, 5, 6, 9, 10, 11];
  const avrInterrupts = [2, 3];
  const avrBuses = { RX: 0, TX: 1, SDA: 18, SCL: 19, SS: 10, MOSI: 11, MISO: 12, SCK: 13 };
  const spiHeader = (x, y) => [
    row('ICSP, pins 1–5 odd', x, y, 6, ['CIPO', 'SCK', 'RESET'], true),
    row('ICSP, pins 2–6 even', x + 3.8, y, 6, ['5V', 'COPI', 'GND'], true),
  ];
  const connectorPower = 'Use the board’s recommended power input and a shared ground. Disconnect power before changing wiring.';
  const espHeaderLeft = '3V3 EN VP VN IO34 IO35 IO32 IO33 IO25 IO26 IO27 IO14 IO12 GND IO13 D2 D3 CMD 5V'.split(' ');
  const espHeaderRight = 'GND IO23 IO22 TX RX IO21 GND IO19 IO18 IO5 IO17 IO16 IO4 IO0 IO2 IO15 D1 D0 CLK'.split(' ');

  const boards = {
    uno: {
      name: 'Arduino Uno R3', short: 'Uno R3', print: 'UNO R3', color: '#087e88', ratio: '68.6 / 53.4',
      led: 13, onboardLed: true, adcMax: 1023, apin: analogMap(6, 14), pwm: avrPwm,
      interrupts: avrInterrupts, buses: avrBuses, wokwi: 'arduino-uno', defaultPin: 'D13',
      specs: {
        Microcontroller: 'ATmega328P · 8-bit AVR', 'Logic level': '5 V', Clock: '16 MHz',
        Memory: '32 KB flash · 2 KB SRAM · 1 KB EEPROM',
        'I/O': '14 labeled digital pins · 6 analog inputs · 6 PWM outputs',
        Connectors: 'USB-B, barrel jack and ICSP', 'Board size': '68.6 × 53.4 mm',
      },
      notes: [connectorPower, 'Use a series resistor with an external LED. The onboard L LED is on D13.', 'D0 and D1 are also used by the USB serial connection. A4 and A5 are shared with the SDA and SCL pins.'],
      headers: [
        row('Digital 8–13 and reference', 37, 8, 28, digital),
        row('Digital 0–7', 70, 8, 24, range(0, 7, 'D').reverse()),
        row('Power', 36, 91, 26, power),
        row('Analog', 72, 91, 22, range(0, 5, 'A')),
        ...spiHeader(88, 45),
      ],
      components: [
        ['USB-B', 'usb', 10, 30, 23, 26], ['DC jack', 'jack', 10, 78, 22, 18],
        ['ATmega328P', 'dip', 66, 58, 43, 21], ['USB bridge', 'chip', 32, 36, 13, 16],
        ['16 MHz', 'metal', 38, 58, 15, 8], ['RESET', 'switch', 19, 12, 8, 9],
        ['L', 'signal', 55, 26, 5, 5], ['ON', 'power', 78, 27, 5, 5],
      ],
      links: [['Arduino Uno R3 documentation', 'https://docs.arduino.cc/hardware/uno-rev3/'], ['Full pinout PDF', 'https://docs.arduino.cc/resources/pinouts/A000066-full-pinout.pdf']],
    },
    nano: {
      name: 'Arduino Nano', short: 'Nano', print: 'NANO', color: '#117989', ratio: '45 / 18',
      led: 13, onboardLed: true, adcMax: 1023, apin: analogMap(8, 14), pwm: avrPwm,
      interrupts: avrInterrupts, buses: avrBuses, inputOnly: [20, 21], wokwi: 'arduino-nano', defaultPin: 'A6',
      specs: {
        Microcontroller: 'ATmega328P · 8-bit AVR', 'Logic level': '5 V', Clock: '16 MHz',
        Memory: '32 KB flash · 2 KB SRAM · 1 KB EEPROM',
        'I/O': 'D0–D13 plus A0–A5 as digital I/O · 8 analog inputs · 6 PWM outputs',
        Connectors: 'Mini-B USB, breadboard headers and ICSP',
      },
      notes: [connectorPower, 'A6 and A7 are analog inputs only. A0–A5 can also work as digital pins.', 'The onboard L LED is on D13. This layout is for the classic Nano. Other Nano models use different pinouts and logic levels.'],
      headers: [
        row('Upper header', 15, 11, 79, ['D13', '3V3', 'AREF', ...range(0, 7, 'A'), '5V', 'RESET', 'GND', 'VIN']),
        row('Lower header', 15, 89, 79, [...range(2, 12, 'D').reverse(), 'GND', 'RESET', 'D0', 'D1']),
        ...spiHeader(90, 37),
      ],
      components: [
        ['Mini-B', 'usb', 8, 50, 20, 56], ['ATmega328P', 'chip', 55, 49, 17, 41],
        ['RESET', 'switch', 27, 48, 10, 24], ['16 MHz', 'metal', 70, 53, 8, 16],
        ['L', 'signal', 39, 40, 3, 9], ['ON', 'power', 39, 63, 3, 9],
      ],
      links: [['Arduino Nano documentation', 'https://docs.arduino.cc/hardware/nano/'], ['Full pinout PDF', 'https://docs.arduino.cc/resources/pinouts/A000005-full-pinout.pdf']],
    },
    mega: {
      name: 'Arduino Mega 2560 Rev3', short: 'Mega 2560', print: 'MEGA 2560', color: '#1462a4', ratio: '101.5 / 53.3',
      led: 13, onboardLed: true, adcMax: 1023, apin: analogMap(16, 54),
      pwm: [...range(2, 13).map(Number), 44, 45, 46], interrupts: [2, 3, 21, 20, 19, 18],
      buses: { RX: 0, TX: 1, SDA: 20, SCL: 21, SS: 53, MOSI: 51, MISO: 50, SCK: 52 },
      wokwi: 'arduino-mega', defaultPin: 'D22',
      specs: {
        Microcontroller: 'ATmega2560 · 8-bit AVR', 'Logic level': '5 V', Clock: '16 MHz',
        Memory: '256 KB flash · 8 KB SRAM · 4 KB EEPROM',
        'I/O': '54 digital pins · 16 analog inputs · 15 PWM outputs',
        Connectors: 'USB-B, barrel jack and ICSP', UARTs: '4 hardware serial ports',
      },
      notes: [connectorPower, 'The onboard L LED is on D13. Serial1 uses D19 RX and D18 TX, Serial2 uses D17 RX and D16 TX, and Serial3 uses D15 RX and D14 TX. They share the virtual Serial Monitor.', 'I²C uses D20 and D21. The SPI signals on D50–D53 differ from the Uno.'],
      headers: [
        row('Digital 8–13 and reference', 23, 8, 24, digital),
        row('Digital 0–7', 49, 8, 18, range(0, 7, 'D').reverse()),
        row('Communication', 70, 8, 17, range(14, 21, 'D')),
        row('Power', 22, 91, 18, power),
        row('Analog 0–7', 44, 91, 18, range(0, 7, 'A')),
        row('Analog 8–15', 66, 91, 18, range(8, 15, 'A')),
        row('Expansion, even digital pins', 91, 10, 80, ['5V', ...range(22, 52).map(Number).filter((n) => n % 2 === 0).map((n) => 'D' + n), 'GND'], true),
        row('Expansion, odd digital pins', 96, 10, 80, ['5V', ...range(23, 53).map(Number).filter((n) => n % 2 === 1).map((n) => 'D' + n), 'GND'], true),
        ...spiHeader(78, 56),
      ],
      components: [
        ['USB-B', 'usb', 7, 30, 17, 26], ['DC jack', 'jack', 7, 77, 17, 18],
        ['ATmega2560', 'chip', 57, 52, 25, 34], ['USB bridge', 'chip', 25, 36, 11, 15],
        ['16 MHz', 'metal', 35, 67, 10, 8], ['RESET', 'switch', 15, 12, 5, 9],
        ['L', 'signal', 44, 27, 3.5, 5], ['ON', 'power', 52, 27, 3.5, 5],
      ],
      links: [['Arduino Mega 2560 documentation', 'https://docs.arduino.cc/hardware/mega-2560/'], ['Full pinout PDF', 'https://docs.arduino.cc/resources/pinouts/A000067-full-pinout.pdf']],
    },
    esp32: {
      name: 'ESP32-DevKitC V4', short: 'ESP32 DevKitC', print: 'ESP32 DEVKITC V4', color: '#273648', ratio: '2.05 / 1',
      led: 2, onboardLed: false, adcMax: 4095, pwm: [], interrupts: null, inputOnly: [34, 35, 36, 39],
      apin: { A0: 36, A3: 39, A4: 32, A5: 33, A6: 34, A7: 35, A10: 4, A11: 0, A12: 2, A13: 15, A14: 13, A15: 12, A16: 14, A17: 27, A18: 25, A19: 26 },
      buses: { RX: 3, TX: 1, SDA: 21, SCL: 22, SS: 5, MOSI: 23, MISO: 19, SCK: 18 },
      wokwi: 'esp32', defaultPin: 'IO34',
      specs: {
        Module: 'ESP32-WROOM-32E', CPU: 'Dual-core Xtensa LX6 · up to 240 MHz',
        'Logic level': '3.3 V', Memory: '520 KB SRAM · 4/8/16 MB module flash options',
        Wireless: '2.4 GHz Wi-Fi · Bluetooth Classic and BLE',
        'I/O': 'Two 19-position headers · 12-bit ADC in Circuit Lab · LEDC PWM · touch · two DAC pins',
        Connectors: 'Micro-USB, EN reset and BOOT buttons',
      },
      notes: [
        'Use 3.3 V logic on GPIO. The 5V header is for power. Espressif specifies one power source at a time.',
        'GPIO34, 35, 36 and 39 are input-only on these headers and need external pull resistors if required.',
        'Prefer ADC1 for analog readings while Wi-Fi is active. GPIO0, 2, 5, 12 and 15 affect startup.',
        'The official DevKitC has a power LED. Circuit Lab uses a virtual external LED for the GPIO2 Blink example.',
      ],
      headers: [
        { ...row('J2', 7, 10, 85, [...espHeaderLeft].reverse()), reverse: true },
        { ...row('J3', 7, 90, 85, [...espHeaderRight].reverse()), reverse: true },
      ],
      components: [
        ['Micro-USB', 'usb', 7, 50, 17, 40], ['USB-UART', 'chip', 29, 50, 12, 29],
        ['EN', 'switch', 21, 25, 7, 14], ['BOOT', 'switch', 21, 74, 7, 14],
        ['ESP32-WROOM-32E', 'metal', 68, 50, 42, 52], ['Antenna', 'antenna', 92, 50, 12, 53],
        ['ON', 'power', 39, 25, 3, 8],
      ],
      links: [['Espressif DevKitC V4 pinout and power guide', 'https://docs.espressif.com/projects/esp-dev-kits/en/latest/esp32/esp32-devkitc/user_guide.html'], ['ESP32 GPIO restrictions', 'https://docs.espressif.com/projects/esp-idf/en/latest/esp32/api-reference/peripherals/gpio.html']],
    },
  };

  const fixed = {
    '3V3': ['power', '3.3 V rail.'],
    '5V': ['power', '5 V supply rail. Check the board guide before using it to power the board.'],
    VIN: ['power', 'External input to the board regulator. Use the range in the board guide.'],
    IOREF: ['power', 'Logic voltage reference for shields.'],
    GND: ['ground', 'Common ground for the board and attached parts.'],
    RESET: ['system', 'Reset input. Pulling it low restarts the microcontroller.'],
    EN: ['system', 'Chip enable and reset input. Pulling it low resets the ESP32.'],
    AREF: ['system', 'External analog reference input.'],
    NC: ['system', 'No connection.'],
  };
  const flash = { D0: 7, D1: 8, D2: 9, D3: 10, CMD: 11, CLK: 6 };
  const espAdc1 = [36, 39, 32, 33, 34, 35];
  const espAdc2 = [4, 0, 2, 15, 13, 12, 14, 27, 25, 26];
  const espTouch = [4, 0, 2, 15, 13, 12, 14, 27, 33, 32];
  const kindLabels = { digital: 'Digital', analog: 'Analog', power: 'Power', ground: 'Ground', system: 'System' };

  function pinInfo(key, label) {
    const board = boards[key];
    if (Object.hasOwn(fixed, label)) {
      const [kind, description] = fixed[label];
      return { label, kind, description };
    }
    if (key === 'esp32' && Object.hasOwn(flash, label)) {
      return { label, kind: 'system', description: 'GPIO ' + flash[label] + ' connects to module flash. Leave this pin unused.' };
    }
    const bus = { CIPO: 'MISO', COPI: 'MOSI' }[label] || label;
    const signal = key === 'esp32'
      ? ({ VP: 36, VN: 39 }[label] ?? board.buses[bus] ?? Number(label.slice(2)))
      : (board.apin[label] ?? board.buses[bus] ?? Number(label.slice(1)));
    const analog = Object.entries(board.apin).find(([, value]) => signal === value)?.[0];
    const roles = [];
    const inputOnly = key === 'esp32' ? signal >= 34 : key === 'nano' && ['A6', 'A7'].includes(analog);
    if (key === 'esp32') {
      roles.push('GPIO ' + signal, inputOnly ? 'input only, no internal pulls' : 'digital input/output, LEDC PWM');
      if (espAdc1.includes(signal)) roles.push('ADC1');
      if (espAdc2.includes(signal)) roles.push('ADC2, shared with Wi-Fi');
      if (espTouch.includes(signal)) roles.push('touch T' + espTouch.indexOf(signal));
      if ([25, 26].includes(signal)) roles.push('DAC' + (signal - 24));
      if ([0, 2, 5, 12, 15].includes(signal)) roles.push('boot strapping pin');
      if (signal === 0) roles.push('BOOT button');
      if ([1, 3].includes(signal)) roles.push('USB serial');
    } else {
      roles.push(inputOnly ? 'analog input only' : 'digital input/output');
      if (analog && !inputOnly) roles.push('analog input ' + analog);
      if (board.pwm.includes(signal)) roles.push('PWM output');
      if (board.interrupts.includes(signal)) roles.push('external interrupt');
      if (signal === board.led) roles.push('onboard L LED');
      if (key === 'mega' && signal >= 14 && signal <= 19) {
        roles.push('Serial' + (3 - Math.floor((signal - 14) / 2)) + (signal % 2 ? ' RX' : ' TX'));
      }
    }
    for (const [name, number] of Object.entries(board.buses)) {
      if (number === signal) roles.push((['SDA', 'SCL'].includes(name) ? 'I²C ' : ['RX', 'TX'].includes(name) ? 'UART ' : 'SPI ') + name);
    }
    if (key === 'esp32' && analog) roles.push('Arduino alias ' + analog);
    return { label, signal, kind: analog ? 'analog' : 'digital', description: roles.join(' · ') };
  }

  function pinsFor(key) {
    return boards[key].headers.flatMap((header, group) =>
      header.labels.map((label, index) => {
        const shift = index * header.length / (header.labels.length - 1);
        const position = header.reverse ? header.labels.length - index : index + 1;
        return {
          ...pinInfo(key, label), id: group + '-' + index, header: header.name, position,
          x: header.x + (header.vertical ? 0 : shift),
          y: header.y + (header.vertical ? shift : 0),
        };
      }),
    );
  }

  let view;
  const escapeText = (value) => String(value).replace(/[&<>"']/g, (character) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);

  function mount(host, key) {
    const board = boards[key];
    const pins = pinsFor(key);
    host.dataset.board = key;
    host.innerHTML = `
      <section class="cxb-panel" aria-label="Board explorer">
        <div class="cxb-heading">
          <div><h2>${topicIcon(key === 'esp32' ? 'esp32' : 'arduino', 'md')} ${board.name}</h2><p>${board.specs['Logic level']} logic · ${board.specs.Microcontroller?.split(' · ')[0] || board.specs.Module}</p></div>
          <span class="cxb-state">Stopped</span>
        </div>
        <div class="cxb-stage" tabindex="0" aria-label="3D board. Use arrow keys to rotate." data-notr>
          <div class="cxb-board" style="--pcb:${board.color};--ratio:${board.ratio}">
            <div class="cxb-pcb"></div>
            <span class="cxb-silkscreen">${board.print}</span>
            ${key !== 'nano' ? [ [5, 6], [5, 93], [96, 6], [96, 93] ].map(([x, y]) =>
              `<span class="cxb-hole" style="--x:${x}%;--y:${y}%"></span>`).join('') : ''}
            ${board.components.map(([label, type, x, y, w, h]) =>
              `<span class="cxb-component cxb-${type}" title="${label}" style="--x:${x}%;--y:${y}%;--w:${w}%;--h:${h}%">${label}</span>`).join('')}
            ${pins.map((pin) => `<button type="button" tabindex="-1" class="cxb-pin" data-pin="${pin.id}" data-kind="${pin.kind}" title="${pin.header} · ${pin.label}" aria-label="${pin.header} ${pin.label}" aria-pressed="false" style="--x:${pin.x}%;--y:${pin.y}%"></button>`).join('')}
          </div>
        </div>
        <div class="cxb-controls" role="group" aria-label="3D view controls">
          <button type="button" data-view="left" aria-label="Rotate left">↶</button>
          <button type="button" data-view="right" aria-label="Rotate right">↷</button>
          <button type="button" data-view="out" aria-label="Zoom out">−</button>
          <button type="button" data-view="in" aria-label="Zoom in">+</button>
          <button type="button" data-view="top" aria-pressed="false">Top view</button>
          <button type="button" data-view="reset">Reset view</button>
          <span class="cxb-hint">Drag to rotate. Pick a pin to inspect it.</span>
        </div>
        <div class="cxb-details">
          <label for="cxb-pin-select">Inspect a pin</label>
          <select id="cxb-pin-select">
            ${board.headers.map((header) => `<optgroup label="${header.name}">${pins
              .filter((pin) => pin.header === header.name)
              .sort((first, second) => first.position - second.position)
              .map((pin) => `<option value="${pin.id}">${pin.position} · ${pin.label}</option>`).join('')}</optgroup>`).join('')}
          </select>
          <div class="cxb-selection"><strong></strong><p></p><small></small></div>
          <div class="cxb-legend">${Object.entries(kindLabels).map(([kind, label]) =>
            `<span><i data-kind="${kind}" aria-hidden="true"></i>${label}</span>`).join('')}</div>
          <details>
            <summary>Board specs and wiring notes</summary>
            <dl>${Object.entries(board.specs).map(([name, value]) =>
              `<div><dt>${name}</dt><dd>${value}</dd></div>`).join('')}</dl>
            <ul>${board.notes.map((note) => `<li>${note}</li>`).join('')}</ul>
            <div class="cxb-sources">${board.links.map(([title, url]) =>
              `<a href="${url}" target="_blank" rel="noopener noreferrer">${title} ↗</a>`).join('')}</div>
          </details>
          <details>
            <summary>Full pin reference</summary>
            <div class="cxb-pin-list">
              ${board.headers.map((header) => `<h3>${header.name}</h3><ul>${pins
                .filter((pin) => pin.header === header.name)
                .sort((first, second) => first.position - second.position)
                .map((pin) => `<li><b>${pin.position} · ${pin.label}</b> <span>${escapeText(pin.description)}</span></li>`).join('')}</ul>`).join('')}
            </div>
          </details>
        </div>
      </section>`;

    const stage = host.querySelector('.cxb-stage');
    const model = host.querySelector('.cxb-board');
    const select = host.querySelector('select');
    const [pinTitle, pinText, pinStatus] = host.querySelector('.cxb-selection').children;
    const pads = new Map(Array.from(host.querySelectorAll('[data-pin]'), (button) => [button.dataset.pin, button]));
    const top = host.querySelector('[data-view="top"]');
    const status = host.querySelector('.cxb-state');
    const signalLed = host.querySelector('.cxb-signal');
    const powerLed = host.querySelector('.cxb-power');
    const initial = { tilt: 24, rotation: -9, zoom: 1 };
    let camera = { ...initial };
    let drag;
    let ignoreClick = false;
    let selected;
    let running = false;
    let values = {};

    function moveCamera() {
      model.style.setProperty('--tilt', camera.tilt + 'deg');
      model.style.setProperty('--rotation', camera.rotation + 'deg');
      model.style.setProperty('--zoom', camera.zoom);
      top.setAttribute('aria-pressed', String(camera.tilt === 0 && camera.rotation === 0));
    }

    function updatePinStatus() {
      if (!selected || selected.signal === undefined) { pinStatus.textContent = ''; return; }
      const value = values[selected.signal];
      const next = running && value !== undefined
        ? value > 0 && value < 1 ? 'Simulated output · PWM ' + Math.round(value * 100) + '%'
          : 'Simulated output · ' + (value ? 'HIGH' : 'LOW')
        : 'No active simulated output';
      if (pinStatus.textContent !== next) pinStatus.textContent = next;
    }

    function choose(id) {
      if (selected) pads.get(selected.id).setAttribute('aria-pressed', 'false');
      selected = pins.find((pin) => pin.id === id);
      if (!selected) return;
      pads.get(id).setAttribute('aria-pressed', 'true');
      select.value = id;
      pinTitle.textContent = selected.label + ' · ' + selected.header + ' · ' + kindLabels[selected.kind];
      pinText.textContent = selected.description;
      updatePinStatus();
    }

    function changeView(action) {
      if (action === 'left') camera.rotation -= 15;
      if (action === 'right') camera.rotation += 15;
      if (action === 'in') camera.zoom = Math.min(1.5, camera.zoom + 0.15);
      if (action === 'out') camera.zoom = Math.max(0.7, camera.zoom - 0.15);
      if (action === 'top') camera = top.getAttribute('aria-pressed') === 'true'
        ? { ...initial, zoom: camera.zoom } : { ...camera, tilt: 0, rotation: 0 };
      if (action === 'reset') camera = { ...initial };
      moveCamera();
    }

    host.querySelector('.cxb-controls').addEventListener('click', (event) => {
      const action = event.target.closest('[data-view]')?.dataset.view;
      if (action) changeView(action);
    });
    select.addEventListener('change', () => choose(select.value));
    stage.addEventListener('click', (event) => {
      const id = event.target.closest('[data-pin]')?.dataset.pin;
      if (id && !ignoreClick) choose(id);
    });
    stage.addEventListener('keydown', (event) => {
      if (event.target !== stage || !['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown', 'Home'].includes(event.key)) return;
      event.preventDefault();
      if (event.key === 'ArrowUp' || event.key === 'ArrowDown') {
        camera.tilt = Math.max(0, Math.min(66, camera.tilt + (event.key === 'ArrowUp' ? 8 : -8)));
        moveCamera();
      } else {
        changeView({ ArrowLeft: 'left', ArrowRight: 'right', Home: 'reset' }[event.key]);
      }
    });
    stage.addEventListener('pointerdown', (event) => {
      if (!event.isPrimary || event.button !== 0) return;
      ignoreClick = false;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, ...camera };
    });
    stage.addEventListener('pointermove', (event) => {
      if (!drag || event.pointerId !== drag.id) return;
      const dx = event.clientX - drag.x;
      const dy = event.clientY - drag.y;
      if (!ignoreClick && Math.hypot(dx, dy) < 6) return;
      if (!ignoreClick) stage.setPointerCapture(event.pointerId);
      ignoreClick = true;
      camera.rotation = drag.rotation + dx * 0.55;
      camera.tilt = Math.max(0, Math.min(66, drag.tilt - dy * 0.45));
      moveCamera();
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture', 'pointerleave']) {
      stage.addEventListener(event, () => { drag = null; });
    }
    choose((pins.find((pin) => pin.label === board.defaultPin) || pins[0]).id);
    moveCamera();
    view = {
      host,
      key,
      paint(active, outputs) {
        running = active;
        values = outputs;
        const label = running ? 'Running' : 'Stopped';
        if (status.textContent !== label) status.textContent = label;
        status.classList.toggle('active', running);
        for (const pin of pins) {
          pads.get(pin.id).classList.toggle('cxb-live', running && values[pin.signal] > 0);
        }
        powerLed?.classList.toggle('cxb-lit', running);
        signalLed?.classList.toggle('cxb-lit', running && values[board.led] > 0);
        updatePinStatus();
      },
    };
  }

  function paint(host, key, running, outputs) {
    if (!host) return;
    if (view?.host !== host || view.key !== key) mount(host, key);
    view.paint(running, outputs);
  }

  return { boards, pinsFor, paint };
})();
