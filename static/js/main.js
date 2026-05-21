/**
 * TomatoDoc — Main JavaScript
 * Handles drag-and-drop, camera capture, image preview, form submission,
 * and Ollama-powered streaming chatbot
 */

// Language Translation System (English and Kannada)
const TRANSLATIONS = {
    en: {
        // Navbar
        "nav-diagnosis": "Diagnosis Hub",
        "nav-registry": "Scan Registry",
        "nav-assistant": "AI Assistant",
        "nav-training": "Model Training",
        
        // Hero / Main Titles
        "hub-title": "Tomato Leaf Diagnostic Hub",
        "hub-subtitle": "Analyze tomato leaf images and generate real-time local disease classification assessments.",
        
        // Upload Card
        "upload-title": "Drag & Drop Tomato Leaf Scan",
        "upload-formats": "PNG, JPG, JPEG formats accepted (Max size 10MB)",
        "upload-select": "Select Leaf from disk",
        "upload-camera": "📷 Use Camera",
        "upload-scan-btn": "Scan Leaf",
        "camera-back-btn": "Close",
        
        // Pathogen Quick Reference
        "ref-title": "Tomato Pathogens Quick Reference",
        "ref-bact-title": "Bacterial Spot",
        "ref-bact-desc": "Small dark-brown lesions with yellow margins. Highly infectious in high humidity.",
        "ref-early-title": "Early Blight",
        "ref-early-desc": "Concentric target-like circles (Early) or dark greasy spots (Late) leading to rot.",
        "ref-yellow-title": "Yellow Leaf Curl",
        "ref-yellow-desc": "Crumpled, curled leaves or yellow mottling patterns. Vector transmission via pests.",
        "ref-pest-title": "Spider Mites / Pests",
        "ref-pest-desc": "Pale speckles on leaves, webbing under surfaces. Flourishes in hot, dry climates.",
        "ref-safe-title": "Healthy Tomato Leaf",
        "ref-safe-desc": "Vibrant green, no spots or insect infestation. Standard organic irrigation and maintenance.",
        
        // Chatbot
        "chat-title": "TomatoDoc AI",
        "chat-greeting": "Hello! I am the TomatoDoc AI Diagnostic Assistant. I provide professional agronomic guidance, treatment recommendations, prevention strategies, and optimal farming practices for tomato crops. How can I assist you with your crop health today?",
        "chat-placeholder": "Ask about tomato diseases...",
        
        // Result Page
        "result-title": "TOMATO LEAF HEALTH DIAGNOSTIC REPORT",
        "result-standard": "Assessment Standard:",
        "result-confidence": "Classification Confidence:",
        "result-date": "Date & Time:",
        "result-findings-title": "1. CLINICAL EXAMINATION SUMMARY",
        "result-treatments-title": "2. EXPERT AGRONOMIC FINDINGS",
        "result-chemical": "💊 Chemical Action Required",
        "result-organic": "🌿 Organic Methods",
        "result-ai-analysis": "3. REAL-TIME AI AGRONOMIST ANALYSIS",
        "result-regenerate": "🔄 Regenerate AI Treatment Strategy",
        "result-another-leaf": "🔄 Analyze Another Leaf",
        "result-metrics-for": "Showing classification metrics for:",
        
        // History Page
        "history-title": "📋 Scan History",
        "history-new-scan": "+ New Scan",
        "history-placeholder": "Search by disease name or treatment...",
        "history-search-btn": "Search",
        "history-th-image": "Image",
        "history-th-disease": "Disease",
        "history-th-confidence": "Confidence",
        "history-th-treatment": "Treatment",
        "history-th-date": "Date & Time",
        "history-th-actions": "Actions"
    },
    kn: {
        // Navbar
        "nav-diagnosis": "ರೋಗನಿರ್ಣಯ ಕೇಂದ್ರ",
        "nav-registry": "ಸ್ಕ್ಯಾನ್ ದಾಖಲಾತಿ",
        "nav-assistant": "AI ಸಹಾಯಕಿ",
        "nav-training": "ಮಾಡೆಲ್ ತರಬೇತಿ",
        
        // Hero / Main Titles
        "hub-title": "ಟೊಮೆಟೊ ಎಲೆ ರೋಗನಿರ್ಣಯ ಕೇಂದ್ರ",
        "hub-subtitle": "ಟೊಮೆಟೊ ಎಲೆಗಳ ಚಿತ್ರಗಳನ್ನು ವಿಶ್ಲೇಷಿಸಿ ಮತ್ತು ನೈಜ-ಸಮಯದ ಸ್ಥಳೀಯ ರೋಗ ವರ್ಗೀಕರಣದ ಮೌಲ್ಯಮಾಪನಗಳನ್ನು ಪಡೆಯಿರಿ.",
        
        // Upload Card
        "upload-title": "ಟೊಮೆಟೊ ಎಲೆಯ ಚಿತ್ರವನ್ನು ಇಲ್ಲಿ ಎಳೆಯಿರಿ ಮತ್ತು ಬಿಡಿ",
        "upload-formats": "PNG, JPG, JPEG ರೂಪಗಳು ಬೆಂಬಲಿತವಾಗಿವೆ (ಗರಿಷ್ಠ 10MB)",
        "upload-select": "ಗಣಕಯಂತ್ರದಿಂದ ಎಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
        "upload-camera": "📷 ಕ್ಯಾಮೆರಾದಿಂದ ಚಿತ್ರ ತೆಗೆದುಕೊಳ್ಳಿ",
        "upload-scan-btn": "ಎಲೆ ಸ್ಕ್ಯಾನ್ ಮಾಡಿ",
        "camera-back-btn": "ರದ್ದುಗೊಳಿಸಿ",
        
        // Pathogen Quick Reference
        "ref-title": "ಟೊಮೆಟೊ ರೋಗಕಾರಕಗಳ ತ್ವರಿತ ಉಲ್ಲೇಖ",
        "ref-bact-title": "ಬ್ಯಾಕ್ಟೀರಿಯಾದ ಕಲೆ (Bacterial Spot)",
        "ref-bact-desc": "ಬ್ಯಾಕ್ಟೀರಿಯಾದ ರೋಗಕಾರಕ. ಎಲೆಗಳು ಮತ್ತು ಹಣ್ಣುಗಳ ಮೇಲೆ ಕಪ್ಪು ಕಲೆಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ.",
        "ref-early-title": "ಮುಂಚಿನ ಕರಕುಟಿ ರೋಗ (Early Blight)",
        "ref-early-desc": "ಶಿಲೀಂಧ್ರ ರೋಗಕಾರಕ. ಹಳೆಯ ಎಲೆಗಳ ಮೇಲೆ ಏಕಕೇಂದ್ರಕ ವಲಯಗಳನ್ನು ಉಂಟುಮಾಡುತ್ತದೆ.",
        "ref-yellow-title": "ಹಳದಿ ಎಲೆ ಮುರುಟು (Yellow Leaf Curl)",
        "ref-yellow-desc": "ವೈರಲ್ ರೋಗಕಾರಕ. ಎಲೆಗಳು ಮೇಲ್ಮುಖವಾಗಿ ಮುರುಟಿಕೊಳ್ಳುವುದು ಮತ್ತು ಹಳದಿ ಬಣ್ಣಕ್ಕೆ ತಿರುಗುವುದು.",
        "ref-pest-title": "Spider Mites / ಕ್ರಿಮಿಕೀಟಗಳು",
        "ref-pest-desc": "ಎಲೆಗಳ ಮೇಲೆ ಸಣ್ಣ ಚುಕ್ಕೆಗಳು, ಎಲೆಯ ಕೆಳಭಾಗದಲ್ಲಿ ಜಾಲರಿಗಳು. ಬಿಸಿ ಮತ್ತು ಒಣ ಹವಾಮಾನದಲ್ಲಿ ಹೆಚ್ಚುತ್ತದೆ.",
        "ref-safe-title": "ಆರೋಗ್ಯಕರ ಟೊಮೆಟೊ ಎಲೆ",
        "ref-safe-desc": "ಹಸಿರಾದ ಎಲೆ, ಯಾವುದೇ ಕಲೆಗಳು ಅಥವಾ ಕೀಟಗಳ ಉಪಟಳವಿಲ್ಲ. ಪ್ರಮಾಣಿತ ಸಾವಯವ ನೀರಾವರಿ.",
        
        // Chatbot
        "chat-title": "ಟೊಮೆಟೊಡಾಕ್ AI",
        "chat-greeting": "ನಮಸ್ಕಾರ! ನಾನು ಟೊಮೆಟೊಡಾಕ್ AI ರೋಗನಿರ್ಣಯ ಸಹಾಯಕಿ. ಟೊಮೆಟೊ ಬೆಳೆಯ ರೋಗಗಳು, ಸಾವಯವ ಮತ್ತು ರಾಸಾಯನಿಕ ಚಿಕಿತ್ಸೆಗಳು, ತಡೆಗಟ್ಟುವ ಕ್ರಮಗಳು ಮತ್ತು ಉತ್ತಮ ಕೃಷಿ ಪದ್ಧತಿಗಳ ಬಗ್ಗೆ ನಾನು ನಿಮಗೆ ವೃತ್ತಿಪರ ಮಾರ್ಗದರ್ಶನ ನೀಡಬಲ್ಲೆ. ಇಂದು ನಾನು ನಿಮಗೆ ಹೇಗೆ ಸಹಾಯ ಮಾಡಲಿ?",
        "chat-placeholder": "ಟೊಮೆಟೊ ರೋಗಗಳ ಬಗ್ಗೆ ಕೇಳಿ...",
        
        // Result Page
        "result-title": "ಟೊಮೆಟೊ ಎಲೆ ಆರೋಗ್ಯ ರೋಗನಿರ್ಣಯ ವರದಿ",
        "result-standard": "ಮೌಲ್ಯಮಾಪನ ಮಾನದಂಡ:",
        "result-confidence": "ವರ್ಗೀಕರಣದ ನಿಖರತೆ:",
        "result-date": "ದಿನಾಂಕ ಮತ್ತು ಸಮಯ:",
        "result-findings-title": "೧. ಕ್ಲಿನಿಕಲ್ ಪರೀಕ್ಷೆಯ ಸಾರಾಂಶ",
        "result-treatments-title": "೨. ತಜ್ಞರ ಕೃಷಿ ಸಂಶೋಧನಾ ಫಲಿತಾಂಶಗಳು",
        "result-chemical": "💊 ರಾಸಾಯನಿಕ ಚಿಕಿತ್ಸೆ",
        "result-organic": "🌿 ಸಾವಯವ ವಿಧಾನಗಳು",
        "result-ai-analysis": "೩. ಕೃಷಿ ತಜ್ಞರ ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ (AI) ವಿಶ್ಲೇಷಣೆ",
        "result-regenerate": "🔄 ಕೃತಕ ಬುದ್ಧಿಮತ್ತೆ (AI) ಚಿಕಿತ್ಸಾ ಯೋಜನೆಯನ್ನು ಮರುಸೃಜಿಸಿ",
        "result-another-leaf": "🔄 ಮತ್ತೊಂದು ಎಲೆಯನ್ನು ವಿಶ್ಲೇಷಿಸಿ",
        "result-metrics-for": "ಸ್ಕ್ಯಾನ್ ಫೈಲ್ ವಿವರ:",
        
        // History Page
        "history-title": "📋 ಸ್ಕ್ಯಾನ್ ಇತಿಹಾಸ",
        "history-new-scan": "+ ಹೊಸ ಸ್ಕ್ಯಾನ್",
        "history-placeholder": "ರೋಗದ ಹೆಸರು ಅಥವಾ ಚಿಕಿತ್ಸೆಯ ಮೂಲಕ ಹುಡುಕಿ...",
        "history-search-btn": "ಹುಡುಕಿ",
        "history-th-image": "ಚಿತ್ರ",
        "history-th-disease": "ರೋಗದ ವಿವರ",
        "history-th-confidence": "ನಿಖರತೆ",
        "history-th-treatment": "ಚಿಕಿತ್ಸೆ",
        "history-th-date": "ದಿನಾಂಕ ಮತ್ತು ಸಮಯ",
        "history-th-actions": "ಕ್ರಮಗಳು"
    }
};

