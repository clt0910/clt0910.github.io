// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const imageInput = document.getElementById('imageInput');
const browseBtn = document.getElementById('browseBtn');
const imagePreview = document.getElementById('imagePreview');
const previewImage = document.getElementById('previewImage');
const previewPlaceholder = imagePreview.querySelector('.preview-placeholder');
const extractBtn = document.getElementById('extractBtn');
const resetBtn = document.getElementById('resetBtn');
const paletteContainer = document.getElementById('paletteContainer');
const palettePlaceholder = paletteContainer.querySelector('.palette-placeholder');
const copyAllBtn = document.getElementById('copyAllBtn');
const exportBtn = document.getElementById('exportBtn');
const shuffleBtn = document.getElementById('shuffleBtn');
const notification = document.getElementById('notification');
const notificationText = document.getElementById('notificationText');

// Algorithm selection
const algorithmRadios = document.querySelectorAll('input[name="algorithm"]');

// State
let currentImage = null;
let currentColors = [];
let currentPalette = [];

// Language support
const languageToggle = document.getElementById('languageToggle');
let currentLanguage = localStorage.getItem('ideapalette-language') || 'en';

// Translations
const translations = {
    en: {
        // Header
        title: 'IdeaPalette',
        tagline: 'Extract beautiful color themes from your images',
        
        // Upload section
        uploadTitle: 'Upload Image',
        uploadHint: 'Drag & drop your image here or click to browse',
        browseBtn: 'Browse Files',
        supportedFormats: 'Supports JPG, PNG, WebP, GIF',
        previewPlaceholder: 'Your image will appear here',
        
        // Controls section
        methodTitle: 'Color Extraction Method',
        kmeansTitle: 'K-means Clustering',
        kmeansDesc: 'Lab color space, 5 colors, merges similar clusters',
        meanShiftTitle: 'Mean Shift Clustering',
        meanShiftDesc: 'Adaptive clustering, better for uneven color distribution',
        extractBtn: 'Extract Color Theme',
        resetBtn: 'Reset',
        
        // Palette section
        paletteTitle: 'Color Palette',
        paletteDesc: 'Your extracted color theme will appear below. Click on any color to copy its HEX code.',
        palettePlaceholder: 'Upload an image and extract colors to see your palette here',
        copyAllBtn: 'Copy All HEX Codes',
        shuffleBtn: 'Shuffle Palette',
        exportBtn: 'Export as JSON',
        
        // Info section
        infoTitle: 'How It Works',
        uploadCardTitle: 'Upload Image',
        uploadCardDesc: 'Drag & drop or browse to select an image file',
        algorithmCardTitle: 'Choose Algorithm',
        algorithmCardDesc: 'Select between K-means or Mean Shift clustering methods',
        paletteCardTitle: 'Extract & Explore',
        paletteCardDesc: 'Get your color palette and shuffle, copy, or export the colors',
        advancedClusteringTitle: 'Advanced Clustering',
        advancedClusteringDesc: 'Uses K-means or Mean Shift clustering in Lab color space to find dominant color groups.',
        beautifulPaletteTitle: 'Beautiful Palette',
        beautifulPaletteDesc: 'Get a harmonious color palette with 5 colors perfect for design projects.',
        
        // Notifications
        notificationUploadError: 'Please drop an image file (JPG, PNG, etc.)',
        notificationNoImage: 'Please upload an image first.',
        notificationExtracting: 'Extracting colors...',
        notificationNoPixels: 'No valid pixels found in image.',
        notificationReset: 'Application reset.',
        notificationCopySuccess: 'All color codes copied to clipboard!',
        notificationCopyError: 'Failed to copy to clipboard.',
        notificationExportSuccess: 'Palette exported as JSON!',
        notificationExportError: 'No palette to export.',
        notificationShuffleSuccess: 'Palette shuffled!',
        notificationShuffleError: 'No palette to shuffle.',
        notificationColorCopied: 'Color {hex} copied to clipboard!',
        notificationUploadSuccess: 'Image uploaded successfully!',
        notificationExtractSuccess: 'Color palette extracted successfully!',
        notificationNoPaletteCopy: 'No palette to copy.',
        
        // Footer section
        footerText: 'IdeaPalette © 2026 - Color Theme Extractor | Made with {heart} for designers & creators',
        githubLink: 'GitHub',
        helpLink: 'Help',
        contactLink: 'Contact',
        
        // Button tooltips
        languageToggle: 'Switch language'
    },
    zh: {
        // Header
        title: '创意调色板',
        tagline: '从您的图片中提取美丽的色彩主题',
        
        // Upload section
        uploadTitle: '上传图片',
        uploadHint: '拖放图片到此处或点击浏览',
        browseBtn: '浏览文件',
        supportedFormats: '支持 JPG, PNG, WebP, GIF 格式',
        previewPlaceholder: '您的图片将在此显示',
        
        // Controls section
        methodTitle: '颜色提取方法',
        kmeansTitle: 'K均值聚类',
        kmeansDesc: 'Lab色彩空间，5种颜色，合并相似簇',
        meanShiftTitle: '均值漂移聚类',
        meanShiftDesc: '自适应聚类，更适合颜色分布不均匀的图片',
        extractBtn: '提取色彩主题',
        resetBtn: '重置',
        
        // Palette section
        paletteTitle: '颜色调色板',
        paletteDesc: '提取的色彩主题将显示在下方。点击任意颜色复制其HEX代码。',
        palettePlaceholder: '上传图片并提取颜色以查看您的调色板',
        copyAllBtn: '复制所有HEX代码',
        shuffleBtn: '随机打乱调色板',
        exportBtn: '导出为JSON',
        
        // Info section
        infoTitle: '工作原理',
        uploadCardTitle: '上传图片',
        uploadCardDesc: '拖放或浏览选择图片文件',
        algorithmCardTitle: '选择算法',
        algorithmCardDesc: '选择K均值或均值漂移聚类方法',
        paletteCardTitle: '提取与探索',
        paletteCardDesc: '获取颜色调色板，可随机打乱、复制或导出颜色',
        advancedClusteringTitle: '高级聚类算法',
        advancedClusteringDesc: '使用Lab色彩空间的K均值或均值漂移聚类算法找到主要的颜色群组。',
        beautifulPaletteTitle: '精美调色板',
        beautifulPaletteDesc: '获得包含5种颜色的和谐调色板，非常适合设计项目。',
        
        // Notifications
        notificationUploadError: '请拖放图片文件（JPG、PNG等）',
        notificationNoImage: '请先上传图片。',
        notificationExtracting: '正在提取颜色...',
        notificationNoPixels: '图片中未找到有效像素。',
        notificationReset: '应用已重置。',
        notificationCopySuccess: '所有颜色代码已复制到剪贴板！',
        notificationCopyError: '复制到剪贴板失败。',
        notificationExportSuccess: '调色板已导出为JSON！',
        notificationExportError: '没有可导出的调色板。',
        notificationShuffleSuccess: '调色板已随机打乱！',
        notificationShuffleError: '没有可打乱的调色板。',
        notificationColorCopied: '颜色 {hex} 已复制到剪贴板！',
        notificationUploadSuccess: '图片上传成功！',
        notificationExtractSuccess: '颜色调色板提取成功！',
        notificationNoPaletteCopy: '没有可复制的调色板。',
        
        // Footer section
        footerText: '创意调色板 © 2026 - 颜色主题提取器 | 用{heart}为设计师和创作者打造',
        githubLink: 'GitHub',
        helpLink: '帮助',
        contactLink: '联系',
        
        // Button tooltips
        languageToggle: '切换语言'
    }
};

