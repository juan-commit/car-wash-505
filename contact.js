// Completar con datos verificados del negocio antes de compartir una demo.
const modernBusiness = {
  name: 'Car Wash 505',
  countryCode: '505',
  localPhoneLength: 8,
  address: "Km 12.2 de Carretera a Masaya, frente a La Contentera, Managua. Referencia por confirmar.",
  phone: "+50587199678",
  facebook: "https://www.facebook.com/carwash505/",
  tiktok: "https://www.tiktok.com/@carwash505",
  directions: "https://www.bing.com/maps?q=12.069449090948%2C-86.215309202671",
  mapEmbed: "https://maps.google.com/maps?q=12.069449090948,-86.215309202671&z=16&output=embed",
};

document.querySelectorAll('[data-contact]').forEach(link => {
  const field = link.dataset.contact;
  const value = modernBusiness[field];
  if (!value) return;
  link.href = field === 'phone' ? 'tel:' + value : value;
  link.hidden = false;
});

const businessAddress = document.getElementById('business-address');
if (businessAddress && modernBusiness.address) {
  businessAddress.textContent = modernBusiness.address;
}

const businessMap = document.getElementById('business-map');
if (businessMap && modernBusiness.mapEmbed) {
  businessMap.src = modernBusiness.mapEmbed;
  businessMap.hidden = false;
}
