// Rating System
document.addEventListener('DOMContentLoaded', function() {
    const ratingStars = document.querySelectorAll('.rating-stars');
    const ratings = { quality: 0, delivery: 0, support: 0 };
    
    ratingStars.forEach(container => {
        const stars = container.querySelectorAll('.star');
        const ratingType = container.getAttribute('data-rating');
        const resultElement = document.getElementById(`${ratingType}-result`);
        
        stars.forEach((star, index) => {
            star.addEventListener('click', function() {
                const value = parseInt(this.getAttribute('data-value'));
                ratings[ratingType] = value;
                
                stars.forEach((s, i) => {
                    if (i < value) { s.classList.add('active'); } 
                    else { s.classList.remove('active'); }
                });
                
                const labels = { 1: 'خیلی ضعیف', 2: 'ضعیف', 3: 'متوسط', 4: 'خوب', 5: 'عالی' };
                resultElement.textContent = `امتیاز شما: ${value} ستاره - ${labels[value]}`;
                resultElement.classList.add('rated');
            });
            
            star.addEventListener('mouseenter', function() {
                const value = parseInt(this.getAttribute('data-value'));
                stars.forEach((s, i) => {
                    if (i < value) { s.style.filter = 'grayscale(0%)'; s.style.opacity = '1'; }
                });
            });
            
            star.addEventListener('mouseleave', function() {
                stars.forEach((s, i) => {
                    if (i >= ratings[ratingType]) {
                        s.style.filter = 'grayscale(100%)'; s.style.opacity = '0.4';
                    }
                });
            });
        });
    });
});

// Submit Review
function submitReview() {
    const comment = document.getElementById('customerComment').value.trim();
    const messageEl = document.getElementById('submitMessage');
    
    const qualityRating = document.querySelectorAll('[data-rating="quality"] .star.active').length;
    const deliveryRating = document.querySelectorAll('[data-rating="delivery"] .star.active').length;
    const supportRating = document.querySelectorAll('[data-rating="support"] .star.active').length;
    
    if (qualityRating === 0 || deliveryRating === 0 || supportRating === 0) {
        showMessage(messageEl, 'لطفاً همه موارد را امتیازدهی کنید', 'error');
        return;
    }
    
    if (comment.length < 10) {
        showMessage(messageEl, 'لطفاً نظر خود را کامل‌تر بنویسید (حداقل 10 کاراکتر)', 'error');
        return;
    }
    
    const reviewData = {
        quality: qualityRating,
        delivery: deliveryRating,
        support: supportRating,
        comment: comment,
        timestamp: new Date().toISOString()
    };
    
    let reviews = JSON.parse(localStorage.getItem('customerReviews') || '[]');
    reviews.push(reviewData);
    localStorage.setItem('customerReviews', JSON.stringify(reviews));
    
    showMessage(messageEl, '✅ نظر شما با موفقیت ثبت شد! متشکریم از وقتی که گذاشتید.', 'success');
    
    setTimeout(() => {
        document.getElementById('customerComment').value = '';
        document.querySelectorAll('.star').forEach(star => {
            star.classList.remove('active');
            star.style.filter = 'grayscale(100%)';
            star.style.opacity = '0.4';
        });
        document.querySelectorAll('.rating-result').forEach(result => {
            result.textContent = 'امتیاز خود را انتخاب کنید';
            result.classList.remove('rated');
        });
        messageEl.classList.remove('show');
    }, 5000);
}

function showMessage(element, message, type) {
    element.textContent = message;
    element.className = `submit-message show ${type}`;
}