window.changeGlobalLanguage = function(lang) {
    applyLanguage(lang);
};

function initLanguage() {
    const savedLang = localStorage.getItem('selectedLanguage') || 'en';
    applyLanguage(savedLang);
}

function applyLanguage(lang) {
    localStorage.setItem('selectedLanguage', lang);
    
    // Update select element value
    const langSelects = document.querySelectorAll('#languageSelect');
    langSelects.forEach(s => s.value = lang);
    
    // Translate elements
    const elements = document.querySelectorAll('[data-translate]');
    elements.forEach(el => {
        const key = el.getAttribute('data-translate');
        if (TRANSLATIONS[lang] && TRANSLATIONS[lang][key]) {
            // Check if it's an input placeholder
            if (el.tagName === 'INPUT' && el.hasAttribute('placeholder')) {
                el.placeholder = TRANSLATIONS[lang][key];
            } else {
                // Keep the icon span or svg if present!
                const icon = el.querySelector('.nav-icon') || el.querySelector('.logo-icon') || el.querySelector('.ref-icon') || el.querySelector('svg');
                if (icon) {
                    const iconClone = icon.cloneNode(true);
                    el.innerHTML = '';
                    el.appendChild(iconClone);
                    el.appendChild(document.createTextNode(' ' + TRANSLATIONS[lang][key]));
                } else {
                    el.textContent = TRANSLATIONS[lang][key];
                }
            }
        }
    });

    // Also update custom translation targets, like search form elements
    const searchInput = document.getElementById('searchInput');
    if (searchInput && TRANSLATIONS[lang]["history-placeholder"]) {
        searchInput.placeholder = TRANSLATIONS[lang]["history-placeholder"];
    }

    const chatInput = document.getElementById('chatInput');
    if (chatInput && TRANSLATIONS[lang]["chat-placeholder"]) {
        chatInput.placeholder = TRANSLATIONS[lang]["chat-placeholder"];
    }
}

