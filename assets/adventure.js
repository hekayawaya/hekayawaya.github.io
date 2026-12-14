/* حكاية وآية — طبقة المغامرة: شريط النجوم + التشويق للمحطة اللي بعدها
   بتشتغل على صفحات القصص بس، وبتقرا نفس مفاتيح التقدم اللي الموقع بيكتبها. */
(function () {
  var PKEY = 'hekaya_progress_v1';
  var path = location.pathname || '';
  if (path.indexOf('/stories/') < 0) return;
  var slug = (path.split('/').pop() || '').replace(/\.html$/i, '');
  if (!slug || slug === 'nuh-adventure') return;

  var STAR = '<svg class="s" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 2.6l2.9 6 6.6.9-4.8 4.6 1.2 6.5-5.9-3.2-5.9 3.2 1.2-6.5L2.5 9.5l6.6-.9Z" stroke-linejoin="round"/></svg>';
  var KEY = '<svg class="key" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="46" fill="none" stroke="#ffe08a" stroke-width="2" opacity=".55"/><circle class="g" cx="60" cy="60" r="34" fill="#ffe9a8" opacity=".35"/><g transform="translate(2 2) rotate(-38 60 60)" stroke="#ffd977" stroke-width="8.5" fill="none" stroke-linecap="round"><circle cx="42" cy="42" r="13"/><path d="M51 51l24 24"/><path d="M66 66l9-9M74 74l8-8"/></g></svg>';

  var CSS = [
    'body{padding-bottom:70px}',
    '.advdock{position:fixed;inset-inline:0;bottom:0;z-index:60;display:flex;justify-content:center;padding:0 12px calc(10px + env(safe-area-inset-bottom));pointer-events:none}',
    '.advdock .d{display:flex;align-items:center;gap:9px;background:#0e3a3a;color:#fff;border-radius:999px;padding:8px 15px;box-shadow:0 12px 30px rgba(8,30,30,.35);font-family:Cairo,sans-serif;font-weight:800;font-size:13px}',
    '.advdock .s{width:25px;height:25px}',
    '.advdock .s path{fill:#2c5352;stroke:#4d6f6d;stroke-width:1.6;transition:fill .3s,stroke .3s}',
    '.advdock .s.on path{fill:#ffd977;stroke:#e9b23c}',
    '.advdock .s.pop{animation:advpop .6s cubic-bezier(.3,1.5,.5,1)}',
    '@keyframes advpop{0%{transform:scale(.55)}55%{transform:scale(1.4)}100%{transform:scale(1)}}',
    '.advtoast{position:fixed;inset-inline:0;bottom:74px;z-index:61;display:flex;justify-content:center;pointer-events:none;padding:0 14px}',
    '.advtoast span{background:#fff;color:#0e3a3a;border:2px solid #e9b23c;font-family:Cairo,sans-serif;font-weight:800;font-size:14.5px;padding:10px 16px;border-radius:999px;box-shadow:0 10px 26px rgba(8,30,30,.25);opacity:0;transform:translateY(8px);transition:.22s}',
    '.advtoast.on span{opacity:1;transform:none}',
    '.advcliff{position:fixed;inset:0;z-index:70;display:flex;align-items:center;justify-content:center;padding:18px;background:radial-gradient(circle at 50% 34%,#14a89f 0%,#0b5d5a 58%,#073b39 100%);opacity:0;transition:opacity .3s;overflow:auto}',
    '.advcliff.on{opacity:1}',
    '.advcliff[hidden]{display:none}',
    '.advcliff .c{max-width:332px;text-align:center;color:#fff;font-family:Cairo,sans-serif;margin:auto;display:flex;flex-direction:column;align-items:stretch}',
    '.advcliff .k{font-size:13.5px;font-weight:800;color:#9fe8e2;margin:0 0 6px}',
    '.advcliff h2{font-size:23px;line-height:1.35;margin:0 0 8px;color:#fff}',
    '.advcliff .sec{font-size:15px;font-weight:800;color:#ffe08a;margin:0 0 10px}',
    '.advcliff .key{width:100px;height:100px;display:block;margin:0 auto 8px}',
    '.advcliff .key .g{animation:advpop 1.6s ease-in-out infinite}',
    '.advcliff .t{background:rgba(255,255,255,.14);border:2px solid rgba(255,224,138,.55);border-radius:16px;padding:10px 12px;font-size:13.5px;font-weight:700;line-height:1.6;margin:0 0 12px}',
    '.advcliff a.go{display:flex;align-items:center;justify-content:center;min-height:54px;border-radius:999px;background:#e9b23c;color:#3a2a05;font-weight:800;font-size:17px;text-decoration:none}',
'.advcliff button.skip{display:block;width:100%;margin:10px 0 0;background:rgba(255,255,255,.16);border:2px solid rgba(255,255,255,.35);border-radius:999px;color:#eafff9;font-family:Cairo,sans-serif;font-weight:800;font-size:15px;padding:12px;cursor:pointer;position:static;flex:0 0 auto}'
  ].join('\n');

  var UI = null, tok = 0, shownCliff = false, wasReady = false, nextSt = null;

  function ar(n) { return String(n).replace(/[0-9]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); }
  function rec() {
    try { return (JSON.parse(localStorage.getItem(PKEY) || '{}'))[slug] || {}; } catch (e) { return {}; }
  }

  function build() {
    if (document.getElementById('advDock')) return;
    var sty = document.createElement('style'); sty.textContent = CSS; document.head.appendChild(sty);

    var dock = document.createElement('div');
    dock.className = 'advdock'; dock.id = 'advDock'; dock.setAttribute('aria-live', 'polite');
    dock.innerHTML = '<div class="d"><span id="advDockTxt">نجوم المحطة</span>' + STAR + STAR + STAR + '</div>';
    document.body.appendChild(dock);

    var toast = document.createElement('div');
    toast.className = 'advtoast'; toast.id = 'advToast';
    toast.innerHTML = '<span></span>';
    document.body.appendChild(toast);

    var cliff = document.createElement('div');
    cliff.className = 'advcliff'; cliff.id = 'advCliff'; cliff.hidden = true;
    cliff.setAttribute('role', 'dialog'); cliff.setAttribute('aria-modal', 'true');
    cliff.innerHTML = '<div class="c">'
      + '<p class="k" id="advCliffK"></p>'
      + '<h2 id="advCliffH"></h2>'
      + KEY
      + '<p class="sec" id="advCliffS"></p>'
      + '<div class="t" id="advCliffT"></div>'
      + '<a class="go" id="advCliffGo" href="../map.html">يا ترى فيها إيه؟ 👀</a>'
      + '<button class="skip" id="advCliffSkip" type="button">تخطي ⏭</button>'
      + '</div>';
    document.body.appendChild(cliff);

    UI = {
      slots: [].slice.call(dock.querySelectorAll('.s')),
      txt: dock.querySelector('#advDockTxt'),
      toast: toast, tEl: toast.firstElementChild,
      cliff: cliff,
      key: 'hekaya_adv_cliff_' + slug
    };
    cliff.querySelector('#advCliffSkip').addEventListener('click', function () {
      cliff.classList.remove('on'); setTimeout(function () { cliff.hidden = true; }, 250);
    });
    try { if (localStorage.getItem(UI.key) === '1') shownCliff = true; } catch (e) {}
    paint(false);
  }

  function fillCliff() {
    if (!UI) return;
    var k = UI.cliff.querySelector('#advCliffK');
    var h = UI.cliff.querySelector('#advCliffH');
    var s = UI.cliff.querySelector('#advCliffS');
    var t = UI.cliff.querySelector('#advCliffT');
    var go = UI.cliff.querySelector('#advCliffGo');
    if (nextSt) {
      k.textContent = 'خلصت القصة دي';
      h.textContent = 'يا ترى المحطة اللي بعدها فيها إيه؟';
      s.textContent = 'بس اللي جواها لسه سر 🤫';
      t.textContent = nextSt.title;
      go.href = nextSt.href;
      go.textContent = 'يا ترى فيها إيه؟ 👀';
    } else {
      k.textContent = 'خلصت القصة دي';
      h.textContent = 'وصلت لآخر محطة في الرحلة! 🏆';
      s.textContent = 'كمّلت كل المحطات اللي موجودة لحد دلوقتي.';
      t.textContent = 'الخريطة فيها كل المحطات اللي عديتها.';
      go.href = '../map.html';
      go.textContent = 'شوف الخريطة 🗺️';
    }
  }

  function toast(msg) {
    if (!UI) return;
    var my = ++tok;
    UI.tEl.textContent = msg; UI.toast.classList.add('on');
    setTimeout(function () { if (my === tok) UI.toast.classList.remove('on'); }, 2600);
  }

  function showCliff() {
    if (!UI || shownCliff) return;
    shownCliff = true;
    try { localStorage.setItem(UI.key, '1'); } catch (e) {}
    fillCliff();
    UI.cliff.hidden = false;
    requestAnimationFrame(function () { UI.cliff.classList.add('on'); });
  }

  function paint(announce) {
    if (!UI) return;
    var r = rec(), on = [!!r.listened, !!r.read, (r.quiz || 0) > 0], i, gained = [];
    for (i = 0; i < 3; i++) {
      if (on[i] && !UI.slots[i].classList.contains('on')) {
        UI.slots[i].classList.add('on');
        if (announce) { UI.slots[i].classList.add('pop'); gained.push(i); }
      }
    }
    if (gained.length) {
      var names = ['خدت نجمة الاستماع ⭐', 'خدت نجمة القراءة ⭐', 'خدت نجمة التحدي ⭐'];
      toast(names[gained[gained.length - 1]]);
      if (r.listened && r.read) { UI.txt.textContent = 'نجومك'; setTimeout(showCliff, 1500); }
    }
    var ready = !!(r.listened && r.read);
    if (ready && !wasReady) setTimeout(showCliff, 900);
    wasReady = ready;
  }

  function findNext() {
    fetch('../map.html?cb=' + Date.now(), { cache: 'no-store' }).then(function (x) { return x.ok ? x.text() : ''; }).then(function (h) {
      var parts = String(h || '').split('<a class="station"').slice(1), i, c, sl, href, aria, list = [];
      for (i = 0; i < parts.length; i++) {
        c = parts[i];
        sl = (c.match(/data-slug="([^"]+)"/) || [])[1] || '';
        href = (c.match(/href="([^"]+)"/) || [])[1] || '';
        aria = (c.match(/aria-label="([^"]*)"/) || [])[1] || '';
        if (!sl) continue;
        list.push({ slug: sl, href: href ? '../' + href : '../stories/' + sl + '.html', title: aria.replace(/^قصة\s+/, '').trim() || sl });
      }
      for (i = 0; i < list.length; i++) { if (list[i].slug === slug) { nextSt = list[i + 1] || null; break; } }
      if (nextSt && nextSt.slug === 'nuh-adventure') nextSt = list[i + 2] || null;
      if (nextSt) {
        var nx = nextSt;
        fetch(nx.href, { cache: 'force-cache' }).then(function (x) { return x.ok ? x.text() : ''; }).then(function (ph) {
          var m = /<meta[^>]+name=["']description["'][^>]+content=["']([^"']+)["']/i.exec(ph || '');
          var txt = m ? m[1] : '';
          txt = txt.split(/[.،]/)[0].trim();
          if (txt.indexOf(nx.title) === 0) txt = txt.slice(nx.title.length).replace(/^[\s—\-:،.]+/, '');
          if (txt.length > 84) txt = txt.slice(0, 82).replace(/\s+\S*$/, '') + '…';
          nx.tease = txt;
        }).catch(function () {}).then(fillCliff);
      }
      fillCliff();
    }).catch(function () { fillCliff(); });
  }

  function start() {
    build();
    findNext();
    setInterval(function () { paint(true); }, 500);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) paint(true); });
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
