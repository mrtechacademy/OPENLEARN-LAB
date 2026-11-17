{
  const topic = new URLSearchParams(location.search).get('topic');
  if (['webdev', 'gamedev'].includes(topic)) {
    openTopic(topic);
  }
}
