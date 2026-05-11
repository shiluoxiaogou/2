// DOM 元素
const container = document.getElementById('container');
const colorPicker = document.getElementById('colorPicker');
const brightnessSlider = document.getElementById('brightnessSlider');
const brightnessValue = document.getElementById('brightnessValue');
const toggleBtn = document.getElementById('toggleBtn');
const frame = document.getElementById('frame');
const presetColors = document.getElementById('presetColors');

// 状态变量
let isLightOn = true;
let currentColor = '#ffc0cb';
let currentBrightness = 80;

/**
 * 将十六进制颜色转换为 RGB
 * @param {string} hex - 十六进制颜色值
 * @returns {object} - RGB 对象
 */
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : { r: 255, g: 192, b: 203 };
}

/**
 * 设置颜色
 * @param {string} color - 颜色值
 */
function setColor(color) {
    currentColor = color;
    colorPicker.value = color;
    
    // 更新预设颜色激活状态
    document.querySelectorAll('.preset-color').forEach(el => {
        el.classList.toggle('active', el.dataset.color === color);
    });
    
    if (isLightOn) {
        updateBackground();
    }
}

/**
 * 更新背景颜色
 */
function updateBackground() {
    const brightness = currentBrightness / 100;
    const rgb = hexToRgb(currentColor);
    const adjustedRgb = {
        r: Math.round(rgb.r * brightness),
        g: Math.round(rgb.g * brightness),
        b: Math.round(rgb.b * brightness)
    };
    container.style.backgroundColor = `rgb(${adjustedRgb.r}, ${adjustedRgb.g}, ${adjustedRgb.b})`;
}

/**
 * 切换补光开关
 */
function toggleLight() {
    isLightOn = !isLightOn;
    
    if (isLightOn) {
        toggleBtn.textContent = '关闭补光';
        toggleBtn.classList.add('active');
        frame.classList.remove('off');
        updateBackground();
    } else {
        toggleBtn.textContent = '开启补光';
        toggleBtn.classList.remove('active');
        frame.classList.add('off');
        container.style.backgroundColor = '#1a1a1a';
    }
}

/**
 * 切换全屏
 */
function toggleFullscreen() {
    try {
        const controls = document.querySelector('.controls');
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        
        if (!document.fullscreenElement) {
            document.documentElement.requestFullscreen();
            // 进入全屏时隐藏控制面板和全屏按钮
            if (controls) controls.style.display = 'none';
            if (fullscreenBtn) fullscreenBtn.style.display = 'none';
        } else {
            document.exitFullscreen();
            // 退出全屏时显示控制面板和全屏按钮
            if (controls) controls.style.display = 'flex';
            if (fullscreenBtn) fullscreenBtn.style.display = 'flex';
        }
    } catch (err) {
        console.warn('全屏切换失败:', err);
    }
}

/**
 * 初始化事件监听
 */
function initEventListeners() {
    // 颜色选择器事件
    colorPicker.addEventListener('input', (e) => {
        setColor(e.target.value);
    });

    // 亮度滑块事件
    brightnessSlider.addEventListener('input', (e) => {
        currentBrightness = parseInt(e.target.value, 10);
        brightnessValue.textContent = `${currentBrightness}%`;
        if (isLightOn) {
            updateBackground();
        }
    });

    // 开关按钮事件
    toggleBtn.addEventListener('click', toggleLight);

    // 全屏按钮事件
    document.getElementById('fullscreenBtn').addEventListener('click', toggleFullscreen);

    // 预设颜色点击事件
    presetColors.addEventListener('click', (e) => {
        const preset = e.target.closest('.preset-color');
        if (preset && preset.dataset.color) {
            setColor(preset.dataset.color);
        }
    });

    // ESC 键退出全屏
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && document.fullscreenElement) {
            document.exitFullscreen();
        }
    });

    // 监听全屏状态变化
    document.addEventListener('fullscreenchange', () => {
        const controls = document.querySelector('.controls');
        const fullscreenBtn = document.getElementById('fullscreenBtn');
        
        if (document.fullscreenElement) {
            // 进入全屏时隐藏控制面板和全屏按钮
            if (controls) controls.style.display = 'none';
            if (fullscreenBtn) fullscreenBtn.style.display = 'none';
        } else {
            // 退出全屏时显示控制面板和全屏按钮
            if (controls) controls.style.display = 'flex';
            if (fullscreenBtn) fullscreenBtn.style.display = 'flex';
        }
    });
}

/**
 * 初始化
 */
function init() {
    initEventListeners();
    updateBackground();
    
    // 添加页面加载动画
    container.style.opacity = '0';
    setTimeout(() => {
        container.style.transition = 'opacity 0.5s ease';
        container.style.opacity = '1';
    }, 50);
}

// DOM 加载完成后初始化
document.addEventListener('DOMContentLoaded', init);