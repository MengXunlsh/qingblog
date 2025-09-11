// 生活页面JavaScript功能

// 文章数据
const articles = [
    {
        id: 1,
        title: "关于慢生活的 7 个小习惯",
        excerpt: "起床后先喝一杯温水、散步代替刷短视频、用纸笔列计划……",
        date: "发布于 2025-09-01",
        cover: 'image/生活.png',
        link: "life-article-1.html"
    },
    {
        id: 2,
        title: "厨房实验：一次成功的烤鸡",
        excerpt: "腌制 12 小时、200℃ 烘烤 45 分钟，皮脆肉嫩，家人都说好吃。",
        date: "发布于 2025-08-22",
        cover: 'image/烤鸡.png',
        link: "life-article-2.html"
    },
    {
        id: 3,
        title: "周末徒步：山谷里的风",
        excerpt: "沿着溪流一路向上，阳光在树叶间跳跃，像极了小时候的夏天。",
        date: "发布于 2025-08-10",
        cover: 'image/山谷.png',
        link: "life-article-3.html"
    },
    {
        id: 4,
        title: "城市夜跑：发现不一样的夜晚",
        excerpt: "夜晚的城市有着白天看不到的温柔，霓虹灯下的街道多了几分宁静。",
        date: "发布于 2025-07-15",
        cover: 'image/城市.png',
        link: "life-article-4.html"
    },
    {
        id: 5,
        title: "阳台种菜：从种子到收获",
        excerpt: "在城市的钢筋水泥中，阳台成了我与自然最亲近的地方。",
        date: "发布于 2025-06-28",
        cover: 'image/阳台.png',
        link: "life-article-5.html"
    },
    {
        id: 6,
        title: "手工制作：编织温暖时光",
        excerpt: "一针一线，编织的不仅是作品，更是对生活的热爱。",
        date: "发布于 2025-06-10",
        cover: 'image/手工.png',
        link: "life-article-6.html"
    }
];

// 文章流动轮播功能
let currentArticleIndex = 0;
let isAutoFlowActive = true;
let autoFlowInterval;

// 初始化文章流动轮播
function initArticlesFlow() {
    const container = document.getElementById('articlesFlowContainer');
    const indicatorsContainer = document.getElementById('flowIndicators');
    
    if (!container || !indicatorsContainer) return;
    
    // 清空容器
    container.innerHTML = '';
    indicatorsContainer.innerHTML = '';
    
    // 生成文章项（显示当前、上一个、下一个）
    for (let i = -1; i <= 1; i++) {
        const articleIndex = (currentArticleIndex + i + articles.length) % articles.length;
        const article = articles[articleIndex];
        const isCenter = i === 0;
        
        const articleItem = document.createElement('div');
        articleItem.className = `article-flow-item ${isCenter ? 'center' : 'preview'}`;
        articleItem.innerHTML = `
            <a class="post-card" href="${article.link}" target="_blank">
                <div class="post-cover" style="background-image: url('${article.cover}');"></div>
                <div class="post-body">
                    <div class="post-title">${article.title}</div>
                    <div class="post-excerpt">${article.excerpt}</div>
                    <div class="post-meta">${article.date}</div>
                </div>
            </a>
        `;
        container.appendChild(articleItem);
    }
    
    // 生成指示器
    articles.forEach((_, index) => {
        const indicator = document.createElement('span');
        indicator.className = `flow-indicator ${index === currentArticleIndex ? 'active' : ''}`;
        indicator.onclick = () => goToArticle(index);
        indicatorsContainer.appendChild(indicator);
    });
}

// 切换到指定文章
function goToArticle(index) {
    currentArticleIndex = index;
    initArticlesFlow();
}

// 下一篇
function nextArticle() {
    currentArticleIndex = (currentArticleIndex + 1) % articles.length;
    initArticlesFlow();
}

// 上一篇
function previousArticle() {
    currentArticleIndex = (currentArticleIndex - 1 + articles.length) % articles.length;
    initArticlesFlow();
}

// 切换自动流动
function toggleAutoFlow() {
    const btn = document.getElementById('autoFlowBtn');
    if (!btn) return;
    
    if (isAutoFlowActive) {
        clearInterval(autoFlowInterval);
        btn.textContent = '开始自动';
        isAutoFlowActive = false;
    } else {
        startAutoFlow();
        btn.textContent = '暂停自动';
        isAutoFlowActive = true;
    }
}

// 开始自动流动
function startAutoFlow() {
    autoFlowInterval = setInterval(nextArticle, 3000);
}

// 停止自动流动
function stopAutoFlow() {
    clearInterval(autoFlowInterval);
}

// 动态轮播功能
let currentMomentsSlide = 0;
const totalMomentsSlides = 3;
let momentsAutoSlideInterval;

function showMomentsSlide(slideIndex) {
    const container = document.getElementById('momentsContainer');
    const buttons = document.querySelectorAll('.moments-btn');
    const indicators = document.querySelectorAll('.moments-indicator');
    
    if (!container) return;
    
    // 更新当前幻灯片
    currentMomentsSlide = slideIndex;
    
    // 移动容器
    container.style.transform = `translateX(-${slideIndex * 100}%)`;
    
    // 更新按钮状态
    buttons.forEach((btn, index) => {
        btn.classList.toggle('active', index === slideIndex);
    });
    
    // 更新指示器状态
    indicators.forEach((indicator, index) => {
        indicator.classList.toggle('active', index === slideIndex);
    });
}

// 动态自动轮播
function autoMomentsSlide() {
    currentMomentsSlide = (currentMomentsSlide + 1) % totalMomentsSlides;
    showMomentsSlide(currentMomentsSlide);
}

// 启动动态自动轮播（每4秒切换）
function startMomentsAutoSlide() {
    momentsAutoSlideInterval = setInterval(autoMomentsSlide, 4000);
}

// 停止动态自动轮播
function stopMomentsAutoSlide() {
    if (momentsAutoSlideInterval) {
        clearInterval(momentsAutoSlideInterval);
    }
}

// 页面加载完成后启动自动轮播
document.addEventListener('DOMContentLoaded', function() {
    // 初始化文章流动轮播
    initArticlesFlow();
    startAutoFlow();
    
    // 启动动态自动轮播
    startMomentsAutoSlide();
    
    // 鼠标悬停时暂停动态自动轮播
    const momentsCarousel = document.querySelector('.moments-carousel');
    if (momentsCarousel) {
        momentsCarousel.addEventListener('mouseenter', stopMomentsAutoSlide);
        momentsCarousel.addEventListener('mouseleave', startMomentsAutoSlide);
    }
    
    // 鼠标悬停时暂停文章自动流动
    const articlesFlow = document.querySelector('.articles-flow');
    if (articlesFlow) {
        articlesFlow.addEventListener('mouseenter', stopAutoFlow);
        articlesFlow.addEventListener('mouseleave', () => {
            if (isAutoFlowActive) {
                startAutoFlow();
            }
        });
    }
});
