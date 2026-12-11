(function () {
  "use strict";
  var KB = {"phone": "+7 701 070 37 34", "fleet": [[50, "4 единицы", "/avtokrany/avtokran-50-tonn/"], [70, "2 единицы", "/avtokrany/avtokran-70-tonn/"], [80, "2 единицы", "/avtokrany/avtokran-80-tonn/"], [100, "3 единицы", "/avtokrany/avtokran-100-tonn/"], [400, "1 единица", "/avtokrany/avtokran-400-tonn/"]], "brands": ["SANY", "XCMG", "Zoomlion"], "cities": [["almaty", "Алматы", "в Алматы", "/goroda/almaty/"], ["astana", "Астана", "в Астане", "/goroda/astana/"], ["shymkent", "Шымкент", "в Шымкенте", "/goroda/shymkent/"], ["karaganda", "Караганда", "в Караганде", "/goroda/karaganda/"], ["aktobe", "Актобе", "в Актобе", "/goroda/aktobe/"], ["taraz", "Тараз", "в Таразе", "/goroda/taraz/"], ["pavlodar", "Павлодар", "в Павлодаре", "/goroda/pavlodar/"], ["ust-kamenogorsk", "Усть-Каменогорск", "в Усть-Каменогорске", "/goroda/ust-kamenogorsk/"], ["semey", "Семей", "в Семее", "/goroda/semey/"], ["atyrau", "Атырау", "в Атырау", "/goroda/atyrau/"], ["kostanay", "Костанай", "в Костанае", "/goroda/kostanay/"], ["kyzylorda", "Кызылорда", "в Кызылорде", "/goroda/kyzylorda/"], ["uralsk", "Уральск", "в Уральске", "/goroda/uralsk/"], ["petropavlovsk", "Петропавловск", "в Петропавловске", "/goroda/petropavlovsk/"], ["aktau", "Актау", "в Актау", "/goroda/aktau/"], ["taldykorgan", "Талдыкорган", "в Талдыкоргане", "/goroda/taldykorgan/"], ["turkestan", "Туркестан", "в Туркестане", "/goroda/turkestan/"], ["kokshetau", "Кокшетау", "в Кокшетау", "/goroda/kokshetau/"], ["ekibastuz", "Экибастуз", "в Экибастузе", "/goroda/ekibastuz/"], ["temirtau", "Темиртау", "в Темиртау", "/goroda/temirtau/"], ["zhezkazgan", "Жезказган", "в Жезказгане", "/goroda/zhezkazgan/"], ["konaev", "Конаев", "в Конаеве", "/goroda/konaev/"], ["kaskelen", "Каскелен", "в Каскелене", "/goroda/kaskelen/"], ["talgar", "Талгар", "в Талгаре", "/goroda/talgar/"], ["esik", "Есик", "в Есике", "/goroda/esik/"], ["balkhash", "Балхаш", "в Балхаше", "/goroda/balkhash/"], ["zhanaozen", "Жанаозен", "в Жанаозене", "/goroda/zhanaozen/"], ["rudny", "Рудный", "в Рудном", "/goroda/rudny/"], ["satpaev", "Сатпаев", "в Сатпаеве", "/goroda/satpaev/"], ["ridder", "Риддер", "в Риддере", "/goroda/ridder/"], ["stepnogorsk", "Степногорск", "в Степногорске", "/goroda/stepnogorsk/"]], "faq": [["Какие автокраны есть в парке?", "В парке 12 автокранов грузоподъёмностью 50, 70, 80, 100 и 400 тонн — техника SANY, XCMG и Zoomlion: 50 тонн — 4 единицы, 70 тонн — 2, 80 тонн — 2, 100 тонн — 3, 400 тонн — 1."], ["Вы работаете по всему Казахстану?", "Да. Работаем в Алматы, Астане, Шымкенте и других городах и регионах Казахстана. Выезд в другой город включает перебазировку крана — сроки и стоимость называем при заявке."], ["Вы работаете с юридическими и физическими лицами?", "Да, работаем и с компаниями, и с частными клиентами. Оплата — наличными или безналичным расчётом."], ["Какие способы оплаты?", "Наличный и безналичный расчёт. Порядок оплаты уточняйте у менеджера при заявке."], ["Сколько стоит аренда автокрана?", "Стоимость зависит от грузоподъёмности крана, массы груза, вылета и высоты подъёма, времени работы и удалённости объекта. Позвоните или напишите в WhatsApp — назовём цену под вашу задачу."], ["Как выбрать кран нужной грузоподъёмности?", "Грузоподъёмность в названии крана — максимальная, на минимальном вылете. Реальная допустимая масса зависит от вылета стрелы и высоты по грузовысотной таблице. Сообщите массу груза, расстояние от места стоянки крана до точки установки и высоту — подберём кран с запасом."], ["На какое время можно заказать кран?", "Время работы согласуем под задачу: разовый подъём, смена или весь этап работ. Минимальное время и порядок оплаты уточняйте при заявке."], ["Нужен ли проект производства работ (ППР)?", "Для сложных и ответственных подъёмов, работ вблизи ЛЭП и на действующих предприятиях обычно требуется ППР. Подскажем, нужен ли он для вашей задачи."], ["Что подготовить на площадке?", "Ровную площадку для стоянки и выносных опор, свободный подъезд, сведения о подземных коммуникациях и ЛЭП рядом. Груз должен быть готов к строповке."], ["Кран 400 тонн можно заказать в другой город?", "Да, но перебазировка крана 400 тонн требует отдельной логистики противовеса и согласования маршрута, поэтому такие работы планируют заранее."]], "services": [["Монтаж металлоконструкций", "/uslugi/montazh-metallokonstrukciy/", [50, 70, 80, 100]], ["Монтаж ЖБИ", "/uslugi/montazh-zhbi/", [50, 70, 80]], ["Погрузка и разгрузка", "/uslugi/pogruzka-razgruzka/", [50, 70, 80, 100]], ["Монтаж оборудования", "/uslugi/montazh-oborudovaniya/", [50, 70, 80, 100, 400]], ["Краны для строительства", "/uslugi/stroitelstvo/", [50, 70, 80, 100]], ["Монтаж ветрогенераторов", "/uslugi/vetroenergetika/", [100, 400]], ["Демонтаж конструкций", "/uslugi/demontazh/", [50, 70, 80, 100]], ["Подъём грузов на высоту", "/uslugi/podem-na-vysotu/", [50, 70, 80, 100]], ["Монтаж ангаров и складов", "/uslugi/montazh-angarov-i-skladov/", [50, 70, 80]], ["Монтаж модульных зданий", "/uslugi/montazh-modulnyh-zdaniy/", [50, 70]], ["Монтаж резервуаров и ёмкостей", "/uslugi/montazh-rezervuarov/", [70, 80, 100, 400]], ["Монтаж трансформаторов", "/uslugi/montazh-transformatorov/", [50, 70, 80, 100]], ["Монтаж опор ЛЭП и освещения", "/uslugi/montazh-opor-lep/", [50, 70, 80]], ["Монтаж мостовых конструкций", "/uslugi/montazh-mostovyh-konstrukciy/", [80, 100, 400]], ["Подъём вентиляции и кондиционеров", "/uslugi/montazh-ventilyacii-i-kondicionerov/", [50, 70]], ["Монтаж рекламных конструкций", "/uslugi/montazh-reklamnyh-konstrukciy/", [50]], ["Монтаж башен и мачт связи", "/uslugi/montazh-bashen-svyazi/", [50, 70, 80, 100]], ["Разгрузка тралов и длинномеров", "/uslugi/razgruzka-tralov-i-dlinnomerov/", [50, 70, 80, 100]], ["Погрузка контейнеров", "/uslugi/pogruzka-konteynerov/", [50, 70]], ["Перестановка оборудования", "/uslugi/peremeshchenie-oborudovaniya/", [50, 70, 80, 100]], ["Подъём негабаритных грузов", "/uslugi/negabaritnye-gruzy/", [80, 100, 400]], ["Нефтегазовые объекты", "/uslugi/neftegazovye-obekty/", [70, 80, 100, 400]], ["Энергетика", "/uslugi/energetika/", [50, 70, 80, 100, 400]], ["Промышленные предприятия", "/uslugi/promyshlennye-predpriyatiya/", [50, 70, 80, 100, 400]], ["Дороги и инфраструктура", "/uslugi/infrastruktura/", [50, 70, 80, 100, 400]], ["Элеваторы и агрообъекты", "/uslugi/selskoe-hozyaystvo/", [50, 70, 80, 100]]]};
  var CFG = window.CFG || {};
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  function waUrl(t) { return "https://wa.me/" + CFG.wan + "?text=" + encodeURIComponent(t); }

  /* ---------- конверсии Google Ads / GA4 ---------- */
  function conv(kind) {
    if (typeof window.gtag !== "function") return;
    var label = kind === "call" ? CFG.call : CFG.wa;
    if (CFG.ads && label) window.gtag("event", "conversion", { send_to: CFG.ads + "/" + label, value: 1.0, currency: "USD", transport_type: "beacon" });
    if (CFG.ga) window.gtag("event", kind === "call" ? "phone_click" : "whatsapp_click", { page_path: location.pathname, transport_type: "beacon" });
  }
  document.addEventListener("click", function (e) {
    var a = e.target.closest("a");
    if (!a) return;
    var h = a.getAttribute("href") || "";
    if (h.indexOf("tel:") === 0) { conv("call"); hit("call"); }
    else if (h.indexOf("wa.me") > -1) { conv("wa"); hit("wa"); }
  });

  /* ---------- отчёт о посетителях (Telegram и панель статистики) ---------- */
  var API = CFG.api || "", T0 = Date.now(), sent = {}, MDL = "", OV = "";
  // модель телефона Android (Chrome, Samsung Internet, Edge, Opera); iPhone определяется на сервере по размеру экрана
  try { if (navigator.userAgentData && navigator.userAgentData.getHighEntropyValues) navigator.userAgentData.getHighEntropyValues(["model", "platformVersion"]).then(function (v) { MDL = (v && v.model) || ""; OV = (v && v.platformVersion) || ""; }).catch(function () {}); } catch (e) {}
  function hit(t) {
    try {
      if (!API || navigator.webdriver) return;
      var st = window.sessionStorage, ls = window.localStorage;
      if (t === "pv") { if (st.getItem("_h1")) return; st.setItem("_h1", "1"); ls.setItem("_h1n", String((+ls.getItem("_h1n") || 0) + 1)); }
      else { if (sent[t] && Date.now() - sent[t] < 60000) return; sent[t] = Date.now(); }
      var q = {}, u = new URLSearchParams(location.search);
      ["gclid", "gbraid", "wbraid", "utm_source", "utm_campaign", "source"].forEach(function (k) { var v = u.get(k); if (v) q[k] = v.slice(0, 80); });
      if (t === "pv") st.setItem("_h1q", JSON.stringify({ q: q, r: document.referrer || "" }));
      var first = {}; try { first = JSON.parse(st.getItem("_h1q") || "{}"); } catch (e) {}
      var data = JSON.stringify({ t: t, p: location.pathname, r: first.r || document.referrer || "", q: first.q || q, n: +ls.getItem("_h1n") || 1, d: t === "pv" ? 0 : Math.round((Date.now() - T0) / 1000), m: MDL.slice(0, 60), ov: OV.slice(0, 12), sw: screen.width, sh: screen.height, dpr: window.devicePixelRatio || 1, tp: navigator.maxTouchPoints || 0 });
      if (navigator.sendBeacon) navigator.sendBeacon(API + "/api/hit/", new Blob([data], { type: "text/plain;charset=UTF-8" }));
      else fetch(API + "/api/hit/", { method: "POST", headers: { "content-type": "text/plain;charset=UTF-8" }, body: data, keepalive: true });
    } catch (e) {}
  }
  // «новый посетитель» засчитывается только после действия живого человека: роботы и превью ссылок не попадают в отчёты
  (function () {
    var done = false, moves = 0, evs = ["scroll", "pointerdown", "touchstart", "keydown", "mousemove", "wheel"];
    function human(e) {
      if (done) return;
      if (e.type === "mousemove" && ++moves < 4) return;
      if (e.type === "scroll" && (window.scrollY || 0) < 30) return;
      if (Date.now() - T0 < 600) return;
      done = true; evs.forEach(function (n) { window.removeEventListener(n, human, true); });
      hit("pv");
    }
    evs.forEach(function (n) { window.addEventListener(n, human, { capture: true, passive: true }); });
  })();
  window.addEventListener("appinstalled", function () { hit("app"); });

  /* ---------- меню ---------- */
  var burger = $(".burger"), nav = $("#nav");
  function setNav(o) {
    if (!burger || !nav) return;
    nav.classList.toggle("open", o); burger.setAttribute("aria-expanded", o ? "true" : "false");
    burger.setAttribute("aria-label", o ? "Закрыть меню" : "Открыть меню"); document.body.classList.toggle("lock", o);
  }
  if (burger) burger.addEventListener("click", function () { setNav(!nav.classList.contains("open")); });
  if (nav) nav.addEventListener("click", function (e) { if (e.target.closest("a")) setNav(false); });
  window.addEventListener("resize", function () { if (window.innerWidth > 1023) setNav(false); });

  /* ---------- назад / наверх ---------- */
  var fab = $(".fab");
  var ftr = $(".ftr");
  function onScroll() {
    if (fab) fab.classList.toggle("on", window.pageYOffset > 500);
    // у самого низа страницы плавающие кнопки становятся полупрозрачными, чтобы не закрывать подвал
    var end = ftr ? ftr.getBoundingClientRect().top < window.innerHeight - 40 : false;
    document.body.classList.toggle("at-end", end);
  }
  window.addEventListener("scroll", onScroll, { passive: true }); onScroll();
  $$("[data-top]").forEach(function (b) { b.addEventListener("click", function () { window.scrollTo({ top: 0, behavior: "smooth" }); }); });
  $$("[data-back]").forEach(function (b) {
    b.addEventListener("click", function () {
      var ref = document.referrer, same = ref && ref.indexOf(location.host) > -1;
      if (same && history.length > 1) history.back(); else location.href = "/";
    });
  });

  /* ---------- просмотр фото ---------- */
  var lb = $("#lb"), lbItems = [], lbI = 0;
  function lbShow(i) {
    lbI = (i + lbItems.length) % lbItems.length; var a = lbItems[lbI];
    $("img", lb).src = a.getAttribute("href"); $("img", lb).alt = a.getAttribute("data-cap") || "";
    $("figcaption", lb).textContent = a.getAttribute("data-cap") || "";
    var many = lbItems.length > 1; $(".lb-p", lb).hidden = !many; $(".lb-n", lb).hidden = !many;
  }
  function lbClose() { lb.hidden = true; document.body.classList.remove("lock"); }
  if (lb) {
    document.addEventListener("click", function (e) {
      var a = e.target.closest("a[data-lb]"); if (!a) return;
      e.preventDefault(); lbItems = $$('a[data-lb="' + a.getAttribute("data-lb") + '"]'); lb.hidden = false; document.body.classList.add("lock"); lbShow(lbItems.indexOf(a));
    });
    $(".lb-x", lb).addEventListener("click", lbClose);
    $(".lb-p", lb).addEventListener("click", function () { lbShow(lbI - 1); });
    $(".lb-n", lb).addEventListener("click", function () { lbShow(lbI + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb) lbClose(); });
    var tx = null;
    lb.addEventListener("touchstart", function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener("touchend", function (e) { if (tx === null) return; var d = e.changedTouches[0].clientX - tx; if (Math.abs(d) > 50) lbShow(lbI + (d < 0 ? 1 : -1)); tx = null; });
    document.addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "ArrowRight") lbShow(lbI + 1); else if (e.key === "ArrowLeft") lbShow(lbI - 1); else if (e.key === "Escape") lbClose();
    });
  }

  /* ---------- заявка → WhatsApp ---------- */
  $$("form[data-lead]").forEach(function (f) {
    f.addEventListener("submit", function (e) {
      e.preventDefault();
      var ph = (f.elements.phone.value || "").replace(/[^\d+]/g, ""), err = $(".f-err", f);
      if (ph.replace(/\D/g, "").length < 10) { err.hidden = false; f.elements.phone.focus(); return; }
      err.hidden = true;
      var t = "Здравствуйте! Заявка с сайта.\nГород: " + f.elements.city.value + "\nКран: " + f.elements.ton.value +
        (f.elements.msg.value.trim() ? "\nЗадача: " + f.elements.msg.value.trim() : "") +
        (f.elements.name.value.trim() ? "\nИмя: " + f.elements.name.value.trim() : "") + "\nТелефон: " + ph;
      conv("wa");
      window.open(waUrl(t), "_blank", "noopener");
    });
  });

  /* ---------- чат: ИИ через /api/chat, без ключа — встроенный автоответчик ---------- */
  var chat = $("#chat"), list = chat && $(".chat-l", chat), qbox = chat && $(".chat-q", chat), opener = $(".chat-o");
  var hist = [], started = false, busy = false;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function add(text, who, html) {
    var d = document.createElement("div"); d.className = "msg " + (who === "u" ? "msg-u" : "msg-b");
    if (html) d.innerHTML = html; else d.textContent = text;
    list.appendChild(d); list.scrollTop = list.scrollHeight; return d;
  }
  function quick(items) {
    qbox.innerHTML = "";
    items.forEach(function (q) { var b = document.createElement("button"); b.type = "button"; b.textContent = q; b.addEventListener("click", function () { ask(q); }); qbox.appendChild(b); });
  }
  function low(s) { return s.toLowerCase().replace(/ё/g, "е"); }
  // встроенный автоответчик: работает без ИИ-ключа и при сбое сети
  var INTENTS = [
    [/цен|стоим|сколько стоит|прайс|почем|по чем|тариф|сколько будет/, "Стоимость зависит от класса крана, времени работы, массы груза, вылета и высоты, удалённости объекта и условий площадки. Напишите задачу и город — менеджер назовёт точную цену."],
    [/налич|безнал|оплат|перевод|счет|счёт|kaspi|каспи/, "Оплата наличными или безналичным расчётом. Порядок оплаты уточнит менеджер при заявке."],
    [/юр\.|юрлиц|юридич|компан|тоо|(^|\s)ип(\s|$)|организац|физлиц|физическ|частн|для себя/, "Работаем и с юридическими, и с физическими лицами — от разовой разгрузки у частного дома до работ на промышленных объектах."],
    [/договор|документ|акт|ндс|счет-фактур|эсф/, "По документам и закрывающим бумагам подскажет менеджер при заявке — напишите, что нужно вашей бухгалтерии."],
    [/выбр|какой кран|подобр|грузовысот|вылет|хватит|потянет|поднимет/, "Кран выбирают по грузовысотной таблице, а не по цифре в названии. Нужны: масса груза со стропами, расстояние от стоянки крана до точки установки и высота подъёма. Напишите эти данные — подберём класс с запасом."],
    [/площадк|грунт|выносн|подъезд|стоянк|подготов/, "Нужны ровная площадка под кран и выносные опоры, плотный грунт без свежей засыпки, свободный подъезд, без колодцев и траншей под опорами. Если рядом ЛЭП — сообщите заранее.", "/stati/podgotovka-ploshchadki/"],
    [/ппр|проект производств|наряд|допуск/, "Для сложных подъёмов, работ рядом с ЛЭП и на действующих предприятиях обычно нужен ППР. Подскажем, требуется ли он для вашей задачи."],
    [/лэп|провод|электролин/, "Работа вблизи ЛЭП выполняется только с соблюдением охранной зоны и по наряду-допуску. Сообщите о линии заранее — учтём при подборе стоянки крана."],
    [/город|регион|выезд|казахстан|межгород|другой город|перебаз|доставк/, "Работаем по всему Казахстану. Выезд в другой город включает перебазировку крана — сроки и стоимость называем при заявке."],
    [/sany|xcmg|zoomlion|сани|зумлион|марк|бренд|производ|модел/, "В парке техника SANY, XCMG и Zoomlion. Конкретную модель, длину стрелы и грузовысотную таблицу уточнит менеджер под вашу задачу."],
    [/стрел|высот|метр/, "Длину стрелы и высоту подъёма конкретного крана уточнит менеджер. Напишите, на какую высоту и на каком расстоянии от крана нужно поднять груз."],
    [/смен|(^|\s)(час|часа|часов)(\s|$)|почасов|сутк|долгосроч|недел|месяц|время работ|минимал/, "Время работы согласуем под задачу: разовый подъём, смена или весь этап работ. Минимальное время и порядок оплаты уточнит менеджер."],
    [/срочн|сегодня|завтра|когда приед|как быстро|выходн|ночь|ночью/, "Сроки подачи крана зависят от его занятости и удалённости объекта. Напишите дату, адрес и задачу — менеджер скажет, когда кран сможет приехать."],
    [/оператор|машинист|крановщик|стропал/, "По составу экипажа и стропальщикам подскажет менеджер при заявке."],
    [/металлоконстр|ферм|колонн|каркас|балк/, "Монтаж металлоконструкций — краны 50–100 тонн в зависимости от массы элементов и вылета.", "/uslugi/montazh-metallokonstrukciy/"],
    [/жби|плит|блок|фбс|ригел/, "Монтаж ЖБИ — обычно краны 50–80 тонн. Сообщите массу самой тяжёлой плиты и вылет.", "/uslugi/montazh-zhbi/"],
    [/разгруз|погруз|трал|длинномер|фур/, "Погрузка и разгрузка тяжёлых грузов, тралов и длинномеров — краны 50–100 тонн.", "/uslugi/razgruzka-tralov-i-dlinnomerov/"],
    [/контейнер/, "Погрузка и установка контейнеров 20 и 40 футов — краны 50 и 70 тонн.", "/uslugi/pogruzka-konteynerov/"],
    [/модул|бытовк|вагон/, "Разгрузка и установка блок-модулей и бытовок, в том числе в несколько ярусов.", "/uslugi/montazh-modulnyh-zdaniy/"],
    [/резервуар|емкост|ёмкост|цистерн|(^|\s)бак/, "Монтаж резервуаров и ёмкостей — краны 70–400 тонн, длинные ёмкости можно поднимать двумя кранами.", "/uslugi/montazh-rezervuarov/"],
    [/трансформатор|подстанц|ктп/, "Монтаж трансформаторов и энергооборудования — краны 50–100 тонн.", "/uslugi/montazh-transformatorov/"],
    [/кондиционер|чиллер|вентиляц|крыш|кровл/, "Подъём оборудования на крышу — рассчитаем вылет до точки установки.", "/uslugi/montazh-ventilyacii-i-kondicionerov/"],
    [/ветр|вэу|ветряк/, "Для подъёмов при монтаже ВЭУ есть кран 400 тонн, возможность конкретного подъёма проверяем по массе и высоте.", "/uslugi/vetroenergetika/"],
    [/(^|\s)мост|путепровод|эстакад/, "Мостовые конструкции — краны 80, 100 и 400 тонн.", "/uslugi/montazh-mostovyh-konstrukciy/"],
    [/нефт|газов|газопр|нпз|месторожд/, "Работаем на нефтегазовых объектах — краны 70–400 тонн.", "/uslugi/neftegazovye-obekty/"],
    [/ангар|склад/, "Монтаж ангаров и складов — краны 50–80 тонн.", "/uslugi/montazh-angarov-i-skladov/"],
    [/демонтаж|разобрать|снять/, "Демонтаж металлоконструкций, ЖБИ и оборудования с погрузкой на транспорт.", "/uslugi/demontazh/"],
    [/опор|столб|мачт|башн/, "Установка опор, мачт и башен — краны 50–100 тонн.", "/uslugi/montazh-opor-lep/"],
    [/(^|\s)бот|робот|ты кто|живой|человек/, "Я онлайн-консультант сайта. Живой менеджер ответит по телефону или в WhatsApp — кнопка ниже."],
    [/спасиб|рахмет|благодар/, "Пожалуйста! Если удобно, оставьте номер или напишите в WhatsApp — менеджер свяжется."],
    [/привет|здравств|салем|сәлем|добрый|ассалам/, "Здравствуйте! Подскажу по автокранам 50–400 тонн. Что нужно поднять и в каком городе?"]
  ];
  function local(q) {
    var s = low(q);
    if (s.replace(/\D/g, "").length >= 10) return { t: "Спасибо! Чтобы заявка точно дошла, отправьте номер менеджеру в WhatsApp кнопкой ниже." };
    var fl = KB.fleet || [];
    for (var i = 0; i < fl.length; i++) {
      if (new RegExp("(^|\\D)" + fl[i][0] + "(\\s*т|\\s*тонн|\\D|$)").test(s)) return { t: "Автокран " + fl[i][0] + " тонн есть в парке (" + fl[i][1] + "). Напишите массу груза, высоту и адрес — проверим, подходит ли этот класс, и назовём стоимость.", u: fl[i][2] };
    }
    var cs = KB.cities || [];
    for (var j = 0; j < cs.length; j++) {
      var n = low(cs[j][1]).slice(0, Math.max(4, cs[j][1].length - 2));
      if (s.indexOf(n) > -1) return { t: "Да, работаем " + cs[j][2] + ". Сроки подачи крана согласуем при заявке. Что нужно поднять?", u: cs[j][3] };
    }
    for (var k = 0; k < INTENTS.length; k++) if (INTENTS[k][0].test(s)) return { t: INTENTS[k][1], u: INTENTS[k][2] };
    var m = s.match(/(\d+[.,]?\d*)\s*(т|тонн)/);
    if (m) { var w = parseFloat(m[1].replace(",", ".")); var c = fl.filter(function (f) { return f[0] >= w * 2; })[0] || fl[fl.length - 1];
      return { t: "Для груза около " + w + " т кран подбирают с запасом по вылету — ориентир от " + c[0] + " тонн, точно скажет менеджер по грузовысотной таблице. Напишите вылет и высоту.", u: c[2] }; }
    return { t: "Уточню у менеджера. Напишите, что нужно поднять, массу и город — или позвоните " + KB.phone + "." };
  }
  function reply(r) {
    var h = esc(r.t) + (r.u ? '<br><a href="' + r.u + '">Открыть страницу</a>' : "");
    add("", "b", h);
  }
  function ask(q) {
    q = String(q || "").trim(); if (!q || busy) return;
    add(q, "u"); hist.push({ role: "user", content: q });
    busy = true; var wait = add("…", "b");
    var done = function (txt) { busy = false; wait.remove(); hist.push({ role: "assistant", content: txt }); add(txt, "b"); };
    var ctrl = window.AbortController ? new AbortController() : null; var to = setTimeout(function () { if (ctrl) ctrl.abort(); }, 15000);
    fetch("/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ messages: hist.slice(-12), page: location.pathname }), signal: ctrl ? ctrl.signal : undefined })
      .then(function (r) { clearTimeout(to); if (!r.ok) throw 0; return r.json(); })
      .then(function (d) { if (!d || !d.text) throw 0; done(d.text); })
      .catch(function () { busy = false; wait.remove(); var r = local(q); hist.push({ role: "assistant", content: r.t }); reply(r); if (qbox) qbox.innerHTML = ""; });
  }
  function openChat() {
    chat.hidden = false; if (opener) opener.hidden = true; hit("chat");
    if (!started) { started = true; add("Здравствуйте! Я ИИ-консультант. Помогу подобрать автокран 50–400 тонн, подскажу по оплате, площадке и документам. Что нужно поднять и в каком городе?", "b"); quick(["Сколько стоит?", "Какой кран выбрать?", "Оплата и юрлица", "Работаете в моём городе?", "Подготовка площадки", "Кран 400 тонн"]); }
    setTimeout(function () { var i = $("input", chat); if (i && window.innerWidth > 767) i.focus(); }, 50);
  }
  if (chat) {
    $$("[data-chat]").forEach(function (b) { b.addEventListener("click", openChat); });
    $("[data-chat-x]", chat).addEventListener("click", function () { chat.hidden = true; if (opener) opener.hidden = false; });
    $(".chat-f", chat).addEventListener("submit", function (e) { e.preventDefault(); var i = this.elements.q; ask(i.value); i.value = ""; });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key !== "Escape") return;
    if (chat && !chat.hidden) { chat.hidden = true; if (opener) opener.hidden = false; }
    setNav(false);
  });
})();