// Language functions
function updateLanguage(lang) {
    currentLanguage = lang;
    localStorage.setItem('ideapalette-language', lang);
    
    const t = translations[lang];
    
    // Update HTML lang attribute
    document.documentElement.lang = lang;
    
    // Update header
    document.querySelector('.logo h1').textContent = t.title;
    document.querySelector('.tagline').textContent = t.tagline;
    languageToggle.title = t.languageToggle;
    // Update language button text
    document.querySelector('.language-text').textContent = lang === 'en' ? '中/EN' : 'EN/中';
    
    // Update upload section
    document.querySelector('.upload-section h2').textContent = t.uploadTitle;
    document.querySelector('.upload-hint').textContent = t.uploadHint;
    document.querySelector('#browseBtn').textContent = t.browseBtn;
    document.querySelector('.supported-formats').textContent = t.supportedFormats;
    document.querySelector('.preview-placeholder p').textContent = t.previewPlaceholder;
    
    // Update controls section
    document.querySelector('.controls-section h3').innerHTML = `<i class="fas fa-sliders-h"></i> ${t.methodTitle}`;
    document.querySelector('label[for="kmeans"] strong').textContent = t.kmeansTitle;
    document.querySelector('label[for="kmeans"] span').textContent = t.kmeansDesc;
    document.querySelector('label[for="meanshift"] strong').textContent = t.meanShiftTitle;
    document.querySelector('label[for="meanshift"] span').textContent = t.meanShiftDesc;
    document.querySelector('#extractBtn').innerHTML = `<i class="fas fa-magic"></i> ${t.extractBtn}`;
    document.querySelector('#resetBtn').innerHTML = `<i class="fas fa-redo"></i> ${t.resetBtn}`;
    
    // Update palette section
    document.querySelector('.palette-section h2').innerHTML = `<i class="fas fa-swatchbook"></i> ${t.paletteTitle}`;
    document.querySelector('.section-description').textContent = t.paletteDesc;
    document.querySelector('.palette-placeholder p').textContent = t.palettePlaceholder;
    document.querySelector('#copyAllBtn').innerHTML = `<i class="fas fa-copy"></i> ${t.copyAllBtn}`;
    document.querySelector('#shuffleBtn').innerHTML = `<i class="fas fa-random"></i> ${t.shuffleBtn}`;
    document.querySelector('#exportBtn').innerHTML = `<i class="fas fa-download"></i> ${t.exportBtn}`;
    
    // Update info section
    document.querySelector('.info-section h3').innerHTML = `<i class="fas fa-lightbulb"></i> ${t.infoTitle}`;
    document.querySelectorAll('.info-card')[0].querySelector('.info-card-title').textContent = t.uploadCardTitle;
    document.querySelectorAll('.info-card')[0].querySelector('.info-card-desc').textContent = t.uploadCardDesc;
    document.querySelectorAll('.info-card')[1].querySelector('.info-card-title').textContent = t.advancedClusteringTitle;
    document.querySelectorAll('.info-card')[1].querySelector('.info-card-desc').textContent = t.advancedClusteringDesc;
    document.querySelectorAll('.info-card')[2].querySelector('.info-card-title').textContent = t.beautifulPaletteTitle;
    document.querySelectorAll('.info-card')[2].querySelector('.info-card-desc').textContent = t.beautifulPaletteDesc;
    
    // Update footer section
    const footerTextElement = document.querySelector('.footer-text');
    if (footerTextElement) {
        // Replace {heart} with heart icon
        const footerText = t.footerText.replace('{heart}', '<i class="fas fa-heart"></i>');
        footerTextElement.innerHTML = footerText;
    }
    
    // Update footer links
    const githubLink = document.querySelector('.footer-link-github');
    const helpLink = document.querySelector('.footer-link-help');
    const contactLink = document.querySelector('.footer-link-contact');
    
    if (githubLink) {
        githubLink.innerHTML = `<i class="fab fa-github"></i> ${t.githubLink}`;
    }
    if (helpLink) {
        helpLink.innerHTML = `<i class="fas fa-question-circle"></i> ${t.helpLink}`;
    }
    if (contactLink) {
        contactLink.innerHTML = `<i class="fas fa-envelope"></i> ${t.contactLink}`;
    }
}

