const siteData = {
  name: 'Kriti Coaching Center',
  title: 'Kriti Coaching Center',
  tagline: '"Unlock Your Potential with Cutting-Edge Knowledge: Empowering the Tech Innovators of Tomorrow!"',
  phone: '+91 9917000000',
  email: 'kritisingh@gmail.com',
  social: {
    facebook: 'https://www.facebook.com/profile.php',
    instagram: 'https://www.instagram.com/kriti_singh/',
    twitter: '#',
    linkedin: 'https://www.linkedin.com/in/kriti-singh/'
  },
  copyrightName: 'Adarsh'
};

function applySiteData() {
  // document title
  if (siteData.title) document.title = siteData.title;

  // site name elements
  document.querySelectorAll('.site-name').forEach(el => { el.textContent = siteData.name; });

  // tagline
  document.querySelectorAll('.site-tagline').forEach(el => { el.textContent = siteData.tagline; });

  // phone & email
  document.querySelectorAll('.site-phone').forEach(el => { el.textContent = siteData.phone; el.href = 'tel:' + siteData.phone.replace(/\s+/g, ''); });
  document.querySelectorAll('.site-email').forEach(el => { el.textContent = siteData.email; el.href = 'mailto:' + siteData.email; });

  // social links (elements should have data-social="facebook|instagram|twitter|linkedin")
  document.querySelectorAll('a[data-social]').forEach(a => {
    const key = a.dataset.social;
    if (siteData.social && siteData.social[key]) a.href = siteData.social[key];
  });

  // copyright name
  document.querySelectorAll('.site-copyright-name').forEach(el => { el.textContent = siteData.copyrightName; });
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', applySiteData);
} else {
  applySiteData();
}
