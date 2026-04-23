/* =============================================
   Arghies Catering Services - script.js
   ============================================= */

// ─── Navbar scroll effect ───────────────────
const navbar   = document.getElementById('navbar');
const backTop  = document.getElementById('back-to-top');
const sections = document.querySelectorAll('section[id]');
const navLinks = document.querySelectorAll('.nav-links a');

window.addEventListener('scroll', () => {
  const y = window.scrollY;

  // Scrolled class
  navbar.classList.toggle('scrolled', y > 60);

  // Back-to-top visibility
  backTop.classList.toggle('show', y > 400);

  // Active nav link
  let current = '';
  sections.forEach(sec => {
    if (y + 80 >= sec.offsetTop) current = sec.id;
  });
  navLinks.forEach(a => {
    a.classList.toggle('active', a.getAttribute('href') === `#${current}`);
  });
});

// ─── Back to top ────────────────────────────
backTop.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// ─── Hamburger menu ─────────────────────────
const hamburger = document.querySelector('.hamburger');
const navLinksEl = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinksEl.classList.toggle('open');
});

// Close menu on link click
navLinksEl.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinksEl.classList.remove('open');
  });
});

// ─── Smooth scroll for nav links ────────────
document.querySelectorAll('a[href^="#"]').forEach(a => {
  a.addEventListener('click', e => {
    const target = document.querySelector(a.getAttribute('href'));
    if (!target) return;
    e.preventDefault();
    const offset = navbar.offsetHeight;
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: 'smooth' });
  });
});

// ─── Menu filter ────────────────────────────
const filterBtns  = document.querySelectorAll('.filter-btn');
const menuItems   = document.querySelectorAll('.menu-item');

const menuCountEl = document.getElementById('menu-count');

filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');

    const cat = btn.dataset.filter;
    let visible = 0;

    menuItems.forEach(item => {
      if (cat === 'All' || item.dataset.cat === cat) {
        item.classList.remove('hidden');
        visible++;
      } else {
        item.classList.add('hidden');
      }
    });

    if (menuCountEl) {
      menuCountEl.innerHTML = `Showing <strong>${visible}</strong> dish${visible !== 1 ? 'es' : ''}`;
    }
  });
});

// ─── Scroll reveal ───────────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach(el => revealObserver.observe(el));

// ─── Contact form validation ─────────────────
const form = document.getElementById('booking-form');

if (form) {
  form.addEventListener('submit', e => {
    e.preventDefault();
    let valid = true;

    const fields = [
      { id: 'fname',   msg: 'Please enter your name.' },
      { id: 'fphone',  msg: 'Please enter your phone number.' },
      { id: 'fdate',   msg: 'Please enter your event date.' },
      { id: 'fguests', msg: 'Please enter number of guests.' },
    ];

    fields.forEach(f => {
      const input = document.getElementById(f.id);
      const err   = input.parentElement.querySelector('.error-msg');
      if (!input.value.trim()) {
        input.classList.add('error');
        err.textContent = f.msg;
        err.classList.add('show');
        valid = false;
      } else {
        input.classList.remove('error');
        err.classList.remove('show');
      }
    });

    // Phone validation
    const phone = document.getElementById('fphone');
    if (phone.value.trim() && !/^[0-9+\-\s()]{7,15}$/.test(phone.value.trim())) {
      const err = phone.parentElement.querySelector('.error-msg');
      phone.classList.add('error');
      err.textContent = 'Please enter a valid phone number.';
      err.classList.add('show');
      valid = false;
    }

    if (valid) {
      form.style.display = 'none';
      document.getElementById('form-success').classList.add('show');
    }
  });

  // Live clear errors
  form.querySelectorAll('input, textarea').forEach(el => {
    el.addEventListener('input', () => {
      el.classList.remove('error');
      const err = el.parentElement.querySelector('.error-msg');
      if (err) err.classList.remove('show');
    });
  });
}