function toggleLanguage() {
    const newLang = currentLanguage === 'en' ? 'zh' : 'en';
    updateLanguage(newLang);
}

// Initialize language
if (translations[currentLanguage]) {
    updateLanguage(currentLanguage);
} else {
    currentLanguage = 'en';
    updateLanguage('en');
}

// Event Listeners
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#ff9a76';
    uploadArea.style.transform = 'translateY(-5px)';
});
uploadArea.addEventListener('dragleave', () => {
    uploadArea.style.borderColor = '#ffb896';
    uploadArea.style.transform = 'translateY(0)';
});
uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = '#ffb896';
    uploadArea.style.transform = 'translateY(0)';
    const file = e.dataTransfer.files[0];
    if (file && file.type.startsWith('image/')) {
        handleImageUpload(file);
    } else {
        showNotification('notificationUploadError', 'error');
    }
});

browseBtn.addEventListener('click', () => imageInput.click());

imageInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleImageUpload(file);
    }
});





extractBtn.addEventListener('click', extractColors);
resetBtn.addEventListener('click', resetApp);
copyAllBtn.addEventListener('click', copyAllColors);
exportBtn.addEventListener('click', exportPalette);
shuffleBtn.addEventListener('click', shufflePalette);
languageToggle.addEventListener('click', toggleLanguage);

