// 更多歌曲列表
document.addEventListener('DOMContentLoaded', function () {
  const list = document.getElementById('list');
  const searchInput = document.getElementById('search');

  // 歌曲数据
  const songs = [
    {
      id: 25706282,
      image: 'image/夜空中最亮的星.png',
      title: '夜空中最亮的星',
      artist: '逃跑计划',
      desc: '简单却有力量的旋律，总能照亮疲惫的夜。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=25706282'
    },
    {
      id: 28949444,
      image: 'image/平凡之路.png',
      title: '平凡之路',
      artist: '朴树',
      desc: '在漫长路途中，我们终将与自己和解。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=28949444'
    },
    {
      id: 28285988,
      image: 'image/那些你很冒险的梦.png',
      title: '那些你很冒险的梦',
      artist: '林俊杰',
      desc: '回忆是一座桥，却是通向孤独的牢。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=28285988'
    },
    {
      id: 2010244551,
      image: 'image/起风了.png',
      title: '起风了',
      artist: '买辣椒也用券',
      desc: '风吹起回忆，也吹散了遗憾。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=2010244551'
    },
    {
      id: 1858732905,
      image: 'https://picsum.photos/id/1016/400/300',
      title: '一路向北',
      artist: '周杰伦',
      desc: '背对着光走，也要记得抬头看星空。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=1858732905'
    },
    {
      id: 1942113417,
      image: 'https://picsum.photos/id/1020/400/300',
      title: '达尔文',
      artist: '蔡健雅',
      desc: '学会适应，才不至于在爱里迷失。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=1942113417'
    },
    {
      id: 25707135,
      image: 'https://picsum.photos/id/1025/400/300',
      title: '一万次悲伤',
      artist: '逃跑计划',
      desc: '当回忆刺痛着我的心，我只能默默承受一万次悲伤。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=25707135'
    },
    {
      id: 28076128,
      image: 'https://picsum.photos/id/1035/400/300',
      title: '她说',
      artist: '林俊杰',
      desc: '从她变成你，从女性视角到男性视角，诉说同一个故事。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=28076128'
    },
    {
      id: 28232097,
      image: 'https://picsum.photos/id/1045/400/300',
      title: '匆匆那年',
      artist: '王菲',
      desc: '电影《匆匆那年》同名主题曲，唱出青春年华里的美好与遗憾。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=28232097'
    },
    {
      id: 28737764,
      image: 'https://picsum.photos/id/1055/400/300',
      title: '匆匆那年',
      artist: '张一白',
      desc: '电影《匆匆那年》原声带，青春校园的回忆杀。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=28737764'
    },
    {
      id: 28306695,
      image: 'https://picsum.photos/id/1065/400/300',
      title: '喜欢你',
      artist: '邓紫棋',
      desc: '翻唱自Beyond经典作品，用全新的方式诠释对音乐的热爱。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=28306695'
    },
    {
      id: 28404159,
      image: 'https://picsum.photos/id/1075/400/300',
      title: '泡沫',
      artist: '邓紫棋',
      desc: '一首关于爱情脆弱如泡沫的抒情歌曲，唱出内心的脆弱与坚强。',
      meta: '分享于 2025-09-08',
      url: 'https://music.163.com/#/song?id=28404159'
    }
  ];

  function render(items) {
    list.innerHTML = '';
    items.forEach((x) => {
      const div = document.createElement('div');
      div.className = 'card';
      div.innerHTML = `
        <div class="thumb" style="background-image:url(${x.image})"></div>
        <div class="body">
          <div class="title">${x.title}</div>
          <div class="artist">${x.artist}</div>
          <div class="desc">${x.desc}</div>
          <div class="meta">${x.meta}</div>
          <a href="${x.url}" target="_blank" class="btn-netease">网易云音乐</a>
        </div>`;
      div.addEventListener('click', (e) => {
        // 如果点击的不是"网易云音乐"按钮，则跳转到网易云音乐
        if (!e.target.classList.contains('btn-netease')) {
          window.open(x.url, '_blank');
        }
      });
      list.appendChild(div);
    });
  }

  searchInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const q = searchInput.value.trim().toLowerCase();
      if (q) {
        const filtered = songs.filter(x => 
          x.title.toLowerCase().includes(q) || 
          x.artist.toLowerCase().includes(q) ||
          x.desc.toLowerCase().includes(q)
        );
        render(filtered);
      } else {
        render(songs);
      }
    }
  });

  // 初始渲染
  render(songs);
});