(() => {
  if (new URLSearchParams(location.search).get('web-assistant') !== '1') return;
  let request;
  try {
    request = JSON.parse(sessionStorage.getItem('olab-web-ai-request'));
  } catch (e) {}
  if (!request || typeof request.question !== 'string') return;
  sessionStorage.removeItem('olab-web-ai-request');
  // Open with context, but let the learner review and send the prompt.
  openAIStudio({
    fresh: true,
    mode: 'code',
    context: {
      title: 'My website project',
      text: request.code || 'The learner is building a website using the Web Builder.',
    },
  });
  const input = document.getElementById('ais-input');
  if (input) {
    input.value = request.question;
    input.focus();
  }
})();
