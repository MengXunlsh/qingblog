// 更多电影列表（SampleAPIs）
document.addEventListener('DOMContentLoaded', function(){
  const list=document.getElementById('list');
  const search=document.getElementById('search');

  async function fetchMovies(q=''){
    list.innerHTML='加载中...';
    try{
      const res=await fetch('https://api.sampleapis.com/movies/animation');
      let data=await res.json();
      if(q){data=data.filter(x=>String(x.title||'').toLowerCase().includes(q.toLowerCase()))}
      render(data.slice(0,30));
    }catch(e){list.innerHTML='加载失败，请稍后重试。'}
  }

  function render(items){
    list.innerHTML='';
    items.forEach(x=>{
      const img=x.posterURL||x.posterUrl||x.poster||'';
      const div=document.createElement('div');
      div.className='card';
      div.innerHTML=`<div class="thumb" style="background-image:url(${img})"></div>
        <div class="body"><div class="title">${x.title||'未知电影'}</div>
        <div class="meta">${x.imdbId?`IMDB ${x.imdbId}`:''}</div>
        <div class="overview">${x.plot||x.description||''}</div></div>`;
      div.addEventListener('click',()=>{location.href=`movie-detail-api.html?id=${encodeURIComponent(x.imdbId||x.title)}`});
      list.appendChild(div);
    })
  }

  search.addEventListener('keydown',e=>{if(e.key==='Enter'){fetchMovies(search.value.trim())}});
  fetchMovies();
});


