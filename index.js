document.addEventListener('DOMContentLoaded', () => {
    
    // 1. КОНСТАНТЫ
    const cursor = document.querySelector('.cursor');
    const modal = document.getElementById('bookingModal');
    const closeBtn = document.querySelector('.close-modal');
    const whatsappNumber = "34602653615";
    
    // Ищем форму ОДИН раз и максимально точно
    const modalForm = document.getElementById('modalWhatsAppForm');

    console.log("Form found:", modalForm); // Проверка в консоли

    // 2. КАСТОМНЫЙ КУРСОР
    if (cursor) {
        cursor.style.zIndex = "100000";
        document.addEventListener('mousemove', (e) => {
            cursor.style.transform = `translate3d(${e.clientX - 10}px, ${e.clientY - 10}px, 0)`;
        });

        const initCursorHover = () => {
            const targets = document.querySelectorAll('a, button, .class-card-glass, .mentor-card, .price-card, .journal-card, input, select, textarea, .close-modal');
            targets.forEach(el => {
                el.addEventListener('mouseenter', () => {
                    cursor.style.width = "60px";
                    cursor.style.height = "60px";
                    cursor.style.backgroundColor = 'rgba(197, 160, 89, 0.15)';
                    cursor.style.border = 'none';
                    cursor.style.margin = "-20px 0 0 -20px";
                });
                el.addEventListener('mouseleave', () => {
                    cursor.style.width = "20px";
                    cursor.style.height = "20px";
                    cursor.style.backgroundColor = 'transparent';
                    cursor.style.border = '1px solid var(--gold)';
                    cursor.style.margin = "0";
                });
            });
        };
        initCursorHover();
    }

    // 3. ОТКРЫТИЕ МОДАЛЬНОГО ОКНА
    const openButtons = document.querySelectorAll('.nav-cta, .btn-primary, .btn-secondary:not([href^="https"])');
    openButtons.forEach(btn => {
        btn.addEventListener('click', (e) => {
            if (!btn.href || (!btn.href.includes('wa.me') && !btn.href.includes('mailto'))) {
                e.preventDefault();
                if (modal) modal.style.display = 'flex';
            }
        });
    });

    // 4. ЗАКРЫТИЕ МОДАЛЬНОГО ОКНА
    if (closeBtn) {
        closeBtn.addEventListener('click', () => { modal.style.display = 'none'; });
    }
    window.addEventListener('click', (e) => {
        if (modal && e.target === modal) modal.style.display = 'none';
    });

    // 5. РАБОТА КНОПКИ В МОДАЛКЕ (ПРЯМОЙ КЛИК)
const initModalButton = () => {
    // Ищем кнопку внутри формы в модалке
    const submitBtn = document.querySelector('#modalWhatsAppForm .btn-primary');
    
    if (submitBtn) {
        console.log("Кнопка подтверждения найдена!");

        submitBtn.onclick = function(e) {
            e.preventDefault(); // Останавливаем отправку формы
            console.log("Клик по кнопке зафиксирован!");

            // Собираем данные по ID
            const name = document.getElementById('userName').value;
            const practice = document.getElementById('userPractice').value;
            const phone = document.getElementById('userPhone').value;

            if (!name || !practice || !phone) {
                alert("Please fill in all fields");
                return;
            }

            const message = `Hello LUOKI! My name is ${name}. I want to book ${practice}. My phone: ${phone}`;
            const waUrl = `https://wa.me/34602653615?text=${encodeURIComponent(message)}`;
            
            // Открываем WhatsApp
            window.open(waUrl, '_blank');

            // Закрываем модалку
            const modal = document.getElementById('bookingModal');
            if (modal) modal.style.display = 'none';
            
            // Очищаем форму вручную
            document.getElementById('modalWhatsAppForm').reset();
        };
    } else {
        console.error("Кнопка внутри #modalWhatsAppForm не найдена!");
    }
};

initModalButton();

    // 6. КНОПКИ ТАРИФОВ
    document.querySelectorAll('.price-card .btn-secondary, .price-card .btn-primary').forEach(btn => {
        const planName = btn.parentElement.querySelector('h3')?.innerText || "Membership";
        btn.href = `https://wa.me/${whatsappNumber}?text=Hello! I want to purchase the ${planName} plan.`;
        btn.target = "_blank";
    });

    // 7. ПЛАВНЫЙ СКРОЛЛ
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#") return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                e.preventDefault();
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // 8. ЭФФЕКТЫ ПРИ СКРОЛЛЕ
    const navbar = document.querySelector('.navbar');
    const backToTopBtn = document.getElementById('backToTop');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('active');
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        if (navbar) {
            navbar.style.background = scrolled > 100 ? 'rgba(10, 26, 22, 0.95)' : 'transparent';
            navbar.style.padding = scrolled > 100 ? '15px 5%' : '25px 5%';
        }
        if (backToTopBtn) {
            backToTopBtn.style.opacity = scrolled > 500 ? "1" : "0.4";
        }
    });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // 9. ТИЛТ-ЭФФЕКТ
    document.querySelectorAll('.class-card-glass').forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const rotateX = (rect.height / 2 - y) / 20;
            const rotateY = (x - rect.width / 2) / 20;
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        card.addEventListener('mouseleave', () => {
            card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0)`;
        });
    });
});