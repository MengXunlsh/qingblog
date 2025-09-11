// 娱乐页电影卡片：点击跳转到电影详情页
document.addEventListener('DOMContentLoaded', function() {
    const movieCards = document.querySelectorAll('.movie-card');
    movieCards.forEach(card => {
        card.addEventListener('click', function(e) {
            // 避免点击交互按钮触发跳转
            if (e.target.closest('a, button')) return;
            const titleEl = card.querySelector('.movie-title');
            const title = titleEl ? titleEl.textContent.trim() : '';
            if (!title) return;
            window.location.href = `movie.html?title=${encodeURIComponent(title)}`;
        });
    });
});


