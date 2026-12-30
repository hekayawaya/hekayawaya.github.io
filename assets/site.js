/* حكاية وآية — زر التطبيق، مشاركة القصة، اختبر معلوماتك */
(function () {
 'use strict';
 var APP_URL = 'https://sakina-azkar.surge.sh/Sakina.apk';
 var SHOW_APP = false; /* الزرار موقوف مؤقتًا. اقلبه لـ true لو احتجنا نرجّعه */
 var path = location.pathname;
 var isStory = /\/stories\/[^\/]*\.html$/.test(path);
 var slug = isStory ? path.split('/').pop().replace(/\.html$/, '') : '';
 var DL = ' ';

 function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.charAt(+d); }); }
 function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; }

 /* ---------- تقدّم الطفل والمكافآت (محفوظ على الجهاز) ---------- */
 var PKEY = 'hekaya_progress_v1';
 var SKEY = 'hekaya_start_v1';

 /* ---------- مقالات: ضفناها على القائمة في كل الصفحات ---------- */
 (function () {
  var nav = document.querySelector('header .nav');
  if (!nav) return;
  var items = [['parents.html','دليل الوالدين'],['topics.html','فهرس المواضيع'],['method.html','منهجنا ومصادرنا']];
  var prefix = /\/stories\//.test(location.pathname) ? '../' : '';
  var anchor = nav.querySelector('a[href$="faq.html"]');
  for (var i = items.length - 1; i >= 0; i--) {
    if (nav.querySelector('a[href$="' + items[i][0] + '"]')) continue;
    var a = document.createElement('a');
    a.href = prefix + items[i][0];
    a.textContent = items[i][1];
    if (anchor) nav.insertBefore(a, anchor); else nav.appendChild(a);
  }
 })();
 var STORIES = [
  ['qabil','قابيل وهابيل','q'],
  ['numrud','إبراهيم والنمرود','p'],
  ['nahl','النحل وعسل الشفاء','q'],
  ['marra','الرجل والقرية الخاوية','q'],
  ['ghayb','سليمان وعلم الغيب','p'],
  ['yaqub','يعقوب وصبره','p'],
  ['khasman','داود والخصمان','p'],
  ['saharah','سحرة فرعون','q'],
  ['tur','موسى والوادي المقدس','p'],
  ['nuh','نوح والسفينة','p'],
  ['hud','هود وقوم عاد','p'],
  ['salih','صالح والناقة','p'],
  ['ibrahim','إبراهيم والنار','p'],
  ['yusuf','يوسف والبئر','p'],
  ['yusuf2','يوسف في السجن','p'],
  ['ayyub','أيوب والصبر','p'],
  ['yunus','يونس والحوت','p'],
  ['musafirawn','موسى والبحر','p'],
  ['dawudjalut','داود وجالوت','p'],
  ['sulayman','سليمان والنملة','p'],
  ['bilqis','بلقيس والهدهد','p'],
  ['zakariyya','زكريا ودعاؤه','p'],
  ['maryam','مريم والنخلة','p'],
  ['idris','إدريس الصدّيق','p'],
  ['ilyas','إلياس وصنم بعل','p'],
  ['yahya','يحيى والحكمة','p'],
  ['alfil','أصحاب الفيل','q'],
  ['alkahf','أصحاب الكهف','q'],
  ['jannatain','أصحاب الجنتين','q'],
  ['qarun','قارون والكنز','q'],
  ['lukman','لقمان وابنه','q'],
  ['ummmusa','أم موسى والنهر','q'],
  ['dhulqarnayn','ذو القرنين والسدّ','q'],
  ['adam','آدم وأول بداية','p'],
  ['shuayb','شعيب والميزان','p'],
  ['ismail','إسماعيل والكبش','p'],
  ['musakhidr','موسى ورحلة الصبر','p'],
  ['isa','عيسى وكلام المهد','p'],
  ['baqara','بقرة بني إسرائيل','p'],
  ['sabt','أصحاب السبت','q'],
  ['isa2','مائدة من السما','p'],
  ['ibrahim2','إبراهيم والطيور الأربعة','p'],
  ['musamadyan','موسى في مدين','p'],
  ['harun','هارون أخو موسى','p'],
  ['muminfirawn','مؤمن آل فرعون','q'],
  ['ukhdud','أصحاب الأخدود','q'],
  ['saba','أهل سبأ وسيل العرم','q'],
  ['ahlqarya','أصحاب القرية','q']
 ];
 /* ORDER و TITLES و CAT كلهم متولّدين من STORIES، فمصدر الحقيقة واحد. */
 var ORDER = (function () { var a = []; for (var i = 0; i < STORIES.length; i++) a.push(STORIES[i][0]); return a; })();
 var TITLES = (function () { var o = {}; for (var i = 0; i < STORIES.length; i++) o[STORIES[i][0]] = STORIES[i][1]; return o; })();
 
 var PROG = (function () {
 var data = {};
 try { data = JSON.parse(localStorage.getItem(PKEY) || '{}') || {}; } catch (e) { data = {}; }
 var start = '';
 try { start = localStorage.getItem(SKEY) || ''; } catch (e) { start = ''; }
 function saveStart() { try { if (start) localStorage.setItem(SKEY, start); else localStorage.removeItem(SKEY); } catch (e) {} }
 function save() { try { localStorage.setItem(PKEY, JSON.stringify(data)); } catch (e) {} }
 function rec(sl) { if (!data[sl] || typeof data[sl] !== 'object') data[sl] = { read: false, listened: false, quiz: 0, star: false }; return data[sl]; }
 function stats() {
 var stars = 0, quizStars = 0, read = 0;
 for (var i = 0; i < ORDER.length; i++) { var r = data[ORDER[i]]; if (!r) continue; if (r.star) stars++; if (r.read) read++; quizStars += (r.quiz || 0); }
 return { stars: stars, quizStars: quizStars, read: read, total: ORDER.length };
 }
 function toast(msg) {
 var t = document.getElementById('hwa-toast');
 if (!t) { t = el('div', 'toast'); t.id = 'hwa-toast'; document.body.appendChild(t); }
 t.textContent = msg; t.classList.add('show');
 clearTimeout(toast._t); toast._t = setTimeout(function () { t.classList.remove('show'); }, 4000);
 }
 function paintMap() {
 var svg = document.getElementById('story-map');
 if (!svg) return;
 var stations = svg.querySelectorAll('.station');
 var st = stats(), nextSt = null, lastDone = null;
 for (var i = 0; i < stations.length; i++) {
 var sl = stations[i].getAttribute('data-slug');
 var r = data[sl];
 var done = !!(r && r.star);
 stations[i].classList.toggle('done', done);
 stations[i].classList.remove('current');
 if (done) lastDone = stations[i]; else if (!nextSt) nextSt = stations[i];
 }
 var target = nextSt || lastDone;
 if (start) { for (var si = 0; si < stations.length; si++) { if (stations[si].getAttribute('data-slug') === start) { target = stations[si]; break; } } }
 var marker = svg.querySelector('.map-marker');
 if (target && marker) {
 marker.setAttribute('transform', 'translate(' + target.getAttribute('data-x') + ',' + target.getAttribute('data-y') + ')');
 target.classList.add('current');
 var hint = document.getElementById('map-hint');
 if (hint) hint.textContent = nextSt ? ('كمّل من هنا: ' + (TITLES[nextSt.getAttribute('data-slug')] || '')) : 'مبروك! خلصت كل القصص 🎉';
 }
 var p = document.getElementById('map-count');
 if (p) { var dn = 0; for (var di = 0; di < ORDER.length; di++) { var dr = data[ORDER[di]]; if (dr && dr.read && dr.listened) dn++; } p.textContent = 'خلصت ' + ar(dn) + ' من ' + ar(st.total) + ' محطة'; }
 }
 function paint() {
 var st = stats();
 var strips = document.querySelectorAll('.reward-strip');
 for (var i = 0; i < strips.length; i++) {
 var a = strips[i].querySelector('[data-rs="stories"]');
 if (a) a.textContent = '⭐ قصص خلصتها: ' + ar(st.stars) + ' من ' + ar(st.total);
 var b = strips[i].querySelector('[data-rs="quiz"]');
 if (b) b.textContent = '🎯 نجوم الاختبار: ' + ar(st.quizStars);
 var bar = strips[i].querySelector('.rs-bar i');
 if (bar) bar.style.width = Math.round(st.stars / st.total * 100) + '%';
 }
 var one = document.querySelector('[data-story-star]');
 if (one && isStory) {
 var r = data[slug];
 one.textContent = (r && r.star) ? '⭐ خدت نجمة القصة دي' : ((r && r.read) ? '📖 قريتها — اسمع التسجيل وخد النجمة' : '📖 اقرا القصة واسمعها وخد نجمة');
 }
 paintMap();
 }
 function award(sl) {
 var r = rec(sl);
 if (r.star || !(r.read && r.listened)) return;
 r.star = true; save(); start = ''; saveStart(); paint();
 toast('⭐ نجمة جديدة! خلصت «' + (TITLES[sl] || 'القصة') + '»');
 }
 function readDone(sl) { var r = rec(sl); if (!r.read) { r.read = true; save(); award(sl); paint(); } }
 function listenDone(sl) { var r = rec(sl); if (!r.listened) { r.listened = true; save(); award(sl); paint(); } }
 function quizDone(sl, score) { var r = rec(sl); if (score > (r.quiz || 0)) { r.quiz = score; save(); } paint(); }
 function resetAll() { data = {}; save(); start = ''; saveStart(); paint(); }
 return { stats: stats, read: readDone, listened: listenDone, quiz: quizDone, paint: paint, toast: toast, data: data, reset: resetAll, setStart: function (sl) { start = sl || ''; saveStart(); paint(); } };
 })();

 /* ---------- نموذج الـ٣ نجوم: اسمع + اقرا + اختبار ---------- */
 function advStars(sl) { var r = PROG.data[sl] || {}; return (r.listened ? 1 : 0) + (r.read ? 1 : 0) + (((r.quiz || 0) >= 2) ? 1 : 0); }
 function advDone(sl) { var r = PROG.data[sl] || {}; return !!(r.listened && r.read); }
 function advNextSlug() { for (var i = 0; i < ORDER.length; i++) { if (!advDone(ORDER[i])) return ORDER[i]; } return ORDER[ORDER.length - 1]; }

 /* ---------- 1) زر تحميل التطبيق ---------- */
 function appButton(cls) {
 var a = el('a', cls, DL + ' حمّل التطبيق ');
 a.href = APP_URL; a.target = '_blank'; a.rel = 'noopener';
 a.setAttribute('aria-label', 'حمّل تطبيق سكينة');
 return a;
 }
 var nav = SHOW_APP ? document.querySelector('.top .nav') : null;
 if (nav && !document.querySelector('.app-cta')) nav.insertAdjacentElement('afterend', appButton('btn btn-gold app-cta'));
 var heroCta = SHOW_APP ? document.querySelector('.hero-cta') : null;
 if (heroCta && !heroCta.querySelector('.app-cta')) heroCta.appendChild(appButton('btn btn-app app-cta'));
 var fnav = SHOW_APP ? document.querySelector('footer .nav') : null;
 if (fnav && !fnav.querySelector('.app-link')) {
 var fl = el('a', 'app-link'); fl.href = APP_URL; fl.target = '_blank'; fl.rel = 'noopener'; fl.textContent = 'حمّل التطبيق';
 fnav.appendChild(fl);
 }

 /* ---------- رابط قسم الأسئلة في القائمة ---------- */
 var qnav = document.querySelector('.top .nav');
 if (qnav && !qnav.querySelector('.quiz-nav')) {
 var qa = el('a', 'quiz-nav');
 qa.href = isStory ? '../index.html#quiz' : '#quiz';
 qa.textContent = 'اختبر معلوماتك';
 qnav.appendChild(qa);
 }

 /* ---------- 2) مشاركة القصة ---------- */
 if (isStory) {
 var art = document.querySelector('article.article');
 if (art && !document.querySelector('.share')) {
 var h1 = document.querySelector('h1');
 var title = (h1 && h1.textContent ? h1.textContent : document.title).replace(/\s+/g, ' ').trim();
 var url = location.href.split('#')[0];
 var text = title + ' — حكاية وآية';
 var box = el('div', 'share wrap');
 box.appendChild(el('p', 'share-t', 'شارك القصة مع أصحابك'));
 var row = el('div', 'share-row');
 function sbtn(label, cls, fn) {
 var b = el('button', 'share-btn ' + cls); b.type = 'button'; b.textContent = label;
 b.addEventListener('click', fn); row.appendChild(b); return b;
 }
 if (navigator.share) {
 sbtn('مشاركة', 'sh-native', function () {
 navigator.share({ title: title, text: text, url: url }).catch(function () {});
 });
 }
 sbtn('واتساب', 'sh-wa', function () { window.open('https://wa.me/?text=' + encodeURIComponent(text + '\n' + url), '_blank', 'noopener'); });
 sbtn('تيليجرام', 'sh-tg', function () { window.open('https://t.me/share/url?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(text), '_blank', 'noopener'); });
 sbtn('فيسبوك', 'sh-fb', function () { window.open('https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url), '_blank', 'noopener'); });
 var copyBtn = sbtn('انسخ الرابط', 'sh-copy', function () {
 var done = function () { copyBtn.textContent = 'تم النسخ ✓'; setTimeout(function () { copyBtn.textContent = 'انسخ الرابط'; }, 2500); };
 var fallback = function () {
 var t = el('textarea'); t.value = url; t.style.position = 'fixed'; t.style.opacity = '0';
 document.body.appendChild(t); t.select();
 try { document.execCommand('copy'); done(); } catch (e) {}
 document.body.removeChild(t);
 };
 if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(url).then(done, fallback);
 else fallback();
 });
 box.appendChild(row);
 art.insertAdjacentElement('afterend', box);
 }
 }

 /* ---------- 3) اختبر معلوماتك ---------- */
 var QUIZ = {
 qabil: [
 { q: 'مين اللي قدّم القربان في القصة؟', o: ['ابنا آدم', 'موسى وهارون', 'يوسف وأخوته'], a: 0 },
 { q: 'ليه واحد منهم زعل من أخوه؟', o: ['قربانه ما اتقبلش', 'أخوه خد فلوسه', 'أخوه سافر'], a: 0 },
 { q: 'ربنا بعت له إيه عشان يوريه إزاي يخفي أخوه؟', o: ['غراب', 'نملة', 'هدهد'], a: 0 }
 ],
 numrud: [
 { q: 'الملك افتخر وقال إيه؟', o: ['أنا اللي بأحيي وبأميت', 'أنا أقوى من الشمس', 'أنا ملك الدنيا'], a: 0 },
 { q: 'إبراهيم طلب منه إيه؟', o: ['يطلّع الشمس من المغرب', 'يبني معبد كبير', 'يسيب البلد'], a: 0 },
 { q: 'الملك عمل إيه في الآخر؟', o: ['اتلخبط وسكت', 'ضحك عليهم', 'مشي من المدينة'], a: 0 }
 ],
 nahl: [
 { q: 'ربنا علّم النحل تعمل إيه؟', o: ['تبني بيوتها وتاكل من الثمرات', 'تهاجم الناس', 'تنام'], a: 0 },
 { q: 'بيخرج من بطن النحلة إيه؟', o: ['عسل فيه شفاء', 'ميه', 'شمع بس'], a: 0 },
 { q: 'الآية دي عبرة لمين؟', o: ['لقوم يتفكرون', 'للناس الغافلين', 'للأطفال بس'], a: 0 }
 ],
 marra: [
 { q: 'الراجل قال إيه لما شاف القرية الخاوية؟', o: ['إزاي ربنا يحييها؟', 'هنا هسكن', 'القرية وحشة'], a: 0 },
 { q: 'ربنا خلّاه ميت قد إيه؟', o: ['مية سنة', 'يوم', 'شهر'], a: 0 },
 { q: 'إيه اللي فضل زي ما هو بعد مية سنة؟', o: ['أكله وشرابه', 'هدومه', 'حصانه'], a: 0 }
 ],
 ghayb: [
 { q: 'ربنا سخّر لسليمان إيه؟', o: ['الريح والجن', 'الطيور بس', 'الأسماك'], a: 0 },
 { q: 'سليمان كان متسند على إيه وهو بيتابع الشغل؟', o: ['عصاه', 'سيفه', 'كرسيه'], a: 0 },
 { q: 'مين اللي عرف إن سليمان مات الأول؟', o: ['الجن', 'ما حدش عرف إلا بعد وقت', 'الناس'], a: 1 }
 ],
 yaqub: [
 { q: 'يعقوب قال إيه لما جاله الخبر؟', o: ['صبر جميل', 'زعل', 'سكت'], a: 0 },
 { q: 'عين يعقوب حصلها إيه من كتر الحزن؟', o: ['ابيضّت', 'وجعتها', 'شافت أحسن'], a: 0 },
 { q: 'يعقوب قال لأولاده يدوّروا على مين؟', o: ['يوسف وأخوه', 'الغنم', 'البيت'], a: 0 }
 ],
 khasman: [
 { q: 'الخصمان دخلوا على داود منين؟', o: ['من فوق السور', 'من الباب', 'من الشباك'], a: 0 },
 { q: 'واحد منهم كان عنده كام نعجة؟', o: ['تسعة وتسعين', 'واحدة', 'عشرة'], a: 0 },
 { q: 'داود عمل إيه لما حسّ إنه اختبار من ربنا؟', o: ['استغفر وخرّ راكعًا', 'سكت', 'زعل'], a: 0 }
 ],
 saharah: [
 { q: 'السحرة رموا إيه في الأرض قصاد موسى؟', o: ['حبالهم وعصيهم', 'حجارة', 'ميه'], a: 0 },
 { q: 'ربنا قال لموسى إيه لما خاف؟', o: ['لا تخف إنك أنت الأعلى', 'اهرب', 'اسكت'], a: 0 },
 { q: 'السحرة لما شافوا الحق عملوا إيه؟', o: ['آمنوا وسجدوا لله', 'جرَوا', 'طلبوا فلوس'], a: 0 }
 ],
 tur: [
 { q: 'موسى عليه السلام شاف إيه وهو ماشي بأهله؟', o: ['نار', 'بحر', 'جبل'], a: 0 },
 { q: 'ربنا قال لموسى يخلع إيه في الوادي المقدس؟', o: ['نعليه', 'عمامته', 'خاتمه'], a: 0 },
 { q: 'العصا لما رمّاها موسى بقت إيه؟', o: ['حية بتسعى', 'شجرة', 'طير'], a: 0 }
 ],
 alfil: [
 { q: 'مين اللي بعت الطيور عشان تحمي الكعبة من الجيش؟', o: ['ربنا سبحانه وتعالى', 'أبرهة', 'ملك اليمن'], a: 0 },
 { q: 'إيه اسم الطيور اللي رمت الحجارة على الجيش؟', o: ['أبابيل', 'حمام', 'نسور'], a: 0 },
 { q: 'الحجارة كانت من طين محروق اسمه إيه؟', o: ['سجيل', 'رمل', 'حديد'], a: 0 }
 ],
 alkahf: [
 { q: 'الشباب أصحاب الكهف آمنوا بمين؟', o: ['بالله وحده', 'بالأصنام', 'بالملك'], a: 0 },
 { q: 'الشباب اختبأوا فين؟', o: ['في الكهف', 'في الجبل', 'في البحر'], a: 0 },
 { q: 'ربنا قال إنه زادهم إيه؟', o: ['هداية وثبّت قلوبهم', 'فلوس كتير', 'جنود'], a: 0 }
 ],
 ayyub: [
 { q: 'ربنا اختبر أيوب عليه السلام بإيه؟', o: ['بمرض شديد وفقد حاجات بيحبها', 'بالسفر', 'بالحرب'], a: 0 },
 { q: 'مين اللي فضل جنبه وخدمه بحب؟', o: ['زوجته', 'جاره', 'الملك'], a: 0 },
 { q: 'لما ضرب الأرض برجله، إيه اللي خرج؟', o: ['نبع ماء فيه شفاء', 'كنز', 'شجرة'], a: 0 }
 ],
 bilqis: [
 { q: 'مين جاب لسليمان خبر ملكة سبأ؟', o: ['الهدهد', 'النملة', 'الحمامة'], a: 0 },
 { q: 'اسم ملكة سبأ كان إيه؟', o: ['بلقيس', 'مريم', 'آسية'], a: 0 },
 { q: 'لما وصلها كتاب سليمان، عملت إيه؟', o: ['جمعت قومها واستشارتهم', 'رمت الكتاب', 'سابت البلد'], a: 0 }
 ],
 dawudjalut: [
 { q: 'مين اللي اختاره ربنا يقود بني إسرائيل في الحرب؟', o: ['طالوت', 'جالوت', 'داود'], a: 0 },
 { q: 'طالوت اختبر جنوده بإيه في الطريق؟', o: ['بنهر', 'بجبل', 'بباب'], a: 0 },
 { q: 'مين الشاب الصغير اللي واجه جالوت؟', o: ['داود', 'طالوت', 'يوشع'], a: 0 }
 ],
 hud: [
 { q: 'قوم عاد كانوا بيعبدوا إيه؟', o: ['أصنام', 'الشمس', 'النار'], a: 0 },
 { q: 'مين النبي اللي بعته ربنا لهم؟', o: ['هود', 'صالح', 'نوح'], a: 0 },
 { q: 'ربنا إداهم إيه؟', o: ['قوة في الجسم وبيوت عالية', 'سفن', 'كنوز ذهب'], a: 0 }
 ],
 ibrahim: [
 { q: 'قوم إبراهيم قرروا يعملوا فيه إيه؟', o: ['يحرقوه في نار كبيرة', 'يسجنوه', 'يطردوه'], a: 0 },
 { q: 'ربنا أمر النار تكون إيه؟', o: ['بردًا وسلامًا', 'مطر', 'رماد'], a: 0 },
 { q: 'النار عملت فيه إيه؟', o: ['ما حرقتوش ولا آذته', 'حرقته', 'خافت منه'], a: 0 }
 ],
 jannatain: [
 { q: 'جنتين الراجل كان فيهم إيه؟', o: ['عنب ونخل وزرع', 'بحر', 'جبال'], a: 0 },
 { q: 'الراجل قال عن جنته إيه؟', o: ['إنها مش هتخلص أبدًا', 'إنها هتخلص بكرة', 'إنها مش ملكه'], a: 0 },
 { q: 'صاحبه رد عليه إيه؟', o: ['أنا مؤمن باللي خلقك من تراب', 'أنا أغنى منك', 'مش هتكلم معاك'], a: 0 }
 ],
 lukman: [
 { q: 'أول وصية لقمان قالها لابنه كانت إيه؟', o: ['ما تشركش بالله', 'ذاكر كويس', 'نام بدري'], a: 0 },
 { q: 'لقمان قال لابنه يقيم إيه؟', o: ['الصلاة', 'المدرسة', 'السوق'], a: 0 },
 { q: 'لقمان قال إن أقبح الأصوات هي صوت إيه؟', o: ['الحمير', 'الأسد', 'الطيور'], a: 0 }
 ],
 maryam: [
 { q: 'مين كان بيرعى مريم عليها السلام في بيت العبادة؟', o: ['زكريا', 'يوسف', 'موسى'], a: 0 },
 { q: 'لما سألها زكريا عن الأكل اللي عندها، قالت إيه؟', o: ['هو من عند ربنا', 'جيبته من السوق', 'حد جابهولي'], a: 0 },
 { q: 'ربنا بشّر مريم بمين؟', o: ['عيسى عليه السلام', 'يحيى', 'يوسف'], a: 0 }
 ],
 musafirawn: [
 { q: 'مين كان الملك الظالم في مصر؟', o: ['فرعون', 'طالوت', 'جالوت'], a: 0 },
 { q: 'موسى قال لقومه إيه لما شافوا البحر قدامهم؟', o: ['إن معي ربي سيهديني', 'إحنا خلصنا', 'ارجعوا'], a: 0 },
 { q: 'ربنا أمر موسى يعمل إيه بالعصا؟', o: ['يضرب البحر', 'يضرب الصخرة', 'يرفعها'], a: 0 }
 ],
 nuh: [
 { q: 'نوح حمل معاه في السفينة إيه؟', o: ['من كل الحيوانات زوجين', 'حيوانات قليلة', 'مفيش حيوانات'], a: 0 },
 { q: 'المطر كان إزاي؟', o: ['منهمر وغزير جدًا', 'خفيف', 'تلج'], a: 0 },
 { q: 'السفينة كانت بتجري بإيه؟', o: ['بأعين الله وحفظه', 'بالريح بس', 'بالمجاذيف'], a: 0 }
 ],
 qarun: [
 { q: 'ربنا أعطى قارون إيه؟', o: ['فلوس وكنوز كتير جدًا', 'سفينة', 'ملك'], a: 0 },
 { q: 'قارون قال المال جاله إزاي؟', o: ['بعلمي وذكائي', 'من ربنا', 'من أبوه'], a: 0 },
 { q: 'قومه نصحوه يعمل إيه بالمال؟', o: ['يدور بيه على الآخرة ويحسن للناس', 'يخبيه', 'يصرفه كله'], a: 0 }
 ],
 salih: [
 { q: 'الآية اللي طلعت لقوم صالح من الصخر كانت إيه؟', o: ['ناقة عظيمة', 'جمل صغير', 'فيل'], a: 0 },
 { q: 'صالح قالهم يعملوا إيه في الناقة؟', o: ['يسيبوها تاكل وما يمسوهاش بأذى', 'يبيعوها', 'يذبحوها'], a: 0 },
 { q: 'قومه عملوا فيها إيه؟', o: ['عقروها', 'سابوها', 'ربوها'], a: 0 }
 ],
 sulayman: [
 { q: 'النملة قالت لصحابها يدخلوا فين؟', o: ['مساكنهم', 'الشجر', 'المية'], a: 0 },
 { q: 'سليمان عمل إيه لما سمع كلام النملة؟', o: ['تبسّم ضاحكًا', 'زعل', 'ما سمعش'], a: 0 },
 { q: 'سليمان شكر ربنا على إيه؟', o: ['نعمته عليه وعلى والديه', 'ملكه', 'جنوده'], a: 0 }
 ],
 ummmusa: [
 { q: 'ربنا أوحى لأم موسى تعمل إيه؟', o: ['ترضعه، وإذا خافت تحطه في اليم', 'تخبيه في البيت', 'تسافره'], a: 0 },
 { q: 'الصندوق وصل فين؟', o: ['بيت فرعون', 'بيت جارها', 'جزيرة'], a: 0 },
 { q: 'امرأة فرعون قالت عنه إيه؟', o: ['قرة عين لي ولك، لا تقتلوه', 'اقتلوه', 'ارموه في النهر'], a: 0 }
 ],
 yunus: [
 { q: 'يونس لما رميوه في البحر، حصل له إيه؟', o: ['حوت كبير بلعه', 'وصل جزيرة', 'لقى سفينة تانية'], a: 0 },
 { q: 'يونس نادى ربنا في بطن الحوت بإيه؟', o: ['لا إله إلا أنت سبحانك إني كنت من الظالمين', 'يا رب نجني', 'أستغفرك يا رب'], a: 0 },
 { q: 'ربنا أنبت له إيه بعد ما طلع؟', o: ['شجرة يقطين تظلله', 'نخلة', 'ورد'], a: 0 }
 ],
 yusuf: [
 { q: 'يوسف حكى لأبيه حلم إيه؟', o: ['أحد عشر كوكبًا والشمس والقمر ساجدين', 'بحر كبير', 'ملك بيطير'], a: 0 },
 { q: 'إخوة يوسف عملوا فيه إيه؟', o: ['رموه في قاع بئر', 'باعوه في مصر', 'سابوه في البيت'], a: 0 },
 { q: 'أبوه حذّره يحكي حلمه لإخواته ليه؟', o: ['عشان ممكن يعملوا له مكيدة', 'عشان ما يتكبرش', 'عشان الحلم سر'], a: 0 }
 ],
 yusuf2: [
 { q: 'يوسف اتسجن ليه؟', o: ['بسبب كلام مش حقيقي وهو بريء', 'عشان سرق', 'عشان خالف القانون'], a: 0 },
 { q: 'قبل ما يفسّر الأحلام، يوسف عرّفهم على إيه؟', o: ['ربنا وحده', 'نفسه', 'الملك'], a: 0 },
 { q: 'الشابين اللي كانوا في السجن بيشتغلوا فين؟', o: ['قصر الملك', 'السوق', 'البحر'], a: 0 }
 ],
 zakariyya: [
 { q: 'زكريا كان بيدعي ربنا يجيله إيه؟', o: ['ولد صالح يكمّل الدعوة', 'فلوس', 'صحة'], a: 0 },
 { q: 'ربنا بشّره بولد اسمه إيه؟', o: ['يحيى', 'عيسى', 'يوسف'], a: 0 },
 { q: 'زكريا دعا ربنا إزاي؟', o: ['بصوت هادي من غير ما حد يسمعه', 'بصوت عالي', 'وسط الناس'], a: 0 }
 ],
 idris: [
 { q: 'ربنا وصف إدريس عليه السلام بإيه؟', o: ['صدّيق ونبي', 'ملك', 'تاجر'], a: 0 },
 { q: 'ربنا قال عنه في سورة مريم إيه؟', o: ['ورفعناه مكانًا عليًّا', 'وآتيناه الملك', 'وسخرنا له الريح'], a: 0 },
 { q: 'ربنا في سورة الأنبياء عدّه مع مين؟', o: ['الصابرين', 'الأغنياء', 'الملوك'], a: 0 }
 ],
 ilyas: [
 { q: 'قوم إلياس كانوا بيعبدوا صنم اسمه إيه؟', o: ['بعل', 'هبل', 'اللات'], a: 0 },
 { q: 'إلياس قالهم: أتدعوا بعل وتسيبوا إيه؟', o: ['أحسن الخالقين', 'الصلاة', 'الأهل'], a: 0 },
 { q: 'ربنا قال عنه في سورة الصافات إيه؟', o: ['سلام على إل ياسين', 'إنا أعطيناك الكوثر', 'وإنه كان صدّيقًا'], a: 0 }
 ],
 yahya: [
 { q: 'ربنا نادى يحيى وقال له: خُد الكتاب بـ…', o: ['قوة', 'صوت عالي', 'هدوء'], a: 0 },
 { q: 'ربنا إدّى يحيى إيه وهو لسه صغير؟', o: ['الحكم', 'الملك', 'الفلوس'], a: 0 },
 { q: 'يحيى كان بار بأبوه وأمه ورحيم بالناس. صح؟', o: ['أيوه، ربنا وصفه كده', 'لأ، كان عصبي', 'لأ، كان بيخاف'], a: 0 }
 ],
 dhulqarnayn: [
 { q: 'ذو القرنين كان ملك إيه؟', o: ['عادل مكّنه ربنا في الأرض', 'ظالم', 'تاجر'], a: 0 },
 { q: 'لما وصل بين الجبلين، الناس طلبوا منه إيه؟', o: ['سدّ يوقف يأجوج ومأجوج', 'قصر كبير', 'سفينة'], a: 0 },
 { q: 'السدّ اتبنى من إيه؟', o: ['حديد ونحاس', 'خشب وطين', 'حجر بس'], a: 0 }
 ],
 adam: [
 { q: 'ربنا خلق آدم من إيه؟', o: ['طين', 'نار', 'ضوء'], a: 0 },
 { q: 'مين اللي رفض يسجد لآدم؟', o: ['إبليس', 'الملائكة', 'آدم نفسه'], a: 0 },
 { q: 'آدم قال إيه بعد الغلط؟', o: ['ربنا ظلمنا أنفسنا', 'أنا ماليش ذنب', 'هو اللي غلط'], a: 0 }
 ],
 shuayb: [
 { q: 'سيدنا شعيب اتبعت لأهل مين؟', o: ['مَديَن', 'مصر', 'بابل'], a: 0 },
 { q: 'قوم شعيب كانوا بيعملوا إيه غلط في البيع؟', o: ['ينقصوا المكيال والميزان', 'يبيعوا بلاش', 'يقفلوا السوق'], a: 0 },
 { q: 'شعيب قال لهم: أوفوا المكيال والميزان بـ…', o: ['القسط (العدل)', 'السرعة', 'الزيادة'], a: 0 }
 ],
 ismail: [
 { q: 'سيدنا إبراهيم دعا ربنا وقال إيه؟', o: ['رب هب لي من الصالحين', 'رب ارزقني مال كتير', 'رب اجعلني ملك'], a: 0 },
 { q: 'الابن رد على أبوه في الحلم بإيه؟', o: ['افعل ما تؤمر', 'لا، مش هعمل كده', 'خلينا نستنى شوية'], a: 0 },
 { q: 'ربنا فدى سيدنا إسماعيل بإيه؟', o: ['بذبح عظيم (كبش)', 'بمال كتير', 'بسفينة كبيرة'], a: 0 }
 ],
 musakhidr: [
 { q: 'موسى كان عايز يوصل فين؟', o: ['مجمع البحرين', 'بابل', 'مصر'], a: 0 },
 { q: 'العبد الصالح شرط على موسى إيه؟', o: ['ما يسألوش عن حاجة لحد ما يفسّرهاله', 'يمشي وراه من غير كلام', 'يدفع فلوس'], a: 0 },
 { q: 'الجدار كان تحته إيه؟', o: ['كنز ليتيمين', 'باب سري', 'نهر'], a: 0 }
 ],
 isa: [
 { q: 'مين اللي رد على القوم بدل مريم؟', o: ['الطفل عيسى في المهد', 'العبد الصالح', 'زكريا'], a: 0 },
 { q: 'عيسى عمل المعجزات بإذن مين؟', o: ['بإذن الله', 'بقوته', 'بالسحر'], a: 0 },
 { q: 'عيسى قال عن نفسه إنه إيه؟', o: ['عبد الله ونبي', 'ملك', 'تاجر'], a: 0 }
 ],
 baqara: [
 { q: 'ربنا أمر قوم موسى بإيه؟', o: ['يذبحوا بقرة', 'يبنيوا معبد', 'يسافروا'], a: 0 },
 { q: 'لون البقرة اللي اتوصفت كان إيه؟', o: ['أصفر فاقع', 'أسود', 'أبيض'], a: 0 },
 { q: 'إيه اللي خلّى الأمر يتصعّب عليهم؟', o: ['كتر الأسئلة واللف والدوران', 'مفيش بقر خالص', 'السفر'], a: 0 }
 ],
 sabt: [
 { q: 'أهل القرية كانوا بيعملوا إيه؟', o: ['صيادين', 'زراعة', 'تجارة'], a: 0 },
 { q: 'السمك كان بييجي في أنهي يوم؟', o: ['يوم السبت', 'كل يوم', 'يوم الجمعة'], a: 0 },
 { q: 'إيه اللي ربنا أمرهم بيه يوم السبت؟', o: ['ما يصطادوش', 'يصطادوا أكتر', 'يسافروا'], a: 0 }
 ],
 isa2: [
 { q: 'مين اللي طلب المائدة من السماء؟', o: ['الحواريين', 'الملك', 'التجار'], a: 0 },
 { q: 'مين اللي دعا ربنا ينزّل المائدة؟', o: ['عيسى ابن مريم', 'الحواريين', 'مريم'], a: 0 },
 { q: 'ربنا رد بإيه بعد ما وافق؟', o: ['إن اللي يكفر بعد كده له عذاب شديد', 'إنها ليهم بس', 'إنها مش هتنزل'], a: 0 }
 ],
 ibrahim2: [
 { q: 'إبراهيم طلب من ربنا يشوف إيه؟', o: ['إزاي يحيي الموتى', 'الجنة', 'الملائكة'], a: 0 },
 { q: 'ربنا أمره ياخد كام طير؟', o: ['أربع طيور', 'طير واحد', 'عشرة طيور'], a: 0 },
 { q: 'الطيور رجعت له إزاي؟', o: ['بإذن الله', 'لوحدها من غير أمر', 'ما رجعتش'], a: 0 }
 ],
 musamadyan: [
 { q: 'موسى راح فين بعد ما خرج من مصر؟', o: ['مَدْيَن', 'الشام', 'رجع مصر'], a: 0 },
 { q: 'عمل إيه لما لقى البنتين مستنيين على البير؟', o: ['سقى لهم الغنم', 'استنى دوره', 'مشي وسابهم'], a: 0 },
 { q: 'الدعوة اللي قالها موسى تحت الضل كانت إيه؟', o: ['يا رب إني لما أنزلت إليّ من خير فقير', 'يا رب ارزقني فلوس كتير', 'يا رب ابعد عني الناس'], a: 0 }
 ],
 harun: [
 { q: 'موسى طلب من ربنا إيه في الأول؟', o: ['إنه يشرح صدره ويسهّل أمره', 'فلوس كتير', 'إنه يسافر'], a: 0 },
 { q: 'مين اللي موسى طلب إنه يساعده؟', o: ['أخوه هارون', 'صاحبه', 'فرعون'], a: 0 },
 { q: 'ربنا رد على موسى بإيه؟', o: ['قد أوتيت سؤلك يا موسى', 'استنى شوية', 'ما ردش'], a: 0 }
 ],
 muminfirawn: [
 { q: 'مين اللي وقف قال كلمة الحق قدام فرعون؟', o: ['راجل مؤمن من آل فرعون', 'هامان', 'جنود فرعون'], a: 0 },
 { q: 'الراجل المؤمن قال لقومه إيه؟', o: ['اتبعوني أهديكم سبيل الرشاد', 'اهربوا من البلد', 'ادّوني فلوس'], a: 0 },
 { q: 'ربنا عمل إيه للراجل المؤمن؟', o: ['وقاه من اللي مكروا بيه', 'سجنه فرعون', 'طلّعه من البلد'], a: 0 }
 ],
 ukhdud: [
 { q: 'أصحاب الأخدود كانوا إيه؟', o: ['حفرة كبيرة فيها نار', 'بستان كبير', 'سفينة في البحر'], a: 0 },
 { q: 'المؤمنين اتعابوا ليه؟', o: ['ما عملوش حاجة غلط، آمنوا بربنا', 'سرقوا', 'كدبوا على الناس'], a: 0 },
 { q: 'ربنا قال إنه على كل حاجة إيه؟', o: ['شهيد', 'غايب', 'ناسي'], a: 0 }
 ],
 saba: [
 { q: 'أهل سبأ كان عندهم إيه في بلدهم؟', o: ['جنتين، واحدة على اليمين وواحدة على الشمال', 'سفينة كبيرة', 'حفرة فيها نار'], a: 0 },
 { q: 'ربنا طلب من أهل سبأ إيه؟', o: ['يشكروا ربهم على الرزق', 'يسيبوا البلد', 'يبيعوا الجنتين'], a: 0 },
 { q: 'لما أعرضوا، ربنا بعت عليهم إيه؟', o: ['سيل العرم', 'مطر خفيف', 'ريح هادية'], a: 0 }
 ],
 ahlqarya: [
 { q: 'مين اللي ربنا بعتهم للقرية؟', o: ['تلات مرسلين', 'واحد بس', 'مفيش حد'], a: 0 },
 { q: 'القرية ردت على المرسلين بإيه؟', o: ['قالوا إحنا تطيّرنا بيكم وهددوهم', 'صدّقوهم وساعدوهم', 'سابوهم يمشوا'], a: 0 },
 { q: 'الراجل اللي جا من آخر المدينة طلب من قومه إيه؟', o: ['يتبعوا المرسلين', 'يسيبوا البلد', 'يبطّلوا الشغل'], a: 0 }
 ]
 };

 if (isStory && QUIZ[slug] && !document.getElementById('quiz')) {
 var qs = QUIZ[slug];
 var sec = el('section', 'quiz-sec');
 sec.id = 'quiz';
 var wrap = el('div', 'wrap');
 wrap.appendChild(el('h2', null, 'اختبر معلوماتك'));
 wrap.appendChild(el('p', 'quiz-sub', 'جاوب على الأسئلة دي بعد ما تقرأ القصة. كل سؤال ليه إجابة واحدة صح.'));
 var bestScore = (PROG.data[slug] && PROG.data[slug].quiz) || 0;
 var bestEl = el('p', 'quiz-best', '');
 if (bestScore > 0) { bestEl.textContent = 'أعلى نتيجة ليك في القصة دي: ' + ar(bestScore) + ' من ' + ar(qs.length) + ' ⭐'; }
 bestEl.hidden = !(bestScore > 0);
 wrap.appendChild(bestEl);
 var score = 0, answered = 0;
 var scoreEl = el('p', 'quiz-score', '');
 var foot = el('div', 'quiz-foot');
 var qEls = [];
 function refresh() {
 scoreEl.textContent = 'نتيجتك: ' + ar(score) + ' من ' + ar(qs.length);
 if (answered === qs.length) {
 scoreEl.textContent += score === qs.length ? ' — برافو! كله صح 🎉' : ' — جرّب تاني، هتقدر!';
 }
 }
 refresh();
 qs.forEach(function (item, qi) {
 var q = el('div', 'q');
 var qt = el('p', 'q-t');
 qt.appendChild(el('span', 'q-n', ar(qi + 1)));
 qt.appendChild(el('span', null, item.q));
 q.appendChild(qt);
 var opts = el('div', 'q-opts');
 var fb = el('p', 'q-fb', '');
 fb.setAttribute('aria-live', 'polite');
 var btns = [];
 var mixed = item.o.map(function (t, i) { return { t: t, ok: i === item.a }; });
 for (var mi = mixed.length - 1; mi > 0; mi--) {
 var mj = Math.floor(Math.random() * (mi + 1));
 var tmp = mixed[mi]; mixed[mi] = mixed[mj]; mixed[mj] = tmp;
 }
 mixed.forEach(function (opt) {
 var b = el('button', 'opt'); b.type = 'button'; b.textContent = opt.t;
 b.addEventListener('click', function () {
 if (q.dataset.done) return;
 q.dataset.done = '1'; answered++;
 btns.forEach(function (x) { x.disabled = true; });
 if (opt.ok) {
 b.classList.add('ok');
 fb.textContent = 'صح! إجابة صحيحة 👏';
 score++;
 } else {
 b.classList.add('no');
 var right = mixed.filter(function (x) { return x.ok; })[0];
 btns.forEach(function (x, xi) { if (mixed[xi].ok) x.classList.add('ok'); });
 fb.textContent = 'الإجابة الصح: ' + (right ? right.t : '');
 }
 if (answered === qs.length) {
 PROG.quiz(slug, score);
 if (score > bestScore) { bestScore = score; bestEl.textContent = 'أعلى نتيجة ليك في القصة دي: ' + ar(score) + ' من ' + ar(qs.length) + ' ⭐'; bestEl.hidden = false; }
 }
 refresh();
 });
 btns.push(b); opts.appendChild(b);
 });
 q.appendChild(opts); q.appendChild(fb);
 wrap.appendChild(q);
 qEls.push(q);
 });
 var again = el('button', 'quiz-again'); again.type = 'button'; again.textContent = 'جرّب تاني';
 again.addEventListener('click', function () {
 score = 0; answered = 0;
 qEls.forEach(function (q) {
 delete q.dataset.done;
 q.querySelectorAll('.opt').forEach(function (b) { b.disabled = false; b.classList.remove('ok', 'no'); });
 var f = q.querySelector('.q-fb'); if (f) f.textContent = '';
 });
 refresh();
 });
 foot.appendChild(scoreEl); foot.appendChild(again);
 wrap.appendChild(foot);
 sec.appendChild(wrap);
 var art2 = document.querySelector('article.article');
 var anchor = document.querySelector('.share') || art2;
 if (anchor) anchor.insertAdjacentElement('afterend', sec);
 else document.body.appendChild(sec);
 }

 /* ---------- قسم الأسئلة في الصفحة الرئيسية ---------- */
 var list = document.getElementById('quiz-list');
 if (list) {
 var cards = document.querySelectorAll('#stories .card');
 if (cards.length) {
 list.innerHTML = '';
 Array.prototype.forEach.call(cards, function (c) {
 var h = c.querySelector('h3');
 var href = c.getAttribute('href') || '';
 if (!h || !href) return;
 var a = el('a', null, h.textContent);
 a.href = href.replace(/^stories\//, 'stories/') + '#quiz';
 list.appendChild(a);
 });
 }
 }

 /* ---------- فلتر فئات مكتبة القصص ---------- */
  var CAT = (function () { var o = {}; for (var i = 0; i < STORIES.length; i++) o[STORIES[i][0]] = STORIES[i][2]; return o; })();
 var bar = document.getElementById('cat-bar');
 if (bar) {
 var cards = document.querySelectorAll('#stories .card');
 var curCat = 'all', curQ = '';
 var norm = function (t) { return (t || '').replace(/[\u064B-\u0652\u0670]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').toLowerCase(); };
 var apply = function () {
 var q = norm(curQ.trim()), shown = 0;
 Array.prototype.forEach.call(cards, function (card) {
 var id = (card.getAttribute('href') || '').replace(/^stories\//, '').replace(/\.html$/, '');
 var okCat = curCat === 'all' || CAT[id] === curCat;
 var okQ = !q || norm(card.textContent).indexOf(q) > -1;
 var vis = okCat && okQ;
 card.style.display = vis ? '' : 'none';
 if (vis) shown++;
 });
 var em = document.getElementById('story-empty');
 if (em) em.style.display = shown ? 'none' : '';
 };
 var cats = [{ k: 'all', t: 'كل القصص' }, { k: 'p', t: 'قصص الأنبياء' }, { k: 'q', t: 'قصص من القرآن' }];
 cats.forEach(function (c, ci) {
 var b = el('button', 'cat-btn' + (ci === 0 ? ' on' : '')); b.type = 'button'; b.textContent = c.t;
 b.setAttribute('aria-pressed', ci === 0 ? 'true' : 'false');
 b.addEventListener('click', function () {
 var all = bar.querySelectorAll('.cat-btn');
 Array.prototype.forEach.call(all, function (x) { x.classList.remove('on'); x.setAttribute('aria-pressed', 'false'); });
 b.classList.add('on'); b.setAttribute('aria-pressed', 'true');
 curCat = c.k; apply();
 });
 bar.appendChild(b);
 });
 var lab = el('label', 'story-search');
 lab.innerHTML = ' ابحث عن قصة ';
 var inp = el('input'); inp.type = 'search'; inp.placeholder = 'بتدوروا على قصة إيه؟'; inp.setAttribute('aria-label', 'ابحث عن قصة');
 inp.addEventListener('input', function () { curQ = inp.value; apply(); });
 lab.appendChild(inp);
 bar.insertAdjacentElement('afterend', lab);
 var grid = document.querySelector('#stories .grid');
 if (grid) { var em = el('p', 'story-empty', 'ملقيناش قصة بالاسم ده. جرّبوا كلمة تانية 🌱'); em.id = 'story-empty'; em.style.display = 'none'; grid.insertAdjacentElement('afterend', em); }
 }

/* ---------- 5) قصص ذات صلة ---------- */
 if (isStory) {
 var REL = [
  ['qabil','قابيل وهابيل','q'],
  ['numrud','إبراهيم والنمرود','p'],
 ['nahl','النحل وعسل الشفاء','q'],
 ['marra','الرجل والقرية الخاوية','q'],
 ['ghayb','سليمان وعلم الغيب','p'],
 ['yaqub','يعقوب وصبره','p'],
 ['khasman','داود والخصمان','p'],
 ['saharah','سحرة فرعون','q'],
 ['tur','موسى والوادي المقدس','p'],
 ['nuh','نوح والسفينة','p'],
 ['hud','هود وقوم عاد','p'],
 ['salih','سيدنا صالح والناقة','p'],
 ['ibrahim','سيدنا إبراهيم والنار','p'],
 ['yusuf','يوسف والبئر','p'],
 ['yusuf2','يوسف في السجن وحلم الملك','p'],
 ['ayyub','أيوب والصبر','p'],
 ['yunus','سيدنا يونس والحوت','p'],
 ['musafirawn','موسى والبحر','p'],
 ['dawudjalut','داود وجالوت','p'],
 ['sulayman','سليمان والنملة','p'],
 ['bilqis','بلقيس وهدهد سليمان','p'],
 ['zakariyya','زكريا ودعاؤه الهادي','p'],
 ['maryam','مريم والنخلة','p'],
 ['idris','إدريس الصدّيق اللي رفعه ربنا','p'],
 ['ilyas','إلياس وقومه وصنم بعل','p'],
 ['yahya','يحيى والحكمة من صغره','p'],
 ['alfil','أصحاب الفيل','q'],
 ['alkahf','أصحاب الكهف','q'],
 ['jannatain','أصحاب الجنتين','q'],
 ['qarun','قارون والكنز','q'],
 ['lukman','لقمان وهو بينصح ابنه','q'],
 ['ummmusa','أم موسى والنهر','q'],
 ['dhulqarnayn','ذو القرنين والسدّ','q'],
 ['adam','سيدنا آدم وأول بداية','p'],
 ['shuayb','سيدنا شعيب والميزان','p'],
 ['ismail','سيدنا إسماعيل والكبش','p'],
 ['musakhidr','سيدنا موسى ورحلة الصبر','p'],
 ['isa','عيسى وكلام المهد','p'],
 ['baqara','بقرة بني إسرائيل','p'],
 ['sabt','أصحاب السبت','q'],
 ['isa2','مائدة من السما','p'],
 ['ibrahim2','إبراهيم والطيور الأربعة','p'],
 ['musamadyan','موسى في مدين','p'],
 ['harun','هارون أخو موسى','p'],
 ['muminfirawn','مؤمن آل فرعون','q'],
 ['ukhdud','أصحاب الأخدود','q'],
 ['saba','أهل سبأ وسيل العرم','q'],
 ['ahlqarya','أصحاب القرية','q']
 ];
 var idx = -1;
 for (var i = 0; i < REL.length; i++) { if (REL[i][0] === slug) { idx = i; break; } }
 var mainEl = document.querySelector('main');
 if (idx >= 0 && mainEl && !document.querySelector('.related')) {
 var cat = REL[idx][2], same = [], other = [];
 for (var k = 1; k < REL.length; k++) {
 var it = REL[(idx + k) % REL.length];
 if (it[0] === slug) continue;
 (it[2] === cat ? same : other).push(it);
 }
 var picks = same.slice(0, 3).concat(other.slice(0, 1));
 var sec = el('section', 'wrap related');
 sec.setAttribute('aria-labelledby', 'related-h');
 sec.appendChild(el('h2', null, 'قصص ذات صلة'));
 var ul = el('ul', 'rel-list');
 picks.forEach(function (it) {
 var li = el('li');
 var a = el('a', null, it[1]);
 a.href = it[0] + '.html';
 li.appendChild(a);
 ul.appendChild(li);
 });
 sec.appendChild(ul);
 mainEl.appendChild(sec);
 }
 }

 /* ---------- 6) استمع للقصة (صوت المتصفح، مجاني) ---------- */
 var lbox = document.getElementById('listen');
 if (isStory && lbox && document.querySelector('.scene[data-audio]')) {
 lbox.hidden = false;
 var ttl = el('span', 'l-title', '🎧 اسمع القصة');
 var note = el('p', 'l-note', '');
 var bPlay = el('button', 'l-play', 'ابدأ'); bPlay.type = 'button';
 var bStop = el('button', 'l-stop', 'إيقاف'); bStop.type = 'button'; bStop.hidden = true;
 var bRestart = el('button', 'l-restart', '↺ إعادة من البداية'); bRestart.type = 'button';
 lbox.appendChild(ttl); lbox.appendChild(bPlay); lbox.appendChild(bStop); lbox.appendChild(bRestart); lbox.appendChild(note);
 var audioScenes = Array.prototype.slice.call(document.querySelectorAll('.scene[data-audio]'));
 var hasSpeech = ('speechSynthesis' in window) && ('SpeechSynthesisUtterance' in window);
 if (audioScenes.length) {
 /* تسجيل صوتي حقيقي: مشهد بمشهد */
 var base = (isStory ? '../' : '') + 'assets/audio/';
 var au = new Audio(); au.preload = 'auto';
 var ai = 0, aplay = false, apaused = false, atok = 0;
 var aClear = function () { Array.prototype.forEach.call(document.querySelectorAll('.scene.speaking'), function (x) { x.classList.remove('speaking'); }); };
 var aReset = function (msg) { aplay = false; apaused = false; try { au.pause(); } catch (e) {} aClear(); bPlay.textContent = 'ابدأ'; bStop.hidden = true; note.textContent = msg || 'صوت حقيقي مسجّل للقصة، مشهد بمشهد.'; };
 var aGo = function (i) {
 if (i >= audioScenes.length) { ai = 0; PROG.listened(slug); aReset('خلصت القصة. 🌟'); return; }
 ai = i; var my = ++atok; var sc = audioScenes[i]; aClear(); sc.classList.add('speaking');
 try { sc.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
 au.src = base + sc.getAttribute('data-audio') + '?v=1'; note.textContent = 'جاري التحميل... (المشهد ' + ar(i + 1) + ')';
 var pr = au.play();
 if (pr && pr.catch) pr.catch(function (e) { if (my !== atok) return; if (e && e.name === 'AbortError') return; ai = 0; aReset('الصوت ما اشتغلش (' + (e && e.name ? e.name : 'خطأ') + '). جرّب تدوس ابدأ تاني، ولو فاتح من واتساب أو فيسبوك افتح الرابط من كروم أو سفاري، وتأكد إن الجهاز مش صامت.'); });
 };
 au.addEventListener('playing', function () { if (aplay) note.textContent = '🔊 شغّال دلوقتي: المشهد ' + ar(ai + 1) + ' من ' + ar(audioScenes.length); });
 au.addEventListener('waiting', function () { if (aplay && !apaused) note.textContent = 'جاري التحميل...'; });
 au.addEventListener('ended', function () { if (aplay) aGo(ai + 1); });
 au.addEventListener('error', function () { if (aplay) { var c = au.error ? au.error.code : 0; if (c === 1) return; ai = 0; aReset('ملف الصوت مش بيفتح (كود ' + c + '). اتأكد من النت وجرّب تاني.'); } });
 bPlay.addEventListener('click', function () {
 if (!aplay) { aplay = true; apaused = false; bPlay.textContent = 'وقفة'; bStop.hidden = false; note.textContent = 'بنقرأ القصة...'; aGo(ai); }
 else if (!apaused) { apaused = true; au.pause(); bPlay.textContent = 'كمّل'; note.textContent = 'وقفنا مؤقتًا.'; }
 else { apaused = false; var q = au.play(); if (q && q.catch) q.catch(function () {}); bPlay.textContent = 'وقفة'; note.textContent = 'بنقرأ القصة...'; }
 });
 bStop.addEventListener('click', function () { ai = 0; aReset(); });
 bRestart.addEventListener('click', function () { ai = 0; aplay = true; apaused = false; bPlay.textContent = 'وقفة'; bStop.hidden = false; note.textContent = 'بنعيد القصة من الأول...'; aGo(0); });
 window.addEventListener('pagehide', function () { try { au.pause(); } catch (e) {} });
 note.textContent = /FBAN|FBAV|Instagram|WhatsApp|Line\/|MicroMessenger|Snapchat/i.test(navigator.userAgent) ? 'لو الصوت مش شغّال، افتح الرابط من كروم أو سفاري (الثلاث نقط ثم فتح في المتصفح).' : 'صوت حقيقي مسجّل للقصة، مشهد بمشهد.';
 } else if (!hasSpeech) {
 bPlay.disabled = true; bPlay.style.opacity = '.5';
 bRestart.disabled = true; bRestart.style.opacity = '.5';
 note.textContent = 'المتصفح ده مش بيدعم الاستماع. افتح الصفحة من كروم أو سفاري وهتلاقي الزرار شغال.';
 } else {
 var synth = window.speechSynthesis, playing = false, idx = 0, parts = [], keep = [], tok = 0, voiceMsg = '';
 var hookEl = document.querySelector('.hook-intro');
 if (hookEl) parts.push({ t: hookEl.textContent, el: null });
 Array.prototype.forEach.call(document.querySelectorAll('.scene'), function (sc) {
 var h = sc.querySelector('h2'), p = sc.querySelector('p');
 parts.push({ t: (h ? h.textContent + '. ' : '') + (p ? p.textContent : ''), el: sc });
 });
 var pickVoice = function () {
 var vs = synth.getVoices() || [], v = null, i;
 for (i = 0; i < vs.length; i++) if (/^ar[-_]EG/i.test(vs[i].lang)) { v = vs[i]; break; }
 if (!v) for (i = 0; i < vs.length; i++) if (/^ar/i.test(vs[i].lang)) { v = vs[i]; break; }
 return v;
 };
 var setNote = function () {
 voiceMsg = pickVoice() ? 'الصوت عربي من جهازك، والسرعة هادية للأطفال.' : 'الصوت بيطلع من جهازك. لو ما سمعتش حاجة، يبقى جهازك مفيهوش صوت عربي: فعّله من إعدادات الجهاز (القراءة الصوتية / اللغات).';
 if (!playing) note.textContent = voiceMsg;
 };
 setNote();
 if (synth.onvoiceschanged !== undefined) synth.onvoiceschanged = setNote;
 var clearHi = function () { Array.prototype.forEach.call(document.querySelectorAll('.scene.speaking'), function (x) { x.classList.remove('speaking'); }); };
 var stopAll = function (msg) { tok++; playing = false; try { synth.cancel(); } catch (e) {} clearHi(); keep = []; bPlay.textContent = idx > 0 && idx < parts.length ? 'كمّل' : 'ابدأ'; bStop.hidden = true; note.textContent = msg || voiceMsg; };
 var speak = function () {
 if (!playing) return;
 if (idx >= parts.length) { idx = 0; PROG.listened(slug); stopAll('خلصت القصة. 🌟'); return; }
 var pt = parts[idx], my = tok; clearHi();
 if (pt.el) { pt.el.classList.add('speaking'); try { pt.el.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {} }
 var u = new SpeechSynthesisUtterance(pt.t);
 var v = pickVoice(); u.lang = v ? v.lang : 'ar-EG'; if (v) u.voice = v; u.rate = 0.85; u.pitch = 1.05;
 keep.push(u);
 var started = false, t0 = 0;
 u.onstart = function () { started = true; t0 = Date.now(); };
 u.onend = function () {
 if (my !== tok) return;
 if (started && Date.now() - t0 < 600 && pt.t.length > 40) { idx = 0; stopAll('الصوت اتقفل بسرعة. غالبًا جهازك مفيهوش صوت عربي، فعّله من إعدادات الجهاز وجرّب تاني.'); return; }
 idx++; speak();
 };
 u.onerror = function (e) { if (my !== tok) return; var er = e && e.error; if (er === 'canceled' || er === 'interrupted') return; stopAll('مقدرناش نشغّل الصوت على الجهاز ده. جرّب متصفح تاني أو فعّل صوت عربي من إعدادات الجهاز.'); };
 try { synth.cancel(); } catch (e) {}
 setTimeout(function () {
 if (my !== tok) return;
 synth.speak(u);
 setTimeout(function () { if (my === tok && playing && !started && !synth.speaking) { idx = 0; stopAll('الجهاز ما شغّلش الصوت. فعّل صوت عربي من إعدادات الجهاز وجرّب تاني.'); } }, 4000);
 }, 120);
 };
 bPlay.addEventListener('click', function () {
 if (!playing) { playing = true; tok++; bPlay.textContent = 'وقفة'; bStop.hidden = false; note.textContent = 'بنقرأ القصة...'; speak(); }
 else { tok++; playing = false; try { synth.cancel(); } catch (e) {} bPlay.textContent = 'كمّل'; note.textContent = 'وقفنا مؤقتًا، دوس كمّل.'; }
 });
 bStop.addEventListener('click', function () { idx = 0; stopAll(); });
 bRestart.addEventListener('click', function () { tok++; playing = false; try { synth.cancel(); } catch (e) {} idx = 0; playing = true; bPlay.textContent = 'وقفة'; bStop.hidden = false; note.textContent = 'بنعيد القصة من الأول...'; speak(); });
 window.addEventListener('pagehide', function () { try { synth.cancel(); } catch (e) {} });
 }
 }

 /* ---------- روابط الخريطة، شريط المكافآت، ومتابعة القراءة ---------- */
 (function () {
 var mapHref = isStory ? '../map.html' : 'map.html';
 var hnav = document.querySelector('.top .nav');
 if (hnav && !hnav.querySelector('.map-nav')) {
 var ma = el('a', 'map-nav'); ma.href = mapHref; ma.textContent = 'خريطة القصص';
 var qn = hnav.querySelector('.quiz-nav');
 if (qn) hnav.insertBefore(ma, qn); else hnav.appendChild(ma);
 }
 var achHref = isStory ? '../achievements.html' : 'achievements.html';
 if (hnav && !hnav.querySelector('.ach-nav')) {
 var aa = el('a', 'ach-nav'); aa.href = achHref; aa.textContent = 'إنجازاتي';
 var mn0 = hnav.querySelector('.map-nav');
 if (mn0 && mn0.nextSibling) hnav.insertBefore(aa, mn0.nextSibling); else hnav.appendChild(aa);
 }
 var fnav2 = document.querySelector('footer .nav');
 if (fnav2 && !fnav2.querySelector('.map-link')) {
 var ml = el('a', 'map-link'); ml.href = mapHref; ml.textContent = 'خريطة القصص';
 fnav2.insertBefore(ml, fnav2.firstChild);
 }
 if (fnav2 && !fnav2.querySelector('.hub-p-link')) {
 var hp = el('a', 'hub-p-link'); hp.href = isStory ? '../prophets.html' : 'prophets.html'; hp.textContent = 'قصص الأنبياء';
 var hq = el('a', 'hub-q-link'); hq.href = isStory ? '../quran-stories.html' : 'quran-stories.html'; hq.textContent = 'قصص من القرآن';
 var an1 = fnav2.querySelector('.ach-link');
 if (an1 && an1.nextSibling) { fnav2.insertBefore(hp, an1.nextSibling); fnav2.insertBefore(hq, hp.nextSibling); }
 else { fnav2.insertBefore(hq, fnav2.firstChild); fnav2.insertBefore(hp, fnav2.firstChild); }
 }
 if (fnav2 && !fnav2.querySelector('.ach-link')) {
 var al = el('a', 'ach-link'); al.href = achHref; al.textContent = 'إنجازاتي';
 var ml0 = fnav2.querySelector('.map-link');
 if (ml0 && ml0.nextSibling) fnav2.insertBefore(al, ml0.nextSibling); else fnav2.insertBefore(al, fnav2.firstChild);
 }
 function stripEl() {
 var s2 = el('div', 'reward-strip');
 s2.innerHTML = ' الخريطة ';
 return s2;
 }
 if (isStory && !document.querySelector('.rewards-top')) {
 var art = document.querySelector('article.article');
 if (art) {
 var box = el('div', 'wrap rewards-top');
 box.appendChild(stripEl());
 art.parentNode.insertBefore(box, art);
 var listen = document.getElementById('listen');
 if (listen && listen.parentNode) {
 var starbox = el('div', 'story-star');
 var sp = el('span'); sp.setAttribute('data-story-star', '');
 starbox.appendChild(sp);
 listen.parentNode.insertBefore(starbox, listen.nextSibling);
 }
 }
 var endEl = document.querySelector('.moral') || document.querySelector('.verse');
 if (endEl && 'IntersectionObserver' in window) {
 var io = new IntersectionObserver(function (ents) {
 for (var i = 0; i < ents.length; i++) { if (ents[i].isIntersecting) { PROG.read(slug); io.disconnect(); } }
 }, { threshold: 0.6 });
 io.observe(endEl);
 }
 }
 var homeHead = document.querySelector('#stories .sec-head');
 if (homeHead && !document.querySelector('.rewards-top')) {
 var hb = el('div', 'rewards-top');
 hb.appendChild(stripEl());
 homeHead.parentNode.insertBefore(hb, homeHead);
 }
 var achList = document.getElementById('ach-list');
 if (achList) {
 var ast = PROG.stats();
 var aDone = 0, aListenRead = 0, aQuiz = 0;
 for (var q0 = 0; q0 < ORDER.length; q0++) { var r0 = PROG.data[ORDER[q0]] || {}; if (advDone(ORDER[q0])) aDone++; aListenRead += (r0.listened ? 1 : 0) + (r0.read ? 1 : 0); aQuiz += (((r0.quiz || 0) >= 2) ? 1 : 0); }
 var aTotal = aListenRead + aQuiz;
 var apct = Math.round(aDone / ast.total * 100);
 var setTxt = function (id, v) { var e = document.getElementById(id); if (e) e.textContent = v; };
 setTxt('ach-done', ar(aDone));
 setTxt('ach-stars', ar(aListenRead));
 setTxt('ach-quiz', ar(aQuiz));
 setTxt('ach-total', ar(aTotal));
 setTxt('ach-pct', ar(apct) + '٪');
 var atile = document.querySelectorAll('.ach-tile span');
 if (atile.length >= 4) { atile[0].textContent = 'قصة خلصتها من ' + ar(ORDER.length); atile[1].textContent = 'إجمالي النجوم من ' + ar(ORDER.length * 3); atile[2].textContent = 'نجوم اسمع واقرا من ' + ar(ORDER.length * 2); atile[3].textContent = 'نجوم الاختبار من ' + ar(ORDER.length); }
 var aring = document.getElementById('ach-ring');
 if (aring) { var AC = 2 * Math.PI * 50; aring.style.strokeDasharray = AC; aring.style.strokeDashoffset = AC * (1 - aDone / ast.total); }
 var anext = advNextSlug();
 var anx = document.getElementById('ach-next');
 if (anx) {
 if (anext) { anx.innerHTML = 'كمّل من هنا: ' + (TITLES[anext] || '') + ' '; }
 else { anx.textContent = 'مبروك! خلصت كل القصص 🎉'; }
 }
 var ahtml = '';
 for (var li = 0; li < ORDER.length; li++) {
 var asl = ORDER[li], ar2 = PROG.data[asl] || {};
 var asc = ar2.quiz || 0;
 var ast3 = advStars(asl);
 var amark = '';
 for (var m3 = 0; m3 < 3; m3++) amark += (m3 < ast3 ? '⭐' : '☆');
 var ascore = asc > 0 ? ('اختبار ' + ar(asc) + ' من ٣') : 'لسه ما جربتش الاختبار';
 ahtml += ' ' + amark + ' ' + (TITLES[asl] || asl) + ' ' + ascore + ' ';
 }
 achList.innerHTML = ahtml;
 }
 var rj = document.getElementById('restart-journey');
 if (rj) rj.addEventListener('click', function () {
 var first = document.querySelector('#story-map .station');
 if (!first) return;
 PROG.setStart(first.getAttribute('data-slug'));
 PROG.toast('يلا نبدأ الرحلة من أول محطة! النجوم محفوظة ⭐');
 var card = document.querySelector('.map-card');
 if (card && card.scrollIntoView) card.scrollIntoView({ behavior: 'smooth', block: 'start' });
 });
 var rb = document.getElementById('reset-progress');
 var rc = document.getElementById('reset-confirm');
 if (rb && rc) {
 var ry = document.getElementById('reset-yes');
 var rn = document.getElementById('reset-no');
 rb.addEventListener('click', function () { rc.hidden = false; rb.hidden = true; if (rj) rj.hidden = true; if (rn) rn.focus(); });
 if (rn) rn.addEventListener('click', function () { rc.hidden = true; rb.hidden = false; if (rj) rj.hidden = false; if (rb) rb.focus(); });
 if (ry) ry.addEventListener('click', function () { PROG.reset(); rc.hidden = true; rb.hidden = false; if (rj) rj.hidden = false; PROG.toast('مسحنا كل حاجة، يلا نبدأ من جديد ✨'); });
 }
 PROG.paint();
 })();

 /* ---------- المغامرة: ٣ نجوم لكل قصة، والمحطات بتتفتح بالترتيب ---------- */
 /* دلوقتي الخريطة الجديدة بتشتغل على صفحة البروفة بس، لحد ما محمد يراجعها.
    صفحات الموقع الحقيقي بترجع لسلوكها القديم (شريط النجوم بس). */
 (function () {
 if (!/(map|adventure-(preview|rehearsal))\.html$/.test(location.pathname)) return;
 function recOf(sl) { return PROG.data[sl] || {}; }
 function starsOf(sl) { var r = recOf(sl); return (r.listened ? 1 : 0) + (r.read ? 1 : 0) + (((r.quiz || 0) >= 2) ? 1 : 0); }
 function completeOf(sl) { var r = recOf(sl); return !!(r.listened && r.read); }
 function doneAt(i) { return completeOf(ORDER[i]); }
 function unlockedAt(i) { return (i <= 0 || doneAt(i) || doneAt(i - 1)) ? true : false; }
 function unlocked(sl) { var i = ORDER.indexOf(sl); return i < 0 ? true : unlockedAt(i); }
 function nextSlug() { for (var i = 0; i < ORDER.length; i++) { if (unlockedAt(i) && !doneAt(i)) return ORDER[i]; } return ORDER[ORDER.length - 1]; }
 function doneCount() { var n = 0; for (var i = 0; i < ORDER.length; i++) if (doneAt(i)) n++; return n; }
 function paintMapStates() {
 var svg = document.getElementById('story-map');
 if (!svg) return;
 var ns = nextSlug(), sts = svg.querySelectorAll('.station');
 for (var i = 0; i < sts.length; i++) {
 var a = sts[i], sl = a.getAttribute('data-slug'), idx = ORDER.indexOf(sl), st = starsOf(sl), un = unlockedAt(idx);
 a.setAttribute('data-stars', st);
 a.classList.toggle('locked', !un);
 a.classList.toggle('done', completeOf(sl));
 a.classList.toggle('current', sl === ns && st < 3 && un);
 var pips = a.querySelectorAll('.pip');
 for (var k = 0; k < pips.length; k++) pips[k].classList.toggle('on', k < st);
 }
 var marker = svg.querySelector('.map-marker'), tgt = svg.querySelector('.station[data-slug="' + ns + '"]');
 if (marker && tgt) marker.setAttribute('transform', 'translate(' + tgt.getAttribute('data-x') + ',' + tgt.getAttribute('data-y') + ')');
 var hint = document.getElementById('map-hint');
 if (hint) hint.textContent = doneCount() >= ORDER.length ? 'مبروك! خلصت كل المحطات 🎉' : ('كمّل من هنا: ' + (TITLES[ns] || ''));
 var cnt = document.getElementById('map-count');
 if (cnt) cnt.textContent = 'خلصت ' + ar(doneCount()) + ' من ' + ar(ORDER.length) + ' محطة';
 }
 function paintStory() {
 if (!isStory) return;
 var bar = document.getElementById('adv-bar');
 if (!bar) return;
 var st = starsOf(slug), b = bar.querySelectorAll('.adv-stars b'), r = recOf(slug);
 for (var k = 0; k < b.length; k++) b[k].classList.toggle('on', k < st);
 var txt = bar.querySelector('.adv-note');
 if (txt) txt.textContent = '— ' + (r.listened ? 'سمعت ✅' : 'اسمع') + ' · ' + (r.read ? 'قريت ✅' : 'اقرا') + ' · ' + (((r.quiz || 0) >= 2) ? 'اختبار ✅' : 'جاوب الاختبار');
 var i = ORDER.indexOf(slug), nx = ORDER[i + 1], box = document.querySelector('.adv-next a');
 if (!box) return;
 if (completeOf(slug) && nx) { box.href = nx + '.html'; box.textContent = 'المحطة الجاية: ' + (TITLES[nx] || ''); box.classList.remove('off'); }
 else if (completeOf(slug)) { box.textContent = 'مبروك! خلصت كل القصص 🎉'; box.removeAttribute('href'); box.classList.add('off'); }
 else { box.textContent = 'اسمَع واقرا عشان تفتح المحطة الجاية — والاختبار نجمة زيادة'; box.removeAttribute('href'); box.classList.add('off'); }
 }
 function storyBar() {
 if (!isStory) return;
 var art = document.querySelector('article.article');
 if (!art || document.getElementById('adv-bar')) return;
 var bar = el('div', 'adv-bar');
 bar.id = 'adv-bar';
 bar.appendChild(el('span', null, 'نجوم القصة دي:'));
 var box = el('span', 'adv-stars');
 for (var k = 0; k < 3; k++) box.appendChild(el('b', null, '★'));
 bar.appendChild(box);
 bar.appendChild(el('span', 'adv-note', ''));
 art.parentNode.insertBefore(bar, art);
 var next = el('div', 'adv-next');
 next.appendChild(el('a', 'off', ''));
 art.parentNode.insertBefore(next, art.nextSibling);
 paintStory();
 }
 var lastSig = '';
 function sig() { var s = []; for (var i = 0; i < ORDER.length; i++) s.push(starsOf(ORDER[i])); return s.join(''); }
 function paintAll() { var s = sig(); if (s === lastSig) return; lastSig = s; paintMapStates(); paintStory(); }
 function init() {
 storyBar();
 paintMapStates();
 paintStory();
 lastSig = sig();
 document.addEventListener('click', function (e) {
 var t = e.target, a = t && t.closest ? t.closest('.station') : null;
 if (a) {
 var sl = a.getAttribute('data-slug');
 if (!unlocked(sl)) {
 e.preventDefault();
 var i = ORDER.indexOf(sl), prev = TITLES[nextSlug()] || '';
 PROG.toast('🔒 المحطة دي مقفولة — خلّص «' + prev + '» الأول');
 return;
 }
 }
 setTimeout(paintAll, 250);
 }, true);
 document.addEventListener('visibilitychange', function () { setTimeout(paintAll, 200); });
 setInterval(paintAll, 700);
 }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
 })();
})();