document.addEventListener('DOMContentLoaded', () => {
    initLanguage();
    initUpload();
    initCamera();
    initChatbot();
    initDiseaseAnalysis();
});


/* ═══════════════════════════════════════════
   Image Upload & Drag-and-Drop
   ═══════════════════════════════════════════ */

function initUpload() {
    const dropZone = document.getElementById('dropZone');
    const fileInput = document.getElementById('fileInput');
    const previewContainer = document.getElementById('previewContainer');
    const imagePreview = document.getElementById('imagePreview');
    const dropContent = document.getElementById('dropContent');
    const removeBtn = document.getElementById('removeBtn');
    const scanBtn = document.getElementById('scanBtn');
    const uploadForm = document.getElementById('uploadForm');

    if (!dropZone) return;

    // Drag events
    ['dragenter', 'dragover'].forEach(event => {
        dropZone.addEventListener(event, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.add('drag-over');
        });
    });

    ['dragleave', 'drop'].forEach(event => {
        dropZone.addEventListener(event, (e) => {
            e.preventDefault();
            e.stopPropagation();
            dropZone.classList.remove('drag-over');
        });
    });

    // Drop handler
    dropZone.addEventListener('drop', (e) => {
        const files = e.dataTransfer.files;
        if (files.length > 0) {
            handleFile(files[0]);
        }
    });

    // Click to browse
    dropZone.addEventListener('click', (e) => {
        if (e.target === dropZone || e.target.closest('.drop-zone-content')) {
            if (!e.target.closest('.btn') && !e.target.closest('label')) {
                fileInput.click();
            }
        }
    });

    // File input change
    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFile(e.target.files[0]);
        }
    });

    // Remove button
    if (removeBtn) {
        removeBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            clearPreview();
        });
    }

    // Form submission
    if (uploadForm) {
        uploadForm.addEventListener('submit', (e) => {
            if (!fileInput.files || fileInput.files.length === 0) {
                e.preventDefault();
                showFlash('Please select an image first.', 'error');
                return;
            }
            // Show loading state
            const scanText = document.querySelector('.scan-text');
            const scanLoading = document.querySelector('.scan-loading');
            if (scanText) scanText.style.display = 'none';
            if (scanLoading) scanLoading.style.display = 'inline-flex';
            scanBtn.disabled = true;
        });
    }

    function handleFile(file) {
        // Validate file type
        const validTypes = ['image/jpeg', 'image/jpg', 'image/png'];
        if (!validTypes.includes(file.type)) {
            showFlash('Invalid file type. Please upload JPG or PNG images only.', 'error');
            return;
        }

        // Validate file size (10MB)
        if (file.size > 10 * 1024 * 1024) {
            showFlash('File is too large. Maximum size is 10MB.', 'error');
            return;
        }

        // Set the file input
        const dataTransfer = new DataTransfer();
        dataTransfer.items.add(file);
        fileInput.files = dataTransfer.files;

        // Show preview
        const reader = new FileReader();
        reader.onload = (e) => {
            imagePreview.src = e.target.result;
            previewContainer.style.display = 'flex';
            dropContent.style.display = 'none';
            scanBtn.disabled = false;
        };
        reader.readAsDataURL(file);
    }

    function clearPreview() {
        imagePreview.src = '';
        previewContainer.style.display = 'none';
        dropContent.style.display = 'block';
        fileInput.value = '';
        scanBtn.disabled = true;
    }
}


