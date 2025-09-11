// 更多动漫列表（Jikan API）
document.addEventListener('DOMContentLoaded', function () {
  const list = document.getElementById('list');
  const searchInput = document.getElementById('search');

  async function fetchAnime(q = '') {
    list.innerHTML = '加载中...';
    const url = q
      ? `https://api.jikan.moe/v4/anime?q=${encodeURIComponent(q)}&order_by=score&sort=desc&sfw`
      : `https://api.jikan.moe/v4/top/anime?limit=18`;
    try {
      const res = await fetch(url);
      const data = await res.json();
      const items = data.data || [];
      render(items);
    } catch (e) {
      list.innerHTML = '加载失败，请稍后重试。';
    }
  }

  function render(items) {
    list.innerHTML = '';
    items.forEach((x) => {
      const image = x.images?.jpg?.large_image_url || x.images?.jpg?.image_url || '';
      const title = x.title || x.title_english || x.title_japanese || '未知作品';
      const score = x.score ? `评分 ${x.score}` : '';
      const synopsis = x.synopsis || '';
      const div = document.createElement('div');
      div.className = 'card';
      div.innerHTML = `<div class="thumb" style="background-image:url(${image})"></div>
        <div class="body">
          <div class="title">${title}</div>
          <div class="meta">${score}</div>
          <div class="overview">${synopsis}</div>
        </div>`;
      div.addEventListener('click', () => {
        location.href = `anime-detail-api.html?id=${x.mal_id}`;
      });
      list.appendChild(div);
    });
  }

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      fetchAnime(searchInput.value.trim());
    }
  });

  fetchAnime();
});


