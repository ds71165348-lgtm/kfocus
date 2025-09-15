const servicios = [
  { nombre:'Económico', descripcion:['Corte clásico','Asesoramiento','Masaje moderado'], precio:6 },
  { nombre:'Moderado', descripcion:['Corte moderno','Masaje moderado','Peinado'], precio:7 },
  { nombre:'VIP', descripcion:['Corte fade','Masaje continuo','Mascarilla','Bebida'], precio:15 },
  { nombre:'Premium', descripcion:['Corte fade','Lavado','Mascarilla','Peinado','Masaje'], precio:20 },
  { nombre:'Platinium', descripcion:['Todo VIP + Vaporizador'], precio:25 }
];

const translations = {
  es: {
    headerAlt: "Logo FOCUS",
    prevAria: "Servicio anterior",
    nextAria: "Siguiente servicio",
    voucherBtn: "Generar Voucher",
    showEarningsBtn: "Ver Ganancias",
    earningsTitle: "Ganancias",
    filterPeriodLabel: "Modo:",
    filterDateLabel: "Buscar fecha (YYYY-MM-DD o YYYY-MM):",
    calculateTotalsBtn: "Buscar",
    closeEarningsBtn: "Cerrar Ganancias",
    earningsAriaLabel: "Ganancias diarias y semanales",
    earningsTableHeaders: ["ID", "Cliente", "Servicio", "Precio", "Fecha"],
    noRecords: "No hay registros para este período.",
    voucherTitle: "Voucher de compra",
    closeVoucherBtn: "Cerrar",
    voucherThanks: "¡Gracias por su compra!",
    priceLabel: "Precio:",
    priceUnit: "soles",
    translateBtn: "Translate",
    serviceNames: ["Económico", "Moderado", "VIP", "Premium", "Platinium"],
    serviceDescriptions: [
      ["Corte clásico","Asesoramiento","Masaje moderado"],
      ["Corte moderno","Masaje moderado","Peinado"],
      ["Corte fade","Masaje continuo","Mascarilla","Bebida"],
      ["Corte fade","Lavado","Mascarilla","Peinado","Masaje"],
      ["Todo VIP + Vaporizador"]
    ]
  },
  en: {
    headerAlt: "FOCUS Logo",
    prevAria: "Previous service",
    nextAria: "Next service",
    voucherBtn: "Generate Voucher",
    showEarningsBtn: "Show Earnings",
    earningsTitle: "Earnings",
    filterPeriodLabel: "Mode:",
    filterDateLabel: "Search date (YYYY-MM-DD or YYYY-MM):",
    calculateTotalsBtn: "Search",
    closeEarningsBtn: "Close Earnings",
    earningsAriaLabel: "Daily and weekly earnings",
    earningsTableHeaders: ["ID", "Client", "Service", "Price", "Date"],
    noRecords: "No records for this period.",
    voucherTitle: "Purchase Voucher",
    closeVoucherBtn: "Close",
    voucherThanks: "Thank you for your purchase!",
    priceLabel: "Price:",
    priceUnit: "soles",
    translateBtn: "Translate",
    serviceNames: ["Economic", "Moderate", "VIP", "Premium", "Platinium"],
    serviceDescriptions: [
      ["Classic cut","Consultation","Moderate massage"],
      ["Modern cut","Moderate massage","Styling"],
      ["Fade cut","Continuous massage","Mask","Drink"],
      ["Fade cut","Wash","Mask","Styling","Massage"],
      ["All VIP + Steamer"]
    ]
  },
  ar: {
    headerAlt: "شعار فوكس",
    prevAria: "الخدمة السابقة",
    nextAria: "الخدمة التالية",
    voucherBtn: "إنشاء قسيمة",
    showEarningsBtn: "عرض الأرباح",
    earningsTitle: "الأرباح",
    filterPeriodLabel: "الوضع:",
    filterDateLabel: "ابحث عن تاريخ (YYYY-MM-DD أو YYYY-MM):",
    calculateTotalsBtn: "بحث",
    closeEarningsBtn: "إغلاق الأرباح",
    earningsAriaLabel: "الأرباح اليومية والأسبوعية",
    earningsTableHeaders: ["المعرف", "العميل", "الخدمة", "السعر", "التاريخ"],
    noRecords: "لا توجد سجلات لهذه الفترة.",
    voucherTitle: "قسيمة الشراء",
    closeVoucherBtn: "إغلاق",
    voucherThanks: "شكراً لشرائك!",
    priceLabel: "السعر:",
    priceUnit: "سوليس",
    translateBtn: "ترجم",
    serviceNames: ["اقتصادي", "معتدل", "VIP", "ممتاز", "بلاتينيوم"],
    serviceDescriptions: [
      ["قص كلاسيكي","استشارة","تدليك معتدل"],
      ["قص حديث","تدليك معتدل","تصفيف الشعر"],
      ["قص فيد","تدليك مستمر","قناع","مشروب"],
      ["قص فيد","غسيل","قناع","تصفيف الشعر","تدليك"],
      ["كل شيء VIP + جهاز البخار"]
    ]
  }
};