/* ═══════════════════════════════════════════
   Camera Capture
   ═══════════════════════════════════════════ */

function initCamera() {
    const cameraBtn = document.getElementById('cameraBtn');
    const cameraModal = document.getElementById('cameraModal');
    const cameraFeed = document.getElementById('cameraFeed');
    const captureBtn = document.getElementById('captureBtn');
    const closeCameraBtn = document.getElementById('closeCameraBtn');
    const captureCanvas = document.getElementById('captureCanvas');

    if (!cameraBtn) return;

    let stream = null;

    cameraBtn.addEventListener('click', async (e) => {
        e.preventDefault();
        e.stopPropagation();
        try {
            stream = await navigator.mediaDevices.getUserMedia({
                video: { facingMode: 'environment', width: { ideal: 640 }, height: { ideal: 480 } }
            });
            cameraFeed.srcObject = stream;
            cameraModal.style.display = 'flex';
        } catch (err) {
            showFlash('Camera access denied. Please allow camera permission.', 'error');
            console.error('Camera error:', err);
        }
    });

    if (captureBtn) {
        captureBtn.addEventListener('click', () => {
            if (!stream) return;

            captureCanvas.width = cameraFeed.videoWidth;
            captureCanvas.height = cameraFeed.videoHeight;
            const ctx = captureCanvas.getContext('2d');
            ctx.drawImage(cameraFeed, 0, 0);

            captureCanvas.toBlob((blob) => {
                const file = new File([blob], 'camera_capture.jpg', { type: 'image/jpeg' });
                const fileInput = document.getElementById('fileInput');
                const dataTransfer = new DataTransfer();
                dataTransfer.items.add(file);
                fileInput.files = dataTransfer.files;

                // Show preview
                const imagePreview = document.getElementById('imagePreview');
                const previewContainer = document.getElementById('previewContainer');
                const dropContent = document.getElementById('dropContent');
                const scanBtn = document.getElementById('scanBtn');

                imagePreview.src = captureCanvas.toDataURL('image/jpeg');
                previewContainer.style.display = 'flex';
                dropContent.style.display = 'none';
                scanBtn.disabled = false;

                closeCamera();
            }, 'image/jpeg', 0.9);
        });
    }

    if (closeCameraBtn) {
        closeCameraBtn.addEventListener('click', closeCamera);
    }

    function closeCamera() {
        if (stream) {
            stream.getTracks().forEach(track => track.stop());
            stream = null;
        }
        cameraFeed.srcObject = null;
        if (cameraModal) cameraModal.style.display = 'none';
    }
}