// ─── Gallery random image loader ─────────────
const buffetImages = [
  "buffet/490663559_1155455006592991_342007290061698130_n.jpg",
  "buffet/491368184_1156211506517341_2008089154774882129_n.jpg",
  "buffet/491385241_1157148266423665_5063599445945681925_n.jpg",
  "buffet/491434552_1156020436536448_1517361747590513506_n.jpg",
  "buffet/491751825_1155762419895583_6911279950698399861_n.jpg",
  "buffet/492086772_1157148403090318_2037376810085722843_n.jpg",
  "buffet/493135934_1161971585941333_147435203739756451_n.jpg",
  "buffet/494516259_1168635035274988_3222588239692210790_n.jpg",
  "buffet/499886342_1188122183326273_1263720795015585221_n.jpg",
  "buffet/500226891_1188122153326276_5594260341836073847_n.jpg",
  "buffet/519984775_1234349158703575_549355917242077245_n.jpg",
  "buffet/525403282_1241971134608044_709771772938586946_n.jpg",
  "buffet/525868656_1241970857941405_3441161993335922773_n.jpg",
  "buffet/535494901_1258071112998046_1051095546083237352_n.jpg",
  "buffet/536114980_1258071159664708_2003423954918086897_n.jpg",
  "buffet/539300649_1266079332197224_6090151357971218276_n.jpg",
  "buffet/542113357_1274421741362983_6533427146872290707_n.jpg",
  "buffet/546621958_1279652530839904_5691607006273670123_n.jpg",
  "buffet/548121566_1284888570316300_8291259793262559934_n.jpg",
  "buffet/558781262_1305963558208801_3522361720430120801_n.jpg",
  "buffet/605852646_1377023551102801_5020016619961004642_n.jpg",
  "buffet/622126910_1397068889098267_8011731073049069456_n.jpg",
  "buffet/625885537_1406989924772830_8298446475273092622_n.jpg",
  "buffet/655342995_1445535904251565_393445797095712065_n.jpg",
  "buffet/657307115_1447740847364404_3730666026124153636_n.jpg",
  "buffet/658138597_1456177553187400_2078565794310191748_n.jpg",
  "buffet/661222300_1458814719590350_4049419435395471551_n.jpg",
  "buffet/672459815_1469196555218833_4517969084227262522_n.jpg",
  "buffet/674035610_1469193015219187_3509516710503297521_n.jpg"
];

