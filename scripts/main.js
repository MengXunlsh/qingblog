// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', function() {
    // 获取当前页面文件名
    const currentPage = getCurrentPage();
    
    // 根据当前页面设置导航栏激活状态
    setActiveNavigation(currentPage);
    
    // 如果是首页，显示首页内容
    if (currentPage === 'index.html' || currentPage === '') {
        showHomePage();
    }
});

// 获取当前页面文件名
function getCurrentPage() {
    const path = window.location.pathname;
    const page = path.split('/').pop();
    return page;
}

// 设置导航栏激活状态
function setActiveNavigation(currentPage) {
    // 移除所有激活状态
    const navLinks = document.querySelectorAll('.nav-links a');
    navLinks.forEach(link => {
        link.classList.remove('active');
    });
    
    // 根据当前页面设置对应的激活状态
    let activeLink;
    switch (currentPage) {
        case 'index.html':
        case '':
            activeLink = document.querySelector('.nav-links a[href="index.html"]');
            break;
        case 'reading.html':
            activeLink = document.querySelector('.nav-links a[href="reading.html"]');
            break;
        case 'music.html':
            activeLink = document.querySelector('.nav-links a[href="music.html"]');
            break;
        case 'life.html':
            activeLink = document.querySelector('.nav-links a[href="life.html"]');
            break;
        case 'entertainment.html':
            activeLink = document.querySelector('.nav-links a[href="entertainment.html"]');
            break;
        default:
            activeLink = document.querySelector('.nav-links a[href="index.html"]');
    }
    
    if (activeLink) {
        activeLink.classList.add('active');
    }
}

// 显示首页内容
function showHomePage() {
    // 首页默认已经显示内容，这里可以添加额外的首页特效
    console.log('首页加载完成');
}

// 平滑滚动到页面顶部
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// 添加一个简单的页面切换动画
function addPageTransition() {
    const body = document.body;
    body.classList.add('page-transition');
    
    setTimeout(() => {
        body.classList.remove('page-transition');
    }, 500);
}

// 页面加载完成后添加过渡效果
window.addEventListener('load', function() {
    document.body.classList.add('loaded');
});