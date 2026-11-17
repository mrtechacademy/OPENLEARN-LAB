if (new URLSearchParams(location.search).get('mode') !== 'web') {
  const back = document.getElementById('builder-back');
  if (back) {
    back.href = 'index.html?topic=gamedev';
    back.textContent = '← Back to Game Development';
  }
}
