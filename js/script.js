// --- Mobile menu toggle ---
document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.main-nav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => nav.classList.remove('open')));
  }

  // --- Gallery filter (products page) ---
  const filterBtns = document.querySelectorAll('.filter-btn');
  const galleryItems = document.querySelectorAll('.gallery-item');
  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      galleryItems.forEach(item => {
        const show = filter === 'all' || item.dataset.category === filter;
        item.style.display = show ? '' : 'none';
      });
    });
  });

  // --- Lightbox ---
  const lightbox = document.querySelector('.lightbox');
  if (lightbox) {
    const lightboxImg = lightbox.querySelector('img');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    galleryItems.forEach(item => {
      item.addEventListener('click', () => {
        const img = item.querySelector('img');
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        lightbox.classList.add('open');
      });
    });
    closeBtn.addEventListener('click', () => lightbox.classList.remove('open'));
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) lightbox.classList.remove('open');
    });
  }

  // --- Contact form (demo only, no backend) ---
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const successBox = document.querySelector('.form-success');
      if (successBox) {
        successBox.classList.add('show');
        setTimeout(() => successBox.classList.remove('show'), 5000);
      }
      form.reset();
    });
  }

  // --- Active nav link highlight ---
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.main-nav a').forEach(link => {
    const href = link.getAttribute('href');
    if (href === path) link.classList.add('active');
  });

  // --- Chatbot Widget ---
  const chatbotToggle = document.getElementById('chatbotToggle');
  const minimizeBtn = document.getElementById('minimizeBtn');
  const chatbotContainer = document.querySelector('.chatbot-container');
  const chatForm = document.getElementById('chatForm');
  const chatInput = document.getElementById('chatInput');
  const chatMessages = document.getElementById('chatMessages');
  
  let animation = null;
  
  console.log('Chatbot elements:', {
    toggle: !!chatbotToggle,
    minimize: !!minimizeBtn,
    container: !!chatbotContainer,
    form: !!chatForm,
    input: !!chatInput,
    lottie: typeof lottie !== 'undefined'
  });
  
  // Initialize Lottie animation (but don't autoplay)
  if (typeof lottie !== 'undefined') {
    try {
      animation = lottie.loadAnimation({
        container: document.getElementById('lottie-container'),
        renderer: 'svg',
        loop: true,
        autoplay: false, // Don't autoplay - control manually
        path: 'assets/chatbot-animation.json'
      });
      
      animation.addEventListener('DOMLoaded', () => {
        console.log('✅ Chatbot animation loaded');
        animation.stop(); // Make sure it's stopped initially
      });
      
      animation.addEventListener('data_failed', () => {
        console.error('❌ Failed to load animation JSON');
      });
      
    } catch (error) {
      console.error('❌ Error loading animation:', error);
    }
  }
  
  if (chatbotToggle && minimizeBtn && chatbotContainer) {
    // Toggle chatbot visibility
    chatbotToggle.addEventListener('click', () => {
      const isOpen = chatbotContainer.classList.contains('open');
      if (isOpen) {
        // Close chatbot
        chatbotContainer.classList.remove('open');
        chatbotToggle.style.display = 'flex';
        // Stop animation (go to sleep)
        if (animation) {
          animation.stop();
        }
        console.log('💤 Chatbot closed - animation stopped');
      } else {
        // Open chatbot
        chatbotContainer.classList.add('open');
        chatbotToggle.style.display = 'none';
        // Play animation (wake up)
        if (animation) {
          animation.play();
        }
        console.log('👋 Chatbot opened - animation playing');
        // Focus input
        setTimeout(() => chatInput && chatInput.focus(), 300);
      }
    });

    // Minimize chatbot
    minimizeBtn.addEventListener('click', () => {
      chatbotContainer.classList.remove('open');
      chatbotToggle.style.display = 'flex';
      // Stop animation (go to sleep)
      if (animation) {
        animation.stop();
      }
      console.log('💤 Chatbot minimized - animation stopped');
    });

    // Chat form submission
    if (chatForm && chatInput && chatMessages) {
      chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const message = chatInput.value.trim();
        if (!message) return;
        
        // Add user message
        addMessage(message, 'user');
        chatInput.value = '';
        
        // Simulate bot response
        setTimeout(() => {
          const response = getBotResponse(message);
          addMessage(response, 'bot');
        }, 500);
      });
    }
  } else {
    console.error('❌ Chatbot elements not found');
  }
  
  // Add message to chat
  function addMessage(text, type) {
    if (!chatMessages) return;
    
    const messageDiv = document.createElement('div');
    messageDiv.className = type === 'user' ? 'user-message' : 'bot-message';
    
    const p = document.createElement('p');
    p.textContent = text;
    
    messageDiv.appendChild(p);
    chatMessages.appendChild(messageDiv);
    
    // Scroll to bottom
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }
  
  // Simple bot responses
  function getBotResponse(message) {
    const lowerMessage = message.toLowerCase();
    
    // Persian responses
    if (lowerMessage.includes('قیمت') || lowerMessage.includes('price')) {
      return 'برای دریافت قیمت‌های به‌روز، لطفاً با شماره 09136947731 تماس بگیرید.';
    } else if (lowerMessage.includes('محصول') || lowerMessage.includes('پارچه') || lowerMessage.includes('product')) {
      return 'ما انواع پارچه مازراتی، کتان، لنین و استر داریم. صفحه محصولات را ببینید!';
    } else if (lowerMessage.includes('تماس') || lowerMessage.includes('contact')) {
      return 'می‌تونید از طریق شماره 09136947731 یا اینستاگرام @zarnegar435 با ما تماس بگیرید.';
    } else if (lowerMessage.includes('سلام') || lowerMessage.includes('hello') || lowerMessage.includes('hi')) {
      return 'سلام! خوش اومدید. چطور می‌تونم کمکتون کنم؟';
    } else if (lowerMessage.includes('ممنون') || lowerMessage.includes('thanks')) {
      return 'خواهش می‌کنم! برای هر سوالی اینجام 😊';
    } else {
      return 'متوجه نشدم. لطفاً سوال خود را واضح‌تر بپرسید یا با شماره 09136947731 تماس بگیرید.';
    }
  }
});
