// 阅读页推荐书籍：点击跳转到书籍详情页
document.addEventListener('DOMContentLoaded', function() {
    const cards = document.querySelectorAll('#recommended-books .book-card');
    cards.forEach(card => {
        card.addEventListener('click', function(e) {
            if (e.target.closest('a, button')) return;
            const titleEl = card.querySelector('h3');
            const title = titleEl ? titleEl.textContent.replace(/[《》]/g,'').trim() : '';
            if (!title) return;
            window.location.href = `book.html?title=${encodeURIComponent(title)}`;
        });
    });
});


