// 电影详情（SampleAPIs 动画分类）
document.addEventListener('DOMContentLoaded', async function(){
  const id = new URLSearchParams(location.search).get('id');
  const res = await fetch('https://api.sampleapis.com/movies/animation');
  const data = await res.json();
  const item = data.find(x => String(x.imdbId) === id) || data.find(x => x.title === id) || data[0];
  const poster = item.posterURL || item.posterUrl || item.poster;
  document.getElementById('poster').style.backgroundImage = `url(${poster})`;
  document.getElementById('backdrop').style.backgroundImage = `url(${poster})`;
  document.getElementById('title').textContent = item.title || '电影详情';
  document.getElementById('sub').textContent = [item.year, Array.isArray(item.genres)?item.genres.join('/'):''].filter(Boolean).join(' / ');
  document.getElementById('desc').textContent = item.plot || item.description || '';
  const score = item.imdbRating || item.rating || 0;
  document.getElementById('ratingText').textContent = `${score||'–'}/10`;
  document.getElementById('score').textContent = (parseFloat(score)||0).toFixed(1);
  const tags=document.getElementById('tags');
  (item.genres||[]).forEach(t=>{const s=document.createElement('span');s.className='tag';s.textContent=t;tags.appendChild(s)});
  // 星星
  const starsEl=document.getElementById('stars');
  const r=Math.round(Math.min(5,Math.max(0,(parseFloat(score)||0)/2)));
  starsEl.innerHTML='';
  for(let i=0;i<5;i++){const s=document.createElement('span');s.className='star'+(i<r?' active':'');s.textContent='★';starsEl.appendChild(s)}
});