const eventImages = [
  "events/491135352_1156211403184018_7118088983866944234_n.jpg",
  "events/491354600_1157148379756987_1729383539248012213_n.jpg",
  "events/491622776_1156020429869782_8247489556821668626_n.jpg",
  "events/491919967_1161917912613367_7799256253765399545_n.jpg",
  "events/491998004_1155445979927227_8099226097541230542_n.jpg",
  "events/492006959_1161910072614151_7602662636819337795_n.jpg",
  "events/492008294_1161909855947506_4823464055520292465_n.jpg",
  "events/492272744_1161971375941354_3530911172352165500_n.jpg",
  "events/492360274_1161917772613381_1513780645814939132_n.jpg",
  "events/492415496_1161986139273211_7776432361662979166_n.jpg",
  "events/492452247_1161971209274704_2493382151347633550_n.jpg",
  "events/492652326_1161971472608011_9193878163432349332_n.jpg",
  "events/493287973_1161986059273219_3013944293060490845_n.jpg",
  "events/494132869_1166163375522154_7505010959183256970_n.jpg",
  "events/494944303_1168634951941663_7825491293341737498_n.jpg",
  "events/495450282_1173558634782628_1251063914232332467_n.jpg",
  "events/496921784_1181922950612863_7338498322330072740_n.jpg",
  "events/497561591_1179519500853208_1303961454781336063_n.jpg",
  "events/498592955_1185824950222663_4201123445673740699_n.jpg",
  "events/500227800_1188122226659602_1253106968158342594_n.jpg",
  "events/505740380_1200340058771152_6725687368534834991_n.jpg",
  "events/506101237_1200340122104479_509971001083945763_n.jpg",
  "events/506212254_1200339995437825_3708718946847849781_n.jpg",
  "events/517406179_1230339082437916_1346823273304329441_n.jpg",
  "events/517723885_1225492412922583_6962118941754014057_n.jpg",
  "events/518352189_1230339022437922_1786607690102391231_n.jpg",
  "events/518368903_1230339119104579_4677935725375009826_n.jpg",
  "events/520054054_1234349088703582_8293240439642828607_n.jpg",
  "events/524054269_1241971087941382_8686190521064227510_n.jpg",
  "events/524967670_1241970984608059_1462821674332072100_n.jpg",
  "events/541103356_1272963924842098_2466638749771363311_n.jpg",
  "events/541824308_1272963801508777_6928618536806831175_n.jpg",
  "events/542696851_1274421814696309_5893457819956454902_n.jpg",
  "events/546108554_1279652420839915_1725970300336397480_n.jpg",
  "events/546617216_1279652594173231_6978875005888130452_n.jpg",
  "events/546627433_1279652690839888_176893764057889348_n.jpg",
  "events/549766799_1284888546982969_1050717571100372893_n.jpg",
  "events/557974423_1298187498986407_6229730905099743129_n.jpg",
  "events/560058531_1311766060961884_3716716267337225677_n.jpg",
  "events/560557160_1311766340961856_6034869290227052606_n.jpg",
  "events/561339711_1311766224295201_5338011134985034675_n.jpg",
  "events/561790714_1305963881542102_5138081071149579715_n.jpg",
  "events/564596728_1311766287628528_1111438201507356452_n.jpg",
  "events/564767889_1311766260961864_2613292659007816728_n.jpg",
  "events/597402004_1366497272155429_8418762348841953338_n.jpg",
  "events/598527657_1366497185488771_5609196619456282815_n.jpg",
  "events/599696285_1366497245488765_6150908828053141396_n.jpg",
  "events/600990461_1365231158948707_3463048941012170387_n.jpg",
  "events/601076676_1365231312282025_33187757852166437_n.jpg",
  "events/601306885_1365230692282087_8534918736195146058_n.jpg",
  "events/601413593_1365231455615344_886946446632814394_n.jpg",
  "events/605633213_1377023964436093_6356750228999040910_n.jpg",
  "events/606571466_1377023857769437_1815818231066132679_n.jpg",
  "events/624309995_1404354705036352_7134580047545965023_n.jpg",
  "events/624750136_1404354501703039_1906566262866858386_n.jpg",
  "events/625553699_1404367371701752_5000149067433863793_n.jpg",
  "events/625864698_1406989641439525_3371489260826605723_n.jpg",
  "events/627061141_1406989298106226_515735629377624753_n.jpg",
  "events/646136594_1433916162080206_2748297367100697259_n.jpg",
  "events/653928714_1445535704251585_6953516779172108303_n.jpg",
  "events/654250746_1445536077584881_3529036324656221573_n.jpg",
  "events/661006906_1458815009590321_4803223632577532545_n.jpg",
  "events/662477806_1458815292923626_1687141821343766336_n.jpg",
  "events/666064785_1458815512923604_346711590073492211_n.jpg",
  "events/670487074_1469193371885818_1902881271320609666_n.jpg"
];

