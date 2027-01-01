// ===== فلاتر قائمة الطعام =====
const filterBtns = document.querySelectorAll('.filter-btn');
const menuCards = document.querySelectorAll('.card[data-category]');

filterBtns.forEach(function (btn) {
  btn.addEventListener('click', function () {
    const filter = btn.dataset.filter;

    filterBtns.forEach(function (b) {
      b.classList.remove('active');
    });
    btn.classList.add('active');

    menuCards.forEach(function (card) {
      if (filter === 'all' || card.dataset.category === filter) {
        card.style.display = 'flex';
      } else {
        card.style.display = 'none';
      }
    });
  });
});

// ===== حساب مجموع الطلب =====
const qtyInputs = document.querySelectorAll('.qty');
const totalElement = document.getElementById('total');

function calculateTotal() {
  let total = 0;

  qtyInputs.forEach(function (input) {
    const qty = Number(input.value) || 0;
    const price = Number(input.dataset.price) || 0;
    total += qty * price;
  });

  if (totalElement) {
    totalElement.textContent = total;
  }

  return total;
}

qtyInputs.forEach(function (input) {
  input.addEventListener('input', calculateTotal);
  input.addEventListener('change', calculateTotal);
});

calculateTotal();

// ===== تأكيد الطلب وإرساله واتساب =====
const orderForm = document.getElementById('orderForm');

if (orderForm) {
  orderForm.addEventListener('submit', function (event) {
    event.preventDefault();

    let items = '';
    let total = 0;

    qtyInputs.forEach(function (input) {
      const qty = Number(input.value) || 0;
      if (qty > 0) {
        const itemName = input.dataset.name;
        const itemPrice = Number(input.dataset.price) || 0;
        items += itemName + ' × ' + qty + ' = ' + (itemPrice * qty) + ' شيكل\n';
        total += itemPrice * qty;
      }
    });

    if (total === 0) {
      alert('اختاري صنف واحد على الأقل قبل تأكيد الطلب');
      return;
    }

    const message = 'طلب جديد من سكر زيادة\n'
      + '----------------\n'
      + items
      + '----------------\n'
      + 'المجموع: ' + total + ' شيكل\n'
      + 'الاسم: ' + document.getElementById('name').value + '\n'
      + 'رقم الجوال: ' + document.getElementById('phone').value + '\n'
      + 'مكان التوصيل: ' + document.getElementById('place').value + '\n'
      + 'وقت التوصيل: ' + document.getElementById('time').value + '\n'
      + 'ملاحظات: ' + document.getElementById('notes').value;

    const url = 'https://wa.me/972598835226?text=' + encodeURIComponent(message);
    window.open(url, '_blank');
  });
}

// ===== فورم تواصل معنا =====
const contactForm = document.getElementById('contact-form');

if (contactForm) {
  contactForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const name = document.getElementById('name').value.trim();
    const phone = document.getElementById('phone').value.trim();
    const message = document.getElementById('message').value.trim();
    const msg = document.getElementById('form-msg');

    if (name === '' || phone === '' || message === '') {
      msg.textContent = 'عبّي الاسم ورقم الجوال ورسالتك.';
      return;
    }

    msg.textContent = 'شكراً ' + name + '، وصلتنا رسالتك ورح نرد عليكي قريباً.';
    contactForm.reset();
  });
}