/* ═══════════════════════════════════════════
   Ollama Streaming Chatbot
   ═══════════════════════════════════════════ */

function initChatbot() {
    const toggle = document.getElementById('chatbotToggle');
    const chatWindow = document.getElementById('chatbotWindow');
    const closeBtn = document.getElementById('chatbotClose');
    const input = document.getElementById('chatInput');
    const sendBtn = document.getElementById('chatSendBtn');
    const messagesDiv = document.getElementById('chatbotMessages');

    if (!toggle) return;

    let conversationHistory = [];
    let isStreaming = false;

    // Check Ollama status on load
    checkOllamaStatus();

    toggle.addEventListener('click', () => {
        const isVisible = chatWindow.style.display !== 'none';
        chatWindow.style.display = isVisible ? 'none' : 'flex';
        if (!isVisible) {
            input.focus();
        }
    });

    // Nav Link Trigger
    const navTrigger = document.getElementById('navChatbotTrigger');
    if (navTrigger) {
        navTrigger.addEventListener('click', (e) => {
            e.preventDefault();
            chatWindow.style.display = 'flex';
            input.focus();
        });
    }

    // Close chatbot
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            chatWindow.style.display = 'none';
        });
    }

    // Send message
    function sendMessage() {
        const text = input.value.trim();
        if (!text || isStreaming) return;

        // Add user message
        appendMessage(text, 'user');
        conversationHistory.push({ role: 'user', content: text });
        input.value = '';

        // Stream the response
        streamBotResponse(text);
    }

    async function streamBotResponse(userMessage) {
        isStreaming = true;
        sendBtn.disabled = true;
        input.disabled = true;

        // Create bot message bubble
        const { msgDiv, bubble } = createBotBubble();
        messagesDiv.appendChild(msgDiv);

        let fullResponse = '';

        try {
            const response = await fetch('/chatbot/stream', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'X-Language': localStorage.getItem('selectedLanguage') || 'en'
                },
                body: JSON.stringify({
                    message: userMessage,
                    history: conversationHistory.slice(-10)  // Last 10 messages for context
                })
            });

            if (!response.ok) {
                bubble.textContent = 'Sorry, something went wrong. Please try again.';
                return;
            }

            const reader = response.body.getReader();
            const decoder = new TextDecoder();

            while (true) {
                const { value, done } = await reader.read();
                if (done) break;

                const text = decoder.decode(value, { stream: true });
                const lines = text.split('\n');

                for (const line of lines) {
                    if (line.startsWith('data: ')) {
                        try {
                            const data = JSON.parse(line.slice(6));
                            if (data.chunk) {
                                fullResponse += data.chunk;
                                bubble.innerHTML = formatMarkdown(fullResponse);
                                messagesDiv.scrollTop = messagesDiv.scrollHeight;
                            }
                            if (data.done) break;
                        } catch (e) {
                            // Skip invalid JSON
                        }
                    }
                }
            }

            // Save assistant response to history
            conversationHistory.push({ role: 'assistant', content: fullResponse });

        } catch (err) {
            bubble.textContent = '⚠️ Cannot connect to AI assistant. Make sure Ollama is running.';
            console.error('Chat stream error:', err);
        } finally {
            isStreaming = false;
            sendBtn.disabled = false;
            input.disabled = false;
            input.focus();
            messagesDiv.scrollTop = messagesDiv.scrollHeight;
        }
    }

    if (sendBtn) {
        sendBtn.addEventListener('click', sendMessage);
    }

    if (input) {
        input.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                e.preventDefault();
                sendMessage();
            }
        });
    }

    function appendMessage(text, sender) {
        const msgDiv = document.createElement('div');
        msgDiv.className = `chat-msg ${sender === 'user' ? 'user-msg' : 'bot-msg'}`;

        const avatar = document.createElement('div');
        avatar.className = 'msg-avatar';
        avatar.textContent = sender === 'user' ? '👤' : '🍅';

        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble';
        bubble.textContent = text;

        msgDiv.appendChild(avatar);
        msgDiv.appendChild(bubble);
        messagesDiv.appendChild(msgDiv);
        messagesDiv.scrollTop = messagesDiv.scrollHeight;
    }

    function createBotBubble() {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'chat-msg bot-msg';

        const avatar = document.createElement('div');
        avatar.className = 'msg-avatar';
        avatar.textContent = '🍅';

        const bubble = document.createElement('div');
        bubble.className = 'msg-bubble';
        bubble.innerHTML = '<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>';

        msgDiv.appendChild(avatar);
        msgDiv.appendChild(bubble);

        return { msgDiv, bubble };
    }

    async function checkOllamaStatus() {
        try {
            const res = await fetch('/chatbot/status');
            const data = await res.json();
            const statusEl = document.querySelector('.chatbot-status');
            if (statusEl) {
                if (data.available) {
                    statusEl.textContent = 'AI Online';
                    statusEl.style.color = '#4ade80';
                } else {
                    statusEl.textContent = 'AI Offline';
                    statusEl.style.color = '#f87171';
                }
            }
        } catch (e) {
            const statusEl = document.querySelector('.chatbot-status');
            if (statusEl) {
                statusEl.textContent = 'AI Offline';
                statusEl.style.color = '#f87171';
            }
        }
    }
}


