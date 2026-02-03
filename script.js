// Portfolio JavaScript

document.addEventListener('DOMContentLoaded', function() {
    console.log('Portfolio của Nguyễn Văn A đã load xong!');
    
    // Hiển thị thông báo chào mừng
    setTimeout(function() {
        alert('Chào mừng bạn đến với portfolio thật trên Internet của mình!');
    }, 500);
    
    // Xử lý form liên hệ
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Lấy giá trị từ form
            const name = document.getElementById('name').value;
            const email = document.getElementById('email').value;
            const subject = document.getElementById('subject').value;
            const message = document.getElementById('message').value;
            
            // Hiển thị thông báo thành công
            alert(`Cảm ơn bạn ${name}! Tin nhắn của bạn đã được gửi thành công. Tôi sẽ liên hệ lại với bạn qua email ${email} trong thời gian sớm nhất.`);
            
            // Reset form
            contactForm.reset();
        });
    }
    
    // Thêm hiệu ứng cho các project card
    const projectCards = document.querySelectorAll('.project-card');
    projectCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Thêm hiệu ứng cho các link mạng xã hội
    const socialLinks = document.querySelectorAll('.social-links a');
    socialLinks.forEach(link => {
        link.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-3px)';
        });
        
        link.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });
    
    // Cập nhật năm trong footer
    const currentYear = new Date().getFullYear();
    const footerParagraphs = document.querySelectorAll('footer p');
    footerParagraphs.forEach(p => {
        if (p.textContent.includes('2023')) {
            p.textContent = p.textContent.replace('2023', currentYear);
        }
    });
    
    // Thêm hiệu ứng loading
    const body = document.querySelector('body');
    body.style.opacity = '0';
    body.style.transition = 'opacity 0.5s ease';
    
    setTimeout(function() {
        body.style.opacity = '1';
    }, 100);
});