// Functions
function handleImageUpload(file) {
    const reader = new FileReader();
    reader.onload = (e) => {
        currentImage = new Image();
        currentImage.onload = () => {
            previewImage.src = e.target.result;
            previewImage.style.display = 'block';
            previewPlaceholder.style.display = 'none';
            extractBtn.disabled = false;
            showNotification('notificationUploadSuccess', 'success');
        };
        currentImage.src = e.target.result;
    };
    reader.readAsDataURL(file);
    // Reset file input to allow selecting the same file again
    imageInput.value = '';
}

function extractColors() {
    if (!currentImage) {
        showNotification('notificationNoImage', 'error');
        return;
    }

    showNotification('notificationExtracting', 'info');
    extractBtn.disabled = true;
    extractBtn.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Processing...';

    // Create offscreen canvas to process image
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    
    // Limit image size for performance
    const maxDimension = 300;
    let width = currentImage.width;
    let height = currentImage.height;
    
    if (width > maxDimension || height > maxDimension) {
        const ratio = Math.min(maxDimension / width, maxDimension / height);
        width = Math.floor(width * ratio);
        height = Math.floor(height * ratio);
    }
    
    canvas.width = width;
    canvas.height = height;
    ctx.drawImage(currentImage, 0, 0, width, height);
    
    // Get pixel data
    const imageData = ctx.getImageData(0, 0, width, height);
    const pixels = imageData.data;
    
    // Extract pixel colors (RGBA to RGB)
    const rgbColors = [];
    for (let i = 0; i < pixels.length; i += 4) {
        // Skip transparent pixels
        if (pixels[i + 3] < 128) continue;
        
        const r = pixels[i];
        const g = pixels[i + 1];
        const b = pixels[i + 2];
        rgbColors.push([r, g, b]);
    }
    
    if (rgbColors.length === 0) {
        showNotification('notificationNoPixels', 'error');
        extractBtn.disabled = false;
        extractBtn.innerHTML = '<i class="fas fa-magic"></i> Extract Color Theme';
        return;
    }
    
    currentColors = rgbColors;
    
    // Get selected algorithm
    const selectedAlgorithm = document.querySelector('input[name="algorithm"]:checked').value;
    
    // Extract palette based on algorithm
    if (selectedAlgorithm === 'kmeans') {
        currentPalette = kmeansClustering(rgbColors, 5, 20);
    } else {
        currentPalette = meanShiftClustering(rgbColors, 15);
    }
    
    // Ensure exactly 5 colors for the palette
    if (currentPalette.length > 5) {
        currentPalette = currentPalette.slice(0, 5);
    } else if (currentPalette.length < 5) {
        // Add random colors from the image to reach 5
        while (currentPalette.length < 5 && rgbColors.length > 0) {
            const randomIdx = Math.floor(Math.random() * rgbColors.length);
            currentPalette.push([...rgbColors[randomIdx]]);
        }
    }
    
    // Display palette
    displayPalette(currentPalette);
    
    extractBtn.disabled = false;
    extractBtn.innerHTML = '<i class="fas fa-magic"></i> Extract Color Theme';
    showNotification('notificationExtractSuccess', 'success');
}

