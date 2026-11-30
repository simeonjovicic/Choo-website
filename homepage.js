(() => {
  const LANGS = ["en", "de", "zh"];
  const LABELS = { en: "EN", de: "DE", zh: "中文" };
  const HTML_LANG = { en: "en", de: "de", zh: "zh-Hans" };
  const STRINGS = {
    en: {
      "meta.title": "Choo Foodstore | Asian Supermarket Vienna",
      "meta.description": "Choo Foodstore is a curated Asian supermarket at Linke Wienzeile 54 in Vienna.",
      "top.address": "Address: Linke Wienzeile 54, 1060 Vienna",
      "top.phone": "Phone: 01 9605678",
      "nav.home": "Home",
      "nav.selection": "Selection",
      "nav.new": "New",
      "nav.recipes": "Recipes",
      "nav.events": "Calendar",
      "nav.visit": "Find us",
      "hero.eyebrow": "Asian supermarket · Vienna 1060",
      "hero.title": "Snacks, Sauces and Staples.",
      "hero.text": "Asian supermarket on Linke Wienzeile, next to the Naschmarkt in Vienna 1060. Pantry staples, instant noodles, snacks, sauces and fresh goods from across Asia.",
      "hero.cta": "Visit ↗",
      "hero.address": "Linke Wienzeile 54 · 1060 Vienna",
      "categories.tablist": "Store categories",
      "categories.open": "Open {category}",
      "categories.close": "Close category",
      "categories.modalIntro": "Usually on these shelves",
      "categories.itemCount": "{count} groups",
      "categories.brandsLabel": "Brands you'll find",
      "categories.featuredAria": "Popular picks",
      "categories.brandPreview": "{brands} +{count} more",
      "categories.editorialEyebrow": "01 - Browse the store",
      "categories.editorialTitle": "Asia, by aisle.",
      "categories.editorialText": "11 core aisles, clearly sorted. Tap a tile for what's inside.",
      "categories.editorialFeatured": "Cross-shelf picks",
      "categories.carouselPrev": "Previous categories",
      "categories.carouselNext": "Next categories",
      "story.eyebrow": "Our market",
      "story.sectionEyebrow": "02 - Our market",
      "story.title": "Asia, carefully sorted.",
      "story.p1": "More than 3,000 products from China, Japan, Korea, Vietnam and Southeast Asia, from soy sauce to rice cookers. Clear, clean and easy to shop.",
      "story.p2": "We curate the selection ourselves and are happy to help, whether you need the right soy sauce, a specific paste or a gift.",
      "story.cta": "Learn more",
      "aisle.eyebrow": "02 - Inside the shop",
      "aisle.title": "Tap a shelf.<br /><em>It's stocked.</em>",
      "aisle.text": "Three aisles, low ceiling, paper lanterns. We carry around 1,200 lines - pantry deep on sauces, noodles and rice, with a steady rotation of regional snacks. Tap the illustration to find a section.",
      "aisle.unmute": "Unmute video",
      "aisle.mute": "Mute video",
      "recipes.eyebrow": "03 - From the kitchen",
      "recipes.title": "Recipes from our shelves.",
      "recipes.text": "Dishes you can finish on a weekday - most of the pantry is on our shelves.",
      "recipes.filters": "Recipe filters",
      "filter.all": "all",
      "filter.vegetarian": "vegetarian",
      "filter.spicy": "spicy",
      "filter.quick": "quick",
      "events.eyebrow": "04 - Chinese calendar",
      "events.title": "Chinese festivals and holidays in {year}.",
      "events.prevYear": "Show {year}",
      "events.nextYear": "Show {year}",
      "events.text": "See the next dates first, then browse month by month.",
      "fresh.eyebrow": "Fresh in store",
      "fresh.title": "Fresh this week.",
      "fresh.text": "Baked daily and delivered on a fixed rhythm — plan your visit.",
      "fresh.buns.title": "Steamed buns",
      "fresh.buns.text": "Fresh every morning, straight from the steamer.",
      "fresh.buns.stamp": "Daily",
      "fresh.mochi.title": "Mochi, toast & pastries",
      "fresh.mochi.text": "Baked fresh twice a week — Mondays and Thursdays.",
      "fresh.mochi.stamp": "Mon · Thu",
      "fresh.veg.title": "Fresh vegetables",
      "fresh.veg.text": "Delivered straight to the store on Mondays and Thursdays.",
      "fresh.veg.stamp": "Mon · Thu",
      "student.eyebrow": "Exclusive for students",
      "student.title": "Student discount",
      "student.stamp": "Off",
      "student.sub": "Valid in-store only — show your student ID at checkout to save",
      "student.step1.title": "Show student ID",
      "student.step1.text": "At checkout in store",
      "student.step2.title": "Get 5% discount",
      "student.step2.text": "Applied at checkout",
      "student.step3.title": "Shop & benefit",
      "student.step3.text": "Save on your purchase",
      "visit.eyebrow": "05 - Find us",
      "visit.title": "Linke Wienzeile 54<br /><em>1060 Vienna.</em>",
      "visit.contact": "<strong>Address:</strong> Linke Wienzeile 54, 1060 Vienna<br /><strong>Phone:</strong> <a href=\"tel:019605678\">01 9605678</a>",
      "delivery.fab": "Order delivery",
      "delivery.fabToggle": "Order delivery via Wolt or foodora",
      "delivery.wolt": "Order on Wolt",
      "delivery.foodora": "Order on foodora",
      "hours.weekdays": "Mon - Fri",
      "hours.saturday": "Saturday",
      "hours.sunday": "Sunday",
      "hours.closed": "closed",
      "payments.title": "Accepted payments",
      "payments.note": "Card, mobile wallet and selected voucher payments accepted in store.",
      "footer.links": "Links",
      "footer.visit": "Visit",
      "footer.hours1": "Mon-Fri 09-19:00",
      "footer.hours2": "Sat 09-18:00",
      "footer.phone": "Phone: <a href=\"tel:019605678\">01 9605678</a>",
      "footer.text": "Asian supermarket in Vienna's sixth district. Carefully sorted, friendly advice.",
      "footer.copy": "© 2026 Choo Foodstore · Linke Wienzeile 54, 1060 Vienna",
      "advent.eyebrow": "Advent calendar 2026",
      "advent.title": "24 doors to Christmas.",
      "advent.text": "From 1 December open one red envelope a day — each offer is valid in store on its day only.",
      "advent.steps": "How to redeem the offer",
      "advent.step1": "Follow Choo",
      "advent.step1Sub": "on Instagram",
      "advent.step2": "Share the story",
      "advent.step2Sub": "Repost the daily post & tag Choo",
      "advent.step3": "Show it at checkout",
      "advent.step3Sub": "Redeem the offer right away",
      "advent.rules": "Valid only on the day of the post · each offer once per person · while stocks last · closed on Sundays",
      "advent.bag": "Every shopping day · Free Choo bag with a €10 purchase",
      "advent.countdownDays": "{days} days until the first door",
      "advent.countdownTomorrow": "The first door opens tomorrow!",
      "advent.countdownToday": "Today: door {day}",
      "advent.countdownRest": "Closed today — the next door opens tomorrow.",
      "advent.countdownDone": "Thanks for joining — happy holidays!",
      "advent.week": "Week {n}",
      "advent.week1": "Snacks & sweets",
      "advent.week2": "K-food & Asian basics",
      "advent.week3": "Drinks & nibbles",
      "advent.week4": "Holiday kitchen",
      "advent.decorStart": "December",
      "advent.decorEnd": "Happy holidays",
      "advent.today": "Today",
      "advent.double": "Double treat",
      "advent.restDay": "Rest day",
      "advent.ariaLocked": "Door {day}, opens on {date}",
      "advent.ariaToday": "Door {day}, open now",
      "advent.ariaOpened": "Door {day}, opened",
      "advent.ariaPast": "Door {day}, look back",
      "advent.ariaRest": "{date}, closed on Sundays",
      "advent.locked": "Patience! Door {day} opens on {date}.",
      "advent.lockedDays": "Only {days} days to go.",
      "advent.lockedTomorrow": "Just one more night.",
      "advent.restToast": "Sundays are our rest day — the shop is closed.",
      "advent.revealTitle": "Door {day}",
      "advent.placeholder": "Today's offer will be revealed here.",
      "advent.placeholderSub": "Products are coming soon.",
      "advent.validToday": "Valid in store today only — {date}.",
      "advent.validOn": "Valid in store on {date} only.",
      "advent.expired": "This offer has expired.",
      "advent.instagram": "Choo on Instagram ↗",
      "advent.back": "Back to the calendar",
      "advent.close": "Close",
      "advent.walkerHello": "Merry Christmas!",
      "footer.imprint": "Imprint",
      "footer.privacy": "Privacy",
      "lang.aria": "Switch language",
      "menu.open": "Open menu",
      "menu.close": "Close menu",
      "status.openUntil": "Open now · until {time}",
      "status.closedBefore": "Closed now · opens at 09:00",
      "status.closedMonday": "Closed today · Monday from 09:00",
      "status.closedTomorrow": "Closed now · tomorrow from 09:00",
      "status.openNow": "Open now",
      "status.closedNow": "Closed now",
      "recipe.label": "Recipe",
      "recipe.inStore": "{current}/{total} in store",
      "recipe.back": "Back to recipes",
      "recipe.navigation": "Recipe navigation",
      "recipe.previous": "Previous recipe",
      "recipe.next": "Next recipe",
      "recipe.serves": "serves",
      "recipe.atChoo": "at Choo",
      "recipe.eyebrow": "Recipe - Choo pantry",
      "recipe.time": "Time",
      "recipe.servesLabel": "Serves",
      "recipe.tags": "Tags",
      "recipe.ingredients": "Ingredients",
      "recipe.method": "Method",
      "recipe.summary": "Recipe summary",
      "recipe.showIngredients": "Show ingredients",
      "recipe.hideIngredients": "Hide ingredients",
      "recipe.moreIngredients": "{count} more ingredients",
      "recipe.nutrition": "Nutrition",
      "recipe.per100g": "per 100g",
      "recipe.perServing": "per serving",
      "nutrition.energy": "Energy",
      "nutrition.protein": "Protein",
      "nutrition.carbs": "Carbs",
      "nutrition.fat": "Fat",
      "timer.start": "Start",
      "timer.pause": "Pause",
      "timer.keepAwake": "Keep screen on",
      "timer.off": "Off",
      "timer.on": "On",
      "timer.paused": "Paused",
      "timer.blocked": "Blocked",
      "timer.unsupported": "Not supported",
      "event.one": "entry",
      "event.many": "entries",
      "event.today": "Today",
      "event.tomorrow": "Tomorrow",
      "event.inDays": "In {days} days",
      "event.yesterday": "Yesterday",
      "event.daysAgo": "{days} days ago",
      "event.meaning": "What it means",
      "event.shelf": "At Choo",
      "event.noMonth": "No Chinese calendar entries for {month}.",
      "event.noUpcoming": "No upcoming Chinese calendar entries."
    },
    de: {
      "meta.title": "Choo Foodstore | Asia-Supermarkt Wien",
      "meta.description": "Choo Foodstore ist ein kuratierter Asia-Supermarkt an der Linken Wienzeile 54 in Wien.",
      "top.address": "Adresse: Linke Wienzeile 54, 1060 Wien",
      "top.phone": "Telefon: 01 9605678",
      "nav.home": "Home",
      "nav.selection": "Sortiment",
      "nav.new": "Neu",
      "nav.recipes": "Rezepte",
      "nav.events": "Kalender",
      "nav.visit": "Finde uns",
      "hero.eyebrow": "Asia-Supermarkt · Wien 1060",
      "hero.title": "Snacks, Saucen und Basics.",
      "hero.text": "Asia-Supermarkt an der Linken Wienzeile, direkt am Naschmarkt in Wien 1060. Vorrat, Instantnudeln, Snacks, Saucen und Frischware aus ganz Asien.",
      "hero.cta": "Besuchen ↗",
      "hero.address": "Linke Wienzeile 54 · 1060 Wien",
      "categories.tablist": "Sortimentskategorien",
      "categories.open": "{category} öffnen",
      "categories.close": "Kategorie schließen",
      "categories.modalIntro": "Meistens in diesem Regal",
      "categories.itemCount": "{count} Produktgruppen",
      "categories.brandsLabel": "Marken bei uns",
      "categories.featuredAria": "Beliebte Auswahl",
      "categories.brandPreview": "{brands} +{count} weitere",
      "categories.editorialEyebrow": "01 - Im Markt stöbern",
      "categories.editorialTitle": "Asien, regalweise.",
      "categories.editorialText": "11 Kernbereiche, klar sortiert. Tippe auf eine Kachel für den Inhalt.",
      "categories.editorialFeatured": "Quer durchs Sortiment",
      "categories.carouselPrev": "Vorherige Kategorien",
      "categories.carouselNext": "Nächste Kategorien",
      "story.eyebrow": "Unser Markt",
      "story.sectionEyebrow": "02 - Unser Markt",
      "story.title": "Asien, sorgfältig sortiert.",
      "story.p1": "Über 3.000 Produkte aus China, Japan, Korea, Vietnam und ganz Südostasien, von der Sojasauce bis zum Reiskocher. Übersichtlich, sauber, gut beraten.",
      "story.p2": "Wir kuratieren das Sortiment selbst und beraten dich gerne, egal ob es um die richtige Sojasauce, eine bestimmte Paste oder ein Geschenk geht.",
      "story.cta": "Mehr erfahren",
      "aisle.eyebrow": "02 - Im Markt",
      "aisle.title": "Tippe ein Regal an.<br /><em>Es ist voll.</em>",
      "aisle.text": "Drei Gänge, niedrige Decke, Papierlaternen. Wir führen rund 1.200 Artikel - tief sortiert bei Saucen, Nudeln und Reis, mit wechselnden regionalen Snacks. Tippe auf die Illustration, um einen Bereich zu entdecken.",
      "aisle.unmute": "Ton einschalten",
      "aisle.mute": "Stummschalten",
      "recipes.eyebrow": "03 - Aus der Küche",
      "recipes.title": "Rezepte aus unseren Regalen.",
      "recipes.text": "Gerichte, die du auch unter der Woche kochen kannst - fast alles dafür steht bei uns im Regal.",
      "recipes.filters": "Rezeptfilter",
      "filter.all": "alle",
      "filter.vegetarian": "vegetarisch",
      "filter.spicy": "scharf",
      "filter.quick": "schnell",
      "events.eyebrow": "04 - Chinesischer Kalender",
      "events.title": "Chinesische Feste und Feiertage {year}.",
      "events.prevYear": "{year} anzeigen",
      "events.nextYear": "{year} anzeigen",
      "events.text": "Zuerst siehst du die nächsten Termine; danach kannst du dich Monat für Monat durchklicken.",
      "fresh.eyebrow": "Frisch im Markt",
      "fresh.title": "Diese Woche frisch.",
      "fresh.text": "Täglich frisch gebacken und nach festem Rhythmus geliefert — plane deinen Besuch.",
      "fresh.buns.title": "Dampfgegarte Buns",
      "fresh.buns.text": "Jeden Morgen frisch aus dem Dampfgarer.",
      "fresh.buns.stamp": "Täglich",
      "fresh.mochi.title": "Mochi, Toast & Gebäck",
      "fresh.mochi.text": "Zweimal pro Woche frisch — montags und donnerstags.",
      "fresh.mochi.stamp": "Mo · Do",
      "fresh.veg.title": "Frisches Gemüse",
      "fresh.veg.text": "Wird montags und donnerstags direkt in den Markt geliefert.",
      "fresh.veg.stamp": "Mo · Do",
      "student.eyebrow": "Exklusiv für Studierende",
      "student.title": "Studentenrabatt",
      "student.stamp": "Rabatt",
      "student.sub": "Nur vor Ort im Geschäft gültig — zeige deinen Ausweis an der Kassa",
      "student.step1.title": "Ausweis vorzeigen",
      "student.step1.text": "Direkt an der Kassa",
      "student.step2.title": "Rabatt erhalten",
      "student.step2.text": "5% sparen",
      "student.step3.title": "Einkaufen & profitieren",
      "student.step3.text": "Sofort sparen",
      "visit.eyebrow": "05 - So findest du uns",
      "visit.title": "Linke Wienzeile 54<br /><em>1060 Wien.</em>",
      "visit.contact": "<strong>Adresse:</strong> Linke Wienzeile 54, 1060 Wien<br /><strong>Telefon:</strong> <a href=\"tel:019605678\">01 9605678</a>",
      "delivery.fab": "Liefern lassen",
      "delivery.fabToggle": "Bestellen über Wolt oder foodora",
      "delivery.wolt": "Auf Wolt bestellen",
      "delivery.foodora": "Auf foodora bestellen",
      "hours.weekdays": "Mo - Fr",
      "hours.saturday": "Samstag",
      "hours.sunday": "Sonntag",
      "hours.closed": "geschlossen",
      "payments.title": "Zahlungsmethoden",
      "payments.note": "Kartenzahlung, Mobile Wallets und ausgewählte Gutscheinkarten im Store möglich.",
      "footer.links": "Links",
      "footer.visit": "Besuchen",
      "footer.hours1": "Mo-Fr 09-19:00",
      "footer.hours2": "Sa 09-18:00",
      "footer.phone": "Telefon: <a href=\"tel:019605678\">01 9605678</a>",
      "footer.text": "Asia-Supermarkt im sechsten Wiener Bezirk. Sorgfältig sortiert, freundlich beraten.",
      "footer.copy": "© 2026 Choo Foodstore · Linke Wienzeile 54, 1060 Wien",
      "advent.eyebrow": "Adventskalender 2026",
      "advent.title": "24 Türchen bis Weihnachten.",
      "advent.text": "Ab 1. Dezember jeden Tag ein rotes Kuvert öffnen – das Angebot gilt nur an seinem Tag im Markt.",
      "advent.steps": "So löst du das Angebot ein",
      "advent.step1": "Choo folgen",
      "advent.step1Sub": "auf Instagram",
      "advent.step2": "Story teilen",
      "advent.step2Sub": "Tagespost teilen & Choo markieren",
      "advent.step3": "An der Kassa zeigen",
      "advent.step3Sub": "Angebot sofort einlösen",
      "advent.rules": "Nur am Tag des Posts gültig · jedes Angebot 1× pro Person · solange der Vorrat reicht · sonntags geschlossen",
      "advent.bag": "An jedem Einkaufstag · Choo Sackerl gratis ab 10 € Einkauf",
      "advent.countdownDays": "Noch {days} Tage bis zum ersten Türchen",
      "advent.countdownTomorrow": "Morgen öffnet sich das erste Türchen!",
      "advent.countdownToday": "Heute: Türchen {day}",
      "advent.countdownRest": "Heute ist Ruhetag – morgen geht's weiter.",
      "advent.countdownDone": "Danke fürs Mitmachen – frohe Feiertage!",
      "advent.week": "Woche {n}",
      "advent.week1": "Snacks & Süßes",
      "advent.week2": "K-Food & Asia-Basics",
      "advent.week3": "Drinks & Knabbereien",
      "advent.week4": "Feiertagsküche",
      "advent.decorStart": "Dezember",
      "advent.decorEnd": "Frohe Feiertage",
      "advent.today": "Heute",
      "advent.double": "Doppelter Vorteil",
      "advent.restDay": "Ruhetag",
      "advent.ariaLocked": "Türchen {day}, öffnet am {date}",
      "advent.ariaToday": "Türchen {day}, heute geöffnet",
      "advent.ariaOpened": "Türchen {day}, geöffnet",
      "advent.ariaPast": "Türchen {day}, nochmal ansehen",
      "advent.ariaRest": "{date}, sonntags geschlossen",
      "advent.locked": "Geduld! Türchen {day} öffnet am {date}.",
      "advent.lockedDays": "Noch {days} Tage.",
      "advent.lockedTomorrow": "Nur noch einmal schlafen.",
      "advent.restToast": "Sonntag ist Ruhetag – der Markt hat geschlossen.",
      "advent.revealTitle": "Türchen {day}",
      "advent.placeholder": "Hier wird das Tagesangebot enthüllt.",
      "advent.placeholderSub": "Die Produkte folgen in Kürze.",
      "advent.validToday": "Nur heute im Markt gültig – {date}.",
      "advent.validOn": "Nur am {date} im Markt gültig.",
      "advent.expired": "Dieses Angebot ist abgelaufen.",
      "advent.instagram": "Choo auf Instagram ↗",
      "advent.back": "Zurück zum Kalender",
      "advent.close": "Schließen",
      "advent.walkerHello": "Frohe Weihnachten!",
      "footer.imprint": "Impressum",
      "footer.privacy": "Datenschutz",
      "lang.aria": "Sprache wechseln",
      "menu.open": "Menü öffnen",
      "menu.close": "Menü schließen",
      "status.openUntil": "Jetzt geöffnet · bis {time}",
      "status.closedBefore": "Noch geschlossen · ab 09:00",
      "status.closedMonday": "Heute geschlossen · Montag ab 09:00",
      "status.closedTomorrow": "Heute geschlossen · morgen ab 09:00",
      "status.openNow": "Geöffnet",
      "status.closedNow": "Geschlossen",
      "recipe.label": "Rezept",
      "recipe.inStore": "{current}/{total} im Markt",
      "recipe.back": "Zurück zu den Rezepten",
      "recipe.navigation": "Rezeptnavigation",
      "recipe.previous": "Voriges Rezept",
      "recipe.next": "Nächstes Rezept",
      "recipe.serves": "für",
      "recipe.atChoo": "bei Choo",
      "recipe.eyebrow": "Rezept - Choo Pantry",
      "recipe.time": "Zeit",
      "recipe.servesLabel": "Portionen",
      "recipe.tags": "Tags",
      "recipe.ingredients": "Zutaten",
      "recipe.method": "Zubereitung",
      "recipe.summary": "Rezeptübersicht",
      "recipe.showIngredients": "Zutaten anzeigen",
      "recipe.hideIngredients": "Zutaten ausblenden",
      "recipe.moreIngredients": "{count} weitere Zutaten",
      "recipe.nutrition": "Nährwerte",
      "recipe.per100g": "pro 100g",
      "recipe.perServing": "pro Portion",
      "nutrition.energy": "Energie",
      "nutrition.protein": "Eiweiß",
      "nutrition.carbs": "Kohlenhydrate",
      "nutrition.fat": "Fett",
      "timer.start": "Start",
      "timer.pause": "Pause",
      "timer.keepAwake": "Bildschirm anlassen",
      "timer.off": "Aus",
      "timer.on": "An",
      "timer.paused": "Pausiert",
      "timer.blocked": "Blockiert",
      "timer.unsupported": "Nicht unterstützt",
      "event.one": "Eintrag",
      "event.many": "Einträge",
      "event.today": "Heute",
      "event.tomorrow": "Morgen",
      "event.inDays": "In {days} Tagen",
      "event.yesterday": "Gestern",
      "event.daysAgo": "Vor {days} Tagen",
      "event.meaning": "Worum es geht",
      "event.shelf": "Bei Choo",
      "event.noMonth": "Keine Einträge im chinesischen Kalender für {month}.",
      "event.noUpcoming": "Keine kommenden Einträge im chinesischen Kalender."
    },
    zh: {
      "meta.title": "Choo Foodstore | 维也纳亚洲超市",
      "meta.description": "Choo Foodstore 是位于维也纳 Linke Wienzeile 54 的精选亚洲超市。",
      "top.address": "地址：Linke Wienzeile 54, 1060 维也纳",
      "top.phone": "电话：01 9605678",
      "nav.home": "首页",
      "nav.selection": "商品",
      "nav.new": "新",
      "nav.recipes": "食谱",
      "nav.events": "日历",
      "nav.visit": "找到我们",
      "hero.eyebrow": "亚洲超市 · 维也纳 1060",
      "hero.title": "零食、酱料与日常食材。",
      "hero.text": "维也纳 1060 区 Linke Wienzeile 亚洲超市，紧邻纳什市场。来自亚洲各地的主食、方便面、零食、酱料和新鲜商品。",
      "hero.cta": "到店看看 ↗",
      "hero.address": "Linke Wienzeile 54 · 1060 维也纳",
      "categories.tablist": "商品分类",
      "categories.open": "打开{category}",
      "categories.close": "关闭分类",
      "categories.modalIntro": "这个货架常见的商品",
      "categories.itemCount": "{count} 个商品组",
      "categories.brandsLabel": "店内品牌",
      "categories.featuredAria": "热门选择",
      "categories.brandPreview": "{brands} 等 +{count}",
      "categories.editorialEyebrow": "01 - 逛逛货架",
      "categories.editorialTitle": "亚洲，按货架陈列。",
      "categories.editorialText": "11 个核心区域，清楚分类。点击图块查看内容。",
      "categories.editorialFeatured": "跨货架精选",
      "categories.carouselPrev": "上一组分类",
      "categories.carouselNext": "下一组分类",
      "story.eyebrow": "我们的市场",
      "story.sectionEyebrow": "02 - 我们的市场",
      "story.title": "亚洲风味，精心陈列。",
      "story.p1": "超过 3,000 种来自中国、日本、韩国、越南和东南亚的商品，从酱油到电饭煲，一目了然，干净好逛。",
      "story.p2": "我们亲自挑选商品，也乐意为你推荐合适的酱油、调味酱或礼物。",
      "story.cta": "了解更多",
      "aisle.eyebrow": "02 - 店内",
      "aisle.title": "点一下货架。<br /><em>货很足。</em>",
      "aisle.text": "三条过道、低矮天花和纸灯笼。我们约有 1,200 种商品，酱料、面和米类很齐全，也会持续更换地区零食。点按插图探索不同区域。",
      "aisle.unmute": "开启声音",
      "aisle.mute": "静音",
      "recipes.eyebrow": "03 - 来自厨房",
      "recipes.title": "来自货架的食谱。",
      "recipes.text": "工作日也能完成的菜，大部分食材都能在我们的货架上找到。",
      "recipes.filters": "食谱筛选",
      "filter.all": "全部",
      "filter.vegetarian": "素食",
      "filter.spicy": "辣",
      "filter.quick": "快速",
      "events.eyebrow": "04 - 中国日历",
      "events.title": "{year}年传统节日。",
      "events.prevYear": "查看{year}年",
      "events.nextYear": "查看{year}年",
      "events.text": "先显示最近的日期，也可以按月份浏览。",
      "fresh.eyebrow": "店内新鲜",
      "fresh.title": "本周新鲜。",
      "fresh.text": "每日现蒸现烤，按固定节奏配送 — 安排你的到店时间。",
      "fresh.buns.title": "鲜蒸包子",
      "fresh.buns.text": "每天清晨现蒸出炉。",
      "fresh.buns.stamp": "每天",
      "fresh.mochi.title": "麻薯、吐司与糕点",
      "fresh.mochi.text": "每周两次新鲜烘焙 — 周一与周四。",
      "fresh.mochi.stamp": "周一·周四",
      "fresh.veg.title": "新鲜蔬菜",
      "fresh.veg.text": "周一和周四直送到店。",
      "fresh.veg.stamp": "周一·周四",
      "student.eyebrow": "学生专属",
      "student.title": "学生折扣",
      "student.stamp": "优惠",
      "student.sub": "仅限到店使用 — 结账时出示您的学生证即可享受优惠",
      "student.step1.title": "出示学生证",
      "student.step1.text": "在店内收银台",
      "student.step2.title": "获得 5% 折扣",
      "student.step2.text": "结账直接减免",
      "student.step3.title": "购物并享受优惠",
      "student.step3.text": "立即节省",
      "visit.eyebrow": "05 - 找到我们",
      "visit.title": "Linke Wienzeile 54<br /><em>1060 维也纳。</em>",
      "visit.contact": "<strong>地址：</strong>Linke Wienzeile 54, 1060 维也纳<br /><strong>电话：</strong><a href=\"tel:019605678\">01 9605678</a>",
      "delivery.fab": "外送下单",
      "delivery.fabToggle": "通过 Wolt 或 foodora 下单",
      "delivery.wolt": "在 Wolt 下单",
      "delivery.foodora": "在 foodora 下单",
      "hours.weekdays": "周一至周五",
      "hours.saturday": "周六",
      "hours.sunday": "周日",
      "hours.closed": "休息",
      "payments.title": "付款方式",
      "payments.note": "店内支持银行卡、手机钱包和部分餐券卡付款。",
      "footer.links": "链接",
      "footer.visit": "到店",
      "footer.hours1": "周一至周五 09-19:00",
      "footer.hours2": "周六 09-18:00",
      "footer.phone": "电话：<a href=\"tel:019605678\">01 9605678</a>",
      "footer.text": "维也纳第六区的亚洲超市。精心陈列，友好建议。",
      "footer.copy": "© 2026 Choo Foodstore · Linke Wienzeile 54, 1060 维也纳",
      "advent.eyebrow": "2026 降临节日历",
      "advent.title": "圣诞倒数 24 天。",
      "advent.text": "12 月 1 日起每天拆一个红包——每个优惠仅限当天在店内使用。",
      "advent.steps": "如何兑换优惠",
      "advent.step1": "关注 Choo",
      "advent.step1Sub": "在 Instagram 上",
      "advent.step2": "分享快拍",
      "advent.step2Sub": "转发当日帖子并标记 Choo",
      "advent.step3": "结账时出示",
      "advent.step3Sub": "当场兑换优惠",
      "advent.rules": "仅限发帖当天有效 · 每人每个优惠限用一次 · 售完即止 · 周日休息",
      "advent.bag": "每个营业日 · 购物满 10 欧元即赠 Choo 购物袋",
      "advent.countdownDays": "距离第一扇门还有 {days} 天",
      "advent.countdownTomorrow": "明天开启第一扇门！",
      "advent.countdownToday": "今天：第 {day} 扇门",
      "advent.countdownRest": "今天休息——明天继续开门。",
      "advent.countdownDone": "感谢参与——节日快乐！",
      "advent.week": "第 {n} 周",
      "advent.week1": "零食与甜点",
      "advent.week2": "韩食与亚洲基础",
      "advent.week3": "饮品与小食",
      "advent.week4": "节日厨房",
      "advent.decorStart": "十二月",
      "advent.decorEnd": "节日快乐",
      "advent.today": "今天",
      "advent.double": "双重福利",
      "advent.restDay": "休息日",
      "advent.ariaLocked": "第 {day} 扇门，{date} 开启",
      "advent.ariaToday": "第 {day} 扇门，今天开启",
      "advent.ariaOpened": "第 {day} 扇门，已打开",
      "advent.ariaPast": "第 {day} 扇门，回顾",
      "advent.ariaRest": "{date}，周日休息",
      "advent.locked": "别急！第 {day} 扇门将于 {date} 开启。",
      "advent.lockedDays": "还有 {days} 天。",
      "advent.lockedTomorrow": "再睡一晚就到啦。",
      "advent.restToast": "周日是休息日，门店不营业。",
      "advent.revealTitle": "第 {day} 扇门",
      "advent.placeholder": "当天优惠将在这里揭晓。",
      "advent.placeholderSub": "商品即将公布。",
      "advent.validToday": "仅限今天（{date}）在店内使用。",
      "advent.validOn": "仅限 {date} 在店内使用。",
      "advent.expired": "该优惠已过期。",
      "advent.instagram": "Choo 的 Instagram ↗",
      "advent.back": "返回日历",
      "advent.close": "关闭",
      "advent.walkerHello": "圣诞快乐！",
      "footer.imprint": "法律信息",
      "footer.privacy": "隐私",
      "lang.aria": "切换语言",
      "menu.open": "打开菜单",
      "menu.close": "关闭菜单",
      "status.openUntil": "营业中 · 到 {time}",
      "status.closedBefore": "暂未营业 · 09:00 开门",
      "status.closedMonday": "今日休息 · 周一 09:00 开门",
      "status.closedTomorrow": "已打烊 · 明天 09:00 开门",
      "status.openNow": "营业中",
      "status.closedNow": "已打烊",
      "recipe.label": "食谱",
      "recipe.inStore": "店内有 {current}/{total}",
      "recipe.back": "返回食谱",
      "recipe.navigation": "食谱导航",
      "recipe.previous": "上一道食谱",
      "recipe.next": "下一道食谱",
      "recipe.serves": "份量",
      "recipe.atChoo": "在 Choo",
      "recipe.eyebrow": "食谱 - Choo 食材",
      "recipe.time": "时间",
      "recipe.servesLabel": "份量",
      "recipe.tags": "标签",
      "recipe.ingredients": "食材",
      "recipe.method": "做法",
      "recipe.summary": "食谱概要",
      "recipe.showIngredients": "显示食材",
      "recipe.hideIngredients": "隐藏食材",
      "recipe.moreIngredients": "还有 {count} 种食材",
      "recipe.nutrition": "营养",
      "recipe.per100g": "每100克",
      "recipe.perServing": "每份",
      "nutrition.energy": "能量",
      "nutrition.protein": "蛋白质",
      "nutrition.carbs": "碳水化合物",
      "nutrition.fat": "脂肪",
      "timer.start": "开始",
      "timer.pause": "暂停",
      "timer.keepAwake": "保持屏幕常亮",
      "timer.off": "关闭",
      "timer.on": "开启",
      "timer.paused": "已暂停",
      "timer.blocked": "被阻止",
      "timer.unsupported": "不支持",
      "event.one": "个节日",
      "event.many": "个节日",
      "event.today": "今天",
      "event.tomorrow": "明天",
      "event.inDays": "{days} 天后",
      "event.yesterday": "昨天",
      "event.daysAgo": "{days} 天前",
      "event.meaning": "节日意义",
      "event.shelf": "Choo 可买到",
      "event.noMonth": "{month}暂无中国日历条目。",
      "event.noUpcoming": "暂无即将到来的中国日历条目。"
    }
  };

  const interpolate = (value, params = {}) => String(value).replace(/\{(\w+)\}/g, (_match, key) => params[key] ?? "");
  const getStoredLang = () => {
    const stored = window.localStorage?.getItem("choo-language");
    return LANGS.includes(stored) ? stored : "de";
  };
  let currentLang = getStoredLang();

  function t(key, params) {
    return interpolate(STRINGS[currentLang]?.[key] ?? STRINGS.en[key] ?? key, params);
  }

  function applyLanguage(lang = currentLang) {
    currentLang = LANGS.includes(lang) ? lang : "de";
    window.localStorage?.setItem("choo-language", currentLang);
    document.documentElement.lang = HTML_LANG[currentLang];
    document.title = t("meta.title");
    document.querySelector("meta[name='description']")?.setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.dataset.i18n);
    });
    document.querySelectorAll("[data-i18n-html]").forEach((node) => {
      node.innerHTML = t(node.dataset.i18nHtml);
    });
    document.querySelectorAll("[data-i18n-aria-label]").forEach((node) => {
      node.setAttribute("aria-label", t(node.dataset.i18nAriaLabel));
    });
    document.querySelectorAll("[data-language-code]").forEach((node) => {
      node.textContent = LABELS[currentLang];
    });
    document.querySelectorAll("[data-language-toggle]").forEach((button) => {
      button.setAttribute("aria-label", t("lang.aria"));
      button.setAttribute("title", t("lang.aria"));
    });

    window.dispatchEvent(new CustomEvent("choo:languagechange", { detail: { lang: currentLang } }));
  }

  function cycleLanguage() {
    const next = LANGS[(LANGS.indexOf(currentLang) + 1) % LANGS.length];
    applyLanguage(next);
  }

  window.ChooI18n = {
    getLanguage: () => currentLang,
    t,
    applyLanguage,
    onChange(callback) {
      window.addEventListener("choo:languagechange", callback);
    }
  };

  document.addEventListener("click", (event) => {
    if (event.target.closest("[data-language-toggle]")) cycleLanguage();
  });

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => applyLanguage(currentLang), { once: true });
  } else {
    applyLanguage(currentLang);
  }
})();

