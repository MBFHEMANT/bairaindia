const PHONE_PARTS = ['91', '83848', '79754'];
const WHATSAPP_NUMBER = PHONE_PARTS.join('');
const INSTA_HANDLE = 'bairaindia';

function buildWhatsAppUrl(text) {
  const base = ['https:/', 'wa.me', WHATSAPP_NUMBER].join('/');
  return base + '?text=' + encodeURIComponent(text);
}

// 1. Product Order Buttons (Single Bottle & Duo Pack)
document.querySelectorAll('.order-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.dataset.product || 'BAIRA Herbal Hair Oil';
    const price = button.dataset.price || '';
    const message = `Hi BAIRA! I would like to order: ${product}. Price: ${price}. Please share the next steps for placing my order.`;
    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
  });
});

// 2. Instagram Link (@bairaindia)
const instaLink = document.getElementById('insta-link');
if (instaLink) {
  instaLink.href = ['https:/', 'https://instagram.com', INSTA_HANDLE, ''].join('/');
}

// 3. Connect Section WhatsApp Chat Link
const waChatLink = document.getElementById('wa-chat-link');
if (waChatLink) {
  waChatLink.href = buildWhatsAppUrl('Hi BAIRA! I have a question about BAIRA Premium Herbal Hair Oil.');
}

// 4. Floating WhatsApp Button
const waFloatLink = document.getElementById('wa-float-link');
if (waFloatLink) {
  waFloatLink.href = buildWhatsAppUrl('Hi BAIRA! I would like to place an order.');
}

// 5. Dynamic Footer Year
const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