/* ═══════════════════════════════════════════
   Disease Analysis (Auto-trigger on result page)
   ═══════════════════════════════════════════ */

function initDiseaseAnalysis() {
    const analysisContainer = document.getElementById('aiAnalysisContent');
    const diseaseEl = document.getElementById('detectedDisease');
    const analyzeBtn = document.getElementById('aiAnalyzeBtn');

    if (!analysisContainer || !diseaseEl) return;

    const diseaseName = diseaseEl.dataset.disease;
    if (!diseaseName) return;

    // Auto-analyze on page load
    streamAnalysis(diseaseName, analysisContainer);

    // Re-analyze button
    if (analyzeBtn) {
        analyzeBtn.addEventListener('click', () => {
            analysisContainer.innerHTML = '<span class="typing-dots"><span>.</span><span>.</span><span>.</span></span>';
            streamAnalysis(diseaseName, analysisContainer);
        });
    }
}

async function streamAnalysis(diseaseName, container) {
    container.innerHTML = '<div class="ai-loading"><span class="typing-dots"><span>.</span><span>.</span><span>.</span></span> Analyzing with AI...</div>';

    try {
        const response = await fetch('/chatbot/analyze', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'X-Language': localStorage.getItem('selectedLanguage') || 'en'
            },
            body: JSON.stringify({ disease: diseaseName })
        });

        if (!response.ok) {
            container.innerHTML = '<p class="ai-error">⚠️ Could not connect to AI. Make sure Ollama is running.</p>';
            return;
        }

        const reader = response.body.getReader();
        const decoder = new TextDecoder();
        let fullText = '';
        container.innerHTML = '';

        while (true) {
            const { value, done } = await reader.read();
            if (done) break;

            const text = decoder.decode(value, { stream: true });
            const lines = text.split('\n');

            for (const line of lines) {
                if (line.startsWith('data: ')) {
                    try {
                        const data = JSON.parse(line.slice(6));
                        if (data.chunk) {
                            fullText += data.chunk;
                            container.innerHTML = formatMarkdown(fullText);
                        }
                        if (data.done) break;
                    } catch (e) {
                        // Skip
                    }
                }
            }
        }

    } catch (err) {
        container.innerHTML = `<p class="ai-error">⚠️ Cannot connect to Ollama AI. Please ensure:<br>
            1. Ollama is installed<br>
            2. Run: <code>ollama serve</code><br>
            3. Run: <code>ollama pull llama3.2</code></p>`;
        console.error('Analysis stream error:', err);
    }
}


