// 娱乐页：为动漫卡片添加点击跳转到详情页
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('.anime-card');
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            // 避免点击内部可能存在的链接按钮触发跳转冲突
            const isInteractive = e.target.closest('a, button');
            if (isInteractive) return;

            const titleEl = card.querySelector('.anime-title');
            const title = titleEl ? titleEl.textContent.trim() : '';
            if (!title) return;

            const url = `anime.html?title=${encodeURIComponent(title)}`;
            window.location.href = url;
        });
    });
});