(() => {
  const navToggle = document.querySelector("[data-nav-toggle]");
  const navMenu = document.querySelector("[data-nav-menu]");
  const hero = document.querySelector(".hero");
  const heroImages = Array.from(document.querySelectorAll("[data-hero-image]"));
  const statusText = document.querySelector("[data-open-status]");
  const statusDot = document.querySelector(".dot");
  const logoLoader = document.querySelector("[data-logo-loader]");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const mobileHeroQuery = window.matchMedia("(max-width: 700px)");

  const logoLoaderConfig = {
    svgUrl: "./fortnite.svg",
    strokeWidth: 2.4,
    speed: 1,
    stagger: 0.026,
    detailPathMaxLength: 260,
    repeat: false,
    repeatDelay: 0.7,
  };

  const heroSlide = {
    src: "images/HERO_BG.png",
    mobileSrc: "images/HERO_BG-Mobile.png",
    alt: "Choo Foodstore Eingang",
    mobileAlt: "Mobile Hero Ansicht des Choo Foodstore",
  };

  let ticking = false;
  let pageLoaded = false;
  let logoAnimationDone = false;
  let loaderHidden = false;

  const hotspots = [
    {
      id: "h1", x: 28, y: 32,
      copy: {
        en: { label: "Lanterns", aisle: "Seasonal - front window", note: "Stocked all year - bigger run for Lunar New Year." },
        de: { label: "Laternen", aisle: "Saison - Schaufenster", note: "Ganzjährig auf Lager - größere Auswahl zum Lunar New Year." },
        zh: { label: "灯笼", aisle: "季节区 - 橱窗", note: "全年都有，农历新年前选择更多。" }
      }
    },
    {
      id: "h2", x: 76, y: 28,
      copy: {
        en: { label: "Premium soy & sauces", aisle: "Aisle 1 - top two shelves", note: "Kikkoman, Lee Kum Kee, Pearl River, plus small-batch Taiwanese." },
        de: { label: "Premium-Soja & Saucen", aisle: "Gang 1 - obere zwei Regale", note: "Kikkoman, Lee Kum Kee, Pearl River und kleine taiwanesische Chargen." },
        zh: { label: "精选酱油与酱料", aisle: "第 1 过道 - 上方两层", note: "龟甲万、李锦记、珠江桥，还有小批量台湾酱料。" }
      }
    },
    {
      id: "h3", x: 78, y: 62,
      copy: {
        en: { label: "Curry pastes & jars", aisle: "Aisle 1 - lower shelves", note: "Thai red/green/yellow, Maesri, Mae Ploy, plus laksa." },
        de: { label: "Currypasten & Gläser", aisle: "Gang 1 - untere Regale", note: "Thai rot/grün/gelb, Maesri, Mae Ploy und Laksa." },
        zh: { label: "咖喱酱与瓶装调料", aisle: "第 1 过道 - 下方货架", note: "泰式红/绿/黄咖喱、Maesri、Mae Ploy 和叻沙。" }
      }
    },
    {
      id: "h4", x: 50, y: 68,
      copy: {
        en: { label: "Noodles & rice", aisle: "Aisle 2", note: "Hand-pulled, instant, soba, glass, jasmine, sushi, sticky." },
        de: { label: "Nudeln & Reis", aisle: "Gang 2", note: "Handgezogen, Instant, Soba, Glasnudeln, Jasmin, Sushi und Klebreis." },
        zh: { label: "面与米", aisle: "第 2 过道", note: "拉面、方便面、荞麦面、粉丝、茉莉香米、寿司米和糯米。" }
      }
    },
    {
      id: "h5", x: 17, y: 70,
      copy: {
        en: { label: "Snacks & sweets", aisle: "Aisle 3", note: "Pocky, shrimp chips, mochi, haw flakes, lychee jelly." },
        de: { label: "Snacks & Süßes", aisle: "Gang 3", note: "Pocky, Krabbenchips, Mochi, Haw Flakes und Litschi-Gelee." },
        zh: { label: "零食与甜点", aisle: "第 3 过道", note: "Pocky、虾片、麻糬、山楂片和荔枝果冻。" }
      }
    },
  ];

  function requestHideLoader() {
    if (loaderHidden || !pageLoaded || !logoAnimationDone) return;
    loaderHidden = true;

    window.setTimeout(() => {
      document.body.classList.add("is-loaded");
      window.setTimeout(() => {
        document.body.classList.remove("is-loading");
      }, 450);
    }, 350);
  }

  function markPageLoaded() {
    pageLoaded = true;
    requestHideLoader();
  }

  function markLogoAnimationDone() {
    logoAnimationDone = true;
    requestHideLoader();
  }

  function renderLogoFallback() {
    if (!logoLoader) return;

    const image = document.createElement("img");
    image.src = "fortnite.svg";
    image.alt = "";
    image.width = 1080;
    image.height = 1080;
    logoLoader.replaceChildren(image);
    logoLoader.classList.add("is-fallback");
  }

  function getPathX(path) {
    try {
      return path.getBBox().x;
    } catch (error) {
      return 0;
    }
  }

  async function setupLogoLoader() {
    if (!logoLoader) {
      markLogoAnimationDone();
      return;
    }

    if (reduceMotion || !window.gsap) {
      renderLogoFallback();
      window.setTimeout(markLogoAnimationDone, 450);
      return;
    }

    try {
      const response = await fetch(logoLoaderConfig.svgUrl);
      if (!response.ok) throw new Error(`Logo SVG failed: ${response.status}`);

      const svgMarkup = await response.text();
      logoLoader.innerHTML = svgMarkup.replace(/<\?xml[^>]*>\s*/i, "");
      const svg = logoLoader.querySelector("svg");
      if (!svg) throw new Error("Logo SVG is empty");

      if (!svg.getAttribute("viewBox")) {
        const width = Number.parseFloat(svg.getAttribute("width")) || 1080;
        const height = Number.parseFloat(svg.getAttribute("height")) || 1080;
        svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
      }

      svg.setAttribute("width", "100%");
      svg.setAttribute("height", "100%");
      svg.setAttribute("aria-hidden", "true");
      svg.setAttribute("focusable", "false");

      const paths = Array.from(svg.querySelectorAll("path"))
        .filter((path) => typeof path.getTotalLength === "function")
        .sort((a, b) => getPathX(a) - getPathX(b));

      if (!paths.length) throw new Error("Logo SVG has no animatable paths");

      const strokeWidth = Number.parseFloat(
        getComputedStyle(document.documentElement).getPropertyValue("--loader-stroke-width"),
      ) || logoLoaderConfig.strokeWidth;

      paths.forEach((path) => {
        const length = path.getTotalLength();
        const originalFill = path.getAttribute("fill") || getComputedStyle(path).fill || "#161616";
        const strokeColor = originalFill === "none" || originalFill === "transparent" ? "#161616" : originalFill;
        const isDetailPath = length < logoLoaderConfig.detailPathMaxLength;

        path.dataset.logoFill = originalFill;
        path.dataset.logoLength = String(length);
        path.dataset.logoDetail = String(isDetailPath);
        path.style.fill = "transparent";
        path.style.stroke = strokeColor;
        path.style.strokeWidth = isDetailPath ? "0" : String(strokeWidth);
        path.style.strokeOpacity = isDetailPath ? "0" : "1";
        path.style.strokeLinecap = "round";
        path.style.strokeLinejoin = "round";
        path.style.strokeDasharray = String(length);
        path.style.strokeDashoffset = String(length);
        path.style.vectorEffect = "non-scaling-stroke";
      });

      const drawPaths = paths.filter((path) => path.dataset.logoDetail !== "true");
      const detailPaths = paths.filter((path) => path.dataset.logoDetail === "true");

      const drawDuration = 1.45 * logoLoaderConfig.speed;
      const fillStart = 0.14 + drawDuration * 0.76;
      const timeline = gsap.timeline({
        repeat: logoLoaderConfig.repeat ? -1 : 0,
        repeatDelay: logoLoaderConfig.repeatDelay,
        defaults: { overwrite: "auto" },
      });

      gsap.set(logoLoader, { autoAlpha: 1, scale: 0.985, filter: "blur(2px)" });
      gsap.set(drawPaths, {
        autoAlpha: 0,
        scale: 0.985,
        transformOrigin: "50% 50%",
      });
      gsap.set(detailPaths, {
        autoAlpha: 0,
        scale: 0.995,
        transformOrigin: "50% 50%",
      });
      gsap.set(svg, { transformOrigin: "50% 50%" });

      timeline
        .to(drawPaths, {
          autoAlpha: 1,
          duration: 0.16,
          ease: "power1.out",
          stagger: logoLoaderConfig.stagger * 0.35,
        }, 0)
        .to(logoLoader, {
          filter: "blur(0px)",
          scale: 1,
          duration: 0.85 * logoLoaderConfig.speed,
          ease: "power3.out",
        }, 0)
        .to(drawPaths, {
          strokeDashoffset: 0,
          duration: drawDuration,
          ease: "power3.inOut",
          stagger: logoLoaderConfig.stagger,
        }, 0.14)
        .to(drawPaths, {
          scale: 1,
          duration: 0.92 * logoLoaderConfig.speed,
          ease: "expo.out",
          stagger: logoLoaderConfig.stagger * 0.45,
        }, 0.16)
        .to(paths, {
          fill: (_index, path) => path.dataset.logoFill || "#161616",
          duration: 0.48 * logoLoaderConfig.speed,
          ease: "sine.out",
          stagger: logoLoaderConfig.stagger * 0.55,
        }, fillStart)
        .to(drawPaths, {
          strokeOpacity: 0,
          duration: 0.34 * logoLoaderConfig.speed,
          ease: "sine.out",
          stagger: logoLoaderConfig.stagger * 0.25,
        }, fillStart + 0.05)
        .to(detailPaths, {
          autoAlpha: 1,
          scale: 1,
          duration: 0.38 * logoLoaderConfig.speed,
          ease: "power2.out",
          stagger: logoLoaderConfig.stagger * 0.4,
        }, fillStart + 0.08)
        .to(svg, {
          scale: 1.018,
          duration: 0.34 * logoLoaderConfig.speed,
          ease: "power2.out",
        }, ">-0.08")
        .to(svg, {
          scale: 1,
          duration: 0.62 * logoLoaderConfig.speed,
          ease: "power3.out",
        });

      if (logoLoaderConfig.repeat) {
        window.setTimeout(markLogoAnimationDone, timeline.duration() * 1000);
      } else {
        timeline.eventCallback("onComplete", markLogoAnimationDone);
      }
    } catch (error) {
      renderLogoFallback();
      window.setTimeout(markLogoAnimationDone, 650);
    }
  }

  function setMenu(open) {
    document.body.classList.toggle("menu-open", open);
    navToggle?.setAttribute("aria-expanded", String(open));
    navToggle?.setAttribute("aria-label", window.ChooI18n?.t(open ? "menu.close" : "menu.open") || (open ? "Close menu" : "Open menu"));
  }

  function applyHeroImage() {
    if (!heroImages.length) return;
    const useMobile = mobileHeroQuery.matches && heroSlide.mobileSrc;
    const src = useMobile ? heroSlide.mobileSrc : heroSlide.src;
    const alt = useMobile ? heroSlide.mobileAlt : heroSlide.alt;
    heroImages.forEach((image) => {
      image.src = src;
      image.alt = alt;
    });
  }

  function updateOpeningStatus() {
    if (!statusText) return;
    const tr = (key, params) => window.ChooI18n?.t(key, params) || key;

    const now = new Date();
    const day = now.getDay();
    const currentHour = now.getHours() + now.getMinutes() / 60;
    const isWeekday = day >= 1 && day <= 5;
    const isSaturday = day === 6;
    const closesAt = isWeekday ? "19:00" : isSaturday ? "18:00" : "";
    const opensToday = isWeekday || isSaturday;
    const isOpen = opensToday && currentHour >= 9 && currentHour < (isWeekday ? 19 : 18);

    if (isOpen) {
      statusText.textContent = tr("status.openUntil", { time: closesAt });
      statusDot?.classList.remove("closed");
      return;
    }

    if (opensToday && currentHour < 9) {
      statusText.textContent = tr("status.closedBefore");
    } else if (day === 6 || day === 0) {
      statusText.textContent = tr("status.closedMonday");
    } else {
      statusText.textContent = tr("status.closedTomorrow");
    }

    statusDot?.classList.add("closed");
  }

  function updateScrollEffects() {
    const scrollY = window.scrollY || window.pageYOffset;
    const heroHeight = hero?.offsetHeight || window.innerHeight;
    const progress = Math.min(Math.max(scrollY / heroHeight, 0), 1);

    document.body.classList.toggle("has-scrolled", scrollY > 12);

    if (hero && !reduceMotion) {
      hero.style.setProperty("--hero-y", `${progress * 34}px`);
      hero.style.setProperty("--hero-scale", String(1.025 + progress * 0.035));
      hero.style.setProperty("--hero-copy-y", `${progress * -18}px`);
      hero.style.setProperty("--hero-copy-opacity", String(Math.max(1 - progress * 1.1, 0)));
    }

    ticking = false;
  }

  function requestScrollUpdate() {
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(updateScrollEffects);
  }

  function setupCinematicPanels() {
    const panels = Array.from(document.querySelectorAll("main > section:not(.hero), .footer"));

    panels.forEach((panel) => panel.classList.add("cinematic-panel"));

    if (reduceMotion || !("IntersectionObserver" in window)) {
      panels.forEach((panel) => panel.classList.add("is-visible"));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, {
      rootMargin: "0px 0px -14% 0px",
      threshold: 0.12,
    });

    panels.forEach((panel) => observer.observe(panel));
  }

  function closeHotspots() {
    document.querySelectorAll("[data-hotspot]").forEach((button) => {
      button.classList.remove("hot--on");
      button.setAttribute("aria-expanded", "false");
      button.querySelector(".hot__card")?.remove();
    });
  }

  function hotspotCopy(hotspot) {
    const lang = window.ChooI18n?.getLanguage?.() || "en";
    return hotspot.copy[lang] || hotspot.copy.en;
  }

  function updateHotspotLabels() {
    document.querySelectorAll("[data-hotspot]").forEach((button) => {
      const hotspot = hotspots.find((item) => item.id === button.dataset.hotspot);
      if (hotspot) button.setAttribute("aria-label", hotspotCopy(hotspot).label);
    });
  }

  function openHotspot(button) {
    const hotspot = hotspots.find((item) => item.id === button.dataset.hotspot);
    if (!hotspot) return;
    const copy = hotspotCopy(hotspot);

    button.classList.add("hot--on");
    button.setAttribute("aria-expanded", "true");

    const card = document.createElement("span");
    card.className = "hot__card";

    const title = document.createElement("strong");
    title.textContent = copy.label;

    const aisle = document.createElement("span");
    aisle.className = "hot__aisle";
    aisle.textContent = copy.aisle;

    const note = document.createElement("span");
    note.className = "hot__note";
    note.textContent = copy.note;

    card.append(title, aisle, note);
    button.append(card);
  }

  function setupHotspots() {
    const mount = document.querySelector("[data-hotspots]");
    if (!mount) return;

    hotspots.forEach((hotspot) => {
      const button = document.createElement("button");
      button.className = `hot${hotspot.x > 60 ? " hot--right" : ""}`;
      button.type = "button";
      button.style.left = `${hotspot.x}%`;
      button.style.top = `${hotspot.y}%`;
      button.dataset.hotspot = hotspot.id;
      button.setAttribute("aria-label", hotspotCopy(hotspot).label);
      button.setAttribute("aria-expanded", "false");

      const dot = document.createElement("span");
      dot.className = "hot__dot";
      const pulse = document.createElement("span");
      pulse.className = "hot__pulse";

      button.append(dot, pulse);
      mount.append(button);
    });

    mount.addEventListener("click", (event) => {
      if (event.target.closest(".hot__card")) return;
      const button = event.target.closest("[data-hotspot]");
      if (!button) return;

      const isOpen = button.classList.contains("hot--on");
      closeHotspots();
      if (!isOpen) openHotspot(button);
    });

    document.addEventListener("click", (event) => {
      if (!event.target.closest(".aisle__art")) closeHotspots();
    });
  }

  navToggle?.addEventListener("click", () => {
    setMenu(!document.body.classList.contains("menu-open"));
  });

  navMenu?.addEventListener("click", (event) => {
    if (event.target.closest("a")) {
      setMenu(false);
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      setMenu(false);
      closeHotspots();
    }
  });

  window.addEventListener("scroll", requestScrollUpdate, { passive: true });
  window.addEventListener("resize", () => {
    requestScrollUpdate();
  });
  mobileHeroQuery.addEventListener("change", () => {
    applyHeroImage();
  });
  window.addEventListener("load", markPageLoaded, { once: true });
  window.ChooI18n?.onChange(() => {
    updateOpeningStatus();
    closeHotspots();
    updateHotspotLabels();
    setMenu(document.body.classList.contains("menu-open"));
  });

  if (document.readyState === "complete") {
    markPageLoaded();
  }

  setupLogoLoader();
  setupHotspots();
  setupCinematicPanels();
  setupDeliveryFab();
  setupAisleVideo();
  applyHeroImage();
  updateScrollEffects();
  updateOpeningStatus();

  function setupAisleVideo() {
    const video = document.querySelector("[data-aisle-video]");
    const button = document.querySelector("[data-aisle-video-mute]");
    if (!video || !button) return;

    video.muted = true;
    video.defaultMuted = true;

    let sourceLoaded = false;

    function ensureSource() {
      if (sourceLoaded) return;
      const src = video.dataset.src;
      if (!src) return;
      video.src = src;
      video.load?.();
      sourceLoaded = true;
    }

    function tryPlay() {
      ensureSource();
      const promise = video.play?.();
      if (promise && typeof promise.catch === "function") {
        promise.catch(() => {
          video.muted = true;
          video.play?.().catch(() => {});
        });
      }
    }

    video.addEventListener("loadeddata", () => {
      const p = video.play?.();
      p && typeof p.catch === "function" && p.catch(() => {});
    }, { once: true });

    // Lazy-load video when the section enters the viewport
    if ("IntersectionObserver" in window) {
      const io = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            tryPlay();
            io.disconnect();
            break;
          }
        }
      }, { rootMargin: "200px 0px" });
      io.observe(video);
    } else {
      tryPlay();
    }

    document.addEventListener("visibilitychange", () => {
      if (!document.hidden && sourceLoaded && video.paused) tryPlay();
    });

    function setMuted(muted) {
      video.muted = muted;
      button.setAttribute("aria-pressed", muted ? "false" : "true");
      if (video.paused) tryPlay();
    }

    button.addEventListener("click", (event) => {
      event.stopPropagation();
      setMuted(!video.muted);
    });
    video.addEventListener("click", () => {
      setMuted(!video.muted);
    });
  }

  function setupDeliveryFab() {
    const root = document.querySelector("[data-delivery-fab]");
    if (!root) return;
    const toggle = root.querySelector("[data-delivery-fab-toggle]");
    const menu = root.querySelector("[data-delivery-fab-menu]");
    if (!toggle || !menu) return;

    function close() {
      menu.hidden = true;
      toggle.setAttribute("aria-expanded", "false");
    }
    function open() {
      menu.hidden = false;
      toggle.setAttribute("aria-expanded", "true");
    }

    toggle.addEventListener("click", () => {
      menu.hidden ? open() : close();
    });
    document.addEventListener("click", (event) => {
      if (menu.hidden) return;
      if (root.contains(event.target)) return;
      close();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !menu.hidden) {
        close();
        toggle.focus();
      }
    });
    menu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => close());
    });

    const footer = document.querySelector(".footer");
    const advent = document.querySelector("[data-advent]");
    if (advent && "IntersectionObserver" in window) {
      const phone = window.matchMedia("(max-width: 640px), (max-width: 980px) and (max-height: 500px)");
      let inCalendar = false;
      const syncCalendar = () => {
        const hide = inCalendar && phone.matches;
        root.classList.toggle("delivery-fab--calendar-visible", hide);
        if (hide) close();
      };
      phone.addEventListener("change", syncCalendar);
      new IntersectionObserver(([entry]) => {
        inCalendar = entry.isIntersecting;
        syncCalendar();
      }).observe(advent);
    }
    if (footer && "IntersectionObserver" in window) {
      const footerObserver = new IntersectionObserver((entries) => {
        const footerVisible = entries.some((entry) => entry.isIntersecting);
        root.classList.toggle("delivery-fab--footer-visible", footerVisible);
        root.inert = footerVisible;
        if (footerVisible) close();
      });
      footerObserver.observe(footer);
    }
  }
})();

