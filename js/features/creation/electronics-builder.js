/* Board-specific visual projects. Uses the existing Circuit Lab to run sketches. */
const ElectronicsBuilder = (() => {
  const parts = {
    led: {label:'LED + resistor', color:'#b92758', wiring:'Connect LED through a 220 Ω resistor to the signal pin. Connect the short leg to GND.'},
    button: {label:'Push button', color:'#1b705f', wiring:'Connect one side to the signal pin and the other side to GND. The sketch uses the internal pull-up.'},
    knob: {label:'Potentiometer', color:'#6850ad', wiring:'Connect the middle pin to the signal pin. Connect the other two pins to power and GND.'},
    buzzer: {label:'Piezo buzzer', color:'#a35310', wiring:'Connect a small passive piezo to the signal pin and GND.'},
  };
  const boards = {
    uno: {label:'Arduino Uno', digital:[2,3,4,5,6,7,8,9,10,11,12,13], analog:['A0','A1','A2','A3','A4','A5'], power:'5 V'},
    esp32: {label:'ESP32 DevKit', digital:[4,16,17,18,19,21,22,23,25,26,27,32,33], analog:[32,33,34,35,36,39], power:'3.3 V'},
  };
  let boardKey, project, dialog, canvas, resizeObserver, opener;

  const element = id => dialog.querySelector('#eb-' + id);
  const clamp = value => Math.max(0, Math.min(1, value));
  const pins = type => type === 'knob' ? boards[boardKey].analog : boards[boardKey].digital;
  const compatible = (type, pin) => pins(type).some(candidate => String(candidate) === String(pin));

  function persist() {
    store.electronicsProjects = store.electronicsProjects || {};
    store.electronicsProjects[boardKey] = project;
    save();
  }

  function open(key) {
    if (!boards[key] || dialog?.open) return;
    boardKey = key;
    const stored = store.electronicsProjects?.[key];
    const savedParts = Array.isArray(stored?.parts) ? stored.parts : [];
    project = {
      name: String(stored?.name || 'My ' + boards[key].label + ' project').slice(0,80),
      parts: savedParts.filter(part => parts[part?.type]).slice(0,12).map(part => ({
        type:part.type, x:clamp(Number(part.x) || 0), y:clamp(Number(part.y) || 0),
        pin:compatible(part.type, part.pin) ? String(part.pin) : '',
      })),
    };
    opener = document.activeElement;
    dialog = document.createElement('dialog');
    dialog.id = 'electronics-builder';
    dialog.setAttribute('aria-labelledby', 'eb-title');
    dialog.innerHTML = `
      <header><h2 id="eb-title">Build an ${boards[key].label} project</h2><button id="eb-close">Close</button></header>
      <p>Choose a part, drag it into place, then pick a pin to draw its wire. Use the arrow keys while a part name is focused to move it.</p>
      <label for="eb-name">Project name</label><input id="eb-name" maxlength="80">
      <div id="eb-palette" aria-label="Add a part"></div>
      <div id="eb-canvas" aria-label="Circuit workspace">
        <svg id="eb-wires" aria-hidden="true"></svg>
        <div id="eb-board"><strong>${boards[key].label}</strong><small>${boards[key].power} · GND</small><span>Signal pins</span></div>
      </div>
      <p id="eb-status" role="status"></p>
      <div class="eb-actions"><button id="eb-run">Run in Circuit Lab</button><button id="eb-export">Download sketch</button></div>
      <details><summary>Wiring and real boards</summary><ul id="eb-wiring"></ul><p>Test in Circuit Lab first. Ask a grown-up before connecting a real board. Keep the ESP32 signal pins at 3.3 V.</p></details>`;
    document.body.append(dialog);
    canvas = element('canvas');
    element('name').value = project.name;
    element('name').oninput = event => {project.name = event.target.value; persist();};
    element('close').onclick = close;
    element('run').onclick = () => {
      const code = sketch();
      if (!code) return;
      close();
      openCircuitLab(code, boardKey);
    };
    element('export').onclick = download;
    dialog.addEventListener('cancel', event => {event.preventDefault(); close();});
    for (const [type, info] of Object.entries(parts)) {
      const button = document.createElement('button');
      button.textContent = '+ ' + info.label;
      button.onclick = () => add(type);
      element('palette').append(button);
    }
    dialog.showModal();
    render();
    resizeObserver = new ResizeObserver(layout);
    resizeObserver.observe(canvas);
  }

  function close() {
    resizeObserver?.disconnect();
    dialog.close();
    dialog.remove();
    opener?.focus();
  }

  function add(type) {
    if (project.parts.length >= 12) {element('status').textContent = 'This project has 12 parts. Remove one to add another.'; return;}
    const index = project.parts.length;
    const columns = Math.max(1, Math.floor((canvas.clientWidth - 110) / 144));
    const oldSpace = Math.max(1, canvas.clientHeight - 160);
    const height = Math.max(canvas.clientHeight, Math.ceil((index + 1) / columns) * 160 + 20);
    const newSpace = Math.max(1, height - 160);
    canvas.style.minHeight = height + 'px';
    project.parts.forEach(part => {part.y *= oldSpace / newSpace;});
    project.parts.push({type, pin:'', x:(index % columns) / Math.max(1, columns - 1), y:clamp(Math.floor(index / columns) * 160 / newSpace)});
    persist();
    render();
    canvas.querySelectorAll('.eb-part')[index].querySelector('select').focus();
  }

  function render() {
    const columns = Math.max(1, Math.floor((canvas.clientWidth - 110) / 144));
    canvas.style.minHeight = Math.max(360, Math.ceil(project.parts.length / columns) * 160 + 20) + 'px';
    canvas.querySelectorAll('.eb-part').forEach(node => node.remove());
    element('wiring').replaceChildren();
    for (const [index, part] of project.parts.entries()) {
      const card = document.createElement('div');
      card.className = 'eb-part';
      card.style.setProperty('--part-color', parts[part.type].color);
      const handle = document.createElement('button');
      handle.className = 'eb-handle';
      handle.textContent = parts[part.type].label;
      handle.title = 'Drag or use arrow keys to move';
      const select = document.createElement('select');
      select.setAttribute('aria-label', 'Signal pin for ' + parts[part.type].label + ' ' + (index + 1));
      select.append(new Option('Choose pin', ''));
      for (const pin of pins(part.type)) {
        const option = new Option(typeof pin === 'string' ? pin : (boardKey === 'esp32' ? 'GPIO ' : 'Pin ') + pin, String(pin));
        option.disabled = project.parts.some(other => other !== part && other.pin === option.value);
        select.append(option);
      }
      select.value = part.pin;
      select.onchange = () => {part.pin = select.value; persist(); render(); canvas.querySelectorAll('.eb-part')[index].querySelector('select').focus();};
      const remove = document.createElement('button');
      remove.textContent = 'Remove';
      remove.setAttribute('aria-label', 'Remove ' + parts[part.type].label + ' ' + (index + 1));
      remove.onclick = () => {project.parts.splice(index,1); persist(); render(); element('palette').firstChild.focus();};
      card.append(handle, select, remove);
      canvas.append(card);
      bindMovement(handle, card, part);
      const line = document.createElement('li');
      line.textContent = `${parts[part.type].label} (${part.pin || 'no pin yet'}). ${parts[part.type].wiring}`;
      element('wiring').append(line);
    }
    const connected = project.parts.filter(part => part.pin).length;
    element('status').textContent = project.parts.length ? `${connected} of ${project.parts.length} parts connected. Your project is saved with My Work.` : 'Choose a part to start.';
    layout();
  }

  function room(card) {
    return {x:Math.max(1,canvas.clientWidth - card.offsetWidth - 110), y:Math.max(1,canvas.clientHeight - card.offsetHeight - 20)};
  }

  function layout() {
    const wires = element('wires');
    wires.replaceChildren();
    canvas.querySelectorAll('.eb-part').forEach((card,index) => {
      const part = project.parts[index];
      const space = room(card);
      const x = 102 + part.x * space.x, y = 10 + part.y * space.y;
      card.style.left = x + 'px';
      card.style.top = y + 'px';
      if (!part.pin) return;
      const wire = document.createElementNS('http://www.w3.org/2000/svg','path');
      const endY = y + 25;
      const startY = 63 + (index % 6) * 12;
      wire.setAttribute('d', `M 84 ${startY} C 99 ${startY}, ${Math.max(96,x-20)} ${endY}, ${x} ${endY}`);
      wire.setAttribute('stroke', parts[part.type].color);
      wires.append(wire);
    });
  }

  function bindMovement(handle, card, part) {
    let drag;
    handle.onpointerdown = event => {
      if (event.button !== 0) return;
      drag = {pointer:event.pointerId,x:event.clientX,y:event.clientY,originalX:part.x,originalY:part.y};
      handle.setPointerCapture(event.pointerId);
    };
    handle.onpointermove = event => {
      if (drag?.pointer !== event.pointerId) return;
      const space = room(card);
      part.x = clamp(drag.originalX + (event.clientX-drag.x)/space.x);
      part.y = clamp(drag.originalY + (event.clientY-drag.y)/space.y);
      layout();
    };
    handle.onlostpointercapture = () => {if (drag) {drag = null; persist();}};
    handle.onkeydown = event => {
      const shift = {ArrowUp:[0,-1],ArrowDown:[0,1],ArrowLeft:[-1,0],ArrowRight:[1,0]}[event.key];
      if (!shift) return;
      event.preventDefault();
      const space = room(card);
      part.x = clamp(part.x + shift[0]*16/space.x);
      part.y = clamp(part.y + shift[1]*16/space.y);
      layout();
      persist();
    };
  }

  function sketch() {
    const used = new Set();
    if (!project.parts.length || project.parts.some(part => {
      if (!compatible(part.type, part.pin) || used.has(part.pin)) return true;
      used.add(part.pin);
      return false;
    })) {element('status').textContent = 'Add at least one part and pick a different pin for each part.'; return null;}
    const button = project.parts.find(part => part.type === 'button');
    const setup = [], loop = [];
    for (const part of project.parts) {
      if (part.type === 'led' || part.type === 'buzzer') setup.push(`pinMode(${part.pin}, OUTPUT);`);
      if (part.type === 'button') setup.push(`pinMode(${part.pin}, INPUT_PULLUP);`);
      if (part.type === 'knob') loop.push(`Serial.println(analogRead(${part.pin}));`);
      if (part.type === 'button') loop.push(`Serial.println(digitalRead(${part.pin}));`);
      if (part.type === 'led') loop.push(`digitalWrite(${part.pin}, ${button ? `digitalRead(${button.pin}) == LOW ? HIGH : LOW` : 'HIGH'});`);
      if (part.type === 'buzzer') loop.push(button ? `if (digitalRead(${button.pin}) == LOW) { tone(${part.pin}, 440, 150); }` : `tone(${part.pin}, 440, 150);`);
    }
    const blink = button ? [] : project.parts.filter(part => part.type === 'led').map(part => `digitalWrite(${part.pin}, LOW);`);
    return `// ${boards[boardKey].label} project\n// Check the wiring notes before using real hardware.\nvoid setup() {\n  Serial.begin(9600);\n  ${setup.join('\n  ')}\n}\n\nvoid loop() {\n  ${[...loop,'delay(400);',...blink,...(blink.length ? ['delay(400);'] : [])].join('\n  ')}\n}\n`;
  }

  function download() {
    const code = sketch();
    if (!code) return;
    const url = URL.createObjectURL(new Blob([code],{type:'text/plain'}));
    const link = document.createElement('a');
    link.href = url;
    link.download = (project.name.replace(/[^a-z0-9_-]+/gi,'_') || 'project') + '.ino';
    link.click();
    setTimeout(() => URL.revokeObjectURL(url),1000);
  }

  return {open};
})();

const renderTopicWithCircuitLab = renderTopic;
renderTopic = function () {
  renderTopicWithCircuitLab.apply(this, arguments);
  if (!['arduino','esp32'].includes(state.topic)) return;
  const bar = document.getElementById('hub-bar');
  if (!bar || bar.querySelector('[data-electronics-builder]')) return;
  const board = state.topic === 'esp32' ? 'esp32' : 'uno';
  const button = document.createElement('button');
  button.dataset.electronicsBuilder = board;
  button.className = 'pbtn';
  button.textContent = board === 'esp32' ? 'Build an ESP32 project' : 'Build an Arduino project';
  button.onclick = () => ElectronicsBuilder.open(board);
  bar.prepend(button);
};
