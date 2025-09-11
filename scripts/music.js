// 音乐页面专用JavaScript功能

// MV播放功能
function playMV(mp4Path) {
    if (!mp4Path) {
        alert('MV路径尚未设置，请先填写MP4文件路径');
        return;
    }
    
    // 创建视频播放器模态框
    const modal = document.createElement('div');
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.8);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        cursor: pointer;
    `;
    
    const video = document.createElement('video');
    video.src = mp4Path;
    video.controls = true;
    video.autoplay = true;
    video.style.cssText = `
        max-width: 90%;
        max-height: 90%;
        border-radius: 10px;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
    `;
    
    modal.appendChild(video);
    document.body.appendChild(modal);
    
    // 点击背景关闭模态框
    modal.addEventListener('click', function(e) {
        if (e.target === modal) {
            document.body.removeChild(modal);
        }
    });
    
    // ESC键关闭模态框
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape' && document.body.contains(modal)) {
            document.body.removeChild(modal);
        }
    });
}

// 音乐页面初始化
document.addEventListener('DOMContentLoaded', function() {
    // 音乐页面特定的初始化代码
    console.log('音乐页面加载完成');
    
    // 可以在这里添加音乐页面特有的功能
    // 比如音频播放器控制、播放列表管理等
});