/* ===== Recipes — from test34 ===== */
(() => {
  // Recipes (incl. text, translations and images) come exclusively from the backend (/api/recipes).
  let recipes = [];

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[char]));

  let activeFilter = "all";
  const recipeTimer = {
    activeId: null,
    total: 0,
    remaining: 0,
    running: false,
    interval: null,
    wakeWanted: false,
    wakeLock: null,
  };
  const tr = (key, params) => window.ChooI18n?.t(key, params) || key;
  const currentLang = () => window.ChooI18n?.getLanguage?.() || "en";
  const recipeName = (recipe) => recipe.name;
  const recipeTime = (recipe) => recipe.time;
  const recipeBlurb = (recipe) => recipe.blurb;
  const recipeSteps = (recipe) => recipe.steps;
  const recipeIngredients = (recipe) => recipe.ingredients;
  const tagLabel = (tag) => tr(`filter.${tag}`);

  function normalizeApiRecipe(recipe) {
    const ingredients = Array.isArray(recipe.ingredients) ? recipe.ingredients : [];
    const steps = Array.isArray(recipe.steps) ? recipe.steps : [];
    return {
      ...recipe,
      id: recipe.slug || recipe.id,
      name: recipe.name || recipe.title || "",
      blurb: recipe.blurb || recipe.description || "",
      time: recipe.time || (recipe.totalMinutes ? `${recipe.totalMinutes} min` : ""),
      serves: Number(recipe.serves || recipe.servings || 2),
      tags: Array.isArray(recipe.tags) ? recipe.tags : [],
      ingredients: ingredients.map((ingredient) => ({
        name: ingredient.name || [ingredient.amount, ingredient.unit, ingredient.rawName].filter(Boolean).join(" "),
        inStore: Boolean(ingredient.inStore),
        aisle: ingredient.aisle || "",
      })),
      steps: steps.map((step) => typeof step === "string" ? step : step.text).filter(Boolean),
      imageUrl: recipe.imageUrl || "",
      imageAlt: recipe.imageAlt || recipe.name || recipe.title || "",
    };
  }

  async function loadRecipes(filter = activeFilter) {
    const params = new URLSearchParams({ lang: currentLang() });

    try {
      const response = await fetch(`/api/recipes?${params.toString()}`, {
        headers: { "Accept": "application/json" },
      });
      if (!response.ok) throw new Error(`Recipe API failed: ${response.status}`);
      const payload = await response.json();
      if (Array.isArray(payload.recipes)) {
        recipes = payload.recipes.map(normalizeApiRecipe);
        renderRecipes(filter);
      }
    } catch (error) {
      renderRecipes(filter);
    }
    // Without any backend recipes the section would be an empty shell, so hide it.
    const section = document.querySelector("#recipes");
    if (section) section.style.display = recipes.length ? "" : "none";
  }

  async function findRecipeForOpen(id) {
    const found = recipes.find((item) => item.id === id || item.slug === id || item.recipeId === id);
    if (found) return found;

    try {
      const response = await fetch(`/api/recipes/${encodeURIComponent(id)}?lang=${encodeURIComponent(currentLang())}`, {
        headers: { "Accept": "application/json" },
      });
      if (!response.ok) return null;
      const payload = await response.json();
      if (!payload.recipe) return null;
      const loaded = normalizeApiRecipe(payload.recipe);
      recipes = [loaded, ...recipes.filter((item) => item.id !== loaded.id && item.slug !== loaded.slug && item.recipeId !== loaded.recipeId)];
      return loaded;
    } catch (error) {
      return null;
    }
  }

  function stepTimerSeconds(step) {
    const text = String(step);
    const minuteMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:min\.?|minutes?|分钟|分鐘)/i);
    if (minuteMatch) return Math.round(Number(minuteMatch[1].replace(",", ".")) * 60);

    const secondMatch = text.match(/(\d+(?:[.,]\d+)?)\s*(?:s|sec\.?|seconds?|sek\.?|sekunden|秒)/i);
    if (secondMatch) return Math.round(Number(secondMatch[1].replace(",", ".")));

    return 0;
  }

  function formatTimer(seconds) {
    const safeSeconds = Math.max(0, seconds);
    const hours = Math.floor(safeSeconds / 3600);
    const minutes = Math.floor((safeSeconds % 3600) / 60);
    const rest = safeSeconds % 60;

    if (hours > 0) {
      return `${hours}:${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
    }
    return `${String(minutes).padStart(2, "0")}:${String(rest).padStart(2, "0")}`;
  }

  function updateTimerDisplay() {
    document.querySelectorAll("[data-step-timer]").forEach((button) => {
      const isActive = button.dataset.stepTimer === recipeTimer.activeId;
      const seconds = isActive ? recipeTimer.remaining : Number(button.dataset.stepTimerSeconds || 0);
      const display = button.querySelector("[data-step-timer-display]");

      if (display) display.textContent = formatTimer(seconds);
      button.classList.toggle("step-timer--active", isActive);
      button.classList.toggle("step-timer--running", isActive && recipeTimer.running);
      button.classList.toggle("step-timer--done", isActive && recipeTimer.remaining === 0);
      button.setAttribute("aria-label", `${tr(isActive && recipeTimer.running ? "timer.pause" : "timer.start")} ${formatTimer(seconds)}`);
    });
  }

  function setWakeStatus(key) {
    const status = document.querySelector("[data-wake-status]");
    if (status) status.textContent = tr(key);
  }

  function pauseRecipeTimer() {
    if (recipeTimer.interval) window.clearInterval(recipeTimer.interval);
    recipeTimer.interval = null;
    recipeTimer.running = false;
    updateTimerDisplay();
  }

  async function releaseWakeLock() {
    if (recipeTimer.wakeLock) {
      try {
        await recipeTimer.wakeLock.release();
      } catch (error) {
        // The browser may already have released the lock.
      }
    }
    recipeTimer.wakeLock = null;
    setWakeStatus("timer.off");
  }

  function stopRecipeTimer(resetWake) {
    pauseRecipeTimer();
    recipeTimer.activeId = null;
    recipeTimer.total = 0;
    recipeTimer.remaining = 0;
    updateTimerDisplay();
    if (resetWake) {
      recipeTimer.wakeWanted = false;
      releaseWakeLock();
    }
  }

  async function requestWakeLock() {
    if (!("wakeLock" in navigator)) {
      recipeTimer.wakeWanted = false;
      const checkbox = document.querySelector("[data-wake-lock]");
      if (checkbox) checkbox.checked = false;
      setWakeStatus("timer.unsupported");
      return;
    }

    try {
      recipeTimer.wakeLock = await navigator.wakeLock.request("screen");
      setWakeStatus("timer.on");
      recipeTimer.wakeLock.addEventListener("release", () => {
        recipeTimer.wakeLock = null;
        if (recipeTimer.wakeWanted) setWakeStatus("timer.paused");
      });
    } catch (error) {
      recipeTimer.wakeWanted = false;
      const checkbox = document.querySelector("[data-wake-lock]");
      if (checkbox) checkbox.checked = false;
      setWakeStatus("timer.blocked");
    }
  }

  function startRecipeTimer() {
    if (recipeTimer.running || recipeTimer.remaining <= 0) return;

    recipeTimer.running = true;
    updateTimerDisplay();
    recipeTimer.interval = window.setInterval(() => {
      recipeTimer.remaining = Math.max(0, recipeTimer.remaining - 1);
      updateTimerDisplay();

      if (recipeTimer.remaining === 0) {
        pauseRecipeTimer();
      }
    }, 1000);

    if (recipeTimer.wakeWanted) requestWakeLock();
  }

  function toggleStepTimer(button) {
    if (!button) return;

    const timerId = button.dataset.stepTimer;
    const seconds = Number(button.dataset.stepTimerSeconds || 0);
    if (!timerId || seconds <= 0) return;

    if (recipeTimer.activeId !== timerId) {
      pauseRecipeTimer();
      recipeTimer.activeId = timerId;
      recipeTimer.total = seconds;
      recipeTimer.remaining = seconds;
      startRecipeTimer();
      return;
    }

    if (recipeTimer.running) {
      pauseRecipeTimer();
      return;
    }

    if (recipeTimer.remaining <= 0) recipeTimer.remaining = recipeTimer.total;
    startRecipeTimer();
  }

  function renderRecipes(filter = "all") {
    const mount = document.querySelector("[data-recipes]");
    if (!mount) return;

    mount.innerHTML = recipes.map((recipe, index) => {
      const originalIndex = index + 1;
      const ingredients = recipeIngredients(recipe);
      const inStore = ingredients.filter((ingredient) => ingredient.inStore).length;
      const tags = recipe.tags.map((tag) => `<span class="tag tag--${escapeHtml(tag)}">${escapeHtml(tagLabel(tag))}</span>`).join("");
      const imageSrc = recipe.imageUrl || "images/recipe-placeholder.webp";
      const imageAlt = recipe.imageAlt || "";
      const matches = filter === "all" || recipe.tags.includes(filter);
      const hiddenClass = matches ? "" : " rc--hidden";

      return `
        <button class="rc${hiddenClass}" type="button" data-recipe="${escapeHtml(recipe.id)}" data-recipe-tags="${escapeHtml(recipe.tags.join(","))}">
          <span class="rc__image" aria-hidden="true">
            <img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(imageAlt)}" width="1448" height="1086" loading="lazy" decoding="async" />
          </span>
          <span class="rc__top">
            <span class="rc__no">${escapeHtml(tr("recipe.label"))} ${String(originalIndex).padStart(2, "0")}</span>
            <span class="rc__time">${escapeHtml(recipeTime(recipe))}</span>
          </span>
          <span class="rc__body">
            <span class="rc__name">${escapeHtml(recipeName(recipe))}</span>
            <span class="rc__blurb">${escapeHtml(recipeBlurb(recipe))}</span>
          </span>
          <span class="rc__meta">
            <span class="rc__tags">${tags}</span>
            <span class="rc__availability">${escapeHtml(tr("recipe.inStore", { current: inStore, total: ingredients.length }))}</span>
          </span>
        </button>
      `;
    }).join("");

    if (window.matchMedia("(max-width: 820px)").matches) {
      mount.scrollTo({ left: 0, behavior: "smooth" });
    }
  }

  let activeRecipeFlip = null;

  function applyRecipeFilter(filter) {
    const mount = document.querySelector("[data-recipes]");
    if (!mount) return;
    const items = Array.from(mount.querySelectorAll(".rc"));
    if (!items.length) return;

    const FlipPlugin = window.Flip;
    const reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canAnimate = Boolean(FlipPlugin && window.gsap && !reduceMotion);

    if (activeRecipeFlip) {
      activeRecipeFlip.kill();
      activeRecipeFlip = null;
    }
    if (canAnimate) {
      window.gsap.killTweensOf(items);
      window.gsap.set(items, { clearProps: "transform,opacity" });
    }

    const state = canAnimate ? FlipPlugin.getState(items, { props: "opacity" }) : null;

    items.forEach((item) => {
      const tags = (item.dataset.recipeTags || "").split(",").filter(Boolean);
      const matches = filter === "all" || tags.includes(filter);
      item.classList.toggle("rc--hidden", !matches);
    });

    if (state) {
      activeRecipeFlip = FlipPlugin.from(state, {
        duration: 0.6,
        ease: "power2.inOut",
        stagger: 0.025,
        absoluteOnLeave: true,
        onEnter: (elements) =>
          window.gsap.fromTo(
            elements,
            { opacity: 0, scale: 0.88 },
            { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
          ),
        onLeave: (elements) =>
          window.gsap.to(elements, { opacity: 0, scale: 0.88, duration: 0.4, ease: "power2.in" }),
        onComplete: () => {
          activeRecipeFlip = null;
          window.gsap.set(items, { clearProps: "transform" });
        },
      });
    }
  }

  async function openRecipe(id, options = {}) {
    const recipe = await findRecipeForOpen(id);
    const view = document.querySelector("[data-recipe-view]");
    if (!recipe || !view) return;
    const recipeId = recipe.id || recipe.slug || id;

    const localizedIngredients = recipeIngredients(recipe);
    const localizedSteps = recipeSteps(recipe);
    const inStore = localizedIngredients.filter((ingredient) => ingredient.inStore).length;
    const direction = options.direction === -1 ? -1 : 1;
    const shouldAnimate = Boolean(
      options.animate &&
      view.classList.contains("recipe-view--open") &&
      view.dataset.activeRecipe &&
      view.dataset.activeRecipe !== recipeId
    );

    if (shouldAnimate && view.dataset.recipeSwitching === "true") return;

    const ingredients = localizedIngredients.map((ingredient) => `
      <li class="ing ${ingredient.inStore ? "ing--here" : ""}">
        <span class="ing__mark" aria-hidden="true">${ingredient.inStore ? "●" : "○"}</span>
        <span class="ing__name">${escapeHtml(ingredient.name)}</span>
        ${ingredient.inStore ? `<span class="ing__aisle">${escapeHtml(ingredient.aisle)}</span>` : ""}
      </li>
    `).join("");
    const steps = localizedSteps.map((step, index) => {
      const timerSeconds = stepTimerSeconds(step);
      const timerId = `${recipeId}-${index}`;
      const timer = timerSeconds > 0
        ? `
          <button class="step-timer" type="button" data-step-timer="${escapeHtml(timerId)}" data-step-timer-seconds="${timerSeconds}" aria-label="${escapeHtml(`${tr("timer.start")} ${formatTimer(timerSeconds)}`)}">
            <span class="step-timer__icon" aria-hidden="true">
              <span class="step-timer__play"></span>
              <span class="step-timer__pause"></span>
            </span>
            <span data-step-timer-display>${escapeHtml(formatTimer(timerSeconds))}</span>
          </button>
        `
        : "";

      return `
        <li>
          <span class="step__n">${String(index + 1).padStart(2, "0")}</span>
          <span class="step__body">
            <span>${escapeHtml(step)}</span>
            ${timer}
          </span>
        </li>
      `;
    }).join("");
    const tags = recipe.tags.map((tag) => `<span class="tag tag--${escapeHtml(tag)}">${escapeHtml(tagLabel(tag))}</span>`).join("");
    const nutrition = computeNutrition(recipe);
    const imageSrc = recipe.imageUrl || "images/recipe-placeholder.webp";
    const imageAlt = recipe.imageAlt || recipeName(recipe);

    const markup = `
      <div class="recipe-view__bar">
        <div class="recipe-view__actions">
          <button class="recipe-view__back" type="button" data-close-recipe>
            <svg class="recipe-view__icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M15 18 9 12l6-6"></path>
            </svg>
            <span>${escapeHtml(tr("recipe.back"))}</span>
          </button>
        </div>
      </div>
      <nav class="recipe-view__side-nav" aria-label="${escapeHtml(tr("recipe.navigation"))}">
        <button class="recipe-view__nav recipe-view__nav--prev" type="button" data-adjacent-recipe="-1" aria-label="${escapeHtml(tr("recipe.previous"))}" title="${escapeHtml(tr("recipe.previous"))}">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M15 18 9 12l6-6"></path>
          </svg>
          <span class="visually-hidden">${escapeHtml(tr("recipe.previous"))}</span>
        </button>
        <button class="recipe-view__nav recipe-view__nav--next" type="button" data-adjacent-recipe="1" aria-label="${escapeHtml(tr("recipe.next"))}" title="${escapeHtml(tr("recipe.next"))}">
          <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="m9 18 6-6-6-6"></path>
          </svg>
          <span class="visually-hidden">${escapeHtml(tr("recipe.next"))}</span>
        </button>
      </nav>
      <article class="recipe-page" role="dialog" aria-modal="true" aria-labelledby="recipe-title">
        <div class="recipe-page__hero">
          <header class="recipe-page__header">
            <span class="eyebrow">${escapeHtml(tr("recipe.eyebrow"))}</span>
            <h3 class="recipe-page__title" id="recipe-title">${escapeHtml(recipeName(recipe))}</h3>
            <p class="recipe-page__blurb">${escapeHtml(recipeBlurb(recipe))}</p>
          </header>
          <figure class="recipe-page__image">
            <img src="${escapeHtml(imageSrc)}" alt="${escapeHtml(imageAlt)}" width="1448" height="1086" loading="lazy" decoding="async" />
          </figure>
          <div class="recipe-page__stats" aria-label="${escapeHtml(tr("recipe.summary"))}">
            <div class="recipe-stat"><span>${escapeHtml(tr("recipe.time"))}</span><strong>${escapeHtml(recipeTime(recipe))}</strong></div>
            <div class="recipe-stat"><span>${escapeHtml(tr("recipe.servesLabel"))}</span><strong>${recipe.serves}</strong></div>
            <div class="recipe-stat"><span>${escapeHtml(tr("recipe.tags"))}</span><strong>${tags}</strong></div>
          </div>
          <div class="recipe-panel recipe-panel--ingredients" data-ingredients-panel data-ingredients-collapsed="true">
            <div class="ings__head">
              <h4>${escapeHtml(tr("recipe.ingredients"))}</h4>
              <span class="ings__legend"><span class="dot dot--accent"></span> ${escapeHtml(tr("recipe.inStore", { current: inStore, total: localizedIngredients.length }))}</span>
              <button class="ingredients-toggle" type="button" data-ingredients-toggle aria-expanded="false" aria-controls="recipe-ingredients-${escapeHtml(recipeId)}" aria-label="${escapeHtml(tr("recipe.showIngredients"))}" title="${escapeHtml(tr("recipe.showIngredients"))}">
                <span data-ingredients-toggle-icon aria-hidden="true">+</span>
              </button>
            </div>
            <ul id="recipe-ingredients-${escapeHtml(recipeId)}" class="ingredients-list">${ingredients}</ul>
            ${localizedIngredients.length > 5 ? `<button class="ingredients-show-more" type="button" data-ingredients-toggle>${escapeHtml(tr("recipe.moreIngredients", { count: localizedIngredients.length - 5 }))}</button>` : ""}
          </div>
        </div>
        <div class="recipe-page__grid">
          <div class="recipe-panel">
            <div class="method-head">
              <h4>${escapeHtml(tr("recipe.method"))}</h4>
              <label class="wake-lock">
                <input type="checkbox" data-wake-lock />
                <span class="wake-lock__icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24">
                    <rect x="6" y="4" width="12" height="16" rx="2"></rect>
                    <path d="M10 17h4"></path>
                  </svg>
                </span>
                <span class="wake-lock__text">${escapeHtml(tr("timer.keepAwake"))}</span>
                <span class="wake-status" data-wake-status>${escapeHtml(tr("timer.off"))}</span>
              </label>
            </div>
            <ol>${steps}</ol>
          </div>
          <aside class="recipe-panel recipe-panel--nutrition" data-nutrition-panel data-nutrition-mode="per100g">
            <div class="nutrition-head">
              <h4>${escapeHtml(tr("recipe.nutrition"))}</h4>
              <div class="nutrition-toggle" role="group" aria-label="${escapeHtml(tr("recipe.nutrition"))}">
                <button type="button" class="nutrition-toggle__btn nutrition-toggle__btn--on" data-nutrition-mode="per100g">${escapeHtml(tr("recipe.per100g"))}</button>
                <button type="button" class="nutrition-toggle__btn" data-nutrition-mode="perServing">${escapeHtml(tr("recipe.perServing"))}</button>
              </div>
            </div>
            <ul class="nutrition-list">
              <li><span>${escapeHtml(tr("nutrition.energy"))}</span><strong data-nutri="kcal" data-per100g="${nutrition.per100g.kcal} kcal" data-perserving="${nutrition.perServing.kcal} kcal">${nutrition.per100g.kcal} kcal</strong></li>
              <li><span>${escapeHtml(tr("nutrition.protein"))}</span><strong data-nutri="protein" data-per100g="${nutrition.per100g.protein} g" data-perserving="${nutrition.perServing.protein} g">${nutrition.per100g.protein} g</strong></li>
              <li><span>${escapeHtml(tr("nutrition.carbs"))}</span><strong data-nutri="carbs" data-per100g="${nutrition.per100g.carbs} g" data-perserving="${nutrition.perServing.carbs} g">${nutrition.per100g.carbs} g</strong></li>
              <li><span>${escapeHtml(tr("nutrition.fat"))}</span><strong data-nutri="fat" data-per100g="${nutrition.per100g.fat} g" data-perserving="${nutrition.perServing.fat} g">${nutrition.per100g.fat} g</strong></li>
            </ul>
          </aside>
        </div>
      </article>
    `;

    stopRecipeTimer(true);

    const commitMarkup = () => {
      view.innerHTML = markup;
      view.dataset.activeRecipe = recipeId;
      view.setAttribute("aria-hidden", "false");
      document.body.classList.add("recipe-open");
      setWakeStatus("timer.off");
      view.scrollTo({ top: 0, behavior: "auto" });

      const activePage = view.querySelector(".recipe-page");
      if (shouldAnimate && activePage) {
        activePage.classList.add(direction > 0 ? "recipe-page--enter-right" : "recipe-page--enter-left");
        requestAnimationFrame(() => activePage.classList.add("recipe-page--enter-active"));
        window.setTimeout(() => {
          activePage.classList.remove("recipe-page--enter-right", "recipe-page--enter-left", "recipe-page--enter-active");
          delete view.dataset.recipeSwitching;
          view.querySelector(`[data-adjacent-recipe="${direction}"]`)?.focus();
        }, 420);
      } else {
        view.querySelector("[data-close-recipe]")?.focus();
      }

      requestAnimationFrame(() => view.classList.add("recipe-view--open"));
    };

    if (shouldAnimate) {
      view.dataset.recipeSwitching = "true";
      const currentPage = view.querySelector(".recipe-page");
      currentPage?.classList.add(direction > 0 ? "recipe-page--exit-left" : "recipe-page--exit-right");
      window.setTimeout(commitMarkup, 170);
      return;
    }

    commitMarkup();
  }

  function closeRecipe() {
    const view = document.querySelector("[data-recipe-view]");
    if (!view || view.getAttribute("aria-hidden") === "true") return;

    view.classList.remove("recipe-view--open");
    view.setAttribute("aria-hidden", "true");
    document.body.classList.remove("recipe-open");
    stopRecipeTimer(true);
    delete view.dataset.activeRecipe;
    delete view.dataset.recipeSwitching;

    window.setTimeout(() => {
      if (!view.classList.contains("recipe-view--open")) view.innerHTML = "";
    }, 520);
  }

  function openAdjacentRecipe(direction = 1, options = {}) {
    const view = document.querySelector("[data-recipe-view]");
    if (view?.dataset.recipeSwitching === "true") return;

    const activeRecipe = view?.dataset.activeRecipe;
    const index = recipes.findIndex((item) => item.id === activeRecipe);
    if (index < 0) return;

    const nextIndex = (index + direction + recipes.length) % recipes.length;
    openRecipe(recipes[nextIndex].id, { animate: options.animate ?? true, direction });
  }

  function setIngredientsCollapsed(panel, collapsed) {
    if (!panel) return;

    panel.dataset.ingredientsCollapsed = String(collapsed);
    const button = panel.querySelector("[data-ingredients-toggle]");
    const icon = panel.querySelector("[data-ingredients-toggle-icon]");
    const label = tr(collapsed ? "recipe.showIngredients" : "recipe.hideIngredients");

    button?.setAttribute("aria-expanded", String(!collapsed));
    button?.setAttribute("aria-label", label);
    button?.setAttribute("title", label);
    if (icon) icon.textContent = collapsed ? "+" : "-";
  }

  function computeNutrition(recipe) {
    const seed = recipe.id.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
    const kcal = 110 + (seed % 80);
    const protein = 6 + (seed % 9);
    const carbs = 9 + (seed % 14);
    const fat = 3 + (seed % 8);
    const portionWeight = 320;
    const fallback = {
      per100g: { kcal, protein, carbs, fat },
      perServing: {
        kcal: Math.round((kcal * portionWeight) / 100),
        protein: Math.round((protein * portionWeight) / 100),
        carbs: Math.round((carbs * portionWeight) / 100),
        fat: Math.round((fat * portionWeight) / 100),
      },
    };
    if (!recipe.nutrition) return fallback;
    if (recipe.nutrition.per100g && recipe.nutrition.perServing) return recipe.nutrition;

    const flat = recipe.nutrition;
    if (flat.kcal || flat.protein || flat.carbs || flat.fat) {
      const per100g = {
        kcal: Math.round(Number(flat.kcal ?? fallback.per100g.kcal)),
        protein: Math.round(Number(flat.protein ?? fallback.per100g.protein)),
        carbs: Math.round(Number(flat.carbs ?? fallback.per100g.carbs)),
        fat: Math.round(Number(flat.fat ?? fallback.per100g.fat)),
      };
      return {
        per100g,
        perServing: {
          kcal: Math.round((per100g.kcal * portionWeight) / 100),
          protein: Math.round((per100g.protein * portionWeight) / 100),
          carbs: Math.round((per100g.carbs * portionWeight) / 100),
          fat: Math.round((per100g.fat * portionWeight) / 100),
        },
      };
    }

    return fallback;
  }

  function setNutritionMode(panel, mode) {
    if (!panel) return;
    const next = mode === "perServing" ? "perServing" : "per100g";
    panel.dataset.nutritionMode = next;
    panel.querySelectorAll("[data-nutrition-mode]").forEach((btn) => {
      btn.classList.toggle("nutrition-toggle__btn--on", btn.dataset.nutritionMode === next);
      btn.setAttribute("aria-pressed", String(btn.dataset.nutritionMode === next));
    });
    const attr = next === "perServing" ? "perserving" : "per100g";
    panel.querySelectorAll("[data-nutri]").forEach((cell) => {
      const value = cell.dataset[attr];
      if (value) cell.textContent = value;
    });
  }

  function initRecipes() {
    renderRecipes(activeFilter);
    loadRecipes(activeFilter);
    const mobileRecipeQuery = window.matchMedia("(max-width: 720px)");
    let swipeStart = null;

    document.querySelector(".filters")?.addEventListener("click", (event) => {
      const button = event.target.closest("[data-filter]");
      if (!button) return;

      activeFilter = button.dataset.filter;
      document.querySelectorAll("[data-filter]").forEach((item) => {
        item.classList.toggle("filter--on", item === button);
      });
      applyRecipeFilter(activeFilter);
    });

    document.querySelector("[data-recipes]")?.addEventListener("click", (event) => {
      const card = event.target.closest("[data-recipe]");
      if (card) openRecipe(card.dataset.recipe);
    });

    const view = document.querySelector("[data-recipe-view]");
    view?.addEventListener("click", (event) => {
      if (event.target.closest("[data-close-recipe]")) closeRecipe();

      const ingredientsButton = event.target.closest("[data-ingredients-toggle]");
      if (ingredientsButton) {
        const panel = ingredientsButton.closest("[data-ingredients-panel]");
        setIngredientsCollapsed(panel, panel?.dataset.ingredientsCollapsed !== "true");
      }

      const nutritionButton = event.target.closest("[data-nutrition-mode]");
      if (nutritionButton && nutritionButton.matches("button")) {
        const panel = nutritionButton.closest("[data-nutrition-panel]");
        setNutritionMode(panel, nutritionButton.dataset.nutritionMode);
      }

      const stepTimer = event.target.closest("[data-step-timer]");
      if (stepTimer) toggleStepTimer(stepTimer);

      const adjacentButton = event.target.closest("[data-adjacent-recipe]");
      if (adjacentButton) openAdjacentRecipe(Number(adjacentButton.dataset.adjacentRecipe || 1), { animate: true });
    });

    view?.addEventListener("pointerdown", (event) => {
      if (!mobileRecipeQuery.matches || event.pointerType === "mouse") return;
      if (event.target.closest("button, a, input, label, textarea, select")) return;

      swipeStart = {
        x: event.clientX,
        y: event.clientY,
        time: Date.now(),
      };
    });

    view?.addEventListener("pointerup", (event) => {
      if (!swipeStart || !mobileRecipeQuery.matches) return;

      const deltaX = event.clientX - swipeStart.x;
      const deltaY = event.clientY - swipeStart.y;
      const elapsed = Date.now() - swipeStart.time;
      swipeStart = null;

      if (elapsed > 700) return;
      if (Math.abs(deltaX) < 72 || Math.abs(deltaX) < Math.abs(deltaY) * 1.35) return;

      openAdjacentRecipe(deltaX < 0 ? 1 : -1, { animate: true });
    });

    view?.addEventListener("pointercancel", () => {
      swipeStart = null;
    });

    view?.addEventListener("change", (event) => {
      const checkbox = event.target.closest("[data-wake-lock]");
      if (!checkbox) return;

      recipeTimer.wakeWanted = checkbox.checked;
      if (checkbox.checked) requestWakeLock();
      else releaseWakeLock();
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeRecipe();
    });

    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "visible" && recipeTimer.wakeWanted) requestWakeLock();
    });

    window.ChooI18n?.onChange(() => {
      loadRecipes(activeFilter);
      const activeRecipe = view?.dataset.activeRecipe;
      if (activeRecipe) openRecipe(activeRecipe);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initRecipes);
  } else {
    initRecipes();
  }
})();

/* ===== Calendar (events) & Contact (visit) — ported from test34 ===== */
(function () {
  const MONTHS = [
    { n: 1, short: "Jan", label: "January" },
    { n: 2, short: "Feb", label: "February" },
    { n: 3, short: "Mar", label: "March" },
    { n: 4, short: "Apr", label: "April" },
    { n: 5, short: "May", label: "May" },
    { n: 6, short: "Jun", label: "June" },
    { n: 7, short: "Jul", label: "July" },
    { n: 8, short: "Aug", label: "August" },
    { n: 9, short: "Sep", label: "September" },
    { n: 10, short: "Oct", label: "October" },
    { n: 11, short: "Nov", label: "November" },
    { n: 12, short: "Dec", label: "December" }
  ];

  const EVENTS_2026 = [
    { year: 2026, month: 1, date: "JAN 01", title: "New Year's Day", cn: "元旦 - Yuandan", symbol: "元", tag: "Public holiday", summary: "China's Gregorian New Year holiday, usually marked by a short winter break.", meaning: "A modern national holiday for rest, travel and the start of the calendar year.", shelf: "Tea, snacks, gift boxes and quick pantry restocks." },
    { year: 2026, month: 1, date: "JAN 26", title: "Laba Festival", cn: "腊八节 - Laba", symbol: "腊", tag: "Laba porridge", summary: "The eighth day of the twelfth lunar month, known for laba congee and winter blessings.", meaning: "A pre-New-Year marker tied to harvest, gratitude and preparation for Spring Festival.", shelf: "Glutinous rice, red beans, peanuts, lotus seeds, jujubes and grains." },
    { year: 2026, month: 2, date: "FEB 16", title: "Spring Festival Eve", cn: "除夕 - Chuxi", symbol: "夕", tag: "Reunion dinner", summary: "The night of the big family reunion dinner before Lunar New Year.", meaning: "Family gathers for the year's most important meal before welcoming the new year.", shelf: "Hot pot bases, dumpling wrappers, noodles, sauces and festive sweets." },
    { year: 2026, month: 2, date: "FEB 17", title: "Spring Festival", cn: "春节 - Year of the Fire Horse", symbol: "春", tag: "Lunar New Year", summary: "Family reunion dinners, red envelopes, door couplets and lion dances mark the first day of the lunar year.", meaning: "Fresh start, family reunion and good fortune for the year ahead.", shelf: "Long-life noodles, red envelopes, sweets, tea and hot pot ingredients." },
    { year: 2026, month: 3, date: "MAR 03", title: "Lantern Festival", cn: "元宵节 - Yuanxiao", symbol: "宵", tag: "Lantern night", summary: "The New Year period closes with lanterns, riddles and tangyuan.", meaning: "The fifteenth lunar day closes New Year celebrations with light and reunion.", shelf: "Tangyuan, black sesame, peanut fillings, ginger syrup and paper lanterns." },
    { year: 2026, month: 3, date: "MAR 20", title: "Zhonghe Festival", cn: "中和节 - Blue Dragon", symbol: "龙", tag: "Blue Dragon", summary: "An observance in the second lunar month linked with spring, land and harvest wishes.", meaning: "Traditionally connected to waking the dragon and asking for rain and good harvests.", shelf: "Rice cakes, spring snacks, tea and small pantry gifts." },
    { year: 2026, month: 4, date: "APR 05", title: "Qingming Festival", cn: "清明节 - Tomb Sweeping Day", symbol: "清", tag: "Ancestors", summary: "A spring day for ancestor remembrance, cemetery visits and outdoor walks.", meaning: "Remembering ancestors, tending graves and marking early spring.", shelf: "Green tea, rice flour, sesame, spring snacks and simple family pantry staples." },
    { year: 2026, month: 5, date: "MAY 01", title: "Labour Day", cn: "劳动节 - Laodong Jie", symbol: "劳", tag: "Public holiday", summary: "A national public holiday and one of China's major travel breaks.", meaning: "A modern public holiday for workers, rest and domestic travel.", shelf: "Instant noodles, bottled teas, travel snacks and picnic supplies." },
    { year: 2026, month: 5, date: "MAY 04", title: "Youth Day", cn: "青年节 - Qingnian Jie", symbol: "青", tag: "Youth", summary: "A modern observance linked to youth, education and the May Fourth Movement.", meaning: "Recognizes young people and a major moment in modern Chinese cultural history.", shelf: "Milk tea kits, snacks, candies and easy weeknight noodles." },
    { year: 2026, month: 6, date: "JUN 01", title: "Children's Day", cn: "儿童节 - Ertong Jie", symbol: "童", tag: "Children", summary: "A day for children, widely marked with school and family activities.", meaning: "A day centered on children, play, gifts and simple celebrations.", shelf: "Mochi, jelly cups, Pocky, shrimp chips and fruit drinks." },
    { year: 2026, month: 6, date: "JUN 19", title: "Dragon Boat Festival", cn: "端午节 - Duanwu", symbol: "端", tag: "Zongzi season", summary: "Dragon boat racing, zongzi and customs connected with Qu Yuan.", meaning: "Commemoration of Qu Yuan, protective summer customs and racing traditions.", shelf: "Zongzi, sticky rice, bamboo leaves, red bean, mung bean and salted egg yolk." },
    { year: 2026, month: 7, date: "JUL 01", title: "CPC Founding Day", cn: "建党节 - Jiandang Jie", symbol: "建", tag: "Observance", summary: "A modern political observance in China's official calendar.", meaning: "An official observance rather than a traditional family festival.", shelf: "Gift tea, boxed snacks and pantry staples for gatherings." },
    { year: 2026, month: 8, date: "AUG 13", title: "Ghost Month Begins", cn: "鬼月 - Gui Yue", symbol: "鬼", tag: "Ghost Month", summary: "The seventh lunar month begins, associated with ancestor and spirit customs.", meaning: "A period of offerings, remembrance and ritual care in folk tradition.", shelf: "Ritual paper goods where available, tea, fruit snacks and rice." },
    { year: 2026, month: 8, date: "AUG 19", title: "Qixi Festival", cn: "七夕节 - Double Seventh", symbol: "七", tag: "Qixi", summary: "Often called Chinese Valentine's Day, linked to the Cowherd and Weaver Girl story.", meaning: "A romantic festival about reunion, longing and traditional craft.", shelf: "Gift sweets, tea, mochi, candies and elegant snack boxes." },
    { year: 2026, month: 8, date: "AUG 27", title: "Ghost Festival", cn: "中元节 - Zhongyuan", symbol: "中", tag: "Spirit Festival", summary: "The fifteenth day of Ghost Month, associated with offerings and remembrance.", meaning: "A folk observance for honoring ancestors and wandering spirits.", shelf: "Rice, tea, fruit, sweets and simple pantry items for offerings." },
    { year: 2026, month: 9, date: "SEP 10", title: "Teachers' Day", cn: "教师节 - Jiaoshi Jie", symbol: "师", tag: "Teachers", summary: "A modern observance recognizing teachers and education.", meaning: "A day for respect, gratitude and small gifts for teachers.", shelf: "Gift teas, biscuits, candies and boxed snacks." },
    { year: 2026, month: 9, date: "SEP 25", title: "Mid-Autumn Festival", cn: "中秋节 - Moon Festival", symbol: "月", tag: "Mooncakes", summary: "Mooncakes, lanterns and reunion meals under the full moon.", meaning: "Full moon, harvest, family reunion and wishes carried by lantern light.", shelf: "Mooncakes, lotus paste, red bean paste, jasmine tea, oolong and lanterns." },
    { year: 2026, month: 10, date: "OCT 01", title: "National Day", cn: "国庆节 - Guoqing Jie", symbol: "国", tag: "Golden Week", summary: "China's National Day starts the Golden Week public holiday.", meaning: "A modern national holiday and one of the year's biggest travel periods.", shelf: "Travel snacks, bottled teas, instant noodles and family-size pantry items." },
    { year: 2026, month: 10, date: "OCT 18", title: "Double Ninth Festival", cn: "重阳节 - Chongyang", symbol: "九", tag: "Longevity", summary: "A day associated with elders, mountain climbing and chrysanthemums.", meaning: "Respect for elders, longevity, autumn climbs and chrysanthemum traditions.", shelf: "Chrysanthemum tea, dried fruit, rice cakes, herbal drinks and gift snacks." },
    { year: 2026, month: 11, date: "NOV 08", title: "Journalists' Day", cn: "记者节 - Jizhe Jie", symbol: "记", tag: "Observance", summary: "A modern professional observance in China's public calendar.", meaning: "Recognizes journalism and media workers.", shelf: "Desk snacks, tea, instant coffee and quick noodle bowls." },
    { year: 2026, month: 12, date: "DEC 22", title: "Winter Solstice", cn: "冬至 - Dongzhi", symbol: "冬", tag: "Tangyuan", summary: "The winter solstice is associated with reunion foods such as tangyuan.", meaning: "The longest night turns toward longer days; round foods symbolize togetherness.", shelf: "Tangyuan, glutinous rice flour, ginger syrup, sesame paste and warming teas." }
  ];

  // 2027 reuses the 2026 copy; only the dates move. Lunar dates verified against
  // the Chinese lunisolar calendar (New Year 2027 = Feb 6, Year of the Fire Goat).
  const DATES_2027 = {
    "New Year's Day": "JAN 01",
    "Laba Festival": "JAN 15",
    "Spring Festival Eve": "FEB 05",
    "Spring Festival": "FEB 06",
    "Lantern Festival": "FEB 20",
    "Zhonghe Festival": "MAR 09",
    "Qingming Festival": "APR 05",
    "Labour Day": "MAY 01",
    "Youth Day": "MAY 04",
    "Children's Day": "JUN 01",
    "Dragon Boat Festival": "JUN 09",
    "CPC Founding Day": "JUL 01",
    "Ghost Month Begins": "AUG 02",
    "Qixi Festival": "AUG 08",
    "Ghost Festival": "AUG 16",
    "Teachers' Day": "SEP 10",
    "Mid-Autumn Festival": "SEP 15",
    "National Day": "OCT 01",
    "Double Ninth Festival": "OCT 08",
    "Journalists' Day": "NOV 08",
    "Winter Solstice": "DEC 22"
  };
  const YEAR_OVERRIDES = {
    2027: {
      "Spring Festival": {
        en: { cn: "春节 - Year of the Fire Goat" },
        de: { cn: "春节 - Jahr der Feuer-Ziege" },
        zh: { cn: "丁未羊年" }
      }
    }
  };
  const MONTH_CODES = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];
  const monthFromDate = (date) => MONTH_CODES.indexOf(date.slice(0, 3)) + 1;

  const EVENTS_2027 = EVENTS_2026
    .filter((event) => DATES_2027[event.title])
    .map((event) => {
      const date = DATES_2027[event.title];
      return { ...event, year: 2027, date, month: monthFromDate(date) };
    });

  const CHINESE_EVENTS = [...EVENTS_2026, ...EVENTS_2027]
    .map((event) => ({ ...event, overrides: YEAR_OVERRIDES[event.year]?.[event.title] }))
    .sort((left, right) => eventTime(left) - eventTime(right));
  const EVENT_YEARS = [...new Set(CHINESE_EVENTS.map((event) => event.year))];

  const EVENT_TRANSLATIONS = {
    "New Year's Day": {
      de: { title: "Neujahrstag", cn: "元旦 - Yuandan", tag: "Feiertag", summary: "Der chinesische Neujahrsfeiertag nach dem gregorianischen Kalender, meist mit kurzer Winterpause.", meaning: "Ein moderner nationaler Feiertag für Erholung, Reisen und den Start ins Kalenderjahr.", shelf: "Tee, Snacks, Geschenkboxen und schnelle Vorratsartikel." },
      zh: { title: "元旦", cn: "公历新年", tag: "法定假日", summary: "中国公历新年的法定假日，也是短暂的冬日休整。", meaning: "这是现代公共假日，适合休息、出行，也标志着新日历年的开始。", shelf: "茶、零食、礼盒，以及快速补齐家中常备食材。" }
    },
    "Laba Festival": {
      de: { title: "Laba-Fest", cn: "腊八节 - Laba", tag: "Laba-Congee", summary: "Der achte Tag des zwölften Mondmonats, bekannt für Laba-Brei und Wintersegen.", meaning: "Ein Auftakt Richtung Neujahr, verbunden mit Ernte, Dankbarkeit und der Vorbereitung auf das Frühlingsfest.", shelf: "Klebreis, rote Bohnen, Erdnüsse, Lotussamen, Jujuben und Getreide." },
      zh: { title: "腊八节", cn: "腊八粥", tag: "腊八粥", summary: "农历腊月初八，常以腊八粥和冬日祈福来迎接年味。", meaning: "它像春节前的信号，和收获、感恩、备年货的传统联系在一起。", shelf: "糯米、红豆、花生、莲子、红枣和杂粮。" }
    },
    "Spring Festival Eve": {
      de: { title: "Vorabend des Frühlingsfests", cn: "除夕 - Chuxi", tag: "Familienessen", summary: "Der Abend des großen Familienessens vor dem Mondneujahr.", meaning: "Die Familie kommt zur wichtigsten Mahlzeit des Jahres zusammen, bevor das neue Jahr begrüßt wird.", shelf: "Hotpot-Basen, Teigblätter für Dumplings, Nudeln, Saucen und festliche Süßigkeiten." },
      zh: { title: "除夕", cn: "团圆饭", tag: "团圆饭", summary: "农历新年前夜，是一年中最重要的团圆饭时间。", meaning: "家人围坐一桌，辞旧迎新，也把来年的祝福放进这顿饭里。", shelf: "火锅底料、饺子皮、面条、酱料和年节糖果。" }
    },
    "Spring Festival": {
      de: { title: "Frühlingsfest", cn: "春节 - Jahr des Feuer-Pferdes", tag: "Mondneujahr", summary: "Familienessen, rote Umschläge, Türspruch-Banner und Löwentänze prägen den ersten Tag des Mondjahres.", meaning: "Neuanfang, Familienzusammenkunft und Glück für das kommende Jahr.", shelf: "Langlebigkeitsnudeln, rote Umschläge, Süßigkeiten, Tee und Hotpot-Zutaten." },
      zh: { title: "春节", cn: "丙午马年", tag: "农历新年", summary: "团圆饭、红包、春联和舞狮，构成农历新年的第一天。", meaning: "春节代表新的开始、家人团聚，以及对新一年好运的祝愿。", shelf: "长寿面、红包、糖果、茶和火锅食材。" }
    },
    "Lantern Festival": {
      de: { title: "Laternenfest", cn: "元宵节 - Yuanxiao", tag: "Laternenabend", summary: "Zum Abschluss der Neujahrszeit gehören Laternen, Rätsel und Tangyuan.", meaning: "Der fünfzehnte Mondtag beendet die Neujahrsfeier mit Licht, Wiedersehen und runden Süßspeisen.", shelf: "Tangyuan, schwarzer Sesam, Erdnussfüllung, Ingwersirup und Papierlaternen." },
      zh: { title: "元宵节", cn: "灯谜与汤圆", tag: "元宵灯会", summary: "春节节期在灯笼、灯谜和汤圆中收尾。", meaning: "农历正月十五以光和团圆结束新年庆祝，圆形食物象征团聚。", shelf: "汤圆、黑芝麻、花生馅、姜糖水和纸灯笼。" }
    },
    "Zhonghe Festival": {
      de: { title: "Zhonghe-Fest", cn: "中和节 - Blauer Drache", tag: "Blauer Drache", summary: "Ein Fest im zweiten Mondmonat, verbunden mit Frühling, Land und Erntewünschen.", meaning: "Traditionell geht es um das Wecken des Drachen und die Bitte um Regen und gute Ernten.", shelf: "Reiskuchen, Frühlingssnacks, Tee und kleine Geschenke aus dem Vorratsregal." },
      zh: { title: "中和节", cn: "青龙节", tag: "青龙", summary: "农历二月的传统节日，和春天、土地与农事祈愿相关。", meaning: "民俗中有唤醒青龙、祈雨和祈求丰收的含义。", shelf: "米糕、春季点心、茶和适合送礼的常备食材。" }
    },
    "Qingming Festival": {
      de: { title: "Qingming-Fest", cn: "清明节 - Tag der Grabpflege", tag: "Ahnengedenken", summary: "Ein Frühlingstag für Ahnengedenken, Friedhofsbesuche und Spaziergänge im Freien.", meaning: "Ahnen erinnern, Gräber pflegen und den frühen Frühling bewusst wahrnehmen.", shelf: "Grüner Tee, Reismehl, Sesam, Frühlingssnacks und einfache Vorratsprodukte für die Familie." },
      zh: { title: "清明节", cn: "扫墓踏青", tag: "祭祖", summary: "清明是春日祭祖、扫墓，也适合外出踏青的日子。", meaning: "这个节日把纪念先人、整理墓地和感受早春联系在一起。", shelf: "绿茶、米粉、芝麻、春季点心和适合家人分享的基础食材。" }
    },
    "Labour Day": {
      de: { title: "Tag der Arbeit", cn: "劳动节 - Laodong Jie", tag: "Feiertag", summary: "Ein nationaler Feiertag und einer der großen Reisezeiträume in China.", meaning: "Ein moderner Feiertag für Arbeit, Erholung und Reisen im eigenen Land.", shelf: "Instantnudeln, Flaschentees, Reisesnacks und Picknick-Zutaten." },
      zh: { title: "劳动节", cn: "五一假期", tag: "法定假日", summary: "五一是中国重要的公共假期，也是全年主要出行时段之一。", meaning: "这是现代劳动者节日，也常被用来休息、短途旅行或家庭聚会。", shelf: "方便面、瓶装茶、旅行零食和野餐常备用品。" }
    },
    "Youth Day": {
      de: { title: "Tag der Jugend", cn: "青年节 - Qingnian Jie", tag: "Jugend", summary: "Ein moderner Gedenktag rund um Jugend, Bildung und die Bewegung des 4. Mai.", meaning: "Er würdigt junge Menschen und einen wichtigen Moment der modernen chinesischen Kulturgeschichte.", shelf: "Milchtee-Sets, Snacks, Süßigkeiten und schnelle Nudeln." },
      zh: { title: "青年节", cn: "五四青年节", tag: "青年", summary: "这个现代纪念日和青年、教育以及五四运动联系在一起。", meaning: "它纪念年轻人，也连接着中国现代文化史中的重要时刻。", shelf: "奶茶套装、零食、糖果和轻松快手的面食。" }
    },
    "Children's Day": {
      de: { title: "Kindertag", cn: "儿童节 - Ertong Jie", tag: "Kinder", summary: "Ein Tag für Kinder, oft mit Aktivitäten in Schule und Familie.", meaning: "Im Mittelpunkt stehen Kinder, Spielen, kleine Geschenke und einfache Feiern.", shelf: "Mochi, Jelly Cups, Pocky, Garnelenchips und Fruchtgetränke." },
      zh: { title: "儿童节", cn: "六一儿童节", tag: "儿童", summary: "儿童节通常在学校和家庭活动中庆祝。", meaning: "这一天围绕孩子、游戏、礼物和轻松的小庆祝展开。", shelf: "麻薯、果冻杯、Pocky、虾片和果味饮料。" }
    },
    "Dragon Boat Festival": {
      de: { title: "Drachenbootfest", cn: "端午节 - Duanwu", tag: "Zongzi-Saison", summary: "Drachenbootrennen, Zongzi und Bräuche rund um Qu Yuan.", meaning: "Das Fest erinnert an Qu Yuan und verbindet sommerliche Schutzbräuche mit Renntraditionen.", shelf: "Zongzi, Klebreis, Bambusblätter, rote Bohnen, Mungbohnen und gesalzenes Eigelb." },
      zh: { title: "端午节", cn: "粽子时节", tag: "粽子", summary: "端午节有龙舟赛、粽子，也和屈原故事及传统习俗有关。", meaning: "它纪念屈原，也包含夏季避邪、护身和竞渡传统。", shelf: "粽子、糯米、粽叶、红豆、绿豆和咸蛋黄。" }
    },
    "CPC Founding Day": {
      de: { title: "Gründungstag der KP Chinas", cn: "建党节 - Jiandang Jie", tag: "Gedenktag", summary: "Ein moderner politischer Gedenktag im offiziellen chinesischen Kalender.", meaning: "Ein offizieller Gedenktag, kein klassisches Familienfest.", shelf: "Geschenktees, Snackboxen und Vorratsprodukte für Treffen." },
      zh: { title: "建党节", cn: "中国共产党成立纪念日", tag: "纪念日", summary: "建党节是中国官方日历中的现代政治纪念日。", meaning: "它属于官方纪念日，并不是传统家庭节日。", shelf: "礼品茶、盒装点心和聚会常备食材。" }
    },
    "Ghost Month Begins": {
      de: { title: "Beginn des Geistermonats", cn: "鬼月 - Gui Yue", tag: "Geistermonat", summary: "Der siebte Mondmonat beginnt, verbunden mit Ahnen- und Geisterbräuchen.", meaning: "Eine Zeit für Opfergaben, Erinnerung und achtsames Verhalten im Volksglauben.", shelf: "Papierwaren für Rituale, soweit verfügbar, dazu Tee, Fruchtsnacks und Reis." },
      zh: { title: "鬼月开始", cn: "农历七月", tag: "鬼月", summary: "农历七月开始，在民俗中和祭祖、祭祀及亡灵习俗有关。", meaning: "这个时期常强调供奉、追思和谨慎的民俗行为。", shelf: "如有供应可选相关纸品，也有茶、水果零食和米。" }
    },
    "Qixi Festival": {
      de: { title: "Qixi-Fest", cn: "七夕节 - Doppel-Sieben", tag: "Qixi", summary: "Oft der chinesische Valentinstag genannt, verbunden mit der Geschichte von Kuhhirte und Weberin.", meaning: "Ein romantisches Fest über Wiedersehen, Sehnsucht und handwerkliches Geschick.", shelf: "Süßigkeiten zum Verschenken, Tee, Mochi, Bonbons und elegante Snackboxen." },
      zh: { title: "七夕节", cn: "牛郎织女", tag: "七夕", summary: "七夕常被称作中国情人节，源自牛郎织女的传说。", meaning: "它讲述相会、思念和巧手，也带有浪漫的节日气氛。", shelf: "适合送礼的甜点、茶、麻薯、糖果和精致零食盒。" }
    },
    "Ghost Festival": {
      de: { title: "Geisterfest", cn: "中元节 - Zhongyuan", tag: "Geisterfest", summary: "Der fünfzehnte Tag des Geistermonats, verbunden mit Opfergaben und Gedenken.", meaning: "Ein Volksbrauch, bei dem man Ahnen und wandernden Geistern Aufmerksamkeit schenkt.", shelf: "Reis, Tee, Obst, Süßigkeiten und einfache Vorratsprodukte für Opfergaben." },
      zh: { title: "中元节", cn: "盂兰盆相关民俗", tag: "中元", summary: "中元节在农历七月十五，和供奉、追思等习俗有关。", meaning: "民俗中会照顾祖先与游魂，表达记念与安抚。", shelf: "米、茶、水果、甜点和适合供奉风格的基础食材。" }
    },
    "Teachers' Day": {
      de: { title: "Lehrertag", cn: "教师节 - Jiaoshi Jie", tag: "Lehrkräfte", summary: "Ein moderner Gedenktag für Lehrkräfte und Bildung.", meaning: "Ein Tag für Respekt, Dankbarkeit und kleine Geschenke an Lehrerinnen und Lehrer.", shelf: "Geschenktees, Kekse, Süßigkeiten und Snackboxen." },
      zh: { title: "教师节", cn: "感谢师恩", tag: "教师", summary: "教师节是表达对老师和教育工作者敬意的现代节日。", meaning: "这一天适合表达尊重、感谢，也常会送上小礼物。", shelf: "礼品茶、饼干、糖果和盒装零食。" }
    },
    "Mid-Autumn Festival": {
      de: { title: "Mondfest", cn: "中秋节 - Mittherbstfest", tag: "Mondkuchen", summary: "Mondkuchen, Laternen und Familienessen unter dem Vollmond.", meaning: "Vollmond, Ernte, Familienzusammenkunft und Wünsche im Licht der Laternen.", shelf: "Mondkuchen, Lotuspaste, rote Bohnenpaste, Jasmintee, Oolong und Laternen." },
      zh: { title: "中秋节", cn: "月圆团圆", tag: "月饼", summary: "中秋节有月饼、灯笼，以及满月下的团圆饭。", meaning: "圆月象征收获、团圆，也承载着家人之间的祝福。", shelf: "月饼、莲蓉、红豆沙、茉莉花茶、乌龙茶和灯笼。" }
    },
    "National Day": {
      de: { title: "Nationalfeiertag", cn: "国庆节 - Guoqing Jie", tag: "Goldene Woche", summary: "Chinas Nationalfeiertag eröffnet die Goldene Woche.", meaning: "Ein moderner nationaler Feiertag und eine der größten Reisezeiten des Jahres.", shelf: "Reisesnacks, Flaschentees, Instantnudeln und Familienpackungen." },
      zh: { title: "国庆节", cn: "黄金周", tag: "黄金周", summary: "国庆节开启中国的黄金周假期。", meaning: "这是现代国家节日，也是全年最重要的出行时段之一。", shelf: "旅行零食、瓶装茶、方便面和家庭装常备食材。" }
    },
    "Double Ninth Festival": {
      de: { title: "Doppel-Neun-Fest", cn: "重阳节 - Chongyang", tag: "Langlebigkeit", summary: "Ein Tag rund um Ältere, Bergsteigen und Chrysanthemen.", meaning: "Respekt vor Älteren, Langlebigkeit, Herbstwanderungen und Chrysanthemen-Traditionen.", shelf: "Chrysanthementee, Trockenfrüchte, Reiskuchen, Kräutergetränke und Snacks zum Verschenken." },
      zh: { title: "重阳节", cn: "敬老与登高", tag: "长寿", summary: "重阳节和敬老、登高、赏菊等秋日习俗相关。", meaning: "它表达对长辈的尊重，也象征长寿、秋游和菊花传统。", shelf: "菊花茶、果干、米糕、草本饮品和礼品零食。" }
    },
    "Journalists' Day": {
      de: { title: "Journalistentag", cn: "记者节 - Jizhe Jie", tag: "Gedenktag", summary: "Ein moderner Gedenktag für einen Berufsstand im öffentlichen Kalender Chinas.", meaning: "Der Tag würdigt Journalismus und Medienschaffende.", shelf: "Schreibtisch-Snacks, Tee, Instantkaffee und schnelle Nudelbowls." },
      zh: { title: "记者节", cn: "新闻工作者日", tag: "纪念日", summary: "记者节是中国公共日历中的现代职业纪念日。", meaning: "它表达对新闻工作和媒体从业者的认可。", shelf: "办公零食、茶、速溶咖啡和快手面碗。" }
    },
    "Winter Solstice": {
      de: { title: "Wintersonnenwende", cn: "冬至 - Dongzhi", tag: "Tangyuan", summary: "Die Wintersonnenwende ist mit Speisen für das Zusammenkommen verbunden, zum Beispiel Tangyuan.", meaning: "Die längste Nacht wendet sich zu längeren Tagen; runde Speisen stehen für Zusammenhalt.", shelf: "Tangyuan, Klebreismehl, Ingwersirup, Sesampaste und wärmende Tees." },
      zh: { title: "冬至", cn: "冬至团圆", tag: "汤圆", summary: "冬至常和汤圆等团圆食物联系在一起。", meaning: "最长的夜晚之后白昼渐长，圆形食物象征团聚。", shelf: "汤圆、糯米粉、姜糖水、芝麻酱和暖身茶。" }
    }
  };

  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  }[char]));

  const DAY_MS = 24 * 60 * 60 * 1000;
  const tr = (key, params) => window.ChooI18n?.t(key, params) || key;
  const currentLanguage = () => window.ChooI18n?.getLanguage?.() || "en";
  const currentLocale = () => ({
    en: "en-US",
    de: "de-DE",
    zh: "zh-Hans-CN"
  }[currentLanguage()]);

  function viennaTodayTime() {
    const parts = new Intl.DateTimeFormat("en-CA", {
      timeZone: "Europe/Vienna",
      year: "numeric",
      month: "2-digit",
      day: "2-digit"
    }).formatToParts(new Date());
    const year = Number(parts.find((part) => part.type === "year")?.value);
    const month = Number(parts.find((part) => part.type === "month")?.value);
    const day = Number(parts.find((part) => part.type === "day")?.value);
    return Date.UTC(year, month - 1, day);
  }

  function eventTime(event) {
    const day = Number(event.date.match(/\d{2}$/)?.[0]);
    return Date.UTC(event.year, event.month - 1, day);
  }

  function eventCopy(event) {
    const lang = currentLanguage();
    return {
      ...event,
      ...(EVENT_TRANSLATIONS[event.title]?.[lang] || {}),
      ...(event.overrides?.[lang] || {})
    };
  }

  function formatEventDate(event) {
    const date = new Date(eventTime(event));
    if (currentLanguage() === "en") {
      return new Intl.DateTimeFormat("en-US", { month: "short", day: "2-digit", timeZone: "UTC" })
        .format(date)
        .replace(",", "")
        .toUpperCase();
    }
    const dayStyle = currentLanguage() === "zh" ? "numeric" : "2-digit";
    return new Intl.DateTimeFormat(currentLocale(), { month: "short", day: dayStyle, timeZone: "UTC" }).format(date);
  }

  function daysUntil(event) {
    return Math.round((eventTime(event) - viennaTodayTime()) / DAY_MS);
  }

  function dayDistanceLabel(event) {
    const days = daysUntil(event);
    if (days === 0) return tr("event.today");
    if (days === 1) return tr("event.tomorrow");
    if (days > 1) return tr("event.inDays", { days });
    if (days === -1) return tr("event.yesterday");
    return tr("event.daysAgo", { days: Math.abs(days) });
  }

  function upcomingEvents(minCount = 3) {
    const today = viennaTodayTime();
    const upcoming = CHINESE_EVENTS.filter((event) => eventTime(event) >= today);
    const source = upcoming.length ? upcoming : CHINESE_EVENTS;
    return source.slice(0, minCount);
  }

  const nextEvent = upcomingEvents(1)[0];
  let activeEventMonth = nextEvent?.month || Number(new Intl.DateTimeFormat("en-US", {
    timeZone: "Europe/Vienna",
    month: "numeric"
  }).format(new Date()));
  let activeEventYear = nextEvent?.year || EVENT_YEARS[EVENT_YEARS.length - 1];
  let activeEventMode = "upcoming";
  const mobileMonthQuery = window.matchMedia("(max-width: 980px)");

  function eventsForMonth(month, year = activeEventYear) {
    return CHINESE_EVENTS.filter((event) => event.year === year && event.month === month);
  }

  function monthName(month, style = "short") {
    return new Intl.DateTimeFormat(currentLocale(), { month: style, timeZone: "UTC" })
      .format(new Date(Date.UTC(activeEventYear, month - 1, 1)));
  }

  function updateEventYearUi() {
    const title = document.querySelector("[data-events-title]");
    if (title) {
      // The upcoming list can run across New Year (e.g. Dec 2026 -> Jan 2027): show "2026/27" then.
      let yearLabel = String(activeEventYear);
      if (activeEventMode === "upcoming") {
        const years = [...new Set(upcomingEvents(3).map((event) => event.year))].sort();
        if (years.length > 1) yearLabel = `${years[0]}/${String(years[years.length - 1]).slice(-2)}`;
        else if (years.length) yearLabel = String(years[0]);
      }
      title.textContent = tr("events.title", { year: yearLabel });
    }
    const label = document.querySelector("[data-event-year-label]");
    if (label) label.textContent = String(activeEventYear);
    const index = EVENT_YEARS.indexOf(activeEventYear);
    document.querySelectorAll("[data-event-year-step]").forEach((button) => {
      const step = Number(button.dataset.eventYearStep);
      const target = EVENT_YEARS[index + step];
      button.disabled = !target;
      button.setAttribute("aria-label", tr(step < 0 ? "events.prevYear" : "events.nextYear", { year: target || "" }));
    });
  }

  function setActiveEventYear(year) {
    if (!EVENT_YEARS.includes(year) || year === activeEventYear) return;
    activeEventYear = year;
    const next = upcomingEvents(1)[0];
    const firstOfYear = CHINESE_EVENTS.find((event) => event.year === year);
    activeEventMonth = next?.year === year ? next.month : firstOfYear?.month || 1;
    renderEventFilters();
    updateEventYearUi();
    renderEventsForMonth(activeEventMonth, true);
  }

  function renderEventFilters() {
    const wheel = document.querySelector("[data-event-wheel]");
    if (!wheel) return;
    wheel.innerHTML = MONTHS.map((month) => {
      const count = eventsForMonth(month.n).length;
      return `
        <button type="button" data-event-month="${month.n}">
          <b>${escapeHtml(monthName(month.n))}</b>
          <small>${count} ${escapeHtml(tr(count === 1 ? "event.one" : "event.many"))}</small>
        </button>
      `;
    }).join("");
    updateEventWheel();
  }

  function eventCard(event) {
    const copy = eventCopy(event);
    return `
      <li class="ev" data-event-month="${event.month}" data-event-year="${event.year}">
        <span class="ev__symbol" aria-hidden="true">${escapeHtml(event.symbol)}</span>
        <div class="ev__date"><span class="ev__d">${escapeHtml(formatEventDate(event))}</span><span class="ev__y">${event.year}</span><span class="ev__distance">${escapeHtml(dayDistanceLabel(event))}</span></div>
        <button class="ev__toggle" type="button" aria-expanded="false">
          <span class="ev__body">
            <span class="ev__title">${escapeHtml(copy.title)}</span>
            <span class="ev__cn">${escapeHtml(copy.cn)}</span>
            <span class="ev__summary">${escapeHtml(copy.summary)}</span>
          </span>
          <span class="ev__rsvp">${escapeHtml(copy.tag)} <span class="ev__chev" aria-hidden="true">+</span></span>
        </button>
        <div class="ev__details" aria-hidden="true">
          <div class="ev__details-inner">
            <div class="ev__detail"><strong>${escapeHtml(tr("event.meaning"))}</strong><span>${escapeHtml(copy.meaning)}</span></div>
            <div class="ev__detail"><strong>${escapeHtml(tr("event.shelf"))}</strong><span>${escapeHtml(copy.shelf)}</span></div>
          </div>
        </div>
      </li>
    `;
  }

  function renderEventList(events, emptyMessage, resetScroll = false) {
    const list = document.querySelector(".events__list");
    if (!list) return;
    list.classList.toggle("events__list--upcoming", activeEventMode === "upcoming");
    list.innerHTML = events.length
      ? events.map(eventCard).join("")
      : `<li class="events__empty">${escapeHtml(emptyMessage)}</li>`;
    if (resetScroll) {
      const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      list.scrollTo({ top: 0, behavior: reducedMotion ? "auto" : "smooth" });
    }
    const first = events[0];
    const currentDate = document.querySelector("[data-event-current-date]");
    const currentTitle = document.querySelector("[data-event-current-title]");
    if (currentDate) currentDate.textContent = first ? formatEventDate(first) : "";
    if (currentTitle) currentTitle.textContent = first ? eventCopy(first).title : tr("event.noUpcoming");
  }

  function renderEventsForMonth(month, resetScroll = false) {
    activeEventMode = "month";
    updateEventYearUi();
    renderEventList(eventsForMonth(month), tr("event.noMonth", { month: monthName(month, "long") }), resetScroll);
  }

  function renderUpcomingEvents(resetScroll = false) {
    activeEventMode = "upcoming";
    updateEventYearUi();
    renderEventList(upcomingEvents(3), tr("event.noUpcoming"), resetScroll);
  }

  function setActiveEventMonth(month) {
    activeEventMonth = month;
    updateEventWheel();
    renderEventsForMonth(month, true);
  }

  function updateEventWheel() {
    const wheel = document.querySelector("[data-event-wheel]");
    if (!wheel) return;
    const activeIndex = MONTHS.findIndex((month) => month.n === activeEventMonth);
    const rowHeight = 38;
    wheel.style.transform = mobileMonthQuery.matches ? "none" : `translateY(${-activeIndex * rowHeight}px)`;
    wheel.querySelectorAll("[data-event-month]").forEach((button) => {
      const distance = Math.abs(Number(button.dataset.eventMonth) - activeEventMonth);
      button.classList.toggle("is-active", distance === 0);
      button.classList.toggle("is-near", distance === 1);
    });
    if (mobileMonthQuery.matches) {
      const activeBtn = wheel.querySelector(".is-active");
      const track = activeBtn?.closest(".events__rail-track");
      if (activeBtn && track) {
        const left = activeBtn.offsetLeft - track.clientWidth / 2 + activeBtn.clientWidth / 2;
        track.scrollTo({ left, behavior: "smooth" });
      }
    }
  }

  function setupEventTimeline() {
    const list = document.querySelector(".events__list");
    const wheel = document.querySelector("[data-event-wheel]");
    if (!list || !wheel) return;
    const picker = wheel.parentElement;
    renderEventFilters();
    updateEventYearUi();
    renderUpcomingEvents();
    document.querySelectorAll("[data-event-year-step]").forEach((button) => {
      button.addEventListener("click", () => {
        const target = EVENT_YEARS[EVENT_YEARS.indexOf(activeEventYear) + Number(button.dataset.eventYearStep)];
        if (target) setActiveEventYear(target);
      });
    });
    const section = document.querySelector(".events");
    let ticking = false;
    let dragStartY = 0;
    let dragStartMonth = activeEventMonth;
    let dragging = false;
    const rowHeight = 38;

    const updateRail = () => {
      ticking = false;
      const cards = [...list.querySelectorAll(".ev")];
      const currentDate = document.querySelector("[data-event-current-date]");
      const currentTitle = document.querySelector("[data-event-current-title]");
      if (!cards.length || !section) return;
      const targetY = window.innerHeight * 0.48;
      let activeIndex = 0;
      let bestDistance = Infinity;
      cards.forEach((card, index) => {
        const rect = card.getBoundingClientRect();
        const cardCenter = rect.top + rect.height / 2;
        const distance = Math.abs(cardCenter - targetY);
        if (distance < bestDistance) {
          bestDistance = distance;
          activeIndex = index;
        }
      });
      const activeCard = cards[activeIndex];
      if (currentDate) currentDate.textContent = activeCard.querySelector(".ev__d")?.textContent || "";
      if (currentTitle) currentTitle.textContent = activeCard.querySelector(".ev__title")?.textContent || "";
      if (activeEventMode === "upcoming") {
        const cardMonth = Number(activeCard.dataset.eventMonth);
        const cardYear = Number(activeCard.dataset.eventYear);
        if (cardYear && cardYear !== activeEventYear) {
          activeEventYear = cardYear;
          activeEventMonth = cardMonth || activeEventMonth;
          renderEventFilters();
          updateEventYearUi();
        } else if (cardMonth && cardMonth !== activeEventMonth) {
          activeEventMonth = cardMonth;
          updateEventWheel();
        }
      }
    };

    const requestRailUpdate = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(updateRail);
    };

    wheel.addEventListener("click", (event) => {
      const button = event.target.closest("[data-event-month]");
      if (!button) return;
      setActiveEventMonth(Number(button.dataset.eventMonth));
      requestRailUpdate();
    });
    const startDrag = (event) => {
      if (mobileMonthQuery.matches) return;
      dragging = true;
      dragStartY = event.clientY;
      dragStartMonth = activeEventMonth;
      picker.classList.add("is-dragging");
      picker.setPointerCapture?.(event.pointerId);
    };
    const moveDrag = (event) => {
      if (!dragging) return;
      const deltaRows = Math.round((dragStartY - event.clientY) / rowHeight);
      const next = Math.min(12, Math.max(1, dragStartMonth + deltaRows));
      if (next !== activeEventMonth) {
        setActiveEventMonth(next);
        requestRailUpdate();
      }
    };
    const endDrag = (event) => {
      if (!dragging) return;
      dragging = false;
      picker.classList.remove("is-dragging");
      picker.releasePointerCapture?.(event.pointerId);
    };
    picker.addEventListener("pointerdown", startDrag);
    picker.addEventListener("pointermove", moveDrag);
    picker.addEventListener("pointerup", endDrag);
    picker.addEventListener("pointercancel", endDrag);

    list.addEventListener("click", (event) => {
      const button = event.target.closest(".ev__toggle");
      if (!button) return;
      const item = button.closest(".ev");
      const shouldOpen = !item.classList.contains("ev--open");
      list.querySelectorAll(".ev--open").forEach((openItem) => {
        openItem.classList.remove("ev--open");
        openItem.querySelector(".ev__toggle")?.setAttribute("aria-expanded", "false");
        openItem.querySelector(".ev__details")?.setAttribute("aria-hidden", "true");
      });
      if (shouldOpen) {
        item.classList.add("ev--open");
        button.setAttribute("aria-expanded", "true");
        item.querySelector(".ev__details")?.setAttribute("aria-hidden", "false");
      }
      requestRailUpdate();
    });
    updateRail();
    list.addEventListener("scroll", requestRailUpdate, { passive: true });
    window.addEventListener("scroll", requestRailUpdate, { passive: true });
    window.addEventListener("resize", requestRailUpdate);
    mobileMonthQuery.addEventListener("change", updateEventWheel);
  }

  function updateVisitStatus() {
    const status = document.querySelector("[data-status]");
    const text = document.querySelector("[data-status-text]");
    if (!status || !text) return;
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Europe/Vienna",
      weekday: "short",
      hour: "numeric",
      hourCycle: "h23"
    }).formatToParts(new Date());
    const weekday = parts.find((part) => part.type === "weekday")?.value;
    const hour = Number(parts.find((part) => part.type === "hour")?.value);
    const isOpen = weekday !== "Sun" && hour >= 9 && hour < 20;
    status.classList.toggle("status--open", isOpen);
    status.classList.toggle("status--closed", !isOpen);
    text.textContent = isOpen ? tr("status.openNow") : tr("status.closedNow");
  }

  function init() {
    setupEventTimeline();
    updateVisitStatus();
    window.ChooI18n?.onChange(() => {
      renderEventFilters();
      updateEventYearUi();
      if (activeEventMode === "upcoming") {
        renderUpcomingEvents(false);
      } else {
        renderEventsForMonth(activeEventMonth, false);
      }
      updateVisitStatus();
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();

/* ===== Store category buttons ===== */
(function () {
  // Imported from mam-brands-by-origin-2.xlsx. The file has origin data, not shelf/category data.
  const BRANDS_BY_ORIGIN = {
    Japan: ["TOKIMEKI", "KIKKOMAN", "NISSIN", "POCKY", "OBENTO", "HATAKOSEN", "AJINOMOTO", "OTAFUKU", "S&B", "YAMAMORI", "BANDAI", "AYUKO", "HIKARI MISO", "JADE TEMPLE", "ITO EN", "ITSUKI", "JP", "MEIJI", "SANRIO", "KEWPIE", "MORINAGA", "SAKURA", "GENJI", "POKKA", "MARUTOMO", "KIRIN", "BENTO", "NF", "DEATH NOTE", "KOIKEYA", "MEASTY SANRIO", "UHA", "MY HERO ACADEMIA", "KITKAT", "YAMASA", "INAKA", "HATSUNE MIKU", "JUJUTSU KAISEN", "MIYATA", "TOHATO", "GLICO", "SEIKI", "TEA TSUBOICHI", "SAVOUR", "ATOM", "PIGEON BRAND", "RIBON", "KANRO", "JELLY B", "TOKYO DESIGN", "SUKINA", "OBAP", "NITTO", "NATURE", "KADOYA", "FUJIYA", "HINODE", "ICHIEIFOODS", "ATTACK ON TITAN", "KUBOTA", "SANGARIA", "TOMOMASU", "MEASTY", "MIZKAN", "SUNTORY", "BULLDOG", "FUTUBA", "KOH", "WAKASHOU", "HISHIWAEN", "JUNJI ITO", "UJINOTSUYU", "MEJI", "YBC", "BOURBON", "YOKIMCHI", "CALBEE", "SAKUMA", "CHO CHO", "NETFLIX", "NEGISAN", "HAKUBAKU", "LINE FRIENDS BT", "POKEMON", "MEITO", "SOUBRY", "MOMOYA", "TAISHO", "Meito", "KitKat", "JP HARAYA", "SANTAPAI", "SPRING HAPPINESS", "HOUSE", "MISAKO", "SHIMONITA", "DAISHIN", "KASUGAI", "NIHON KAISUI", "NINBEN", "KAMADA", "HAYAKAWA", "SAILOR MOON", "KAORIYA", "BERSERK", "DETECTIVE CONAN", "ABYSTYLE", "SEKIRYU", "GARASHA", "MEIZHOUSHIKE", "TSUBOICHI", "ENSKY", "YAMAMA", "YUME NISHIKI", "YAMATO", "Cocolabu", "OTSUKA", "SUZUKIKOSEN", "MASTER SAUCE BBQ", "HAYIN", "NAMU", "NOBEL", "KURATA VEGAN", "SHINZU", "KOTOBUKI", "MARUTO", "SANTAPEI", "YAMAGEN", "WEL PAC", "SHIRAKIKU", "TAKESAN", "KONBU", "SHIN", "HANAMARUKI", "PINE", "DOLLYS", "SENJAKUAME", "KABAYA FOODS", "JP DAISHO", "MARUMIYA", "ORIHIRO", "DAILY", "ASAHI", "SHIMAYA", "HARUKA", "JADE TENMPLE", "INUYASHA", "FAIRY TAIL", "DR STONE", "HUNTER X HUNTER", "HACHI", "WAKAME", "MIYAMOTO", "TOILET-BOUND HANAKO-KUN", "HAIKYU", "CHAINSAW MAN", "PUELLA MAGI MADOKA MAGICA", "YUZUYA", "KIZAMI", "Miyata", "UBENESS", "WADAKYU", "POCARI"],
    "South Korea": ["SAMYANG", "SEMPIO", "NONGSHIM", "NBH", "OTTOGI", "QLOVE", "LOTTE", "BIBIGO", "YOPOKKI", "ORION", "KOREAN STREET", "PRB", "ALLGROO", "PEPERO", "CHOI'S", "DELAFFE", "JONGGA", "ENNJOI", "YOUNGPOONG", "WANG", "OTTOGI JIN", "PALDO", "HAITAI", "SUGARLOLO", "CHAJU", "CHUNGJUNGONE", "HY BTS", "O'FOOD", "SUNYOUNG", "DONGWON", "JOYTOFU", "CROWN", "CJW", "HBAF", "KWANGCHUN", "CJ", "PROBUNSIK", "SAMLIP", "WOONGJIN", "DELIEF", "HY", "DAEBAK", "EVERYDAZE", "ENNJOI DIY", "PORORO", "AJUMMA REPUBLIC", "BINGGRAE", "JANGSOO", "BLACK PINK", "JLD", "YANGBAN", "ASSI", "SUKHEE HAESOO", "NONGSHIM TAEKYUNG", "SEOJU", "SWEETMONSTER", "HWAGWABANG", "JANEJANE", "RICHY JINJU", "OTTOGI KIMCHI", "BANCHANDAJI", "SINGSONG", "SUNFLOWER", "OFOOD", "SQUID GAME", "BT21", "KR DEMISODA", "BTS", "WOONGJING FOODS", "GARAK", "SEOUL", "MISORI", "ILKWANG", "HARUHARU WONDER", "ANUA", "TORRIDEN", "KOREAN FOOD STYLE", "HARIM", "HANSUNG", "OBOK", "HEART", "POONGNYUN", "KWANGDONG", "ACHIM", "BOSUNG", "JINYANG", "YOONDONG", "HEARTY SPOON", "NBH KR", "LIMGANE", "SAJO", "PULMUONE", "KWANGCHEON", "Ottogi", "OUR HOME", "DANGNYANGI", "PINK FONG", "KOREA SEAFOOD"],
    China: ["LKK", "HAOLIYUAN", "HAIDILAO", "GOLDEN TURTLE", "ITA", "CHACHA", "Y&L", "BAIJIA", "WEILONG", "YULIN", "GOLDEN SAIL", "SHAN WAI SHAN", "MASTER KONG", "WU JIANG", "BAISHANZU", "SANFENG", "HADAY", "YUMEI", "CHI FOREST", "MOUNTAINS", "JML", "QDOL", "FARMER", "GANGFU", "WU CHUNG", "HIGH UP", "TIAN HU SHAN", "JING YI GEN", "KLKW", "WANT WANT QQ", "DOUBLE PANDA", "CN NFS", "CN WFY", "LV ZHENG FOOD", "KAILO", "SLINMY", "FOREWAY", "BEAR COMING", "LITTLE SHEEP", "JXJ", "GUA", "CN XXZ", "YJX FISH HOME BRAND", "CITYAROMA", "GZSL", "SHIH", "YUANFU", "WEIJUTE", "ITA-SAN", "LIU BIJU", "SHUITA", "HBS BBQ", "JIABAO", "COZZO", "HAGOROMO", "JEFI", "HOT CHIP", "SELECO", "DFSY", "WAHAHA AD", "MIPOPO", "BORAMBIO", "MAI WA", "KOOL", "YJPZ", "WEIPA", "WANDERFORT", "CHUNSI", "GOOSUN", "CRISPY FRAGRANCE GARDEN", "EAGLE COIN", "KR JARDIN", "POP MART", "FIVE HOLES", "WANGZHIHE", "QIU SHI", "SZECHUAN TIAN FU", "HUATIAN", "BESTORE", "WINGMAN", "SHENGYAO", "NARCISSUS", "BACO", "AKUAN", "NUTRI SNACK", "GY", "ZHONGJING", "HUAYANG", "LUOBAWANG", "LOUBAWANG", "YOU NI MIAN", "YIZHI", "MAOXIONG", "FTW", "AODA", "MABU", "ALLOY", "WAN JA SHAN", "FROZZ BT", "CN HUANG FEI HONG", "BESTORE BBQ", "DALI", "CN", "YILE", "LJ BROTHER HOTPOT", "KIREI", "PA", "CWZ", "AMOY", "WELLTOP", "CLH", "OBENTI", "HUANG LONG", "CHANGLISHENG", "KING OF PLUM", "GIANT TREE", "FLCK", "DOUBLE RINGS", "DIAMOND", "SUNWAVE", "LJ BROTHER HOTPOT BASE", "NONGSAO", "GE XIANG WENG", "FUXING", "CUIHONG", "CN LYX", "JINZAI", "WSY", "XIA", "CHIP", "JING FANG", "LJ BROTHER", "GREAT WALL", "GANYUAN", "DOUBLE COIN", "FAMOUS HOUSE", "CAMEL", "JINMI", "HENG SHOU TANG", "TYM", "CN BAIJIA", "CHIN", "LIUPO", "JIA FAN", "SOYSPRING", "CN YON HO", "DOYAL", "CHUANNAN", "UNIEAGLE", "OS", "NING PAGODA", "WEIYUEN", "LONGLIFE", "PANGNIU FOOD", "TAIGANG", "SHUANG LE", "SHENG XIANG ZHEN", "Chin Chin", "JIU LONG ZHAI", "HENG SHUN", "CHUN GUANG", "LONGKOU", "JIADUBAO", "FIRE BULL", "LITTLE MOONS", "YESHU", "WANG LAO JI", "COCO", "MALING", "SPESHOW", "STIK", "SUIRYU", "DAOXIANGCUN", "HAOXIANGNI", "TEANNAGOO"],
    Taiwan: ["WANT WANT", "TW", "TW Q", "UNIF", "TW QQ", "HT GOLDEN LABEL", "CHI SHENG", "TTL", "TW FH", "SZU SHEN PO", "GOLDEN LILY", "GOLDEN BOWL", "GOLDLEAF", "TW BULLHEAD", "GREENMAX", "WEI LIH", "ROYAL FAMILY", "GOLD LEAF", "GOLDEN LABEL", "TIN LUNG BRAND", "TW GGE", "TW IMEI", "BULLHEAD", "TAISUN"],
    Thailand: ["FLYING GOOSE", "HEALTHY BOY", "MAMA", "THAI DANCER", "AHG", "PANTAI", "COCK BRAND", "LOBO", "ROYAL ORIENT", "OISHI", "AROY", "THAI PRIDE", "MEGACHEF", "FISH WELL", "ROYAL THAI", "COZY", "MONIKA", "CALYPSO", "ASIAN BOY", "POR KWAN", "ROYAL TIGER", "SMILING FISH", "RANONG TEA", "AROY-D", "MAEPRANOM", "GOLDEN CHEF", "UNCLE BARN", "TARO", "RANONG", "TIPAROS", "X.O", "CARABAO", "MAE KRUA", "GREENDAY", "SQUID", "NIN JIOM", "GOLD PLUM", "JUBJUB", "MALI FLOWER", "NANG FAH", "RED BULL", "NAZIBA", "KOH-KAE", "NICE CHOICE", "AMPAWA", "KHAO SHONG", "KASET", "MAE NAPA", "MATAMUN", "SOUTH WORD", "JUMBO BRAND", "PORK KWAN", "ROYAL LION", "ROSNEUNG", "KUAKON", "SHINE FARM", "TWIN ELEPHANT", "CAP", "SKYBIRD", "KHY", "CHATRAMUNE", "MAE", "SAWAT", "PEAK", "UNCLE BARN'S", "NATUREGIFT"],
    Vietnam: ["BAMBOO TREE", "DH FOODS", "CUNG DINH", "ACECOOK", "VFRESH", "CHOLIMEX", "BAO LONG", "NONGLAMFOOD", "JHFOODS", "WENDJOE", "AN NHIEN", "VINH THUAN", "TAN HIEP PHAT", "CHAOKOH", "MINH LONG", "TOAN NAM", "TAM DUC", "RNONG", "THV", "SA GIANG", "TRUNG NGUYEN", "VINALY", "VIET NAM", "VF", "UNICA", "PENTA", "X", "MOTHER"],
    Indonesia: ["INDOMIE", "BALI KITCHEN", "PONDAN", "SUREE", "UDANG MAS", "KOPIKO", "GS", "GINGERBON", "KAKI TIGA", "BAIWEIZHAI", "ASLI", "BAKERDREAM", "KOEPOE", "ABC"],
    "Malaysia / Singapore": ["TIGER BALM", "SAU TAO", "PRIMA TASTE", "GOLD KILI", "HBS", "SIX FORTUNE", "SUPER", "DRINHO", "TAIYO", "MEE CHUN", "WAI WAI", "OH AIK GUAN", "C2", "TRA CHANG", "MAN CHONG LOONG", "YEO'S", "PATCHUN", "CHEE SENG", "DELI"],
    Philippines: ["MAMA SITA", "LADY BOBA", "CENTURY", "PROM", "LUCKY ME", "NUTSHOLIC", "DATU PUTI", "MARCA PINA", "SILVER SWAN", "OISHI MARTY", "UFC", "DAGUPAN", "ARGENTINA", "PINOY KITCHEN", "SKIN", "CHI CHI", "HAR HAR", "NAGARAYA", "SAVOY", "BOY BAWANG", "OK", "SPOON", "SESALI", "CARMEN", "MANG TOMAS", "FIL", "JC", "KOLOKO", "OK SNACKS", "UBE", "PILLOWS UBE", "REGENT"],
    "India / South Asia": ["TRS", "ASHOKA", "PATAK", "RUBICON", "ENCONA", "HEM", "SWAD", "PATAKS", "MAAZA", "Shan", "TILDA", "KTC", "MEHEK", "AMUTHA", "TEMPLE", "BIRDS", "RAJAH"]
  };

  function uniqueBrands(brands) {
    const seen = new Set();
    return brands.filter((brand) => {
      if (!brand || seen.has(brand)) return false;
      seen.add(brand);
      return true;
    });
  }

  const ALL_BRANDS = uniqueBrands(Object.values(BRANDS_BY_ORIGIN).flat());
  const ALL_BRAND_SET = new Set(ALL_BRANDS);

  function brandList(brands) {
    return uniqueBrands(brands.filter((brand) => ALL_BRAND_SET.has(brand)));
  }

  function originBrands(origins) {
    return uniqueBrands(origins.flatMap((origin) => BRANDS_BY_ORIGIN[origin] || []));
  }

  function remainingBrands(groups) {
    const used = new Set(groups.flat());
    return ALL_BRANDS.filter((brand) => !used.has(brand));
  }

  const BRAND_SEEDS = {
    instant: ["NISSIN", "SAMYANG", "NONGSHIM", "OTTOGI", "MAMA", "YOPOKKI", "YOUNGPOONG", "OTTOGI JIN", "PALDO", "YANGBAN", "PROBUNSIK", "DAEBAK", "OUR HOME", "BAIJIA", "MASTER KONG", "JML", "AKUAN", "LUOBAWANG", "LOUBAWANG", "YOU NI MIAN", "CN BAIJIA", "HAIDILAO", "LITTLE SHEEP", "UNIF", "WEI LIH", "CUNG DINH", "ACECOOK", "INDOMIE", "PRIMA TASTE", "WAI WAI", "SAU TAO", "LUCKY ME", "ASHOKA", "PATAK", "PATAKS"],
    snacks: ["TOKIMEKI", "POCKY", "HAOLIYUAN", "CHACHA", "WEILONG", "WANT WANT", "WANT WANT QQ", "LOTTE", "ORION", "PEPERO", "HAITAI", "CROWN", "HBAF", "SEOJU", "SWEETMONSTER", "HWAGWABANG", "MEIJI", "MORINAGA", "FUJIYA", "KOIKEYA", "UHA", "KITKAT", "TOHATO", "GLICO", "RIBON", "KANRO", "JELLY B", "KASUGAI", "YBC", "BOURBON", "CALBEE", "SAKUMA", "MEITO", "NOBEL", "PINE", "SENJAKUAME", "KABAYA FOODS", "ROYAL FAMILY", "JIABAO", "HOT CHIP", "BESTORE", "NUTRI SNACK", "CN HUANG FEI HONG", "GANYUAN", "LITTLE MOONS", "TARO", "GREENDAY", "KOH-KAE", "KHAO SHONG", "NICE CHOICE", "NAGARAYA", "BOY BAWANG", "KOPIKO", "GINGERBON", "PILLOWS UBE", "REGENT"],
    drinks: ["HATAKOSEN", "ITO EN", "POKKA", "KIRIN", "SANGARIA", "TOMOMASU", "SUNTORY", "TEA TSUBOICHI", "HISHIWAEN", "TSUBOICHI", "OTSUKA", "ASAHI", "POCARI", "QLOVE", "DELAFFE", "WOONGJIN", "BINGGRAE", "KR DEMISODA", "KWANGDONG", "CHI FOREST", "WAHAHA AD", "JIADUBAO", "WANG LAO JI", "COCO", "YESHU", "OISHI", "RANONG TEA", "RANONG", "CARABAO", "RED BULL", "CHATRAMUNE", "VFRESH", "TAN HIEP PHAT", "TRUNG NGUYEN", "GOLD KILI", "SUPER", "DRINHO", "C2", "YEO'S", "RUBICON", "MAAZA"],
    sauces: ["KIKKOMAN", "LKK", "FLYING GOOSE", "HEALTHY BOY", "AHG", "PANTAI", "LOBO", "MEGACHEF", "MAEPRANOM", "TIPAROS", "MAE KRUA", "SQUID", "AMPAWA", "POR KWAN", "MAMA SITA", "DATU PUTI", "SILVER SWAN", "UFC", "MANG TOMAS", "SEMPIO", "CHUNGJUNGONE", "O'FOOD", "OFOOD", "CJW", "OTAFUKU", "S&B", "YAMAMORI", "KEWPIE", "YAMASA", "KADOYA", "MIZKAN", "BULLDOG", "HINODE", "NINBEN", "KAMADA", "TAKESAN", "HACHI", "HADAY", "WAN JA SHAN", "WANGZHIHE", "SZECHUAN TIAN FU", "ZHONGJING", "CUIHONG", "LIUPO", "HENG SHUN", "AMOY", "BULLHEAD", "TW BULLHEAD", "DH FOODS", "CHOLIMEX", "BAO LONG", "BALI KITCHEN", "SUREE", "ABC", "TRS", "PATAK", "PATAKS", "ENCONA", "RAJAH", "Shan"],
    noodlesRice: ["OBENTO", "THAI DANCER", "BAMBOO TREE", "SAU TAO", "SIX FORTUNE", "WAI WAI", "TILDA", "ROYAL TIGER", "MALI FLOWER", "KASET", "COCK BRAND", "THAI PRIDE", "GOLDEN SAIL", "LONGKOU", "YUME NISHIKI", "SEKIRYU", "HAKUBAKU", "ITSUKI", "INAKA", "YAMAGEN", "WEL PAC", "SHIRAKIKU", "UNIF", "WEI LIH", "GOLDEN BOWL", "GOLDEN LILY", "MEE CHUN", "TRA CHANG"],
    pantry: ["AJINOMOTO", "HIKARI MISO", "MARUTOMO", "KONBU", "WAKAME", "HANAMARUKI", "MOMOYA", "MIYATA", "SHIMAYA", "DONGWON", "LADY BOBA", "CENTURY", "DAGUPAN", "ARGENTINA", "PONDAN", "KOEPOE", "UDANG MAS", "SWAD", "KTC", "SANRIO", "BANDAI", "POP MART", "TOKYO DESIGN"]
  };

  const BRAND_GROUPS = (() => {
    const instant = brandList(BRAND_SEEDS.instant);
    const snacks = brandList(BRAND_SEEDS.snacks);
    const drinks = brandList(BRAND_SEEDS.drinks);
    const sauces = brandList(BRAND_SEEDS.sauces);
    const noodlesRice = brandList(BRAND_SEEDS.noodlesRice);
    const pantry = uniqueBrands([...brandList(BRAND_SEEDS.pantry), ...remainingBrands([instant, snacks, drinks, sauces, noodlesRice])]);
    const rice = brandList(["TILDA", "ROYAL TIGER", "MALI FLOWER", "KASET", "COCK BRAND", "THAI PRIDE", "GOLDEN SAIL", "YUME NISHIKI", "SEKIRYU", "OBENTO", "THAI DANCER", "TRA CHANG", "SIX FORTUNE", "BAMBOO TREE", "HINODE"]);
    const drinksAlcohol = uniqueBrands([...drinks, ...brandList(["ASAHI", "KIRIN", "SUNTORY", "TTL", "GOLD LEAF"])]);
    const fresh = brandList(["JOYTOFU", "SOYSPRING", "PULMUONE", "KURATA VEGAN", "BIBIGO", "OTTOGI KIMCHI", "JONGGA", "WANG", "SHIRAKIKU", "ROYAL FAMILY", "SAMLIP", "ALLGROO", "HANAMARUKI"]);
    const frozen = brandList(["BIBIGO", "WANG", "PULMUONE", "AJINOMOTO", "SHIRAKIKU", "SAMLIP", "LITTLE MOONS", "ROYAL FAMILY", "CP"]);
    const tea = brandList(["ITO EN", "POKKA", "KIRIN", "SANGARIA", "TEA TSUBOICHI", "HISHIWAEN", "TSUBOICHI", "JIADUBAO", "WANG LAO JI", "OISHI", "RANONG TEA", "GOLD KILI", "CHATRAMUNE", "KWANGDONG"]);
    const tcm = brandList(["NIN JIOM", "TIGER BALM", "YULIN", "KWANGDONG", "JIADUBAO", "WANG LAO JI", "HENG SHOU TANG", "KAKI TIGA"]);

    return {
      instant,
      snacks,
      drinks,
      drinksAlcohol,
      sauces,
      rice,
      noodlesRice,
      pantry,
      fresh,
      frozen,
      tea,
      tcm,
      chineseClassics: brandList(["LKK", "HAOLIYUAN", "HAIDILAO", "GOLDEN TURTLE"]),
      vegan: brandList(["JOYTOFU", "PULMUONE", "SOYSPRING", "KIKKOMAN", "LKK", "TILDA", "KURATA VEGAN", "HIKARI MISO", "HANAMARUKI", "KONBU", "WAKAME", "LONGKOU", "BAMBOO TREE", "THAI DANCER", "TRS", "SWAD", "ASHOKA", "COCK BRAND", "AROY-D", "CHAOKOH", "SIX FORTUNE", "YUME NISHIKI", "SEKIRYU"]),
      hotPot: brandList(["HAIDILAO", "LITTLE SHEEP"]),
      spicy: brandList(["SAMYANG", "NONGSHIM", "MAMA", "FLYING GOOSE", "WEILONG", "CJ", "CHUNGJUNGONE", "O'FOOD", "OFOOD", "S&B", "SZECHUAN TIAN FU", "CUIHONG", "LIUPO", "CN HUANG FEI HONG", "HOT CHIP", "HAIDILAO", "LITTLE SHEEP", "MAEPRANOM", "PANTAI", "LOBO", "ENCONA", "YUMEI"]),
      gifts: brandList(["SANRIO", "BANDAI", "TOKYO DESIGN", "HAIDILAO", "DAOXIANGCUN", "HAOXIANGNI", "TEANNAGOO"])
    };
  })();

  const STORE_CATEGORIES = [
    {
      id: "instant",
      image: "assets/categories/instant.webp",
      imageInverted: "assets/categories/instan-inverte.webp",
      cardImage: "assets/categories/covers/instant.webp",
      desktopCardImage: "assets/categories/desktop/instant-desktop.webp",
      brands: BRAND_GROUPS.instant,
      copy: {
        en: { title: "Instant Noodles", items: ["Ramen & cup noodles", "Korean instant noodles", "Udon, pho & glass noodles", "Rice cake cups & quick bowls"] },
        de: { title: "Instant Nudeln", items: ["Ramen & Cup Noodles", "Koreanische Instantnudeln", "Udon, Pho & Glasnudeln", "Ricecake-Cups & schnelle Bowls"] },
        zh: { title: "方便面", items: ["拉面与杯面", "韩式方便面", "乌冬、河粉与粉丝", "年糕杯与快捷碗餐"] }
      }
    },
    {
      id: "snacks",
      image: "assets/categories/snacks-sweets.webp",
      imageInverted: "assets/categories/snacks-inverte.webp",
      cardImage: "assets/categories/covers/snack-sweet.webp",
      desktopCardImage: "assets/categories/desktop/snack-desktop.webp",
      brands: BRAND_GROUPS.snacks,
      copy: {
        en: { title: "Snacks & Sweets", items: ["Chips & savory snacks", "Candy, gummies & chocolate", "Cookies, Pocky & wafers", "Jelly, boba & dessert cups"] },
        de: { title: "Snacks & Süßigkeiten", items: ["Chips & Knabbereien", "Bonbons, Fruchtgummi & Schokolade", "Kekse, Pocky & Waffeln", "Jelly, Boba & Dessertbecher"] },
        zh: { title: "零食与甜点", items: ["薯片与咸味零食", "糖果、软糖与巧克力", "饼干、Pocky 与威化", "果冻、波霸与甜品杯"] }
      }
    },
    {
      id: "sauces",
      image: "assets/categories/sauces-seasoning.webp",
      imageInverted: "assets/categories/sauce-inverte.webp",
      cardImage: "assets/categories/covers/sauce.webp",
      desktopCardImage: "assets/categories/desktop/sauce-desktop.webp",
      brands: BRAND_GROUPS.sauces,
      copy: {
        en: { title: "Sauces & Seasoning", items: ["Soy sauce, fish sauce & vinegar", "Chili oil, gochujang & curry pastes", "Sesame oil & cooking oils", "Spices, blends & seasoning pastes"] },
        de: { title: "Saucen & Gewürze", items: ["Sojasauce, Fischsauce & Essig", "Chiliöl, Gochujang & Currypasten", "Sesamöl & Kochöle", "Gewürze, Mischungen & Würzpasten"] },
        zh: { title: "酱料与调味", items: ["酱油、鱼露与醋", "辣椒油、韩式辣酱与咖喱酱", "芝麻油与烹调用油", "香料、调味粉与酱料"] }
      }
    },
    {
      id: "rice",
      image: "assets/categories/noodles-rice.webp",
      imageInverted: "assets/categories/noodle-inverte.webp",
      cardImage: "assets/categories/covers/rice.webp",
      desktopCardImage: "assets/categories/desktop/rice-desktop.webp",
      brands: BRAND_GROUPS.rice,
      copy: {
        en: { title: "Rice", items: ["Jasmine rice & basmati rice", "Sushi rice & glutinous rice", "Cooked rice & rice cakes", "Rice paper & rice noodles"] },
        de: { title: "Reis", items: ["Jasminreis & Basmatireis", "Sushireis & Klebreis", "Gekochter Reis & Reiskuchen", "Reispapier & Reisnudeln"] },
        zh: { title: "米类", items: ["茉莉香米与巴斯马蒂米", "寿司米与糯米", "即食米饭与年糕", "米纸与米粉"] }
      }
    },
    {
      id: "drinks",
      image: "assets/categories/drinks.webp",
      imageInverted: "assets/categories/drinks-inverte.webp",
      cardImage: "assets/categories/covers/drinks.webp",
      desktopCardImage: "assets/categories/desktop/drink-desktop.webp",
      brands: BRAND_GROUPS.drinksAlcohol,
      copy: {
        en: { title: "Drinks & Alcohol", items: ["Soft drinks & fruit drinks", "Milk drinks, coffee & bubble tea", "Soju, sake & Asian wine", "Beer & alcohol-free drinks"] },
        de: { title: "Getränke & Alkohol", items: ["Softdrinks & Fruchtgetränke", "Milchdrinks, Kaffee & Bubble Tea", "Soju, Sake & asiatischer Wein", "Bier & alkoholfreie Drinks"] },
        zh: { title: "饮品与酒类", items: ["汽水与果味饮料", "奶饮、咖啡与珍珠奶茶", "烧酒、清酒与亚洲酒", "啤酒与无酒精饮品"] }
      }
    },
    {
      id: "fresh",
      image: "assets/categories/frish-logo-black.webp",
      cardImage: "assets/categories/covers/cooled.webp",
      desktopCardImage: "assets/categories/desktop/chilled-desktop.webp",
      brands: BRAND_GROUPS.fresh,
      copy: {
        en: { title: "Fresh & Chilled", items: ["Vegetables & herbs", "Tofu & soy products", "Buns, bao & dumpling wrappers", "Mochi & chilled desserts"] },
        de: { title: "Frisch & Kühlware", items: ["Gemüse & Kräuter", "Tofu & Sojaprodukte", "Buns, Bao & Dumpling-Teig", "Mochi & gekühlte Desserts"] },
        zh: { title: "新鲜与冷藏", items: ["蔬菜与香草", "豆腐与豆制品", "包子、刈包与饺子皮", "麻薯与冷藏甜点"] }
      }
    },
    {
      id: "frozen",
      image: "assets/categories/tk-logo-black.webp",
      cardImage: "assets/categories/covers/frozen.webp",
      desktopCardImage: "assets/categories/desktop/frozen-dekstop.webp",
      brands: BRAND_GROUPS.frozen,
      copy: {
        en: { title: "Frozen", items: ["Dumplings & gyoza", "Bao, buns & mochi ice cream", "Fish, seafood & meat", "Frozen vegetables & ready meals"] },
        de: { title: "Tiefkühl", items: ["Dumplings & Gyoza", "Bao, Buns & Mochi-Eis", "Fisch, Seafood & Fleisch", "Tiefkühlgemüse & Fertiggerichte"] },
        zh: { title: "冷冻食品", items: ["饺子与煎饺", "包子、馒头与麻薯冰淇淋", "鱼、海鲜与肉类", "冷冻蔬菜与即食餐"] }
      }
    },
    {
      id: "vegan",
      image: "assets/categories/vegan-logo-black.webp",
      cardImage: "assets/categories/covers/vegan.webp",
      desktopCardImage: "assets/categories/desktop/vegan-desktop.webp",
      brands: BRAND_GROUPS.vegan,
      copy: {
        en: { title: "Vegan Products", items: ["Tofu, seitan & bean products", "Vegan sauces & pastes", "Plant-based snacks & sweets", "Rice, noodles & cooking basics"] },
        de: { title: "Vegane Produkte", items: ["Tofu, Seitan & Bohnenprodukte", "Vegane Saucen & Pasten", "Pflanzliche Snacks & Süßigkeiten", "Reis, Nudeln & Kochbasics"] },
        zh: { title: "纯素产品", items: ["豆腐、面筋与豆制品", "纯素酱料与调味酱", "植物性零食与甜点", "米、面与烹饪基础食材"] }
      }
    },
    {
      id: "tea",
      image: "assets/categories/tee-logo-black.webp",
      cardImage: "assets/categories/covers/tee.webp",
      desktopCardImage: "assets/categories/desktop/tea-dekstop.webp",
      brands: BRAND_GROUPS.tea,
      copy: {
        en: { title: "Tea", items: ["Green tea, jasmine tea & oolong", "Matcha & milk tea", "Herbal and flower teas", "Tea sets & gift teas"] },
        de: { title: "Tee", items: ["Grüner Tee, Jasmintee & Oolong", "Matcha & Milchtee", "Kräuter- und Blütentees", "Teesets & Geschenktee"] },
        zh: { title: "茶", items: ["绿茶、茉莉茶与乌龙茶", "抹茶与奶茶", "草本茶与花茶", "茶具与礼盒茶"] }
      }
    },
    {
      id: "tcm",
      image: "assets/categories/tcm-logo-black.webp",
      cardImage: "assets/categories/covers/tcm.webp",
      desktopCardImage: "assets/categories/desktop/tcm-desktop.webp",
      brands: BRAND_GROUPS.tcm,
      copy: {
        en: { title: "TCM Products", items: ["Herbal teas & tonics", "Cough syrups & throat remedies", "Balms, ointments & topical care", "Warming drinks & medicinal pastes"] },
        de: { title: "TCM-Produkte", items: ["Kräutertees & Tonics", "Hustensäfte & Halsmittel", "Balsame, Salben & äußerliche Anwendungen", "Wärmende Getränke & Heilpasten"] },
        zh: { title: "中式养生产品", items: ["草本茶与补品", "止咳糖浆与润喉产品", "药膏、油膏与外用护理", "暖饮与药膳膏方"] }
      }
    },
    {
      id: "gifts",
      image: "assets/categories/gifts.webp",
      imageInverted: "assets/categories/gitfs-inverte.webp",
      cardImage: "assets/categories/covers/gift.webp",
      desktopCardImage: "assets/categories/desktop/gift-desktop.webp",
      brands: BRAND_GROUPS.gifts,
      copy: {
        en: { title: "Gift Sets", items: ["Tea & snack sets", "Character goods & small extras", "Tableware & kitchen tools", "Seasonal gift ideas"] },
        de: { title: "Geschenksets", items: ["Tee- & Snack-Sets", "Character-Ware & kleine Extras", "Geschirr & Küchenhelfer", "Saisonale Geschenkideen"] },
        zh: { title: "礼品套装", items: ["茶与零食礼盒", "角色商品与小物", "餐具与厨房工具", "季节礼品灵感"] }
      }
    }
  ];

  const STORE_HIGHLIGHTS = [
    {
      id: "chinese-classics",
      brands: BRAND_GROUPS.chineseClassics,
      copy: {
        en: {
          title: "Chinese Classics",
          intro: "A shortcut for classic Chinese home cooking, spread across sauces, rice, fresh and instant shelves.",
          items: ["Light & dark soy sauce", "Black vinegar & chili oil", "Shaoxing wine & sesame oil", "Rice, noodles & dumpling wrappers"]
        },
        de: {
          title: "Chinesische Klassiker",
          intro: "Eine Abkürzung für klassisch chinesisches Kochen, verteilt über Saucen, Reis, Frischware und Instant.",
          items: ["Helle & dunkle Sojasauce", "Schwarzer Essig & Chiliöl", "Shaoxing-Wein & Sesamöl", "Reis, Nudeln & Dumpling-Teig"]
        },
        zh: {
          title: "中式经典",
          intro: "适合经典中式家常菜的快捷选择，分布在酱料、米类、冷藏和方便面区域。",
          items: ["生抽与老抽", "黑醋与辣椒油", "绍兴酒与芝麻油", "米、面与饺子皮"]
        }
      }
    },
    {
      id: "hot-pot",
      image: "assets/categories/hotpot-logo-black.webp",
      brands: BRAND_GROUPS.hotPot,
      copy: {
        en: {
          title: "Hot Pot",
          intro: "Everything for a table full of broth, dips, noodles and add-ins.",
          items: ["Soup bases & chili pastes", "Dipping sauces & sesame paste", "Glass noodles, rice cakes & tofu", "Mushrooms, seaweed & canned vegetables"]
        },
        de: {
          title: "Hot Pot",
          intro: "Alles für einen Tisch mit Brühe, Dips, Nudeln und Einlagen.",
          items: ["Suppenbasen & Chilipasten", "Dip-Saucen & Sesampaste", "Glasnudeln, Reiskuchen & Tofu", "Pilze, Algen & Gemüsekonserven"]
        },
        zh: {
          title: "火锅",
          intro: "火锅汤底、蘸料、面类和配菜的一站式选择。",
          items: ["火锅底料与辣酱", "蘸料与芝麻酱", "粉丝、年糕与豆腐", "蘑菇、海藻与罐装蔬菜"]
        }
      }
    },
    {
      id: "spicy",
      image: "assets/categories/scharf-logo-black.webp",
      brands: BRAND_GROUPS.spicy,
      copy: {
        en: {
          title: "Spicy",
          intro: "For chili heat, numbing pepper and sharp condiments across the shelves.",
          items: ["Chili crisp & chili oil", "Gochujang & kimchi sauces", "Sichuan pepper & spice mixes", "Spicy ramen & snacks"]
        },
        de: {
          title: "Scharf",
          intro: "Für Chili-Schärfe, Sichuan-Prickeln und würzige Condiments aus mehreren Regalen.",
          items: ["Chili-Crisp & Chiliöl", "Gochujang & Kimchi-Saucen", "Sichuanpfeffer & Gewürzmischungen", "Scharfer Ramen & Snacks"]
        },
        zh: {
          title: "辣味选择",
          intro: "适合寻找辣椒香、麻味和重口调味的快捷选择。",
          items: ["辣椒脆与辣椒油", "韩式辣酱与泡菜酱", "花椒与香料混合", "辣味拉面与零食"]
        }
      }
    }
  ];

  const SVG_NS = "http://www.w3.org/2000/svg";

  const STORE_SELECTIONS = [...STORE_CATEGORIES, ...STORE_HIGHLIGHTS];
  const editorialGrid = document.querySelector("[data-store-editorial-grid]");
  const editorial = editorialGrid?.closest(".store-editorial");
  const editorialChips = document.querySelector("[data-store-editorial-chips]");
  const editorialControls = document.querySelector("[data-store-editorial-controls]");
  const editorialPrev = document.querySelector("[data-store-editorial-prev]");
  const editorialNext = document.querySelector("[data-store-editorial-next]");
  const editorialPage = document.querySelector("[data-store-editorial-page]");
  const modal = document.getElementById("store-category-modal");
  if (!modal || !editorialGrid) return;

  const modalIcon = modal.querySelector("[data-store-category-modal-icon]");
  const modalTitle = modal.querySelector("[data-store-category-modal-title]");
  const modalCount = modal.querySelector("[data-store-category-modal-count]");
  const modalIntro = modal.querySelector("[data-store-category-modal-intro]");
  const modalList = modal.querySelector("[data-store-category-modal-list]");
  const modalBrandsLabel = modal.querySelector("[data-store-category-modal-brands-label]");
  const modalBrands = modal.querySelector("[data-store-category-modal-brands]");
  const closeButton = modal.querySelector(".store-category-modal__close");
  const closeTargets = modal.querySelectorAll("[data-store-category-close]");

  let activeId = null;
  let lastFocus = null;
  let lockedScrollY = 0;
  let editorialPageIndex = 0;
  let editorialAutoTimer = 0;
  let editorialSlideTimer = 0;
  let editorialAutoPaused = false;
  let editorialAutoDirection = 1;
  let editorialWheelLocked = false;
  let editorialIsAnimating = false;
  const editorialPageSize = 6;
  const editorialAutoDelay = 5600;
  const editorialSlideDuration = 280;
  const editorialWheelThreshold = 36;
  const editorialDesktopQuery = window.matchMedia("(min-width: 721px)");
  const editorialMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  function getLang() {
    return window.ChooI18n?.getLanguage?.() || "en";
  }

  function tr(key, params) {
    return window.ChooI18n?.t?.(key, params) || key;
  }

  function getCopy(category) {
    return category.copy[getLang()] || category.copy.en;
  }

  function createSvgElement(tagName, attributes = {}) {
    const element = document.createElementNS(SVG_NS, tagName);
    Object.entries(attributes).forEach(([key, value]) => {
      element.setAttribute(key, String(value));
    });
    return element;
  }

  function appendShape(svg, tagName, attributes = {}) {
    const shape = createSvgElement(tagName, {
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2.8",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      ...attributes
    });
    svg.append(shape);
  }

  function createCategoryIcon(id) {
    const svg = createSvgElement("svg", {
      class: "category-icon-svg",
      viewBox: "0 0 64 64",
      "aria-hidden": "true",
      focusable: "false"
    });

    if (id === "instant") {
      appendShape(svg, "path", { d: "M22 29h20l-3 22H25l-3-22Z" });
      appendShape(svg, "path", { d: "M20 29h24" });
      appendShape(svg, "path", { d: "M25 37c4-3 8 3 12 0" });
      appendShape(svg, "path", { d: "M28 15c-4 4 4 6 0 10" });
      appendShape(svg, "path", { d: "M36 12c-4 4 4 7 0 11" });
      appendShape(svg, "path", { d: "M44 16c-4 4 4 6 0 10" });
    } else if (id === "snacks") {
      appendShape(svg, "path", { d: "M18 24l7-6h14l7 6v20l-7 6H25l-7-6V24Z" });
      appendShape(svg, "path", { d: "M25 18l4 8" });
      appendShape(svg, "path", { d: "M39 18l-4 8" });
      appendShape(svg, "circle", { cx: "32", cy: "37", r: "6" });
    } else if (id === "drinks") {
      appendShape(svg, "path", { d: "M25 14h14" });
      appendShape(svg, "path", { d: "M28 14v10l-5 8v18h18V32l-5-8V14" });
      appendShape(svg, "path", { d: "M23 34h18" });
      appendShape(svg, "path", { d: "M29 42h6" });
    } else if (id === "sauces") {
      appendShape(svg, "rect", { x: "26", y: "15", width: "12", height: "8", rx: "1.5" });
      appendShape(svg, "path", { d: "M24 23h16l3 27H21l3-27Z" });
      appendShape(svg, "path", { d: "M25 34h14" });
      appendShape(svg, "path", { d: "M30 41h4" });
    } else if (id === "rice" || id === "noodles-rice") {
      appendShape(svg, "path", { d: "M19 34h26l-4 14H23l-4-14Z" });
      appendShape(svg, "path", { d: "M17 34h30" });
      appendShape(svg, "path", { d: "M25 29c4-3 10-3 14 0" });
      appendShape(svg, "ellipse", { cx: "25", cy: "22", rx: "3", ry: "6" });
      appendShape(svg, "ellipse", { cx: "33", cy: "20", rx: "3", ry: "6" });
      appendShape(svg, "ellipse", { cx: "41", cy: "22", rx: "3", ry: "6" });
    } else if (id === "fresh") {
      appendShape(svg, "path", { d: "M18 34h28l-4 16H22l-4-16Z" });
      appendShape(svg, "path", { d: "M22 34l5-10h10l5 10" });
      appendShape(svg, "path", { d: "M29 25c-7-7-2-13 7-13 0 9-4 13-7 13Z" });
      appendShape(svg, "path", { d: "M35 25c5-5 10-5 13-1-5 5-10 6-13 1Z" });
    } else if (id === "frozen") {
      appendShape(svg, "path", { d: "M32 13v38" });
      appendShape(svg, "path", { d: "M16 22l32 20" });
      appendShape(svg, "path", { d: "M48 22L16 42" });
      appendShape(svg, "path", { d: "M25 18l7 6 7-6" });
      appendShape(svg, "path", { d: "M25 46l7-6 7 6" });
      appendShape(svg, "path", { d: "M18 31l9-2-2-9" });
      appendShape(svg, "path", { d: "M46 33l-9 2 2 9" });
    } else if (id === "tea") {
      appendShape(svg, "path", { d: "M20 31h24v9c0 7-5 11-12 11s-12-4-12-11v-9Z" });
      appendShape(svg, "path", { d: "M44 34h3c4 0 6 3 5 6-1 4-4 6-8 5" });
      appendShape(svg, "path", { d: "M19 51h27" });
      appendShape(svg, "path", { d: "M27 23c-4-4-2-9 5-10 0 6-2 9-5 10Z" });
      appendShape(svg, "path", { d: "M35 24c1-6 5-9 11-8-2 6-6 9-11 8Z" });
    } else if (id === "tcm") {
      appendShape(svg, "path", { d: "M25 17h14" });
      appendShape(svg, "path", { d: "M27 17v9l-6 7v18h22V33l-6-7v-9" });
      appendShape(svg, "path", { d: "M24 36h16" });
      appendShape(svg, "path", { d: "M28 43h8" });
      appendShape(svg, "path", { d: "M18 20c7 0 11 4 12 10-7 0-11-4-12-10Z" });
      appendShape(svg, "path", { d: "M46 19c-7 1-11 5-12 11 7-1 11-5 12-11Z" });
    } else if (id === "pantry") {
      appendShape(svg, "path", { d: "M22 22l8-8h14v38H22V22Z" });
      appendShape(svg, "path", { d: "M30 14v38" });
      appendShape(svg, "path", { d: "M22 22h22" });
      appendShape(svg, "path", { d: "M27 34h12" });
      appendShape(svg, "path", { d: "M27 41h8" });
    } else if (id === "chinese-classics") {
      appendShape(svg, "path", { d: "M19 34h26l-4 14H23l-4-14Z" });
      appendShape(svg, "path", { d: "M17 34h30" });
      appendShape(svg, "path", { d: "M22 22l26-8" });
      appendShape(svg, "path", { d: "M24 26l26-8" });
      appendShape(svg, "path", { d: "M28 39c4-3 8 3 12 0" });
    } else if (id === "vegan") {
      appendShape(svg, "path", { d: "M18 43c13 0 27-12 28-27-16 1-29 10-29 25 0 7 5 11 12 11" });
      appendShape(svg, "path", { d: "M23 43c5-9 12-16 23-27" });
      appendShape(svg, "path", { d: "M27 31c-4-5-8-7-13-7 1 10 6 16 15 17" });
    } else if (id === "hot-pot") {
      appendShape(svg, "path", { d: "M19 34h26l-3 16H22l-3-16Z" });
      appendShape(svg, "path", { d: "M17 34h30" });
      appendShape(svg, "path", { d: "M22 29h20" });
      appendShape(svg, "path", { d: "M26 18c-4 4 4 6 0 10" });
      appendShape(svg, "path", { d: "M35 16c-4 4 4 7 0 11" });
      appendShape(svg, "path", { d: "M44 19c-4 4 4 6 0 9" });
    } else if (id === "spicy") {
      appendShape(svg, "path", { d: "M22 42c9 4 20-1 24-12 2-6-1-11-6-12-1 10-8 18-18 24Z" });
      appendShape(svg, "path", { d: "M40 18c-1-5 2-8 7-8" });
      appendShape(svg, "path", { d: "M25 43c3 7 12 8 18 1" });
    } else if (id === "gifts") {
      appendShape(svg, "rect", { x: "18", y: "27", width: "28", height: "24", rx: "2" });
      appendShape(svg, "path", { d: "M16 27h32v-7H16v7Z" });
      appendShape(svg, "path", { d: "M32 20v31" });
      appendShape(svg, "path", { d: "M25 20c-6-5-1-11 7 0" });
      appendShape(svg, "path", { d: "M39 20c6-5 1-11-7 0" });
    } else {
      appendShape(svg, "circle", { cx: "29", cy: "25", r: "10" });
      appendShape(svg, "path", { d: "M15 49l14-15" });
      appendShape(svg, "path", { d: "M42 16v34" });
      appendShape(svg, "path", { d: "M36 20h12" });
      appendShape(svg, "path", { d: "M36 27h12" });
    }

    return svg;
  }

  function createCategoryVisual(category) {
    if (category.image) {
      const image = document.createElement("img");
      image.className = "category-icon-img";
      image.src = category.image;
      image.alt = "";
      image.decoding = "async";
      image.loading = "lazy";
      image.onerror = () => {
        image.replaceWith(createCategoryIcon(category.id));
      };
      return image;
    }

    return createCategoryIcon(category.id);
  }

  function createTileVisual(category) {
    const src = category.image || category.imageInverted;
    if (src) {
      const image = document.createElement("img");
      image.className = "category-icon-img";
      image.src = src;
      image.alt = "";
      image.decoding = "async";
      image.loading = "lazy";
      image.onerror = () => {
        if (image.dataset.fallback || !category.imageInverted) {
          image.replaceWith(createCategoryIcon(category.id));
          return;
        }
        image.dataset.fallback = "1";
        image.src = category.imageInverted;
      };
      return image;
    }
    return createCategoryIcon(category.id);
  }

  function brandSlug(brand) {
    return String(brand)
      .toLowerCase()
      .replace(/&/g, "and")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  const BRAND_LOGO_FILES = {
    "AHG": "AHG.webp",
    "AJINOMOTO": "ajinomot.webp",
    "BANDAI": "bandai.svg.webp",
    "BIBIGO": "bibigo.webp",
    "CHACHA": "chacha.webp",
    "COCK BRAND": "cock-brand.webp",
    "DAOXIANGCUN": "Daoxiangcun.webp",
    "FLYING GOOSE": "flyinggoose.webp",
    "GOLDEN TURTLE": "Golden-Turtle.webp",
    "HAIDILAO": "haidilao.webp",
    "HAOLIYUAN": "haoliyuan.webp",
    "HAOXIANGNI": "haoxiangni.webp",
    "HATAKOSEN": "hata.webp",
    "HEALTHY BOY": "healthyboybrand.webp",
    "ITO EN": "ITOEN.webp",
    "JIADUBAO": "JIADUBAO.webp",
    "JOYTOFU": "joytofu.webp",
    "KASET": "kaset.webp",
    "KIKKOMAN": "kikkoman.webp",
    "KIRIN": "kirinibachi.webp",
    "KWANGDONG": "kwangdong.webp",
    "KURATA VEGAN": "kurata.webp",
    "LITTLE SHEEP": "little-sheep.webp",
    "LKK": "lkk.webp",
    "MALI FLOWER": "maliflower.webp",
    "MAMA": "mama.webp",
    "NIN JIOM": "nin-jiom.webp",
    "NISSIN": "nissin-logo.webp",
    "NONGSHIM": "nongshim.webp",
    "OTTOGI": "ottogi.webp",
    "POCKY": "pocky.webp",
    "POKKA": "pokka.webp",
    "PULMUONE": "pulmuone.webp",
    "ROYAL TIGER": "royaltiger.webp",
    "SAMYANG": "samyang.webp",
    "SANRIO": "Sanrio.webp",
    "SANGARIA": "sangaria.webp",
    "SHIRAKIKU": "shirakiku.webp",
    "SOYSPRING": "soyspring.webp",
    "TEANNAGOO": "teannagoo.webp",
    "TILDA": "tilda.webp",
    "TOKIMEKI": "tokimeki.webp",
    "TOKYO DESIGN": "tokoyo-design.webp",
    "TSUBOICHI": "tsubochi.webp",
    "TEA TSUBOICHI": "tsubochi.webp",
    "WANG": "wang.webp",
    "WEILONG": "weilong.webp",
    "YULIN": "yulin.webp",
    "TIGER BALM": "tiger-balm.webp"
  };

  function brandLogoSrc(brand) {
    const file = BRAND_LOGO_FILES[brand];
    return file ? `assets/marken/${file}` : null;
  }

  const BRAND_LOGO_SCALES = {
    "MAMA": 1.51,
    "SAMYANG": 1.05,
    "HAOLIYUAN": 1.54,
    "POCKY": 1.37,
    "KIKKOMAN": 1.62,
    "LKK": 1.40,
    "FLYING GOOSE": 1.62,
    "HEALTHY BOY": 1.62,
    "AHG": 1.40,
    "TILDA": 1.40,
    "ROYAL TIGER": 1.40,
    "MALI FLOWER": 1.40,
    "BIBIGO": 1.38,
    "WANG": 0.90,
    "PULMUONE": 1.44,
    "SHIRAKIKU": 1.32,
    "JOYTOFU": 1.40,
    "SOYSPRING": 1.40,
    "ITO EN": 1.50,
    "POKKA": 1.60,
    "KIRIN": 1.40,
    "SANGARIA": 1.50,
    "TEA TSUBOICHI": 1.20,
    "TSUBOICHI": 1.20,
    "KURATA VEGAN": 1.40,
    "TOKIMEKI": 1.30,
    "WEILONG": 1.40,
    "KWANGDONG": 1.24,
    "YULIN": 1.50,
    "TIGER BALM": 1.40,
    "LITTLE SHEEP": 1.60,
    "HAIDILAO": 1.20,
    "HAOXIANGNI": 1.60,
    "DAOXIANGCUN": 1.25,
    "BANDAI": 0.95,
    "TOKYO DESIGN": 1.20,
    "GOLDEN TURTLE": 1.28
  };

  function brandInitials(brand) {
    const parts = String(brand)
      .split(/[\s·\-_/]+/)
      .filter(Boolean);
    if (!parts.length) return "?";
    if (parts.length === 1) {
      const word = parts[0];
      if (word.length <= 3) return word.toUpperCase();
      return word.slice(0, 2).toUpperCase();
    }
    return parts.slice(0, 3).map((part) => part[0]).join("").toUpperCase();
  }

  function createBrandTile(brand) {
    const tile = document.createElement("li");
    tile.className = "brand-tile";
    tile.setAttribute("title", brand);

    const mark = document.createElement("span");
    mark.className = "brand-tile__mark";
    mark.setAttribute("aria-hidden", "true");

    const initials = brandInitials(brand);
    const initialSpan = document.createElement("span");
    initialSpan.className = "brand-tile__initials";
    initialSpan.textContent = initials;
    if (initials.length >= 3) initialSpan.classList.add("brand-tile__initials--small");
    mark.append(initialSpan);

    const logoSrc = brandLogoSrc(brand);
    if (logoSrc) {
      const img = document.createElement("img");
      img.className = "brand-tile__logo";
      img.src = logoSrc;
      img.alt = brand;
      img.decoding = "async";
      img.loading = "lazy";
      const scale = BRAND_LOGO_SCALES[brand];
      if (scale) img.style.transform = `scale(${scale})`;
      img.onerror = () => { img.remove(); };
      img.onload = () => {
        mark.classList.add("brand-tile__mark--has-logo");
        initialSpan.hidden = true;
      };
      mark.append(img);
    }

    const name = document.createElement("span");
    name.className = "brand-tile__name";
    name.textContent = brand;

    tile.append(mark, name);
    return tile;
  }

  function buildBrandPreview(brands, sampleSize = 3) {
    if (!brands || !brands.length) return "";
    const sample = brands.slice(0, sampleSize).join(" · ");
    const remaining = Math.max(brands.length - sampleSize, 0);
    if (remaining <= 0) return sample;
    return tr("categories.brandPreview", { brands: sample, count: remaining });
  }

  function getEditorialTotalPages() {
    return Math.max(Math.ceil(STORE_CATEGORIES.length / editorialPageSize), 1);
  }

  function isEditorialCarouselActive() {
    return editorialDesktopQuery.matches && STORE_CATEGORIES.length > editorialPageSize;
  }

  function canAnimateEditorialPage() {
    return isEditorialCarouselActive() && !editorialMotionQuery.matches;
  }

  function clearEditorialSlideState() {
    if (editorialSlideTimer) {
      window.clearTimeout(editorialSlideTimer);
      editorialSlideTimer = 0;
    }
    editorialIsAnimating = false;
    editorialGrid.classList.remove("is-slide-deck", "is-slide-active");
    editorialGrid.removeAttribute("data-slide-direction");
    editorialGrid.style.height = "";
  }

  function getEditorialVisibleCategories(pageIndex = editorialPageIndex) {
    if (!isEditorialCarouselActive()) return STORE_CATEGORIES;
    const start = pageIndex * editorialPageSize;
    return STORE_CATEGORIES.slice(start, start + editorialPageSize);
  }

  function createEditorialTile(category) {
    const copy = getCopy(category);
    const button = document.createElement("button");
    const media = document.createElement("span");
    const body = document.createElement("span");
    const name = document.createElement("span");
    const sub = document.createElement("span");

    button.type = "button";
    button.className = "tile";
    if (category.cardImage || category.desktopCardImage) button.classList.add("tile--cover");
    button.dataset.storeEditorial = category.id;
    button.setAttribute("aria-haspopup", "dialog");
    button.setAttribute("aria-controls", "store-category-modal");
    button.setAttribute("aria-label", tr("categories.open", { category: copy.title }));

    media.className = "tile__media";
    media.append(createTileVisual(category));
    if (category.cardImage) {
      const cover = document.createElement("img");
      cover.className = "tile__cover tile__cover--mobile";
      cover.src = category.cardImage;
      cover.alt = "";
      cover.decoding = "async";
      cover.loading = "lazy";
      cover.onerror = () => {
        if (!category.desktopCardImage) button.classList.remove("tile--cover");
        cover.remove();
      };
      button.append(cover);
    }
    if (category.desktopCardImage) {
      const desktopCover = document.createElement("img");
      desktopCover.className = "tile__cover tile__cover--desktop";
      desktopCover.src = category.desktopCardImage;
      desktopCover.alt = "";
      desktopCover.decoding = "async";
      desktopCover.loading = "lazy";
      desktopCover.onerror = () => {
        desktopCover.remove();
      };
      button.append(desktopCover);
    }

    body.className = "tile__body";
    name.className = "tile__name";
    name.textContent = copy.title;

    sub.className = "tile__sub";
    sub.textContent = buildBrandPreview(category.brands, 2);

    body.append(name, sub);
    button.append(media, body);
    button.addEventListener("click", () => openModal(category.id, button));
    return button;
  }

  function createEditorialSlidePage(categories, type) {
    const page = document.createElement("div");
    page.className = `store-editorial__slide-page store-editorial__slide-page--${type}`;
    categories.forEach((category) => {
      page.append(createEditorialTile(category));
    });
    return page;
  }

  function renderEditorialGrid() {
    if (!editorialGrid) return;
    clearEditorialSlideState();
    editorialGrid.textContent = "";
    editorialGrid.setAttribute("aria-label", tr("categories.tablist"));

    const useCarousel = isEditorialCarouselActive();
    const totalPages = useCarousel ? getEditorialTotalPages() : 1;
    editorialPageIndex = Math.min(editorialPageIndex, totalPages - 1);
    const visibleCategories = getEditorialVisibleCategories();

    if (editorialControls) editorialControls.hidden = !useCarousel;
    if (editorialPrev) {
      editorialPrev.hidden = !useCarousel;
      editorialPrev.disabled = editorialPageIndex === 0;
      editorialPrev.setAttribute("aria-label", tr("categories.carouselPrev"));
    }
    if (editorialNext) {
      editorialNext.hidden = !useCarousel;
      editorialNext.disabled = editorialPageIndex >= totalPages - 1;
      editorialNext.setAttribute("aria-label", tr("categories.carouselNext"));
    }
    if (editorialPage) editorialPage.textContent = `${editorialPageIndex + 1} / ${totalPages}`;

    visibleCategories.forEach((category) => {
      editorialGrid.append(createEditorialTile(category));
    });
  }

  function renderEditorialChips() {
    if (!editorialChips) return;
    editorialChips.textContent = "";
    editorialChips.setAttribute("aria-label", tr("categories.featuredAria"));

    STORE_HIGHLIGHTS.forEach((highlight) => {
      const copy = getCopy(highlight);
      const button = document.createElement("button");
      const icon = document.createElement("span");
      const name = document.createElement("span");

      button.type = "button";
      button.className = "store-highlight store-highlight--editorial";
      button.dataset.storeEditorialPick = highlight.id;
      button.setAttribute("aria-haspopup", "dialog");
      button.setAttribute("aria-controls", "store-category-modal");
      button.setAttribute("aria-label", tr("categories.open", { category: copy.title }));

      icon.className = "store-highlight__icon";
      icon.append(highlight.image ? createCategoryVisual(highlight) : createCategoryIcon(highlight.id));

      name.className = "store-highlight__name";
      name.textContent = copy.title;

      button.append(icon, name);
      button.addEventListener("click", () => openModal(highlight.id, button));
      editorialChips.append(button);
    });
  }

  function setEditorialPage(nextPage, options = {}) {
    const { wrap = false, resetAuto = true, animate = true } = options;
    if (editorialIsAnimating) return;
    const totalPages = getEditorialTotalPages();
    const previousPage = editorialPageIndex;
    const targetPage = wrap
      ? (nextPage + totalPages) % totalPages
      : Math.max(0, Math.min(nextPage, totalPages - 1));
    if (targetPage === previousPage) {
      if (resetAuto) restartEditorialAuto();
      return;
    }
    const direction = targetPage > previousPage ? "next" : "prev";
    const useAnimation = animate && canAnimateEditorialPage();

    function updateAutoDirection() {
      if (targetPage >= totalPages - 1) {
        editorialAutoDirection = -1;
      } else if (targetPage <= 0) {
        editorialAutoDirection = 1;
      }
    }

    function applyPage() {
      editorialPageIndex = targetPage;
      updateAutoDirection();
      renderEditorialGrid();
      if (resetAuto) restartEditorialAuto();
    }

    if (!useAnimation) {
      applyPage();
      return;
    }

    stopEditorialAuto();
    clearEditorialSlideState();
    editorialIsAnimating = true;
    editorialGrid.style.height = `${editorialGrid.offsetHeight}px`;
    editorialGrid.textContent = "";
    editorialGrid.dataset.slideDirection = direction;
    editorialGrid.classList.add("is-slide-deck");
    editorialGrid.append(
      createEditorialSlidePage(getEditorialVisibleCategories(previousPage), "current"),
      createEditorialSlidePage(getEditorialVisibleCategories(targetPage), "incoming")
    );
    window.requestAnimationFrame(() => {
      editorialGrid.classList.add("is-slide-active");
    });
    editorialSlideTimer = window.setTimeout(applyPage, editorialSlideDuration);
  }

  function stopEditorialAuto() {
    if (!editorialAutoTimer) return;
    window.clearInterval(editorialAutoTimer);
    editorialAutoTimer = 0;
  }

  function startEditorialAuto() {
    stopEditorialAuto();
    if (!isEditorialCarouselActive() || editorialAutoPaused || !modal.hidden) return;
    editorialAutoTimer = window.setInterval(() => {
      if (!isEditorialCarouselActive() || editorialAutoPaused || !modal.hidden) return;
      const totalPages = getEditorialTotalPages();
      let nextPage = editorialPageIndex + editorialAutoDirection;
      if (nextPage >= totalPages) {
        editorialAutoDirection = -1;
        nextPage = editorialPageIndex - 1;
      } else if (nextPage < 0) {
        editorialAutoDirection = 1;
        nextPage = editorialPageIndex + 1;
      }
      setEditorialPage(nextPage, { resetAuto: false });
    }, editorialAutoDelay);
  }

  function restartEditorialAuto() {
    stopEditorialAuto();
    startEditorialAuto();
  }

  function setEditorialAutoPaused(paused) {
    editorialAutoPaused = paused;
    if (paused) {
      stopEditorialAuto();
    } else {
      startEditorialAuto();
    }
  }

  function handleEditorialWheel(event) {
    if (!isEditorialCarouselActive() || editorialWheelLocked) return;
    const horizontal = Math.abs(event.deltaX) > Math.abs(event.deltaY) && Math.abs(event.deltaX) > editorialWheelThreshold;
    if (!horizontal) return;

    event.preventDefault();
    editorialWheelLocked = true;
    setEditorialPage(editorialPageIndex + (event.deltaX > 0 ? 1 : -1));
    window.setTimeout(() => {
      editorialWheelLocked = false;
    }, 520);
  }

  function renderModal() {
    if (!activeId || !modalIcon || !modalTitle || !modalCount || !modalList) return;
    const category = STORE_SELECTIONS.find((entry) => entry.id === activeId) || STORE_CATEGORIES[0];
    const copy = getCopy(category);

    if (closeButton) closeButton.setAttribute("aria-label", tr("categories.close"));
    modalIcon.textContent = "";
    modalIcon.append(createCategoryVisual(category));
    modalTitle.textContent = copy.title;
    modalCount.textContent = tr("categories.itemCount", { count: copy.items.length });
    if (modalIntro) modalIntro.textContent = copy.intro || tr("categories.modalIntro");
    modalList.textContent = "";

    copy.items.forEach((item) => {
      const listItem = document.createElement("li");
      listItem.textContent = item;
      modalList.append(listItem);
    });

    if (modalBrands && modalBrandsLabel) {
      modalBrands.textContent = "";
      modalBrands.classList.add("brand-tile-grid");
      const brandLimit = category.id === "gifts" ? 8 : 5;
      const brands = (category.brands || []).slice(0, brandLimit);
      if (brands.length) {
        modalBrandsLabel.textContent = tr("categories.brandsLabel");
        modalBrandsLabel.hidden = false;
        modalBrands.hidden = false;
        brands.forEach((brand) => {
          modalBrands.append(createBrandTile(brand));
        });
      } else {
        modalBrandsLabel.hidden = true;
        modalBrands.hidden = true;
      }
    }
  }

  function lockPageScroll() {
    if (document.body.classList.contains("store-category-modal-open")) return;
    lockedScrollY = window.scrollY || document.documentElement.scrollTop || 0;
    document.documentElement.classList.add("store-category-modal-open");
    document.body.classList.add("store-category-modal-open");
    document.body.style.position = "fixed";
    document.body.style.top = `-${lockedScrollY}px`;
    document.body.style.right = "0";
    document.body.style.left = "0";
    document.body.style.width = "100%";
  }

  function unlockPageScroll() {
    const targetScrollY = lockedScrollY;
    const html = document.documentElement;
    const previousScrollBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    document.documentElement.classList.remove("store-category-modal-open");
    document.body.classList.remove("store-category-modal-open");
    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.right = "";
    document.body.style.left = "";
    document.body.style.width = "";
    try {
      window.scrollTo(0, targetScrollY);
    } catch (error) {
      document.documentElement.scrollTop = targetScrollY;
      document.body.scrollTop = targetScrollY;
    }
    lockedScrollY = 0;
    window.requestAnimationFrame(() => {
      html.style.scrollBehavior = previousScrollBehavior;
    });
  }

  function openModal(id, sourceButton) {
    if (!STORE_SELECTIONS.some((category) => category.id === id)) return;
    stopEditorialAuto();
    activeId = id;
    lastFocus = sourceButton || document.activeElement;
    renderModal();
    modal.hidden = false;
    modal.setAttribute("aria-hidden", "false");
    lockPageScroll();
    window.requestAnimationFrame(() => closeButton?.focus());
  }

  function closeModal() {
    if (modal.hidden) return;
    modal.hidden = true;
    modal.setAttribute("aria-hidden", "true");
    try {
      unlockPageScroll();
    } catch (error) {
      document.documentElement.classList.remove("store-category-modal-open");
      document.body.classList.remove("store-category-modal-open");
      document.body.style.position = "";
      document.body.style.top = "";
      document.body.style.right = "";
      document.body.style.left = "";
      document.body.style.width = "";
      lockedScrollY = 0;
    }
    activeId = null;
    if (lastFocus && document.contains(lastFocus)) {
      lastFocus.focus();
    }
    lastFocus = null;
    startEditorialAuto();
  }

  closeTargets.forEach((target) => {
    target.addEventListener("click", (event) => {
      event.preventDefault();
      closeModal();
    });
  });

  document.addEventListener("keydown", (event) => {
    if (modal.hidden) return;
    if (event.key === "Escape") {
      closeModal();
      return;
    }
    if (event.key !== "Tab") return;
    const focusable = [...modal.querySelectorAll("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
      .filter((element) => !element.hasAttribute("disabled"));
    if (!focusable.length) return;
    const first = focusable[0];
    const last = focusable[focusable.length - 1];
    if (event.shiftKey && document.activeElement === first) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && document.activeElement === last) {
      event.preventDefault();
      first.focus();
    }
  });

  editorialPrev?.addEventListener("click", () => setEditorialPage(editorialPageIndex - 1));
  editorialNext?.addEventListener("click", () => setEditorialPage(editorialPageIndex + 1));
  editorialGrid.addEventListener("wheel", handleEditorialWheel, { passive: false });
  editorial?.addEventListener("mouseenter", () => setEditorialAutoPaused(true));
  editorial?.addEventListener("mouseleave", () => setEditorialAutoPaused(false));
  editorial?.addEventListener("focusin", () => setEditorialAutoPaused(true));
  editorial?.addEventListener("focusout", () => {
    window.requestAnimationFrame(() => {
      if (!editorial.contains(document.activeElement)) setEditorialAutoPaused(false);
    });
  });

  function handleEditorialViewportChange() {
    editorialPageIndex = 0;
    editorialAutoDirection = 1;
    renderEditorialGrid();
    restartEditorialAuto();
  }

  if (typeof editorialDesktopQuery.addEventListener === "function") {
    editorialDesktopQuery.addEventListener("change", handleEditorialViewportChange);
  } else if (typeof editorialDesktopQuery.addListener === "function") {
    editorialDesktopQuery.addListener(handleEditorialViewportChange);
  }

  window.ChooI18n?.onChange(() => {
    renderEditorialGrid();
    renderEditorialChips();
    if (activeId) renderModal();
  });
  renderEditorialGrid();
  renderEditorialChips();
  startEditorialAuto();
})();

/* ===== Student-band parallax ===== */
(function () {
  const band = document.querySelector(".student-band");
  const bg = band?.querySelector("[data-parallax]");
  if (!band || !bg) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const strength = 0.18;
  let ticking = false;

  function update() {
    ticking = false;
    const rect = band.getBoundingClientRect();
    const viewportH = window.innerHeight || document.documentElement.clientHeight;
    if (rect.bottom < -200 || rect.top > viewportH + 200) return;
    const center = rect.top + rect.height / 2;
    const delta = center - viewportH / 2;
    const maxTravel = rect.height * 0.15;
    const raw = -delta * strength;
    const offset = Math.max(-maxTravel, Math.min(maxTravel, raw));
    bg.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
  }

  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
  update();
})();


/* Fresh — mobile carousel auto-advance */
(() => {
  const carousel = document.querySelector("[data-fresh-carousel]");
  if (!carousel) return;
  const track = carousel.querySelector("[data-fresh-track]");
  const bar = carousel.querySelector("[data-fresh-progress-bar]");
  const dots = [...carousel.querySelectorAll("[data-fresh-dot]")];
  if (!track) return;
  const cards = [...track.children];
  if (cards.length < 2) return;

  const DURATION = 10000;
  const mq = window.matchMedia("(max-width: 880px)");
  let index = 0;
  let timer = null;
  let inView = false;

  function setIndex(i) {
    index = ((i % cards.length) + cards.length) % cards.length;
    track.style.setProperty("--fresh-i", String(index));
    dots.forEach((dot, di) => {
      const on = di === index;
      dot.classList.toggle("is-on", on);
      dot.setAttribute("aria-selected", on ? "true" : "false");
    });
  }

  function clearProgress() {
    if (!bar) return;
    bar.style.transition = "none";
    bar.style.width = "0%";
  }

  function runProgress() {
    if (!bar) return;
    bar.style.transition = "none";
    bar.style.width = "0%";
    // force reflow so the new transition picks up the 0% start
    void bar.offsetWidth;
    bar.style.transition = `width ${DURATION}ms linear`;
    bar.style.width = "100%";
  }

  function start() {
    stop();
    if (!mq.matches || !inView) return;
    runProgress();
    timer = window.setTimeout(() => {
      setIndex(index + 1);
      start();
    }, DURATION);
  }

  function stop() {
    if (timer) { window.clearTimeout(timer); timer = null; }
    clearProgress();
  }

  dots.forEach((dot, di) => {
    dot.addEventListener("click", () => {
      setIndex(di);
      start();
    });
  });

  /* Swipe (pointer events — touch + mouse drag) */
  const viewport = carousel.querySelector(".fresh__viewport") || carousel;
  let pointerId = null;
  let startX = 0;
  let startY = 0;
  let dx = 0;
  let axisLocked = false;
  let dragging = false;

  function endDrag(commit) {
    if (pointerId === null) return;
    try { viewport.releasePointerCapture(pointerId); } catch (_) {}
    pointerId = null;
    const wasDragging = dragging;
    dragging = false;
    track.classList.remove("is-dragging");
    track.style.removeProperty("--fresh-drag");
    if (commit && wasDragging) {
      const w = viewport.clientWidth || track.clientWidth || 1;
      const threshold = Math.max(40, w * 0.18);
      if (dx <= -threshold) setIndex(index + 1);
      else if (dx >= threshold) setIndex(index - 1);
    }
    dx = 0;
    if (mq.matches && inView) start();
  }

  viewport.addEventListener("pointerdown", (event) => {
    if (!mq.matches || pointerId !== null) return;
    if (event.pointerType === "mouse" && event.button !== 0) return;
    pointerId = event.pointerId;
    startX = event.clientX;
    startY = event.clientY;
    dx = 0;
    axisLocked = false;
    dragging = false;
    stop();
    try { viewport.setPointerCapture(event.pointerId); } catch (_) {}
  });

  viewport.addEventListener("pointermove", (event) => {
    if (pointerId !== event.pointerId) return;
    const ddx = event.clientX - startX;
    const ddy = event.clientY - startY;
    if (!axisLocked) {
      if (Math.abs(ddx) < 6 && Math.abs(ddy) < 6) return;
      axisLocked = true;
      if (Math.abs(ddy) > Math.abs(ddx)) {
        endDrag(false);
        return;
      }
      dragging = true;
      track.classList.add("is-dragging");
    }
    if (!dragging) return;
    if (event.cancelable) event.preventDefault();
    dx = ddx;
    track.style.setProperty("--fresh-drag", `${dx}px`);
  });

  viewport.addEventListener("pointerup", () => endDrag(true));
  viewport.addEventListener("pointercancel", () => endDrag(false));

  const io = new IntersectionObserver((entries) => {
    for (const e of entries) {
      inView = e.isIntersecting;
      if (inView) start();
      else stop();
    }
  }, { threshold: 0.35 });
  io.observe(carousel);

  const onMQ = () => {
    if (mq.matches) {
      track.style.setProperty("--fresh-i", String(index));
      if (inView) start();
    } else {
      stop();
      track.style.removeProperty("--fresh-i");
    }
  };
  if (typeof mq.addEventListener === "function") mq.addEventListener("change", onMQ);
  else if (typeof mq.addListener === "function") mq.addListener(onMQ);
  onMQ();
})();

/* ===== Advent calendar ===== */
(() => {
  const section = document.querySelector("[data-advent]");
  const board = section?.querySelector("[data-advent-board]");
  if (!section || !board) return;

  const YEAR = 2026;
  const SEASON_START = Date.UTC(YEAR, 10, 15); // 15 Nov: teaser with countdown
  const SEASON_END = Date.UTC(YEAR + 1, 0, 7); // hide again after 6 Jan
  const STORAGE_KEY = `choo-advent-opened-${YEAR}`;
  const DAY_MS = 24 * 60 * 60 * 1000;
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const copy = (de, en, zh) => ({ de, en, zh });
  const free = copy("Gratis", "Free", "免费");
  const threshold = (amount) => copy(`ab ${amount} € Einkauf`, `with a €${amount} purchase`, `购物满 ${amount} 欧元`);
  const multi = (quantity) => copy(`${quantity}+1 gratis`, `Buy ${quantity}, get 1 free`, `买 ${quantity} 送 1`);
  const offer = (title, benefit, note, photo) => ({ title, benefit, note, photo });
  const OFFERS = {
    1: [offer(copy("Lee Kum Kee Stäbchen", "Lee Kum Kee chopsticks", "李锦记筷子"), free, copy("ohne Mindesteinkauf", "no minimum purchase", "无最低消费"), "chopsticks")],
    2: [offer("Mogu Mogu", multi(1), null, "mogu-mogu")],
    3: [offer("Hello Panda", free, threshold(19), "hello-panda")],
    4: [offer(copy("Konjac Jelly · Mango & Pfirsich", "Konjac jelly · Mango & peach", "蒟蒻果冻 · 芒果和蜜桃"), multi(1), null, "konjac-mango")],
    5: [
      offer("Cokoc", "−50 %", copy("Alle Sorten · Pineapple, Green Grape, Peelable Mixed, 5D Halloween, 5D Easter, Coconut Latte", "All varieties · Pineapple, Green Grape, Peelable Mixed, 5D Halloween, 5D Easter, Coconut Latte", "全口味 · 菠萝、青提、混合剥皮、5D 万圣节、5D 复活节、椰子拿铁"), "cokoc-pineapple"),
      offer("Pocky Choco Mint", free, threshold(29), "pocky-choco-mint")
    ],
    7: [offer("Na Cheese Cream", free, threshold(25), "na-cheese")],
    8: [offer("Shin Ramyun", multi(2), copy("alle Sorten", "all varieties", "全口味"), "shin-ramyun")],
    9: [offer("Bibigo K-Chicken Ramyun", multi(1), null, "bibigo-k-chicken")],
    10: [offer(copy("Laoganma Chili-Öl", "Laoganma chilli oil", "老干妈辣椒油"), "−20 %", null, "laoganma")],
    11: [offer("Bibigo K-BBQ Ramyun", free, threshold(15), "bibigo-k-bbq")],
    12: [
      offer("Yopokki", multi(1), null, "yopokki"),
      offer(copy("Reispapier", "Rice paper", "米纸"), free, threshold(20), "rice-paper")
    ],
    14: [offer("JiaDuoBao", free, threshold(15), "jiaduobao")],
    15: [offer(copy("Chinesische Cola", "Chinese cola", "中国可乐"), free, threshold(15))],
    16: [offer(copy("Konjac Jelly · Traube & Litschi", "Konjac jelly · Grape & lychee", "蒟蒻果冻 · 葡萄和荔枝"), free, threshold(15), "konjac-grape")],
    17: [offer(copy("ChaCha Sonnenblumenkerne", "ChaCha sunflower seeds", "洽洽瓜子"), free, threshold(15), "chacha")],
    18: [offer(copy("Oishi Grape oder Melon", "Oishi Grape or Melon", "Oishi 葡萄或蜜瓜味"), free, threshold(15), "oishi-grape")],
    19: [
      offer("Mochi", multi(3), copy("alle Sorten", "all varieties", "全口味"), "mochi"),
      offer(copy("Eis", "Ice cream", "冰淇淋"), "−10 %", "ShaoMei · Buono · Binggrae", "ice-cream")
    ],
    21: [offer(copy("Yamama Matcha-Pulver", "Yamama matcha powder", "Yamama 抹茶粉"), "−20 %", "40 g", "yamama-matcha")],
    22: [offer(copy("Vegane Teigtaschen", "Vegan dumplings", "纯素饺子"), "−10 %", null, "vegan-dumplings")],
    23: [offer(copy("Tiefkühl-Hot-Pot", "Frozen hot pot items", "冷冻火锅食材"), "−10 %", "Chiu Chow · Authentic · Meng Fu · Cheong Lee", "hot-pot")],
    24: [offer("Bibigo Kimchi Ramyun", multi(1), null, "bibigo-kimchi")]
  };
  const DAYS = Array.from({ length: 24 }, (_, index) => {
    const day = index + 1;
    const time = Date.UTC(YEAR, 11, day);
    const weekday = new Date(time).getUTCDay(); // 0 = Sunday
    const kind = weekday === 0 ? "rest" : day === 24 ? "grand" : weekday === 6 ? "box" : "door";
    const week = day <= 6 ? 1 : day <= 13 ? 2 : day <= 20 ? 3 : 4;
    return { day, time, weekday, kind, week, offers: OFFERS[day] || [] };
  });

  const tr = (key, params) => window.ChooI18n?.t(key, params) || key;
  const lang = () => window.ChooI18n?.getLanguage?.() || "de";
  const locale = () => ({ en: "en-GB", de: "de-AT", zh: "zh-Hans-CN" }[lang()] || "de-AT");
  const escapeHtml = (value) => String(value).replace(/[&<>"']/g, (char) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  }[char]));
  const formatDate = (time, options) => new Intl.DateTimeFormat(locale(), { timeZone: "UTC", ...options }).format(new Date(time));
  const longDate = (time) => formatDate(time, { weekday: "long", day: "numeric", month: "long" });
  const shortDate = (time) => formatDate(time, { day: "numeric", month: "long" });

  // Compare calendar dates in Vienna, regardless of the visitor's time zone.
  const campaignClock = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Vienna", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", second: "2-digit", hourCycle: "h23"
  });
  function readCampaignClock() {
    const now = new Date();
    const parts = Object.fromEntries(campaignClock.formatToParts(now).map(({ type, value }) => [type, Number(value)]));
    const day = Date.UTC(parts.year, parts.month - 1, parts.day);
    const elapsed = ((parts.hour * 60 + parts.minute) * 60 + parts.second) * 1000 + now.getMilliseconds();
    return { day, untilMidnight: DAY_MS - elapsed };
  }
  let today = readCampaignClock().day;
  if (today < SEASON_START || today >= SEASON_END) return;
  section.hidden = false;

  // Overlay + toast must live outside the section: the section is transformed by the
  // scroll-reveal animation, which would otherwise trap `position: fixed` children.
  const toast = section.querySelector("[data-advent-toast]");
  const reveal = section.querySelector("[data-advent-reveal]");
  document.body.append(toast, reveal);
  const card = reveal.querySelector("[data-advent-card]");
  const canvas = reveal.querySelector("[data-advent-sparks]");

  const readOpened = () => {
    try {
      // Clear doors left by previews that used to share the live campaign's storage.
      window.localStorage.removeItem(`choo-advent-${YEAR}-opened`);
      const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) || "[]");
      return new Set(Array.isArray(stored) ? stored.map(Number) : []);
    } catch (error) {
      return new Set();
    }
  };
  const opened = readOpened();
  const rememberOpened = (day) => {
    opened.add(day);
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...opened]));
    } catch (error) {
      // Private mode or blocked storage: the door simply closes again on reload.
    }
  };

  function dayState(entry) {
    if (entry.kind === "rest") return "rest";
    if (entry.time > today) return "locked";
    if (entry.time === today) return opened.has(entry.day) ? "open" : "today";
    return opened.has(entry.day) ? "open" : "past";
  }

  /* ---------- Rendering ---------- */


  const bowIcon = `<svg viewBox="0 0 64 34" aria-hidden="true"><path d="M32 27C24 10 6 3 5 15c-1 9 13 12 27 12z" fill="currentColor"/><path d="M32 27C40 10 58 3 59 15c1 9-13 12-27 12z" fill="currentColor"/><path d="M32 27C26 16 15 11 12 15c-2 4 9 9 20 12zm0 0c6-11 17-16 20-12 2 4-9 9-20 12z" fill="#000" opacity=".16"/><path d="M29 28l-9 6M35 28l9 6" stroke="currentColor" stroke-width="4" stroke-linecap="round"/><ellipse cx="32" cy="27" rx="5" ry="4.5" fill="currentColor"/><ellipse cx="31" cy="25.6" rx="2" ry="1.4" fill="#fff" opacity=".35"/></svg>`;
  // Paint the paws and resting head separately so the sleeping bear breathes through its flank.
  const pandaPart = (name) => `<use href="assets/advent/pandas.svg?v=4#${name}"></use>`;
  const sleeperIcon = `<svg class="advent-sleeper" viewBox="0 -12 181 125" aria-hidden="true" focusable="false">
    <path fill="#f5d58f" d="M8 101c0-3 6-5 13-5 11-7 20-7 34-5 26-3 46-3 68-1 18-4 28-2 39 3 7 0 13 3 13 6 0 6-34 10-81 10-43 0-86-2-86-8z"/>
    <ellipse cx="93" cy="100" rx="73" ry="5" fill="#9d6e39" opacity=".5"/>
    <g class="advent-sleeper__body">${pandaPart("sleep-body")}</g>
    ${pandaPart("sleep-limbs")}${pandaPart("sleep-head")}
    <path class="advent-sleeper__lid" d="M27 67c2 3 5 3 9 1M61 69c4 4 8 3 13-1" fill="none" stroke="#d1c7b9" stroke-width="1.65" stroke-linecap="round"/>
    <g class="advent-sleeper__eye">
      <path fill="#d9c9ad" d="M26 67q5-7 11-1-5 8-11 1z"/>
      <circle cx="32" cy="66.5" r="2.9" fill="#19191d"/><circle cx="33" cy="65.3" r="1" fill="#fff9eb"/>
    </g>
    <g class="advent-sleeper__eye">
      <path fill="#d9c9ad" d="M60 69q6-9 15-2-7 9-15 2z"/>
      <circle cx="68" cy="67.8" r="3.4" fill="#19191d"/><circle cx="69.2" cy="66.5" r="1.15" fill="#fff9eb"/>
    </g>
    <g class="advent-sleeper__zzz" fill="#f4d390" font-family="Georgia, serif" font-style="italic">
      <text x="104" y="12" font-size="13">z</text><text x="116" y="7" font-size="16">z</text><text x="131" y="3" font-size="19">z</text>
    </g>
  </svg>`;

  function envelopeLetter(entry, opened) {
    const detail = opened ? offerText(entry.offers[0].title) : tr("advent.decorStart");
    return `<b>${entry.day}</b><small>${escapeHtml(detail)}</small>`;
  }

  const openParcel = `<svg class="advent-box__opened" viewBox="0 0 100 132" preserveAspectRatio="none" aria-hidden="true">
    <g transform="rotate(-16 44 50)">
      <path fill="var(--box-shade)" d="M12 39l60-5 14 7-2 11-70 5z"/>
      <path fill="var(--box)" d="M12 39l61-5 13 7-65 6z"/>
      <path fill="var(--ribbon)" d="M37 37l10-1 12 7-10 1zM49 44l10-1-1 10-10 1z"/>
      <path fill="none" stroke="var(--ribbon)" stroke-width="3" d="M45 37c-17-2-17-13-11-12 5 1 9 7 11 12zm0 0c1-8 6-15 10-13 5 4-3 11-10 13z"/>
    </g>
    <path fill="var(--box-shade)" d="M6 60l19-13 69 5-13 17z"/>
    <path fill="#846249" d="M11 59l15-9 61 4-9 11z"/>
    <path fill="#ac8969" d="M26 50l1 10 51 5 9-11z"/>
    <path fill="#fbf0dd" d="M17 60c8-3 10-8 14-9 5-1 10 5 17 6l12 5-8 5z"/>
    <path fill="#ddcbb1" d="M31 51c3 6 8 9 17 12l8 2-8-8z"/>
    <path fill="var(--box)" d="M6 60l74 6v60l-70-7z"/>
    <path fill="var(--box-shade)" d="M80 66l14-14-3 61-11 13z"/>
    <path fill="var(--ribbon)" d="M37 62.5l13 1v59l-13-1.3z"/>
    <path fill="none" stroke="#fff8e5" stroke-opacity=".8" stroke-width="1.2" d="M7 60l73 6 13-13"/>
  </svg>`;

  function tileInner(entry, opened) {
    const plate = `<span class="advent-tile__plate"><i class="advent-seal advent-seal--l"></i><i class="advent-seal advent-seal--r"></i><b>${entry.day}</b></span>`;
    if (entry.kind === "rest") {
      return `
        <span class="advent-rest" aria-hidden="true">
          ${sleeperIcon}
          <span class="advent-rest__label"><span class="cn">休</span> ${escapeHtml(tr("advent.restDay"))}</span>
        </span>
        <span class="advent-tile__plate advent-tile__plate--rest"><b>${entry.day}</b></span>`;
    }
    if (entry.kind === "door") {
      // A red envelope (红包): flap folds up, a card slides out.
      return `
        <span class="advent-env" aria-hidden="true">
          <span class="advent-env__back"></span>
          <span class="advent-env__letter">${envelopeLetter(entry, opened)}</span>
          <span class="advent-env__front"></span>
          <span class="advent-env__flap"></span>
        </span>
        ${plate}`;
    }
    return `
      <span class="advent-tile__inside" aria-hidden="true"><span class="advent-tile__glow"></span></span>
      <span class="advent-box" aria-hidden="true">
        <span class="advent-box__rays"></span>
        ${openParcel}
        <span class="advent-box__body"><i class="advent-box__ribbon advent-box__ribbon--v"></i></span>
        <span class="advent-box__lid">
          <i class="advent-box__ribbon advent-box__ribbon--lid"></i>
          <span class="advent-box__bow">${bowIcon}</span>
        </span>
      </span>
      ${plate}
      ${entry.kind === "box" ? `<span class="advent-tile__badge advent-tile__badge--double">2×</span>` : ""}`;
  }

  function tileLabel(entry, state) {
    const date = shortDate(entry.time);
    if (state === "rest") return tr("advent.ariaRest", { date: longDate(entry.time) });
    if (state === "locked") return tr("advent.ariaLocked", { day: entry.day, date });
    if (state === "today") return tr("advent.ariaToday", { day: entry.day });
    if (state === "open") return tr("advent.ariaOpened", { day: entry.day });
    return tr("advent.ariaPast", { day: entry.day });
  }

  function tileHtml(entry) {
    const state = dayState(entry);
    const isOpen = state === "open" ? " is-open" : "";
    const theme = entry.kind === "rest" ? "" : tr(`advent.week${entry.week}`);
    return `
      <button class="advent-tile advent-tile--${entry.kind}${isOpen}" type="button"
        data-advent-day="${entry.day}" data-state="${state}" title="${escapeHtml(theme)}"
        aria-label="${escapeHtml(tileLabel(entry, state))}">
        ${tileInner(entry, state === "open")}
        ${state === "today" ? `<span class="advent-tile__badge advent-tile__badge--today">${escapeHtml(tr("advent.today"))}</span>` : ""}
      </button>`;
  }

  // Run the reflection when today's seal actually enters the viewport, including on a tall mobile board.
  let glintPlayed = false;
  const glintObserver = "IntersectionObserver" in window && !reduceMotion.matches
    ? new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting || !entry.target.isConnected) return;
      entry.target.classList.add("has-glint");
      glintPlayed = true;
      glintObserver.disconnect();
    }, { threshold: 0.6 })
    : null;

  function render() {
    glintObserver?.disconnect();
    board.innerHTML = DAYS.map(tileHtml).join("");
    const todaysDoor = board.querySelector('[data-state="today"]');
    if (todaysDoor && !glintPlayed) glintObserver?.observe(todaysDoor);
    updateCountdown();
  }

  function updateCountdown() {
    const node = section.querySelector("[data-advent-countdown]");
    if (!node) return;
    const first = DAYS[0].time;
    const last = DAYS[DAYS.length - 1].time;
    let text;
    if (today < first) {
      const days = Math.round((first - today) / DAY_MS);
      text = days === 1 ? tr("advent.countdownTomorrow") : tr("advent.countdownDays", { days });
    } else if (today > last) {
      text = tr("advent.countdownDone");
    } else {
      const entry = DAYS.find((item) => item.time === today);
      text = entry?.kind === "rest" ? tr("advent.countdownRest") : tr("advent.countdownToday", { day: entry?.day });
    }
    node.textContent = text;
  }

  /* ---------- Toast ---------- */

  let toastTimer = 0;
  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => toast.classList.remove("is-visible"), 2800);
  }

  /* ---------- Sparks (canvas particle burst) ---------- */

  const SPARK_COLORS = ["#d4a72c", "#f1cf6b", "#e8b84a", "#d2502b", "#b7322a", "#fff4d6"];
  let sparkFrame = 0;

  function burst(originX, originY, amount) {
    if (reduceMotion.matches || !canvas.getContext) return;
    const ctx = canvas.getContext("2d");
    const ratio = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = window.innerWidth * ratio;
    canvas.height = window.innerHeight * ratio;
    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);

    const particles = Array.from({ length: amount }, () => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 4 + Math.random() * 9;
      const shape = Math.random();
      return {
        x: originX,
        y: originY,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4,
        size: 3 + Math.random() * 5,
        rotation: Math.random() * Math.PI,
        spin: (Math.random() - 0.5) * 0.3,
        shape: shape < 0.35 ? "petal" : shape < 0.6 ? "dot" : shape < 0.8 ? "star" : "flake",
        color: SPARK_COLORS[Math.floor(Math.random() * SPARK_COLORS.length)],
        life: 1,
        decay: 0.008 + Math.random() * 0.01
      };
    });

    window.cancelAnimationFrame(sparkFrame);
    const step = () => {
      ctx.clearRect(0, 0, canvas.width / ratio, canvas.height / ratio);
      let alive = 0;
      particles.forEach((p) => {
        if (p.life <= 0) return;
        alive += 1;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.22;
        p.x += p.vx;
        p.y += p.vy;
        p.rotation += p.spin;
        p.life -= p.decay;
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life * 1.4));
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rotation);
        ctx.fillStyle = p.color;
        if (p.shape === "flake") {
          ctx.strokeStyle = "#ffffff";
          ctx.lineWidth = 1.4;
          ctx.beginPath();
          for (let i = 0; i < 3; i += 1) {
            const a = (i / 3) * Math.PI;
            ctx.moveTo(Math.cos(a) * p.size * 1.3, Math.sin(a) * p.size * 1.3);
            ctx.lineTo(-Math.cos(a) * p.size * 1.3, -Math.sin(a) * p.size * 1.3);
          }
          ctx.stroke();
          ctx.restore();
          return;
        }
        ctx.beginPath();
        if (p.shape === "petal") {
          ctx.ellipse(0, 0, p.size * 1.1, p.size * 0.55, 0, 0, Math.PI * 2);
        } else if (p.shape === "dot") {
          ctx.arc(0, 0, p.size * 0.5, 0, Math.PI * 2);
        } else {
          for (let i = 0; i < 8; i += 1) {
            const radius = i % 2 ? p.size * 0.35 : p.size;
            const a = (i / 8) * Math.PI * 2;
            ctx.lineTo(Math.cos(a) * radius, Math.sin(a) * radius);
          }
          ctx.closePath();
        }
        ctx.fill();
        ctx.restore();
      });
      if (alive) sparkFrame = window.requestAnimationFrame(step);
      else ctx.clearRect(0, 0, canvas.width / ratio, canvas.height / ratio);
    };
    sparkFrame = window.requestAnimationFrame(step);
  }

  /* ---------- Reveal dialog ---------- */

  let activeTile = null;
  let closing = false;
  let burstTimer = 0;

  function offerText(value) {
    return typeof value === "string" ? value : value?.[lang()] || value?.de || "";
  }

  function offerTicket(item) {
    const image = item.photo ? `<img class="advent-offer__photo" src="assets/advent/products/${item.photo}.webp" alt="" decoding="async">` : "";
    const note = item.note ? `<small>${escapeHtml(offerText(item.note))}</small>` : "";
    return `<li class="advent-offer${image ? " has-photo" : ""}">
      ${image}
      <div class="advent-offer__copy">
        <strong class="advent-offer__benefit">${escapeHtml(offerText(item.benefit))}</strong>
        <b class="advent-offer__name">${escapeHtml(offerText(item.title))}</b>${note}
      </div>
    </li>`;
  }

  function fillReveal(entry) {
    const isToday = entry.time === today;
    const expired = entry.time < today;
    reveal.dataset.kind = entry.kind;
    reveal.querySelector("[data-advent-reveal-day]").textContent = String(entry.day);
    reveal.querySelector("[data-advent-reveal-weekday]").textContent = formatDate(entry.time, { weekday: "long" });
    reveal.querySelector("[data-advent-reveal-month]").textContent = formatDate(entry.time, { month: "long", year: "numeric" });
    const themeParts = [tr("advent.week", { n: entry.week }), tr(`advent.week${entry.week}`)];
    if (entry.kind === "box") themeParts.push(tr("advent.double"));
    reveal.querySelector("[data-advent-reveal-theme]").textContent = themeParts.join(" · ");
    const title = reveal.querySelector("[data-advent-reveal-title]");
    title.textContent = entry.kind === "grand" ? tr("advent.walkerHello") : tr("advent.revealTitle", { day: entry.day });
    title.classList.toggle("visually-hidden", entry.kind !== "grand");

    const stage = reveal.querySelector("[data-advent-reveal-stage]");
    stage.innerHTML = `<ul class="advent-offers">${entry.offers.map(offerTicket).join("")}</ul>`;

    const valid = reveal.querySelector("[data-advent-reveal-valid]");
    valid.classList.toggle("is-expired", expired);
    valid.textContent = expired
      ? tr("advent.expired")
      : isToday
        ? tr("advent.validToday", { date: longDate(entry.time) })
        : tr("advent.validOn", { date: longDate(entry.time) });
  }

  function tileTransform(tile) {
    const from = tile.getBoundingClientRect();
    const to = card.getBoundingClientRect();
    const scale = Math.max(0.15, Math.min(from.width / to.width, from.height / to.height));
    const dx = from.left + from.width / 2 - (to.left + to.width / 2);
    const dy = from.top + from.height / 2 - (to.top + to.height / 2);
    return `translate(${dx}px, ${dy}px) scale(${scale})`;
  }

  function openReveal(entry, tile, firstOpening) {
    activeTile = tile;
    toast.classList.remove("is-visible");
    window.clearTimeout(toastTimer);
    fillReveal(entry);
    reveal.hidden = false;
    card.scrollTop = 0;
    card.querySelector(".advent-reveal__content").scrollTop = 0;
    reveal.classList.toggle("is-unwrapping", firstOpening);
    document.body.classList.add("advent-open");
    requestAnimationFrame(() => reveal.classList.add("is-visible"));

    if (firstOpening && !reduceMotion.matches && card.animate) {
      const rect = card.getBoundingClientRect(); // final position, measured before the fly-in transform
      card.animate([
        { transform: tileTransform(tile), opacity: 0.55 },
        { transform: "none", opacity: 1 }
      ], { duration: 360, easing: "cubic-bezier(.16,.84,.22,1)" });
      burstTimer = window.setTimeout(() => {
        burst(rect.left + rect.width / 2, rect.top + rect.height * 0.28, entry.kind === "grand" ? 58 : entry.kind === "box" ? 28 : 12);
      }, 120);
    }
    reveal.querySelector(".advent-reveal__close")?.focus({ preventScroll: true });
  }

  function closeReveal() {
    if (reveal.hidden || closing) return;
    closing = true;
    window.clearTimeout(burstTimer);
    cancelAnimationFrame(sparkFrame);
    canvas.getContext("2d")?.clearRect(0, 0, canvas.width, canvas.height);
    const tile = activeTile;
    const finish = () => {
      reveal.hidden = true;
      reveal.classList.remove("is-visible");
      document.body.classList.remove("advent-open");
      closing = false;
      tile?.focus({ preventScroll: true });
    };
    reveal.classList.remove("is-visible");
    if (!reduceMotion.matches && card.animate && tile) {
      const animation = card.animate([
        { transform: "none", opacity: 1 },
        { transform: tileTransform(tile), opacity: 0 }
      ], { duration: 220, easing: "cubic-bezier(.5, 0, .75, 0)", fill: "forwards" });
      animation.onfinish = () => {
        animation.cancel();
        finish();
      };
    } else {
      finish();
    }
    activeTile = null;
  }

  /* ---------- Opening sequence ---------- */

  const OPEN_DURATION = { door: 480, box: 560, grand: 830 };
  let busy = false;

  function openTile(tile, entry) {
    if (busy || !reveal.hidden) return;
    const state = tile.dataset.state;
    if (state === "open") {
      openReveal(entry, tile, false);
      return;
    }
    busy = true;
    const delay = reduceMotion.matches ? 0 : OPEN_DURATION[entry.kind];
    if (delay) {
      const parcel = tile.querySelector(".advent-box, .advent-env");
      const slips = entry.offers.map((item) => `<span class="advent-slip">
        ${escapeHtml(offerText(item.benefit))}
        ${item.photo ? `<img src="assets/advent/products/${item.photo}.webp" alt="">` : ""}
      </span>`).join("");
      parcel.insertAdjacentHTML("afterbegin", `<span class="advent-slips" aria-hidden="true">${slips}</span>`);
      if (entry.kind === "grand") {
        tile.insertAdjacentHTML("beforeend", `<span class="advent-visitor is-walking" aria-hidden="true">${walkerSvg}</span>`);
      }
    }
    tile.classList.add("is-opening");
    window.setTimeout(() => {
      tile.querySelector(".advent-slips")?.remove();
      tile.querySelector(".advent-visitor")?.remove();
      tile = board.querySelector(`[data-advent-day="${entry.day}"]`);
      tile.classList.remove("is-opening");
      tile.classList.add("is-open");
      tile.dataset.state = "open";
      tile.setAttribute("aria-label", tileLabel(entry, "open"));
      tile.querySelector(".advent-tile__badge--today")?.remove();
      const letter = tile.querySelector(".advent-env__letter");
      if (letter) letter.innerHTML = envelopeLetter(entry, true);
      rememberOpened(entry.day);
      openReveal(entry, tile, true);
      busy = false;
    }, delay);
  }

  const sleepTimers = new WeakMap();
  board.addEventListener("click", (event) => {
    const tile = event.target.closest("[data-advent-day]");
    if (!tile) return;
    const entry = DAYS[Number(tile.dataset.adventDay) - 1];
    const state = dayState(entry);
    if (state === "rest") {
      tile.classList.add("is-awake");
      window.clearTimeout(sleepTimers.get(tile));
      sleepTimers.set(tile, window.setTimeout(() => tile.classList.remove("is-awake"), 2800));
      showToast(tr("advent.restToast"));
      return;
    }
    if (state === "locked") {
      if (!reduceMotion.matches && tile.animate) {
        tile.getAnimations().find(animation => animation.id === "advent-locked")?.cancel();
        tile.animate([0, -3, 3, -2, 2, 0].map(x => ({ transform: `translateX(${x}px)` })),
          { id: "advent-locked", duration: 300, easing: "ease-in-out" });
      }
      const days = Math.round((entry.time - today) / DAY_MS);
      const extra = days === 1 ? tr("advent.lockedTomorrow") : tr("advent.lockedDays", { days });
      showToast(`${tr("advent.locked", { day: entry.day, date: shortDate(entry.time) })} ${extra}`);
      return;
    }
    openTile(tile, entry);
  });

  reveal.addEventListener("click", (event) => {
    if (event.target.closest("[data-advent-close]")) closeReveal();
  });

  document.addEventListener("keydown", (event) => {
    if (reveal.hidden) return;
    if (event.key === "Escape") {
      closeReveal();
      return;
    }
    if (event.key === "Tab") {
      // Keep focus inside the dialog.
      const focusable = [...card.querySelectorAll("a[href], button:not([disabled])")];
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  /* ---------- Gentle snowfall on the card ---------- */

  function setupSnow() {
    const snow = section.querySelector("[data-advent-snow]");
    if (!snow?.getContext || reduceMotion.matches) return;
    const ctx = snow.getContext("2d");

    // Pre-rendered soft flake: bright core fading to transparent, so flakes look like real snow, not dots.
    const sprite = document.createElement("canvas");
    sprite.width = sprite.height = 32;
    const sctx = sprite.getContext("2d");
    const gradient = sctx.createRadialGradient(16, 16, 0, 16, 16, 16);
    gradient.addColorStop(0, "rgba(255,255,255,1)");
    gradient.addColorStop(0.35, "rgba(255,255,255,0.85)");
    gradient.addColorStop(1, "rgba(255,255,255,0)");
    sctx.fillStyle = gradient;
    sctx.fillRect(0, 0, 32, 32);

    let flakes = [];
    let frame = 0;
    let running = false;
    let width = 0;
    let height = 0;
    let last = 0;
    let minFrameTime = 0;

    const makeFlake = (anywhere) => {
      const depth = Math.random() ** 1.6; // most flakes far away, a few close
      return {
        x: Math.random() * width,
        y: anywhere ? Math.random() * height : -10 - Math.random() * 40,
        depth,
        size: 2 + depth * 7 + (depth > 0.9 ? 3 : 0),
        speed: 18 + depth * 55, // px per second
        sway: Math.random() * Math.PI * 2,
        swaySpeed: 0.6 + Math.random() * 1.2,
        alpha: 0.35 + depth * 0.6
      };
    };

    const resize = () => {
      width = snow.clientWidth;
      height = snow.clientHeight;
      const compact = width <= 640;
      const ratio = Math.min(window.devicePixelRatio || 1, compact ? 1.25 : 2);
      const pixelsWide = Math.round(width * ratio);
      const pixelsHigh = Math.round(height * ratio);
      if (snow.width === pixelsWide && snow.height === pixelsHigh && flakes.length) return;
      snow.width = pixelsWide;
      snow.height = pixelsHigh;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      minFrameTime = compact ? 1000 / 30 - 1 : 0;
      const count = Math.min(compact ? 48 : 240, Math.round((width * height) / 3600));
      flakes = Array.from({ length: count }, () => makeFlake(true));
    };

    const tick = (now) => {
      if (last && now - last < minFrameTime) {
        frame = window.requestAnimationFrame(tick);
        return;
      }
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const t = now / 1000;
      const wind = Math.sin(t * 0.23) * 14 + Math.sin(t * 0.71) * 6; // slow gusts
      ctx.clearRect(0, 0, width, height);
      flakes.forEach((flake, index) => {
        flake.sway += flake.swaySpeed * dt;
        flake.y += flake.speed * dt;
        flake.x += (wind * (0.4 + flake.depth) + Math.sin(flake.sway) * 10 * (0.3 + flake.depth)) * dt;
        if (flake.y > height + 10) flakes[index] = makeFlake(false);
        if (flake.x > width + 10) flake.x = -10;
        if (flake.x < -10) flake.x = width + 10;
        ctx.globalAlpha = flake.alpha;
        ctx.drawImage(sprite, flake.x - flake.size / 2, flake.y - flake.size / 2, flake.size, flake.size);
      });
      ctx.globalAlpha = 1;
      if (running) frame = window.requestAnimationFrame(tick);
    };

    const start = () => {
      if (running) return;
      running = true;
      last = 0;
      frame = window.requestAnimationFrame(tick);
    };
    const stop = () => {
      running = false;
      window.cancelAnimationFrame(frame);
    };

    resize();
    if ("ResizeObserver" in window) new ResizeObserver(resize).observe(snow);
    else window.addEventListener("resize", resize);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(snow);
    } else {
      start();
    }
  }

  // Only the strip beneath the paws uses WebGL. The SVG bank also covers context loss.
  function setupSnowbank() {
    const canvas = section.querySelector("[data-advent-drift]");
    if (!canvas) return;
    const bank = canvas.parentElement;
    let gl, program, scaleUniform, timeUniform;
    let inView = false;
    let timer = 0;
    let attempted = false;

    function initialize() {
      attempted = true;
      gl = canvas.getContext("webgl2", { alpha: true, antialias: false, depth: false, premultipliedAlpha: false, powerPreference: "low-power" });
      if (!gl) return;
      const vertex = `#version 300 es
        void main() {
          vec2 p = vec2(gl_VertexID == 1 ? 3.0 : -1.0, gl_VertexID == 2 ? 3.0 : -1.0);
          gl_Position = vec4(p, 0.0, 1.0);
        }`;
      const fragment = `#version 300 es
        precision highp float;
        uniform float pixelScale, seconds;
        out vec4 color;
        void main() {
          vec2 p = gl_FragCoord.xy / pixelScale;
          float x = p.x, t = seconds * 0.12;
          float rear = 24.0 + 3.9*sin(x*.021 + .4) + 2.4*sin(x*.047) + .6*sin(x*.019+t);
          float front = 16.0 + 3.2*sin(x*.016 + 1.6) + 2.1*sin(x*.038 + .3) + .5*sin(x*.03-t);
          float backDepth = max(0.0, rear - p.y);
          float frontDepth = max(0.0, front - p.y);
          vec3 back = mix(vec3(.99,.968,.927),vec3(.74,.80,.84),smoothstep(0.,12.,backDepth));
          vec3 snow = mix(vec3(1.,.984,.951),vec3(.855,.888,.899),smoothstep(0.,23.,frontDepth));
          float grain = fract(sin(dot(floor(p),vec2(12.9898,78.233)))*43758.5453);
          snow += (grain-.5)*.014 + .014*exp(-frontDepth*.19)*sin(x*.062+t);
          float aa = 1.0/pixelScale;
          float foreground = 1.-smoothstep(front-aa,front+aa,p.y);
          float alpha = 1.-smoothstep(max(rear,front)-aa,max(rear,front)+aa,p.y);
          color = vec4(mix(back,snow,foreground),alpha);
        }`;
      const candidate = gl.createProgram();
      for (const [type, source] of [[gl.VERTEX_SHADER, vertex], [gl.FRAGMENT_SHADER, fragment]]) {
        const shader = gl.createShader(type);
        gl.shaderSource(shader, source);
        gl.compileShader(shader);
        gl.attachShader(candidate, shader);
        gl.deleteShader(shader);
      }
      gl.linkProgram(candidate);
      if (!gl.getProgramParameter(candidate, gl.LINK_STATUS)) {
        gl.deleteProgram(candidate);
        return;
      }
      program = candidate;
      gl.useProgram(program);
      scaleUniform = gl.getUniformLocation(program, "pixelScale");
      timeUniform = gl.getUniformLocation(program, "seconds");
    }

    function draw() {
      window.clearTimeout(timer);
      if (!inView || document.hidden || reduceMotion.matches) {
        bank.classList.remove("has-shader");
        canvas.hidden = true;
        return;
      }
      if (!attempted) initialize();
      if (!program || gl.isContextLost()) return;
      canvas.hidden = false;
      const ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.round(bank.clientWidth * ratio);
      const height = Math.round(bank.clientHeight * ratio);
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform1f(scaleUniform, ratio);
      gl.uniform1f(timeUniform, performance.now() / 1000);
      gl.drawArrays(gl.TRIANGLES, 0, 3);
      bank.classList.add("has-shader");
      timer = window.setTimeout(draw, 80);
    }
    canvas.addEventListener("webglcontextlost", event => {
      event.preventDefault();
      window.clearTimeout(timer);
      program = null;
      bank.classList.remove("has-shader");
    });
    canvas.addEventListener("webglcontextrestored", () => { attempted = false; draw(); });
    document.addEventListener("visibilitychange", draw);
    reduceMotion.addEventListener("change", draw);
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; draw(); }).observe(bank);
    } else {
      inView = true;
      draw();
    }
  }

  /* ---------- Panda follows the cursor with its eyes ---------- */

  function setupPandaEyes() {
    const panda = section.querySelector("[data-advent-panda]");
    const pupils = panda ? [...panda.querySelectorAll("[data-pupil]")] : [];
    if (!pupils.length) return;
    const MAX = 1.8; // how far a pupil may travel inside the eye (SVG units)
    const VIEW_WIDTH = 200;
    let target = { x: 0, y: 0 };
    let current = { x: 0, y: 0 };
    let pointer = null;
    let idleTimer = 0;
    let frame = 0;
    let visible = false;

    const aim = () => {
      if (!pointer) {
        target = { x: 0, y: 0 };
        return;
      }
      const rect = panda.getBoundingClientRect();
      const scale = rect.width / VIEW_WIDTH;
      // Aim from the point between both eyes so they move together.
      const cx = rect.left + 100 * scale;
      const cy = rect.top + 94 * scale;
      const dx = pointer.x - cx;
      const dy = pointer.y - cy;
      const distance = Math.hypot(dx, dy) || 1;
      const strength = Math.min(1, distance / 140);
      target = { x: (dx / distance) * MAX * strength, y: (dy / distance) * MAX * strength };
    };

    const loop = () => {
      aim();
      current.x += (target.x - current.x) * 0.18;
      current.y += (target.y - current.y) * 0.18;
      const transform = `translate(${current.x.toFixed(2)} ${current.y.toFixed(2)})`;
      pupils.forEach((pupil) => pupil.setAttribute("transform", transform));
      if (visible) frame = window.requestAnimationFrame(loop);
    };

    const track = (event) => {
      pointer = { x: event.clientX, y: event.clientY };
      window.clearTimeout(idleTimer);
      // After a while without movement the panda looks back at you.
      idleTimer = window.setTimeout(() => { pointer = null; }, 4000);
    };
    window.addEventListener("pointermove", track, { passive: true });
    window.addEventListener("pointerdown", track, { passive: true });

    const start = () => {
      if (visible) return;
      visible = true;
      frame = window.requestAnimationFrame(loop);
    };
    const stop = () => {
      visible = false;
      window.cancelAnimationFrame(frame);
    };
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop())).observe(panda);
    } else {
      start();
    }
  }

  /* ---------- Snow-dusted fir (generated once, deterministic) ---------- */

  function treeSvg() {
    let seed = 20261224;
    const rand = () => {
      seed = (seed + 0x6d2b79f5) | 0;
      let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    const f = (n) => n.toFixed(1);
    const cx = 80;
    const tiers = [];
    const TIER_COUNT = 6;
    for (let k = 0; k < TIER_COUNT; k += 1) {
      const apex = 22 + k * 21;
      const base = 58 + k * 24;
      const half = 20 + k * 11.5;
      tiers.push({ apex, base, half });
    }

    const tierPath = ({ apex, base, half }) => {
      const depth = base - apex;
      let d = `M${cx} ${apex}q${f(-half*.35)} ${f(depth*.74)} ${-half} ${depth}`;
      const sprigs = Math.round(half / 6);
      for (let n = 1; n <= sprigs; n++) {
        const span = 2 * half / sprigs;
        const x = cx - half + n * span;
        const y = base + 7 * Math.sin(n / sprigs * Math.PI);
        d += `Q${f(x-span*.7)} ${f(y+2)} ${f(x-span*.25)} ${f(y-4)}l${f(span*.25)} ${f(4+rand()*3)}`;
      }
      return d + `Q${f(cx+half*.4)} ${f(apex+depth*.73)} ${cx} ${apex}Z`;
    };

    let foliage = "";
    let needles = "";
    let snow = "";
    // draw bottom tiers first so upper tiers overlap them
    [...tiers].reverse().forEach((tier) => {
      const d = tierPath(tier);
      foliage += `<path d="${d}" fill="url(#atFoliage)"/><path d="${d}" fill="url(#atShade)"/><path d="${d}" fill="none" stroke="#23473d" stroke-width=".7" stroke-opacity=".55" stroke-linejoin="round"/>`;
      const count = 10 + Math.round(tier.half / 2);
      for (let i = 0; i < count; i += 1) {
        const v = 0.45 + rand() * 0.5; // vertical position inside the tier
        const y = tier.apex + (tier.base - tier.apex) * v;
        const span = tier.half * v * 0.9;
        const x = cx - span + rand() * span * 2;
        const dir = x < cx ? -1 : 1;
        const len = 4 + rand() * 5;
        needles += `<path d="M${f(x)} ${f(y)} l${f(dir * len * 0.7)} ${f(len)}" />`;
      }
      // snow resting on the upper surface, light comes from the left
      const blobs = 2 + Math.round(tier.half / 14);
      for (let i = 0; i < blobs; i += 1) {
        const t = 0.15 + rand() * 0.6;
        const x = cx - tier.half * 0.85 + tier.half * 1.5 * t;
        const y = tier.apex + (tier.base - tier.apex) * (0.42 + Math.abs(x - cx) / tier.half * 0.35);
        const sweep = (x < cx ? -1 : 1) * (4 + rand() * 5);
        snow += `<path d="M${f(x)} ${f(y)}q${f(sweep*.35)} 1 ${f(sweep)} 3.3q${f(-sweep*.65)} .9 ${f(-sweep)}-3.3z"/>`;
      }
    });

    // String of fairy lights: one sagging arc per tier
    let wires = "";
    let lights = "";
    tiers.slice(1).forEach((tier, index) => {
      const y0 = tier.apex + (tier.base - tier.apex) * 0.52;
      const span = tier.half * 0.86;
      const x1 = cx - span;
      const x2 = cx + span;
      const yl = y0 - 4 + (index % 2 ? 4 : 0);
      const yr = y0 + (index % 2 ? -4 : 4);
      const cy = Math.max(yl, yr) + 9;
      wires += `<path d="M${f(x1)} ${f(yl)} Q${cx} ${f(cy)} ${f(x2)} ${f(yr)}"/>`;
      const bulbs = Math.round(span / 7);
      for (let i = 1; i < bulbs; i += 1) {
        const t = i / bulbs;
        const x = (1 - t) ** 2 * x1 + 2 * (1 - t) * t * cx + t * t * x2;
        const y = (1 - t) ** 2 * yl + 2 * (1 - t) * t * cy + t * t * yr;
        const delay = (-rand() * 3).toFixed(2);
        lights += `<g class="advent-tree__light" style="animation-delay:${delay}s"><circle cx="${f(x)}" cy="${f(y)}" r="5" fill="url(#atGlow)"/><circle cx="${f(x)}" cy="${f(y)}" r="1.5" fill="#fff6d0"/></g>`;
      }
    });

    // Ornaments hanging from branch tips: red glass baubles and tiny lanterns
    const spots = [[52, 86, "b"], [104, 104, "b"], [66, 128, "l"], [118, 150, "b"], [40, 152, "b"], [88, 160, "l"], [58, 178, "b"], [110, 182, "b"], [30, 182, "l"], [130, 176, "l"]];
    const ornaments = spots.map(([x, y, kind]) => kind === "b"
      ? `<g class="advent-tree__bauble"><path d="M${x} ${y - 8}v3" stroke="#e3b445" stroke-width=".8"/><rect x="${x - 1.6}" y="${y - 5.5}" width="3.2" height="2" rx=".5" fill="#e3b445"/><circle cx="${x}" cy="${y}" r="4.3" fill="url(#atBauble)"/><ellipse cx="${x - 1.5}" cy="${y - 1.6}" rx="1.3" ry=".8" fill="#fff" opacity=".8"/></g>`
      : `<g class="advent-tree__lantern"><path d="M${x} ${y - 9}v3" stroke="#e3b445" stroke-width=".8"/><rect x="${x - 2.6}" y="${y - 6.5}" width="5.2" height="1.6" rx=".4" fill="#e3b445"/><ellipse cx="${x}" cy="${y - 1}" rx="4" ry="4.8" fill="#c8372b"/><path d="M${x - 2} ${y - 5}q-1.5 4 0 8M${x + 2} ${y - 5}q1.5 4 0 8" stroke="#8a2219" stroke-width=".5" fill="none"/><rect x="${x - 2.6}" y="${y + 3.4}" width="5.2" height="1.6" rx=".4" fill="#e3b445"/><path d="M${x} ${y + 5}v4" stroke="#e3b445" stroke-width=".9" stroke-linecap="round"/></g>`).join("");


    return `<svg viewBox="0 0 160 228" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="atFoliage" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stop-color="#709283"/><stop offset=".35" stop-color="#456e5e"/><stop offset=".7" stop-color="#305548"/><stop offset="1" stop-color="#25483e"/>
        </linearGradient>
        <linearGradient id="atShade" x1="0" y1="0" x2="0" y2="1">
          <stop offset=".45" stop-color="#142f2a" stop-opacity="0"/><stop offset="1" stop-color="#142f2a" stop-opacity=".45"/>
        </linearGradient>
        <radialGradient id="atGlow"><stop offset="0" stop-color="#fff2b8" stop-opacity=".95"/><stop offset=".4" stop-color="#ffb347" stop-opacity=".55"/><stop offset="1" stop-color="#ff9a3c" stop-opacity="0"/></radialGradient>
        <radialGradient id="atBauble" cx=".35" cy=".3" r=".75"><stop offset="0" stop-color="#ff7a62"/><stop offset=".5" stop-color="#c8372b"/><stop offset="1" stop-color="#6e1e16"/></radialGradient>
        <radialGradient id="atCoin" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#fff4c9"/><stop offset=".45" stop-color="#e3b445"/><stop offset="1" stop-color="#9a6d12"/></radialGradient>
        <linearGradient id="atPot" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#d9483a"/><stop offset=".6" stop-color="#b8352a"/><stop offset="1" stop-color="#7a2219"/></linearGradient>
      </defs>
      <ellipse cx="80" cy="224" rx="44" ry="4" fill="#5e1913" opacity=".18"/>
      <rect x="73" y="190" width="14" height="14" fill="#5e3a1a"/>
      <path d="M50 202h60l-6 22H56z" fill="url(#atPot)"/>
      <rect x="47" y="198" width="66" height="7" rx="2" fill="#e3b445"/>
      <text x="80" y="219.5" text-anchor="middle" font-size="11" font-family="Noto Serif SC, serif" fill="#f1cf6b">福</text>
      ${foliage}
      <g stroke="#a9c2ac" stroke-width=".8" stroke-linecap="round" opacity=".55">${needles}</g>
      <g fill="#ecf2e7" opacity=".85">${snow}</g>
      <g fill="none" stroke="#c6ac73" stroke-width=".6" opacity=".7">${wires}</g>
      ${lights}
      ${ornaments}
      <circle cx="80" cy="16" r="18" fill="url(#atGlow)"/>
      <path fill="url(#atCoin)" stroke="#a97a36" stroke-width=".7" d="m80 3 3.7 8.6 9.4.9-7.1 6.2 2.2 9.1-8.2-4.8-8.2 4.8 2.2-9.1-7.1-6.2 9.4-.9z"/>
      <path fill="#fff1ba" d="m80 5 0 11-11-3.1 8.2-.7zm0 11 7.4 9.7-1.8-7.5z"/>
    </svg>`;
  }

  function setupTree() {
    const host = section.querySelector("[data-advent-tree]");
    if (host) host.innerHTML = treeSvg();
  }

  /* ---------- Twinkling gold stars in the background ---------- */

  function setupStars() {
    const bg = section.querySelector(".advent__bg");
    if (!bg) return;
    const stars = Array.from({ length: 14 }, () => {
      const size = 6 + Math.random() * 8;
      return `<i class="advent-star" style="left:${(3 + Math.random() * 94).toFixed(1)}%;top:${(4 + Math.random() * 84).toFixed(1)}%;width:${size.toFixed(1)}px;height:${size.toFixed(1)}px;animation-delay:${(-Math.random() * 5).toFixed(2)}s;animation-duration:${(3 + Math.random() * 3).toFixed(2)}s"></i>`;
    }).join("");
    bg.insertAdjacentHTML("beforeend", stars);
  }

  /* ---------- A panda that wanders across the snow now and then ---------- */

  // The same bear walks along the snow and visits the Christmas Eve gift.
  const walkerSvg = `<svg class="advent-walker__svg" viewBox="5 4 197 113" aria-hidden="true" focusable="false">
    <g class="advent-walker__leg advent-walker__leg--rh">${pandaPart("walk-hind-far")}</g>
    <g class="advent-walker__leg advent-walker__leg--rf">${pandaPart("walk-fore-far")}</g>
    <g class="advent-walker__body">${pandaPart("walk-trunk")}</g>
    <g class="advent-walker__leg advent-walker__leg--lh">${pandaPart("walk-hind-near")}</g>
    <g class="advent-walker__leg advent-walker__leg--lf">${pandaPart("walk-fore-near")}</g>
    <g class="advent-walker__head">${pandaPart("walk-head")}</g>
  </svg>`;

  function setupWalker() {
    const lane = section.querySelector("[data-advent-walkway]");
    const prints = section.querySelector("[data-advent-prints]");
    if (!lane || !prints) return;

    const walker = document.createElement("button");
    walker.type = "button";
    walker.className = "advent-walker is-visible";
    walker.tabIndex = -1;
    walker.setAttribute("aria-hidden", "true");
    walker.innerHTML = `<span class="advent-walker__bubble"></span>${walkerSvg}`;
    lane.append(walker);
    if (reduceMotion.matches) return;
    const bubble = walker.querySelector(".advent-walker__bubble");

    let x = 0;
    let dir = 1;
    let speed = 48;
    let state = "parked";
    let frame = 0;
    let last = 0;
    let lastPrint = 0;
    let stopAt = null;
    let timer = 0;
    let visible = false;
    let talkTimer = 0;

    const schedule = (delay) => {
      window.clearTimeout(timer);
      timer = window.setTimeout(start, delay);
    };

    const say = (text, duration = 2200) => {
      bubble.textContent = text;
      walker.classList.add("is-talking");
      window.clearTimeout(talkTimer);
      talkTimer = window.setTimeout(() => walker.classList.remove("is-talking"), duration);
    };

    function start() {
      if (state !== "parked") return;
      window.clearTimeout(timer);
      if (!visible || document.hidden) {
        schedule(5000);
        return;
      }
      const width = lane.clientWidth;
      x = dir === 1 ? 0 : Math.max(0, width - walker.offsetWidth);
      speed = 34 + Math.random() * 10;
      stopAt = Math.random() < 0.65 ? width * (0.3 + Math.random() * 0.4) : null;
      walker.classList.toggle("is-left", dir === -1);
      walker.classList.remove("is-idle", "is-startled", "is-parked-right");
      walker.style.transform = `translateX(${x}px)`;
      walker.classList.add("is-walking", "is-visible");
      state = "walking";
      last = 0;
      lastPrint = x;
      frame = window.requestAnimationFrame(step);
    }

    function step(now) {
      const dt = Math.min(0.05, (now - (last || now)) / 1000);
      last = now;
      const end = Math.max(0, lane.clientWidth - walker.offsetWidth);
      if (state === "walking" || state === "running") {
        x += dir * speed * dt;
        if (Math.abs(x - lastPrint) > 18) {
          lastPrint = x;
          footprint();
        }
        const center = x + walker.offsetWidth / 2;
        if (state === "walking" && stopAt !== null && (dir === 1 ? center >= stopAt : center <= stopAt)) {
          stopAt = null;
          pause();
        }
      }
      x = Math.max(0, Math.min(end, x));
      walker.style.transform = `translateX(${x.toFixed(1)}px)`;
      if (dir === 1 ? x >= end : x <= 0) {
        finish();
        return;
      }
      frame = window.requestAnimationFrame(step);
    }

    function pause() {
      state = "idle";
      walker.classList.remove("is-walking");
      walker.classList.add("is-idle");
      say(tr("advent.walkerHello"), 2400);
      window.setTimeout(() => {
        if (state !== "idle") return;
        walker.classList.remove("is-idle");
        walker.classList.add("is-walking");
        state = "walking";
      }, 2800);
    }

    function finish() {
      state = "parked";
      window.cancelAnimationFrame(frame);
      walker.classList.remove("is-walking", "is-idle", "is-startled", "is-talking");
      walker.classList.toggle("is-parked-right", dir === 1);
      walker.style.transform = "";
      dir *= -1;
      walker.classList.toggle("is-left", dir === -1);
      schedule(20000 + Math.random() * 25000);
    }

    function footprint() {
      const print = document.createElement("i");
      print.className = "advent-print";
      print.style.left = `${(x + walker.offsetWidth * (dir === 1 ? 0.3 : 0.7)).toFixed(0)}px`;
      footprint.flip = !footprint.flip;
      if (footprint.flip) print.classList.add("advent-print--far");
      print.addEventListener("animationend", () => print.remove(), { once: true });
      prints.append(print);
    }

    walker.addEventListener("click", () => {
      if (state === "parked") start();
      if (state === "parked" || state === "running") return;
      state = "running";
      speed *= 3.4;
      walker.classList.remove("is-idle");
      walker.classList.add("is-walking", "is-startled");
      say("!", 900);
    });

    // Expose a tiny hook so the preview can summon the panda right away.
    section.adventWalk = start;

    if ("IntersectionObserver" in window) {
      let first = true;
      new IntersectionObserver(([entry]) => {
        visible = entry.isIntersecting;
        if (visible && first) {
          first = false;
          schedule(6000 + Math.random() * 5000);
        }
      }).observe(lane);
    } else {
      visible = true;
      schedule(8000);
    }
  }

  render();
  setupTree();
  setupSnow();
  setupSnowbank();
  setupStars();
  setupPandaEyes();
  setupWalker();
  function refreshBoard() {
    render();
    if (!reveal.hidden && activeTile) {
      const entry = DAYS[Number(activeTile.dataset.adventDay) - 1];
      fillReveal(entry);
      activeTile = board.querySelector(`[data-advent-day="${entry.day}"]`);
    }
  }

  let midnightTimer;
  function syncCalendar() {
    clearTimeout(midnightTimer);
    const clock = readCampaignClock();
    if (clock.day !== today) {
      today = clock.day;
      section.hidden = today < SEASON_START || today >= SEASON_END;
      if (section.hidden && !reveal.hidden) closeReveal();
      refreshBoard();
    }
    if (!section.hidden) midnightTimer = window.setTimeout(syncCalendar, clock.untilMidnight);
  }
  syncCalendar();
  window.addEventListener("pageshow", syncCalendar);
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) syncCalendar();
  });
  window.ChooI18n?.onChange(refreshBoard);
})();