(function loadReviewImages() {
  const reviewImages = [
    "reviews/490652784_1156963796442112_6236080925094672544_n.jpg",
    "reviews/491026959_1155445706593921_6750222761428524402_n.jpg",
    "reviews/491409253_1156964139775411_2869184899881144738_n.jpg",
    "reviews/491652159_1155446083260550_2880302340946249102_n.jpg",
    "reviews/491925132_1156964069775418_3684414583096940708_n.jpg",
    "reviews/492053486_1161971449274680_1634681584438255779_n.jpg",
    "reviews/492367657_1161971465941345_8734492222715612395_n.jpg",
    "reviews/493311130_1161971579274667_6231623039593077775_n.jpg",
    "reviews/497451442_1179518954186596_4119839834329467844_n.jpg"
  ];

  const shuffled = [...reviewImages].sort(() => Math.random() - 0.5);
  document.querySelectorAll('.testi-review-img').forEach((img, i) => {
    if (shuffled[i]) img.src = shuffled[i];
  });
})();

(function loadGallery() {
  // Pick one random buffet image
  const galBuffet = document.getElementById('gal-buffet');
  if (galBuffet) {
    galBuffet.querySelector('.gallery-img').src =
      buffetImages[Math.floor(Math.random() * buffetImages.length)];
  }

  // Shuffle events pool — 5 unique images, no repeats per visit
  const shuffled = [...eventImages].sort(() => Math.random() - 0.5);
  [
    ['gal-birthday',   shuffled[0]],
    ['gal-foodtrays',  shuffled[1]],
    ['gal-wedding',    shuffled[2]],
    ['gal-maindishes', shuffled[3]],
    ['gal-family',     shuffled[4]],
  ].forEach(([id, src]) => {
    const el = document.getElementById(id);
    if (el) el.querySelector('.gallery-img').src = src;
  });
})();

// ─── Package Carousel (linear — no wrap) ─────
(function pkgCarousel() {
  const track   = document.querySelector('.pkg-carousel-track');
  if (!track) return;

  const slides  = track.querySelectorAll('.pkg-slide');
  const dots    = document.querySelectorAll('.pkg-dot');
  const prevBtn = document.querySelector('.pkg-arrow--prev');
  const nextBtn = document.querySelector('.pkg-arrow--next');
  const total   = slides.length;
  let current   = 0;

  function updateArrows() {
    // Hide prev on first slide, hide next on last slide
    prevBtn.style.display = current === 0          ? 'none' : 'flex';
    nextBtn.style.display = current === total - 1  ? 'none' : 'flex';
  }

  function goTo(index) {
    if (index < 0 || index >= total) return; // no wrapping
    current = index;
    track.style.transform = `translateX(-${current * 100}%)`;
    dots.forEach((d, i) => {
      d.classList.toggle('active', i === current);
      d.setAttribute('aria-selected', i === current ? 'true' : 'false');
    });
    updateArrows();
  }

  prevBtn.addEventListener('click', () => goTo(current - 1));
  nextBtn.addEventListener('click', () => goTo(current + 1));
  dots.forEach((d, i) => d.addEventListener('click', () => goTo(i)));

  // Touch swipe (also linear)
  let startX = 0;
  const wrap = document.querySelector('.pkg-carousel-track-wrap');
  wrap.addEventListener('touchstart', e => { startX = e.touches[0].clientX; }, { passive: true });
  wrap.addEventListener('touchend',   e => {
    const diff = startX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 40) goTo(diff > 0 ? current + 1 : current - 1);
  });

  // Init — hide the prev arrow on load (we start on slide 1)
  updateArrows();
})();

// ─── Dynamic copyright year ───────────────────
const yearEl = document.getElementById('copyright-year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

// ─── Stats counter animation ──────────────────
const statNumbers = document.querySelectorAll('.stat-number');

if (statNumbers.length) {
  const countUp = (el) => {
    const target = +el.dataset.target;
    const duration = 1600;
    const steps = 60;
    const increment = target / steps;
    let current = 0;
    let count = 0;

    const timer = setInterval(() => {
      count++;
      current = Math.min(Math.round(increment * count), target);
      el.textContent = current.toLocaleString();
      if (count >= steps) clearInterval(timer);
    }, duration / steps);
  };

  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          countUp(entry.target);
          statsObserver.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.6 }
  );

  statNumbers.forEach(el => statsObserver.observe(el));
}