/* Аренда крана: приложение на телефон (установка, офлайн, тоннаж и геолокация в WhatsApp) */
(function () {
  "use strict";
  var $ = function (s) { return document.querySelector(s); };
  var CFG = window.CFG || {}, root = document.documentElement;
  var standalone = (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true;
  if (standalone && location.pathname.indexOf("/prilozhenie/") === 0) {
    root.classList.add("is-app");
  }
  if ("serviceWorker" in navigator && (location.protocol === "https:" || location.hostname === "localhost")) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("/sw.js").catch(function () {}); });
  }

  /* установка */
  var btn = $("#instBtn"), ok = $("#instOk"), deferred = null;
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); deferred = e; if (btn) btn.hidden = false; });
  if (btn) btn.addEventListener("click", function () {
    if (!deferred) return;
    deferred.prompt(); deferred.userChoice.then(function () { deferred = null; btn.hidden = true; });
  });
  window.addEventListener("appinstalled", function () {
    if (btn) btn.hidden = true; if (ok) ok.hidden = false;
    if (typeof window.gtag === "function") try { window.gtag("event", "app_installed"); } catch (e) {}
  });

  /* тоннаж → текст заявки */
  var ton = "", waA = $("#appWa"), st = $("#appSt"), geo = $("#appGeo");
  function msg() { return "Здравствуйте! Нужен автокран" + (ton ? " " + ton + " тонн" : "") + "."; }
  function waUrl(t) { return "https://wa.me/" + (CFG.wan || "") + "?text=" + encodeURIComponent(t); }
  function sync() { if (waA) { waA.href = waUrl(msg()); waA.setAttribute("data-wa", msg()); } }
  Array.prototype.forEach.call(document.querySelectorAll(".ton-b"), function (b, i, all) {
    b.addEventListener("click", function () {
      var on = b.getAttribute("aria-pressed") !== "true";
      all.forEach(function (x) { x.setAttribute("aria-pressed", "false"); });
      b.setAttribute("aria-pressed", on ? "true" : "false");
      ton = on ? b.getAttribute("data-ton") : ""; sync();
    });
  });
  sync();

  /* геолокация объекта → WhatsApp */
  function say(t) { if (st) st.textContent = t; }
  function sendGeo() {
    if (!geo) return;
    if (!navigator.geolocation) { say("Телефон не отдаёт геолокацию. Позвоните или напишите адрес объекта в WhatsApp."); return; }
    say("Определяем точку объекта…"); geo.disabled = true;
    navigator.geolocation.getCurrentPosition(function (p) {
      geo.disabled = false;
      var q = p.coords.latitude.toFixed(6) + "," + p.coords.longitude.toFixed(6);
      say("Готово. Открываем WhatsApp, останется нажать «Отправить».");
      if (typeof window.gtag === "function" && CFG.ga) try { window.gtag("event", "whatsapp_click", { page_path: location.pathname, transport_type: "beacon" }); } catch (e) {}
      location.href = waUrl(msg() + " Объект здесь: https://maps.google.com/?q=" + q);
    }, function (err) {
      geo.disabled = false;
      say(err && err.code === 1
        ? "Доступ к геолокации запрещён. Разрешите его в настройках браузера или напишите адрес в WhatsApp."
        : "Не удалось определить место. Включите геолокацию на телефоне и попробуйте ещё раз.");
    }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 60000 });
  }
  if (geo) geo.addEventListener("click", sendGeo);

  /* ярлыки значка */
  var act = new URLSearchParams(location.search).get("do");
  if (act === "call") location.href = "tel:+" + (CFG.wan || "");
  if (act === "geo") sendGeo();
})();