function rgbToHex(r, g, b) {
    return "#" + ((1 << 24) + (r << 16) + (g << 8) + b).toString(16).slice(1).toUpperCase();
}

function rgbToLab(r, g, b) {
    // Simplified RGB to Lab conversion (using XYZ as intermediate)
    // For simplicity, we'll use a basic conversion
    // In a production app, consider using a proper color conversion library
    let rn = r / 255;
    let gn = g / 255;
    let bn = b / 255;
    
    rn = rn > 0.04045 ? Math.pow((rn + 0.055) / 1.055, 2.4) : rn / 12.92;
    gn = gn > 0.04045 ? Math.pow((gn + 0.055) / 1.055, 2.4) : gn / 12.92;
    bn = bn > 0.04045 ? Math.pow((bn + 0.055) / 1.055, 2.4) : bn / 12.92;
    
    let x = (rn * 0.4124 + gn * 0.3576 + bn * 0.1805) / 0.95047;
    let y = (rn * 0.2126 + gn * 0.7152 + bn * 0.0722) / 1.00000;
    let z = (rn * 0.0193 + gn * 0.1192 + bn * 0.9505) / 1.08883;
    
    x = x > 0.008856 ? Math.pow(x, 1/3) : (7.787 * x) + 16/116;
    y = y > 0.008856 ? Math.pow(y, 1/3) : (7.787 * y) + 16/116;
    z = z > 0.008856 ? Math.pow(z, 1/3) : (7.787 * z) + 16/116;
    
    const L = (116 * y) - 16;
    const a = 500 * (x - y);
    const bLab = 200 * (y - z);
    
    return [L, a, bLab];
}

function labDistance(lab1, lab2) {
    // CIEDE2000 color difference formula simplified
    const dL = lab1[0] - lab2[0];
    const da = lab1[1] - lab2[1];
    const db = lab1[2] - lab2[2];
    return Math.sqrt(dL * dL + da * da + db * db);
}

