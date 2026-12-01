// To publish a recording, add { title: 'Your title', youtubeId: 'VIDEO_ID' }
// to its topic. Add another topic here when you start a new series.
const tutorialTopics = [
  { name: 'Arduino', videos: [{ title: 'Arduino Tutorial 1', src: 'assets/tutorials/arduino-tutorial-1.mp4?v=intro-restored-1', poster: 'assets/tutorials/arduino-tutorial-1.jpg' }] },
  { name: 'ESP32', videos: [] },
];

for (const topic of tutorialTopics) {
  const section = document.createElement('section');
  const heading = document.createElement('h2');
  heading.textContent = topic.name;
  section.append(heading);

  if (topic.videos.length === 0) {
    const message = document.createElement('p');
    message.textContent = 'The first ' + topic.name + ' tutorial is coming soon.';
    section.append(message);
  }

  for (const video of topic.videos) {
    const article = document.createElement('article');
    const title = document.createElement('h3');
    title.textContent = video.title;
    if (video.src) {
      const player = document.createElement('video');
      player.controls = true;
      player.playsInline = true;
      player.preload = 'metadata';
      player.poster = video.poster || '';
      player.src = video.src;
      player.setAttribute('aria-label', video.title);
      const link = document.createElement('a');
      link.href = video.src;
      link.textContent = 'Open video directly';
      article.append(title, player, link);
      section.append(article);
      continue;
    }
    const player = document.createElement('iframe');
    player.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(video.youtubeId);
    player.title = video.title;
    player.loading = 'lazy';
    player.allowFullscreen = true;
    const link = document.createElement('a');
    link.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(video.youtubeId);
    link.textContent = 'Watch on YouTube';
    article.append(title, player, link);
    section.append(article);
  }

  document.getElementById('tutorial-topics').append(section);
}