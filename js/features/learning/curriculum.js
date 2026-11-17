/* ==================== CURRICULUM HELPER ==================== */
// Lessons are grouped into units (beginner → advanced). Content files call
//   U('arduino', 'Electronics Basics', [ [title, body, oneNewIdea, optionalCode], ... ])
// Lessons are appended, so saved progress keys ("arduino-12") never shift.
const UNIT_ORDER = {}; // topic → [unit names in order]
function U(topic, unit, list) {
  const T = LIB[topic];
  if (!T) return;
  (UNIT_ORDER[topic] = UNIT_ORDER[topic] || ['Foundations']).includes(unit) ||
    UNIT_ORDER[topic].push(unit);
  list.forEach(([t, b, i, code]) => {
    const words =
      b.replace(/<[^>]*>/g, '').split(/\s+/).length + (code ? code.split('\n').length * 4 : 0);
    const L = { t, b, i, u: unit, m: words > 90 ? 3 : 2 };
    if (code) {
      const html = /^\s*</.test(code);
      L.x = {
        note: 'Try this:',
        code,
        run: html,
        lang: html
          ? 'HTML'
          : ['arduino', 'esp32'].includes(topic)
            ? 'C++'
            : topic === 'blender'
              ? 'Python / keys'
              : topic === 'webdev'
                ? 'JavaScript'
                : topic === 'roblox'
                  ? 'Luau'
                  : 'Code',
      };
    }
    T.L.push(L);
  });
}