function kmeansClustering(rgbColors, k, minDistThreshold) {
    // Convert RGB to Lab for better color distance calculation
    const labColors = rgbColors.map(rgb => rgbToLab(...rgb));
    
    // Initialize centroids randomly
    let centroids = [];
    const usedIndices = new Set();
    while (centroids.length < k && centroids.length < labColors.length) {
        const idx = Math.floor(Math.random() * labColors.length);
        if (!usedIndices.has(idx)) {
            centroids.push([...labColors[idx]]);
            usedIndices.add(idx);
        }
    }
    
    let assignments = new Array(labColors.length).fill(-1);
    let changed = true;
    let iterations = 0;
    const maxIterations = 100;
    
    while (changed && iterations < maxIterations) {
        changed = false;
        
        // Assign each point to nearest centroid
        for (let i = 0; i < labColors.length; i++) {
            let minDist = Infinity;
            let bestCentroid = -1;
            
            for (let j = 0; j < centroids.length; j++) {
                const dist = labDistance(labColors[i], centroids[j]);
                if (dist < minDist) {
                    minDist = dist;
                    bestCentroid = j;
                }
            }
            
            if (assignments[i] !== bestCentroid) {
                assignments[i] = bestCentroid;
                changed = true;
            }
        }
        
        // Update centroids
        const clusterSums = Array(centroids.length).fill().map(() => [0, 0, 0, 0]); // L, a, b, count
        for (let i = 0; i < labColors.length; i++) {
            const cluster = assignments[i];
            if (cluster !== -1) {
                clusterSums[cluster][0] += labColors[i][0];
                clusterSums[cluster][1] += labColors[i][1];
                clusterSums[cluster][2] += labColors[i][2];
                clusterSums[cluster][3] += 1;
            }
        }
        
        for (let j = 0; j < centroids.length; j++) {
            if (clusterSums[j][3] > 0) {
                centroids[j][0] = clusterSums[j][0] / clusterSums[j][3];
                centroids[j][1] = clusterSums[j][1] / clusterSums[j][3];
                centroids[j][2] = clusterSums[j][2] / clusterSums[j][3];
            } else {
                // Re-initialize empty cluster with a random point
                const idx = Math.floor(Math.random() * labColors.length);
                centroids[j] = [...labColors[idx]];
            }
        }
        
        iterations++;
    }
    
    // Merge clusters that are too similar
    const mergedCentroids = [];
    const mergedIndices = new Set();
    
    for (let i = 0; i < centroids.length; i++) {
        if (mergedIndices.has(i)) continue;
        
        let mergedCentroid = [...centroids[i]];
        let count = 1;
        
        for (let j = i + 1; j < centroids.length; j++) {
            if (mergedIndices.has(j)) continue;
            
            const dist = labDistance(centroids[i], centroids[j]);
            if (dist < minDistThreshold) {
                // Merge centroids
                mergedCentroid[0] += centroids[j][0];
                mergedCentroid[1] += centroids[j][1];
                mergedCentroid[2] += centroids[j][2];
                count++;
                mergedIndices.add(j);
            }
        }
        
        mergedCentroid[0] /= count;
        mergedCentroid[1] /= count;
        mergedCentroid[2] /= count;
        mergedCentroids.push(mergedCentroid);
    }
    
    // Convert Lab centroids back to RGB (simplified)
    const rgbPalette = mergedCentroids.map(lab => {
        // Simplified Lab to RGB conversion
        // In a production app, use proper color conversion
        const L = lab[0];
        const a = lab[1];
        const b = lab[2];
        
        let y = (L + 16) / 116;
        let x = a / 500 + y;
        let z = y - b / 200;
        
        x = 0.95047 * (x * x * x > 0.008856 ? x * x * x : (x - 16/116) / 7.787);
        y = 1.00000 * (y * y * y > 0.008856 ? y * y * y : (y - 16/116) / 7.787);
        z = 1.08883 * (z * z * z > 0.008856 ? z * z * z : (z - 16/116) / 7.787);
        
        let rn = x * 3.2406 + y * -1.5372 + z * -0.4986;
        let gn = x * -0.9689 + y * 1.8758 + z * 0.0415;
        let bn = x * 0.0557 + y * -0.2040 + z * 1.0570;
        
        rn = rn > 0.0031308 ? 1.055 * Math.pow(rn, 1/2.4) - 0.055 : 12.92 * rn;
        gn = gn > 0.0031308 ? 1.055 * Math.pow(gn, 1/2.4) - 0.055 : 12.92 * gn;
        bn = bn > 0.0031308 ? 1.055 * Math.pow(bn, 1/2.4) - 0.055 : 12.92 * bn;
        
        const r = Math.max(0, Math.min(255, Math.round(rn * 255)));
        const g = Math.max(0, Math.min(255, Math.round(gn * 255)));
        const bVal = Math.max(0, Math.min(255, Math.round(bn * 255)));
        
        return [r, g, bVal];
    });
    
    // Ensure we have at least k colors (or 5 if we want a fixed palette)
    const targetCount = Math.min(k, 5); // We want at least k colors, but need 5 for palette
    while (rgbPalette.length < targetCount) {
        // Add a random color from the original colors
        const randomIdx = Math.floor(Math.random() * rgbColors.length);
        rgbPalette.push([...rgbColors[randomIdx]]);
    }
    
    return rgbPalette;
}

