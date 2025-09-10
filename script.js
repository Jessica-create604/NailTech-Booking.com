// ====== Helpers ======
const WA_DEFAULT_NUMBER = "2348058012003"; // your WhatsApp number in intl format

const form = document.getElementById('bookingForm');
const agreePolicy = document.getElementById('agreePolicy');
const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Mobile nav toggle
const toggle = document.querySelector('.nav-toggle');
const nav = document.querySelector('.nav');
if (toggle && nav){
  toggle.addEventListener('click', () => {
    const open = nav.style.display === 'flex';
    nav.style.display = open ? 'none' : 'flex';
    nav.style.flexDirection = 'column';
    nav.style.gap = '12px';
    nav.style.background = '#fff';
    nav.style.position = 'absolute';
    nav.style.right = '16px';
    nav.style.top = '64px';
    nav.style.padding = '12px';
    nav.style.border = '1px solid #eee';
    nav.style.borderRadius = '12px';
  });
}

// Build WhatsApp message text
function buildWhatsAppText(data){
  const lines = [
    `New Booking Request`,
    `-----------------------`,
    `Name: ${data.fullName}`,
    `WhatsApp: ${data.whatsAppNumber}`,
    `Service: ${data.service}`,
    `Length/Shape: ${data.lengthShape || 'N/A'}`,
    `Color Pref: ${data.colorPref || 'N/A'}`,
    `Inspo: ${data.inspoLink || 'N/A'}`,
    `Date: ${data.date} at ${data.time}`,
    `Location: ${data.location}`,
    `Existing Set: ${data.previousSet}`,
    `Allergies: ${data.allergies || 'None'}`,
    `Payment: ${data.paymentMethod}`,
    `Photo Consent: ${data.photoConsent ? 'Yes' : 'No'}`,
    `Notes: ${data.notes || '—'}`,
    `Agreed to Policies: ${data.agreePolicy ? 'Yes' : 'No'}`,
  ];
  return lines.join('\n');
}

function openWhatsApp(number, text){
  const encoded = encodeURIComponent(text);
  const phone = number.replace(/[^\d]/g, '') || WA_DEFAULT_NUMBER;
  const url = `https://wa.me/${phone}?text=${encoded}`;
  window.open(url, '_blank');
}

// Form submit -> open WhatsApp with YOUR number
if (form){
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.reportValidity()) return;
    if (!agreePolicy.checked){
      alert('Please agree to the booking policies to continue.');
      return;
    }

    const data = {
      fullName: form.fullName.value.trim(),
      whatsAppNumber: form.whatsAppNumber.value.trim(),
      service: form.service.value,
      lengthShape: form.lengthShape.value,
      colorPref: form.colorPref.value.trim(),
      inspoLink: form.inspoLink.value.trim(),
      date: form.date.value,
      time: form.time.value,
      location: form.location.value,
      previousSet: form.previousSet.value,
      allergies: form.allergies.value.trim(),
      paymentMethod: form.paymentMethod.value,
      notes: form.notes.value.trim(),
      photoConsent: document.getElementById('photoConsent').checked,
      agreePolicy: document.getElementById('agreePolicy').checked,
    };

    const text = buildWhatsAppText(data);
    // Always send to your fixed number
    openWhatsApp(WA_DEFAULT_NUMBER, text);
  });
}

// ====== "Book on WhatsApp" buttons in the Prices section ======
document.querySelectorAll('.book-btn').forEach(btn => {
  btn.addEventListener('click', (e) => {
    e.preventDefault();
    const service = btn.dataset.service || 'Nail Service';
    const text = [
      `Hello! I'd like to book:`,
      `Service: ${service}`,
      `Preferred date/time: [enter here]`,
      `Name: [your name]`
    ].join('\n');
    openWhatsApp(WA_DEFAULT_NUMBER, text);
  });
});

// ====== Testimonials slider ======
(function testimonials(){
  const slides = Array.from(document.querySelectorAll('.testimonial'));
  const dots = Array.from(document.querySelectorAll('.dot'));
  let i = 0;
  function show(idx){
    slides.forEach((s, k) => s.classList.toggle('is-active', k === idx));
    dots.forEach((d, k) => d.classList.toggle('is-active', k === idx));
  }
  dots.forEach((d, idx) => d.addEventListener('click', () => { i = idx; show(i); }));
  setInterval(() => { i = (i + 1) % slides.length; show(i); }, 4000);
})();

 // When everything is fully loaded
    window.addEventListener("load", function() {
      document.getElementById("loading").style.display = "none";
      document.getElementById("content").style.display = "block";
    });