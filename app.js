const STORAGE_REQUESTS = 'wavewash_requests';

function getRequests() { return JSON.parse(localStorage.getItem(STORAGE_REQUESTS)) || []; }
function saveRequests(r) { localStorage.setItem(STORAGE_REQUESTS, JSON.stringify(r)); }
function showModal(id) { const m = document.getElementById(id); if (m) m.classList.add('active'); }
function hideModal(id) { const m = document.getElementById(id); if (m) m.classList.remove('active'); }

document.addEventListener('DOMContentLoaded', () => {

    // ========== АНИМАЦИИ ==========
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); });
    }, { threshold: 0.1 });
    document.querySelectorAll('.fade-up').forEach(el => obs.observe(el));

    // ========== ШАПКА: СКРОЛЛ ==========
    const header = document.getElementById('header');
    if (header) {
        window.addEventListener('scroll', () => {
            header.classList.toggle('scrolled', window.scrollY > 50);
        });
    }

    // ========== БУРГЕР-МЕНЮ ==========
    const burger = document.getElementById('burger');
    const nav = document.getElementById('nav');
    if (burger && nav) {
        burger.addEventListener('click', () => nav.classList.toggle('active'));
    }

    // ========== ОТПРАВКА ЗАЯВКИ (order.html) ==========
    const orderForm = document.getElementById('order-form');
    if (orderForm) {
        const dateInput = document.getElementById('order-date');
        if (dateInput) dateInput.min = new Date().toISOString().split('T')[0];

        // Авто-выбор услуги из URL
        const params = new URLSearchParams(window.location.search);
        const serviceParam = params.get('service');
        if (serviceParam) {
            const serviceSelect = document.getElementById('order-service');
            if (serviceSelect) {
                const options = serviceSelect.options;
                for (let i = 0; i < options.length; i++) {
                    if (options[i].value === decodeURIComponent(serviceParam)) {
                        options[i].selected = true;
                        break;
                    }
                }
            }
        }

        orderForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const req = {
                id: Date.now(),
                service: document.getElementById('order-service').value,
                date: document.getElementById('order-date').value,
                time: document.getElementById('order-time').value,
                car: document.getElementById('order-car').value,
                name: document.getElementById('order-name').value.trim(),
                phone: document.getElementById('order-phone').value.trim(),
                status: 'new',
                created: new Date().toLocaleString('ru-RU')
            };
            saveRequests([...getRequests(), req]);
            showModal('success-modal');
            orderForm.reset();
        });

        const sc = document.getElementById('success-close');
        if (sc) sc.addEventListener('click', () => hideModal('success-modal'));
        window.addEventListener('click', (e) => { if (e.target.id === 'success-modal') hideModal('success-modal'); });
    }

});