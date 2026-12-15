// Gallery Images
const images = [
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۲۰۵_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۲۱۸_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۲۳۵_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۳۴۱_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۳۴۷_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۵۴۴_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۵۵۴_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۶۰۴_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۶۴۹_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۶۵۹_ChatGPT.jpg',
    'images/gallery/Screenshot_۲۰۲۶۱۲۱۴_۱۸۴۷۱۶_ChatGPT.jpg',
    'images/gallery/لنین.jpg',
    'images/gallery/مازراتی.jpg'
];

let currentImageIndex = 0;

// Load gallery
function loadGallery() {
    const gallery = document.getElementById('gallery');
    if (!gallery) return;
    
    images.forEach((image, index) => {
        const item = document.createElement('div');
        item.className = 'gallery-item';
        
        const img = document.createElement('img');
        img.src = image;
        img.alt = `تصویر ${index + 1}`;
        img.loading = 'lazy';
        
        const overlay = document.createElement('div');
        overlay.className = 'gallery-overlay';
        overlay.innerHTML = `<h3>تصویر شماره ${index + 1}</h3>`;
        
        item.appendChild(img);
        item.appendChild(overlay);
        item.onclick = () => openLightbox(index);
        
        gallery.appendChild(item);
    });
}

// Open lightbox
function openLightbox(index) {
    currentImageIndex = index;
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    
    lightboxImg.src = images[currentImageIndex];
    lightbox.classList.add('active');
    updateCounter();
    document.body.style.overflow = 'hidden';
}

// Close lightbox
function closeLightbox() {
    const lightbox = document.getElementById('lightbox');
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
}

// Change image in lightbox
function changeImage(direction) {
    currentImageIndex += direction;
    
    if (currentImageIndex < 0) {
        currentImageIndex = images.length - 1;
    } else if (currentImageIndex >= images.length) {
        currentImageIndex = 0;
    }
    
    const lightboxImg = document.getElementById('lightbox-img');
    lightboxImg.style.animation = 'none';
    setTimeout(() => {
        lightboxImg.src = images[currentImageIndex];
        lightboxImg.style.animation = 'zoomIn 0.3s ease';
        updateCounter();
    }, 50);
}

// Update image counter
function updateCounter() {
    const counter = document.getElementById('image-counter');
    if (counter) {
        counter.textContent = `${currentImageIndex + 1} از ${images.length}`;
    }
}

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    const lightbox = document.getElementById('lightbox');
    if (lightbox && lightbox.classList.contains('active')) {
        if (e.key === 'Escape') {
            closeLightbox();
        } else if (e.key === 'ArrowLeft') {
            changeImage(1);
        } else if (e.key === 'ArrowRight') {
            changeImage(-1);
        }
    }
});

// Close lightbox when clicking outside the image
const lightboxElement = document.getElementById('lightbox');
if (lightboxElement) {
    lightboxElement.addEventListener('click', (e) => {
        if (e.target.id === 'lightbox') {
            closeLightbox();
        }
    });
}

// Load gallery on page load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', loadGallery);
} else {
    loadGallery();
}
