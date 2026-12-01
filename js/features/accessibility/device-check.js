/* Input-level check only. No recording, transcription, or network transmission. */
(() => {
  const $ = (id) => document.getElementById(id);
  let generation = 0,
    stream,
    context,
    source,
    frame,
    timer;
  function stop(message = 'Microphone test stopped. No audio was saved.') {
    generation++;
    cancelAnimationFrame(frame);
    clearTimeout(timer);
    stream?.getTracks().forEach((track) => track.stop());
    stream = null;
    source?.disconnect();
    source = null;
    context?.close().catch(() => {});
    context = null;
    $('mic-level').value = 0;
    $('test-microphone').disabled = false;
    $('stop-microphone').disabled = true;
    $('mic-status').textContent = message;
  }
  $('device-status').textContent =
    isSecureContext && navigator.mediaDevices?.getUserMedia
      ? 'This browser supports a secure microphone connection. You choose when to test it.'
      : 'Microphone access needs HTTPS or localhost and a browser with audio input support.';
  $('test-microphone').addEventListener('click', async () => {
    stop();
    const token = generation;
    $('test-microphone').disabled = true;
    $('mic-status').textContent =
      'Allow microphone access if your browser asks. The test stops after eight seconds.';
    try {
      const result = await navigator.mediaDevices.getUserMedia({
        audio: { echoCancellation: true, noiseSuppression: true },
        video: false,
      });
      if (token !== generation) {
        result.getTracks().forEach((track) => track.stop());
        return;
      }
      stream = result;
      context = new (window.AudioContext || window.webkitAudioContext)();
      await context.resume();
      if (token !== generation) return;
      const analyser = context.createAnalyser();
      analyser.fftSize = 1024;
      source = context.createMediaStreamSource(stream);
      source.connect(analyser);
      const samples = new Float32Array(analyser.fftSize);
      let maximum = 0;
      $('stop-microphone').disabled = false;
      const tick = () => {
        if (token !== generation) return;
        analyser.getFloatTimeDomainData(samples);
        const rms = Math.sqrt(samples.reduce((sum, n) => sum + n * n, 0) / samples.length);
        maximum = Math.max(maximum, rms);
        $('mic-level').value = Math.min(1, rms * 12);
        $('mic-status').textContent =
          rms > 0.008
            ? 'Sound is reaching your microphone. Say a short sentence.'
            : 'Listening for sound. Speak near the selected microphone.';
        frame = requestAnimationFrame(tick);
      };
      tick();
      timer = setTimeout(
        () =>
          stop(
            maximum > 0.008
              ? 'Test finished. Sound reached your microphone. Open Call AI to test recognition.'
              : 'Test finished. Very little sound reached the microphone. Check the system input and microphone level.',
          ),
        8000,
      );
      const devices = await navigator.mediaDevices.enumerateDevices();
      if (token === generation)
        $('mic-devices').textContent = devices
          .filter((d) => d.kind === 'audioinput')
          .map((d) => d.label || 'Microphone')
          .join(' · ');
    } catch (error) {
      if (token === generation)
        stop(
          error.name === 'NotAllowedError'
            ? 'Microphone permission was blocked. Allow the site in your browser’s microphone settings and try again.'
            : error.name === 'NotFoundError'
              ? 'No microphone was found. Connect one and try again.'
              : 'The microphone could not open. Close other audio apps and try again.',
        );
    }
  });
  $('stop-microphone').onclick = () => stop();
  window.addEventListener('pagehide', () => stop());
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) stop();
  });
})();
