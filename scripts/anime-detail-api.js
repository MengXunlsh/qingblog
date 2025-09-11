// 动漫详情（Jikan API）
document.addEventListener('DOMContentLoaded', async function () {
  const id = new URLSearchParams(location.search).get('id');
  const res = await fetch(`https://api.jikan.moe/v4/anime/${id}/full`);
  const { data } = await res.json();
  const poster = data.images?.jpg?.large_image_url || data.images?.jpg?.image_url;
  document.getElementById('poster').style.backgroundImage = `url(${poster})`;
  document.getElementById('backdrop').style.backgroundImage = `url(${poster})`;
  document.getElementById('title').textContent = data.title || data.title_english || data.title_japanese;
  document.getElementById('sub').textContent = [data.type, data.episodes ? `${data.episodes}话` : '', data.status].filter(Boolean).join(' / ');
  document.getElementById('desc').textContent = data.synopsis || '';
  document.getElementById('ratingText').textContent = `${data.score || '–'}/10`;
  document.getElementById('score').textContent = (data.score || 0).toFixed(1);
  const tags = document.getElementById('tags');
  (data.genres || []).forEach((g) => {
    const s = document.createElement('span');
    s.className = 'tag';
    s.textContent = g.name;
    tags.appendChild(s);
  });
  // 渲染星级
  const starsEl = document.getElementById('stars');
  const r = Math.round(Math.min(5, Math.max(0, (data.score || 0) / 2)));
  starsEl.innerHTML = '';
  for (let i = 0; i < 5; i++) {
    const s = document.createElement('span');
    s.className = 'star' + (i < r ? ' active' : '');
    s.textContent = '★';
    starsEl.appendChild(s);
  }
});


