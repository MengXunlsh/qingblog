// 博客功能JavaScript文件
document.addEventListener('DOMContentLoaded', function() {
    // 初始化所有博客功能
    initBlogFeatures();
});

function initBlogFeatures() {
    // 初始化点赞功能
    initLikeButtons();
    
    // 初始化收藏功能
    initFavoriteButtons();
    
    // 初始化评论功能
    initCommentSystem();
    
    // 初始化分享功能
    initShareButtons();
}

// 点赞功能
function initLikeButtons() {
    const likeButtons = document.querySelectorAll('.like-btn');
    
    likeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isLiked = this.getAttribute('data-liked') === 'true';
            const countElement = this.querySelector('.count');
            let count = parseInt(countElement.textContent);
            
            if (isLiked) {
                // 取消点赞
                this.setAttribute('data-liked', 'false');
                this.classList.remove('liked');
                count--;
            } else {
                // 点赞
                this.setAttribute('data-liked', 'true');
                this.classList.add('liked');
                count++;
            }
            
            countElement.textContent = count;
            
            // 添加动画效果
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// 收藏功能
function initFavoriteButtons() {
    const favoriteButtons = document.querySelectorAll('.favorite-btn');
    
    favoriteButtons.forEach(button => {
        button.addEventListener('click', function() {
            const isFavorited = this.getAttribute('data-favorited') === 'true';
            
            if (isFavorited) {
                // 取消收藏
                this.setAttribute('data-favorited', 'false');
                this.classList.remove('favorited');
                this.querySelector('.text').textContent = '收藏';
            } else {
                // 收藏
                this.setAttribute('data-favorited', 'true');
                this.classList.add('favorited');
                this.querySelector('.text').textContent = '已收藏';
            }
            
            // 添加动画效果
            this.style.transform = 'scale(1.1)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        });
    });
}

// 评论系统
function initCommentSystem() {
    const commentButtons = document.querySelectorAll('.comment-btn, .add-comment-btn');
    const commentForms = document.querySelectorAll('.comment-form');
    const submitButtons = document.querySelectorAll('.submit-comment');
    const cancelButtons = document.querySelectorAll('.cancel-comment');
    
    // 显示/隐藏评论表单（兼容详情页没有卡片包裹的结构）
    commentButtons.forEach(button => {
        button.addEventListener('click', function() {
            const container = this.closest('.book-card, .anime-card, .movie-card, .anime-comments, .movie-comments');
            const scope = container || document;
            const commentForm = scope.querySelector('.comment-form');
            
            if (commentForm) {
                commentForm.style.display = (commentForm.style.display === 'none' || commentForm.style.display === '') ? 'block' : 'none';
                if (commentForm.style.display === 'block') {
                    const input = commentForm.querySelector('.comment-input');
                    if (input) input.focus();
                }
            }
        });
    });
    
    // 提交评论
    submitButtons.forEach(button => {
        button.addEventListener('click', function() {
            const form = this.closest('.comment-form');
            const input = form.querySelector('.comment-input');
            const commentsList = form.parentElement.querySelector('.comments-list');
            
            if (input.value.trim()) {
                addComment(commentsList, input.value.trim());
                input.value = '';
                form.style.display = 'none';
            }
        });
    });
    
    // 取消评论
    cancelButtons.forEach(button => {
        button.addEventListener('click', function() {
            const form = this.closest('.comment-form');
            const input = form.querySelector('.comment-input');
            
            input.value = '';
            form.style.display = 'none';
        });
    });
    
    // 评论点赞
    const commentLikeButtons = document.querySelectorAll('.comment-like');
    commentLikeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const count = this.textContent.match(/\d+/);
            if (count) {
                const newCount = parseInt(count[0]) + 1;
                this.textContent = `👍 ${newCount}`;
                
                // 添加动画效果
                this.style.transform = 'scale(1.2)';
                setTimeout(() => {
                    this.style.transform = 'scale(1)';
                }, 200);
            }
        });
    });
}

