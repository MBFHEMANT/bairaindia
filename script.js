
// ==========================================
// BAIRA - WEBSITE JAVASCRIPT
// Developed by RH Develops
// ==========================================

// WhatsApp Business Number
const WHATSAPP_BASE = 'https://wa.me/918384879754';

// Product Information
const packs = {
    single: {
        title: 'Single Bottle',
        pack: '1 × 120 ml',
        price: '₹299',
        message: 'Hi BAIRA! I would like to order 1x BAIRA Hair Oil (120 ml) for ₹299 with Free Pan-India Delivery.'
    },

    combo: {
        title: 'Combo Pack',
        pack: '2 × 120 ml Bottles',
        price: '₹500',
        message: 'Hi BAIRA! I would like to order the Combo Pack (2 x 120 ml BAIRA Hair Oil) for ₹500 with Free Pan-India Delivery.'
    }
};


// ==========================================
// WHATSAPP ORDER FUNCTION
// ==========================================

function orderOnWhatsApp(packKey) {

    const item = packs[packKey];

    if (!item) return;

    const whatsappURL =
        `${WHATSAPP_BASE}?text=${encodeURIComponent(item.message)}`;

    window.open(
        whatsappURL,
        '_blank',
        'noopener,noreferrer'
    );
}


// ==========================================
// PRODUCT DETAILS MODAL
// ==========================================

const modal = document.getElementById('productModal');

let selectedPack = 'single';


function openDetails(packKey) {

    const item = packs[packKey];

    if (!item || !modal) return;

    selectedPack = packKey;

    document.getElementById('modalTitle').textContent = item.title;

    document.getElementById('modalPack').textContent = item.pack;

    document.getElementById('modalPrice').textContent = item.price;

    modal.classList.add('open');

    document.body.classList.add('no-scroll');

    document.getElementById('modalClose').focus();
}


function closeDetails() {

    if (!modal) return;

    modal.classList.remove('open');

    document.body.classList.remove('no-scroll');
}


// ==========================================
// PRODUCT BUTTON EVENTS
// ==========================================

document.querySelectorAll('.details-btn').forEach(button => {

    button.addEventListener('click', () => {

        openDetails(button.dataset.pack);

    });

});


document.querySelectorAll('.order-btn').forEach(button => {

    button.addEventListener('click', () => {

        orderOnWhatsApp(button.dataset.pack);

    });

});


// ==========================================
// MODAL BUTTON EVENTS
// ==========================================

document.getElementById('modalOrder').addEventListener('click', () => {

    orderOnWhatsApp(selectedPack);

});


document.getElementById('modalClose').addEventListener('click', closeDetails);


// Close modal when clicking outside it

modal.addEventListener('click', event => {

    if (event.target === modal) {

        closeDetails();

    }

});


// Close modal with Escape key

document.addEventListener('keydown', event => {

    if (
        event.key === 'Escape' &&
        modal.classList.contains('open')
    ) {

        closeDetails();

    }

});


// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById('menuToggle');

const navLinks = document.getElementById('navLinks');


menuToggle.addEventListener('click', () => {

    const isOpen = navLinks.classList.toggle('show');

    menuToggle.setAttribute(
        'aria-expanded',
        String(isOpen)
    );

    menuToggle.textContent = isOpen ? '×' : '☰';

});


// Close mobile menu after clicking a link

navLinks.querySelectorAll('a').forEach(link => {

    link.addEventListener('click', () => {

        navLinks.classList.remove('show');

        menuToggle.setAttribute('aria-expanded', 'false');

        menuToggle.textContent = '☰';

    });

});


// ==========================================
// AUTOMATIC COPYRIGHT YEAR
// ==========================================

const yearElement = document.getElementById('year');

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// ==========================================
// END OF BAIRA JAVASCRIPT
// RH DEVELOPS
// ==========================================