function meanShiftClustering(rgbColors, bandwidth) {
    // Convert RGB to Lab
    const labColors = rgbColors.map(rgb => rgbToLab(...rgb));
    
    // Mean Shift algorithm (simplified)
    const points = [...labColors];
    const clusters = [];
    const visited = new Array(points.length).fill(false);
    
    for (let i = 0; i < points.length; i++) {
        if (visited[i]) continue;
        
        let meanPoint = [...points[i]];
        let shift = Infinity;
        let iterations = 0;
        
        while (shift > 1 && iterations < 20) {
            const oldMean = [...meanPoint];
            let sumL = 0, sumA = 0, sumB = 0, count = 0;
            
            for (let j = 0; j < points.length; j++) {
                const dist = labDistance(points[j], meanPoint);
                if (dist < bandwidth) {
                    sumL += points[j][0];
                    sumA += points[j][1];
                    sumB += points[j][2];
                    count++;
                }
            }
            
            if (count > 0) {
                meanPoint = [sumL / count, sumA / count, sumB / count];
                shift = labDistance(oldMean, meanPoint);
            } else {
                break;
            }
            
            iterations++;
        }
        
        // Check if this cluster is close to an existing one
        let isNewCluster = true;
        for (const cluster of clusters) {
            if (labDistance(cluster.centroid, meanPoint) < bandwidth / 2) {
                isNewCluster = false;
                break;
            }
        }
        
        if (isNewCluster) {
            clusters.push({
                centroid: meanPoint,
                points: []
            });
        }
        
        // Mark points within bandwidth as visited
        for (let j = 0; j < points.length; j++) {
            if (!visited[j] && labDistance(points[j], meanPoint) < bandwidth) {
                visited[j] = true;
            }
        }
    }
    
    // Convert cluster centroids back to RGB
    const rgbPalette = clusters.map(cluster => {
        const lab = cluster.centroid;
        // Simplified Lab to RGB conversion (same as in kmeans)
        const L = lab[0];
        const a = lab[1];
        const b = lab[2];
        
        let y = (L + 16) / 116;
        let x = a / 500 + y;
        let z = y - b / 200;
        
        x = 0.95047 * (x * x * x > 0.008856 ? x * x * x : (x - 16/116) / 7.787);
        y = 1.00000 * (y * y * y > 0.008856 ? y * y * y : (y - 16/116) / 7.787);
        z = 1.08883 * (z * z * z > 0.008856 ? z * z * z : (z - 16/116) / 7.787);
        
        let rn = x * 3.2406 + y * -1.5372 + z * -0.4986;
        let gn = x * -0.9689 + y * 1.8758 + z * 0.0415;
        let bn = x * 0.0557 + y * -0.2040 + z * 1.0570;
        
        rn = rn > 0.0031308 ? 1.055 * Math.pow(rn, 1/2.4) - 0.055 : 12.92 * rn;
        gn = gn > 0.0031308 ? 1.055 * Math.pow(gn, 1/2.4) - 0.055 : 12.92 * gn;
        bn = bn > 0.0031308 ? 1.055 * Math.pow(bn, 1/2.4) - 0.055 : 12.92 * bn;
        
        const r = Math.max(0, Math.min(255, Math.round(rn * 255)));
        const g = Math.max(0, Math.min(255, Math.round(gn * 255)));
        const bVal = Math.max(0, Math.min(255, Math.round(bn * 255)));
        
        return [r, g, bVal];
    });
    
    // Ensure we have at least some colors
    if (rgbPalette.length === 0 && rgbColors.length > 0) {
        // Add a random color from the original colors
        const randomIdx = Math.floor(Math.random() * rgbColors.length);
        rgbPalette.push([...rgbColors[randomIdx]]);
    }
    
    return rgbPalette;
}

function displayPalette(rgbPalette) {
    palettePlaceholder.style.display = 'none';
    
    const paletteDiv = document.createElement('div');
    paletteDiv.className = 'color-palette';
    
    rgbPalette.forEach((rgb, index) => {
        const hex = rgbToHex(...rgb);
        const colorItem = document.createElement('div');
        colorItem.className = 'color-item';
        colorItem.style.backgroundColor = hex;
        colorItem.dataset.hex = hex;
        
        const swatch = document.createElement('div');
        swatch.className = 'color-swatch';
        swatch.style.backgroundColor = hex;
        
        const hexCode = document.createElement('div');
        hexCode.className = 'color-hex';
        hexCode.textContent = hex;
        
        const percentage = document.createElement('div');
        percentage.className = 'color-percentage';
        percentage.textContent = `${Math.round(100 / rgbPalette.length)}%`;
        
        colorItem.appendChild(swatch);
        colorItem.appendChild(hexCode);
        colorItem.appendChild(percentage);
        
        colorItem.addEventListener('click', () => copyToClipboard(hex));
        paletteDiv.appendChild(colorItem);
    });
    
    paletteContainer.innerHTML = '';
    paletteContainer.appendChild(paletteDiv);
}