document.addEventListener('DOMContentLoaded', function() {
  let idx = 0;
  let currentLang = 'es';

  const anim = parseFloat(getComputedStyle(document.documentElement)
              .getPropertyValue('--anim-medium'))*1000;
  const card = document.getElementById('servicioActual');
  const voucherBtn = document.getElementById('voucherBtn');
  const voucherModal = document.getElementById('voucher-modal');
  const voucherContent = document.getElementById('voucherContent');
  const closeVoucherBtn = document.getElementById('closeVoucherBtn');

  const showEarningsBtn = document.getElementById('showEarningsBtn');

  const langToggleBtn = document.getElementById('langToggle');

  // Earnings data persisted in localStorage as purchases array
  let earnings = JSON.parse(localStorage.getItem('earnings')) || {
    purchases: []
  };

  function translate() {
    // Translate static texts
    document.querySelector('header img').alt = translations[currentLang].headerAlt;
    document.getElementById('prevBtn').ariaLabel = translations[currentLang].prevAria;
    document.getElementById('nextBtn').ariaLabel = translations[currentLang].nextAria;
    voucherBtn.textContent = translations[currentLang].voucherBtn;
    showEarningsBtn.textContent = translations[currentLang].showEarningsBtn;
    document.querySelector('#voucherTitle').textContent = translations[currentLang].voucherTitle;
    document.getElementById('closeVoucherBtn').textContent = translations[currentLang].closeVoucherBtn;
    langToggleBtn.textContent = translations[currentLang].translateBtn;

    // Re-render current service with translated names and descriptions
    render();
  }

  function render() {
    const s = servicios[idx];
    const translatedName = translations[currentLang].serviceNames[idx];
    const translatedDesc = translations[currentLang].serviceDescriptions[idx];
    const list = translatedDesc ? translatedDesc.map(i => `<li>${i}</li>`).join('') : '';
    card.classList.remove('enter');
    card.innerHTML = `
      <h3>${translatedName}</h3>
      <ul>${list}</ul>
      <p><strong>${translations[currentLang].priceLabel}</strong> ${s.precio} ${translations[currentLang].priceUnit}</p>
    `;
    // force reflow
    void card.offsetWidth;
    card.classList.add('enter');
  }

  function move(step) {
    card.classList.remove('enter');
    setTimeout(() => {
      idx = (idx + step + servicios.length) % servicios.length;
      render();
    }, anim);
  }

  document.getElementById('prevBtn').onclick = () => move(-1);
  document.getElementById('nextBtn').onclick = () => move(1);

  langToggleBtn.onclick = () => {
    const langs = ['es', 'en', 'ar'];
    const currentIndex = langs.indexOf(currentLang);
    currentLang = langs[(currentIndex + 1) % langs.length];
    translate();
  };

  voucherBtn.onclick = () => {
    const s = servicios[idx];
    // Prompt for client name
    const clientName = prompt('Por favor, ingrese el nombre del cliente:');
    if (!clientName || clientName.trim() === '') {
      alert('El nombre del cliente es obligatorio para generar el voucher.');
      return;
    }
    const now = new Date();
    const dateStr = now.toISOString(); // Store ISO string for easier date handling
    const displayDate = now.toLocaleDateString();
    const timeStr = now.toLocaleTimeString();

    const voucherText =
`${translations[currentLang].voucherTitle}
-------------------------
Cliente: ${clientName.trim()}
Servicio: ${translations[currentLang].serviceNames[idx]}
${translations[currentLang].priceLabel} ${s.precio} ${translations[currentLang].priceUnit}
Fecha: ${displayDate}
Hora: ${timeStr}
-------------------------
${translations[currentLang].voucherThanks}`;

    voucherContent.textContent = voucherText;
    voucherModal.classList.add('show');

    // Save purchase to earnings.purchases array
    earnings.purchases.push({
      id: earnings.purchases.length + 1,
      client: clientName.trim(),
      service: translations[currentLang].serviceNames[idx],
      price: s.precio,
      date: dateStr
    });
    localStorage.setItem('earnings', JSON.stringify(earnings));
  };

  closeVoucherBtn.onclick = () => {
    voucherModal.classList.remove('show');
  };

  showEarningsBtn.onclick = () => {
    window.location.href = 'earnings.html';
  };







  render();
});
