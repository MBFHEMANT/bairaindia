const WHATSAPP_NUMBER = '918384879754';

function openWhatsApp(product, price) {
  const message = `Hi BAIRA! I would like to order: ${product}. Price: ${price}. Please share the next steps for placing my order.`;
    const url = 'https://wa.me' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(message);

  window.open(url, '_blank', 'noopener,noreferrer');
}

document.querySelectorAll('.order-btn').forEach((button) => {
  button.addEventListener('click', () => {
    const product = button.dataset.product || 'BAIRA Herbal Hair Oil';
    const price = button.dataset.price || '';
    openWhatsApp(product, price);
  });
});

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}