function copyToClipboard(text) {
    navigator.clipboard.writeText(text).then(() => {
        showNotification('notificationColorCopied', 'success', { hex: text });
    }).catch(err => {
        showNotification('notificationCopyError', 'error');
    });
}

function copyAllColors() {
    if (currentPalette.length === 0) {
        showNotification('notificationNoPaletteCopy', 'error');
        return;
    }
    
    const allHex = currentPalette.map(rgb => rgbToHex(...rgb)).join('\n');
    navigator.clipboard.writeText(allHex).then(() => {
        showNotification('notificationCopySuccess', 'success');
    }).catch(err => {
        showNotification('notificationCopyError', 'error');
    });
}

function exportPalette() {
    if (currentPalette.length === 0) {
        showNotification('notificationExportError', 'error');
        return;
    }
    
    const paletteData = {
        colors: currentPalette.map(rgb => {
            const hex = rgbToHex(...rgb);
            return { rgb, hex };
        }),
        algorithm: document.querySelector('input[name="algorithm"]:checked').value,
        timestamp: new Date().toISOString()
    };
    
    const dataStr = JSON.stringify(paletteData, null, 2);
    const dataUri = 'data:application/json;charset=utf-8,'+ encodeURIComponent(dataStr);
    
    const exportFileDefaultName = `ideapalette-${new Date().toISOString().slice(0,10)}.json`;
    
    const linkElement = document.createElement('a');
    linkElement.setAttribute('href', dataUri);
    linkElement.setAttribute('download', exportFileDefaultName);
    linkElement.click();
    
    showNotification('notificationExportSuccess', 'success');
}

function shufflePalette() {
    if (currentPalette.length === 0) {
        showNotification('notificationShuffleError', 'error');
        return;
    }
    
    // Fisher-Yates shuffle algorithm
    const shuffledPalette = [...currentPalette];
    for (let i = shuffledPalette.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledPalette[i], shuffledPalette[j]] = [shuffledPalette[j], shuffledPalette[i]];
    }
    
    currentPalette = shuffledPalette;
    displayPalette(currentPalette);
    showNotification('notificationShuffleSuccess', 'success');
}

function resetApp() {
    currentImage = null;
    currentColors = [];
    currentPalette = [];
    
    previewImage.src = '';
    previewImage.style.display = 'none';
    previewPlaceholder.style.display = 'flex';
    
    paletteContainer.innerHTML = '';
    paletteContainer.appendChild(palettePlaceholder);
    palettePlaceholder.style.display = 'flex';
    
    imageInput.value = '';
    extractBtn.disabled = true;
    
    showNotification('notificationReset', 'info');
}

function showNotification(message, type = 'info', params = {}) {
    // Get translated message if it's a translation key
    let finalMessage = message;
    if (translations[currentLanguage] && translations[currentLanguage][message]) {
        finalMessage = translations[currentLanguage][message];
        // Replace template parameters
        for (const key in params) {
            finalMessage = finalMessage.replace(`{${key}}`, params[key]);
        }
    }
    
    notificationText.textContent = finalMessage;
    
    // Set color based on type
    if (type === 'error') {
        notification.style.backgroundColor = '#ff6b6b';
    } else if (type === 'success') {
        notification.style.backgroundColor = '#51cf66';
    } else if (type === 'info') {
        notification.style.backgroundColor = '#339af0';
    } else {
        notification.style.backgroundColor = '#333';
    }
    
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Initialize UI
extractBtn.disabled = true;