/* ═══════════════════════════════════════════
   Markdown Formatter (Simple)
   ═══════════════════════════════════════════ */

function formatMarkdown(text) {
    if (!text) return '';

    let html = text
        // Escape HTML first
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        // Bold
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        // Italic
        .replace(/\*(.+?)\*/g, '<em>$1</em>')
        // Inline code
        .replace(/`(.+?)`/g, '<code>$1</code>')
        // Headers
        .replace(/^### (.+)$/gm, '<h4>$1</h4>')
        .replace(/^## (.+)$/gm, '<h3>$1</h3>')
        .replace(/^# (.+)$/gm, '<h2>$1</h2>')
        // Horizontal rule
        .replace(/^---$/gm, '<hr>')
        // Bullet points
        .replace(/^[•\-\*] (.+)$/gm, '<li>$1</li>')
        // Numbered lists
        .replace(/^\d+\. (.+)$/gm, '<li>$1</li>')
        // Line breaks
        .replace(/\n\n/g, '</p><p>')
        .replace(/\n/g, '<br>');

    // Wrap consecutive <li> in <ul>
    html = html.replace(/(<li>.*?<\/li>)(?:\s*<br>)?/g, '$1');
    html = html.replace(/((?:<li>.*?<\/li>\s*)+)/g, '<ul>$1</ul>');

    return `<p>${html}</p>`;
}


/* ═══════════════════════════════════════════
   Flash Messages
   ═══════════════════════════════════════════ */

function showFlash(message, type = 'error') {
    let container = document.querySelector('.flash-messages');
    if (!container) {
        container = document.createElement('div');
        container.className = 'flash-messages';
        document.body.appendChild(container);
    }

    const flash = document.createElement('div');
    flash.className = `flash-msg flash-${type}`;
    flash.innerHTML = `${message}<button class="flash-close" onclick="this.parentElement.remove()">✕</button>`;
    container.appendChild(flash);

    // Auto-remove after 5 seconds
    setTimeout(() => {
        if (flash.parentElement) flash.remove();
    }, 5000);
}