// 添加新评论
function addComment(commentsList, text) {
    const commentItem = document.createElement('div');
    commentItem.className = 'comment-item';
    
    const now = new Date();
    const dateStr = now.toLocaleDateString('zh-CN');
    
    commentItem.innerHTML = `
        <div class="comment-avatar">👤</div>
        <div class="comment-content">
            <div class="comment-author">游客</div>
            <div class="comment-text">${text}</div>
            <div class="comment-meta">
                <span class="comment-date">${dateStr}</span>
                <button class="comment-like">👍 0</button>
            </div>
        </div>
    `;
    
    commentsList.appendChild(commentItem);
    
    // 为新评论添加点赞功能
    const newLikeButton = commentItem.querySelector('.comment-like');
    newLikeButton.addEventListener('click', function() {
        const count = this.textContent.match(/\d+/);
        if (count) {
            const newCount = parseInt(count[0]) + 1;
            this.textContent = `👍 ${newCount}`;
            
            // 添加动画效果
            this.style.transform = 'scale(1.2)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 200);
        }
    });
    
    // 添加淡入动画
    commentItem.style.opacity = '0';
    commentItem.style.transform = 'translateY(20px)';
    setTimeout(() => {
        commentItem.style.transition = 'all 0.3s ease';
        commentItem.style.opacity = '1';
        commentItem.style.transform = 'translateY(0)';
    }, 100);
}

// 分享功能
function initShareButtons() {
    const shareButtons = document.querySelectorAll('.share-btn');
    
    shareButtons.forEach(button => {
        button.addEventListener('click', function() {
            const card = this.closest('.book-card, .anime-card, .movie-card');
            const title = card.querySelector('h3, .anime-title, .movie-title').textContent;
            const description = card.querySelector('.book-description, .anime-desc, .movie-desc').textContent;
            
            // 创建分享文本
            const shareText = `推荐：${title}\n${description}\n\n来自清的个人博客`;
            
            // 尝试使用Web Share API
            if (navigator.share) {
                navigator.share({
                    title: title,
                    text: shareText,
                    url: window.location.href
                }).catch(err => {
                    console.log('分享失败:', err);
                    fallbackShare(shareText);
                });
            } else {
                fallbackShare(shareText);
            }
        });
    });
}

// 备用分享方法
function fallbackShare(text) {
    // 复制到剪贴板
    if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(() => {
            showToast('已复制到剪贴板！');
        }).catch(() => {
            showToast('分享功能暂不可用');
        });
    } else {
        // 创建临时文本区域
        const textArea = document.createElement('textarea');
        textArea.value = text;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        showToast('已复制到剪贴板！');
    }
}

// 显示提示消息
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: #333;
        color: white;
        padding: 12px 20px;
        border-radius: 6px;
        z-index: 1000;
        font-size: 14px;
        opacity: 0;
        transform: translateX(100%);
        transition: all 0.3s ease;
    `;
    toast.textContent = message;
    
    document.body.appendChild(toast);
    
    // 显示动画
    setTimeout(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    }, 100);
    
    // 自动隐藏
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(100%)';
        setTimeout(() => {
            document.body.removeChild(toast);
        }, 300);
    }, 3000);
}

// 评分功能（可选）
function initRatingSystem() {
    const stars = document.querySelectorAll('.star');
    
    stars.forEach((star, index) => {
        star.addEventListener('click', function() {
            const rating = index + 1;
            const starsContainer = this.parentElement;
            const allStars = starsContainer.querySelectorAll('.star');
            
            // 更新星星显示
            allStars.forEach((s, i) => {
                if (i < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
            
            // 更新评分文本
            const ratingText = starsContainer.nextElementSibling;
            if (ratingText) {
                ratingText.textContent = `${rating}.0/5.0`;
            }
        });
    });
}

// 初始化评分系统
document.addEventListener('DOMContentLoaded', function() {
    initRatingSystem();
});
