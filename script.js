const WHATSAPP_NUMBER = '918384879754';

function openWhatsApp(product, price) {
  const message = `Hi BAIRA! I would like to order: ${product}. Price: ${price}. Please share the next steps for placing my order.`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

document.querySelectorAll('.order-btn').forEach((button) => {
  button.addEventListener('click', () => {
    openWhatsApp(button.dataset.product, button.dataset.price);
  });
});

document.getElementById('year').textContent = new Date().getFullYear();
