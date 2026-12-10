// Legal page texts (Hungarian + Romanian). These are careful templates, not legal advice:
// have them checked by a lawyer or your accountant before the site goes live.
export function legal(lang, key, S, FILES) {
  const id = lang === 'ro'
    ? `<table><tr><th>Operator / prestator</th><td>${S.legalName} (persoană fizică autorizată), brand comercial: KP Studio</td></tr><tr><th>Sediu</th><td>${S.address.ro}</td></tr><tr><th>CUI</th><td>${S.cui}</td></tr><tr><th>Nr. Registrul Comerțului</th><td>${S.reg}</td></tr><tr><th>E-mail</th><td><a href="mailto:${S.email}">${S.email}</a></td></tr><tr><th>Telefon</th><td>${S.phone}</td></tr></table>`
    : `<table><tr><th>Üzemeltető / szolgáltató</th><td>${S.legalName} (egyéni vállalkozó – persoană fizică autorizată), kereskedelmi márkanév: KP Studio</td></tr><tr><th>Székhely</th><td>${S.address.hu}</td></tr><tr><th>Adószám (CUI)</th><td>${S.cui}</td></tr><tr><th>Cégjegyzékszám (Reg. Com.)</th><td>${S.reg}</td></tr><tr><th>E-mail</th><td><a href="mailto:${S.email}">${S.email}</a></td></tr><tr><th>Telefon</th><td>${S.phone}</td></tr></table>`;
  const P = FILES.privacy[lang], C = FILES.cookie[lang];

  const docs = {
    hu: {
      terms: ['Felhasználási feltételek', `
<p class="note">A weboldal román és magyar nyelven érhető el. Eltérés esetén a román nyelvű változat az irányadó.</p>
<h2>1. Az üzemeltető adatai</h2>${id}
<h2>2. A weboldal célja</h2>
<p>A weboldal a KP Studio szolgáltatásait mutatja be: weboldalkészítés, webshopkészítés, keresőoptimalizálás (SEO), meglévő weboldalak és webshopok korszerűsítése, motion design reklámvideók, reklámképek és egyedi céges szoftverek készítése. A weboldalon található információk tájékoztató jellegűek, és nem minősülnek kötelező érvényű ajánlatnak.</p>
<h2>3. Ajánlatkérés és szerződéskötés</h2>
<p>Az ajánlatkérés ingyenes, és sem az érdeklődő, sem a szolgáltató számára nem keletkeztet szerződéses kötelezettséget. A weboldalon keresztül nem lehet közvetlenül megrendelni vagy fizetni. Szerződés kizárólag a felek által elfogadott írásos árajánlat vagy külön szerződés alapján jön létre, amely tartalmazza a munka tartalmát, az árat, a határidőt és a fizetési feltételeket.</p>
<h2>4. Szellemi tulajdon</h2>
<p>A weboldal tartalma – a szövegek, a grafikai elemek, a KP Studio logó, az animációk és a forráskód – a szolgáltató szellemi tulajdona, és a szerzői jogról szóló 8/1996. sz. román törvény védelme alatt áll. Előzetes írásos engedély nélkül nem másolható, nem terjeszthető és nem használható fel kereskedelmi célra.</p>
<p>A referenciák között bemutatott weboldalak nevei, logói és védjegyei a jogos tulajdonosaikat illetik; bemutatásuk kizárólag a szolgáltató munkáinak szemléltetését szolgálja.</p>
<p>A bemutatókban szereplő márkák (Zestra, Pulz, Nordvik, Tecton, Bruma, Verde) kitaláltak, a hozzájuk tartozó képek mesterséges intelligenciával készült illusztrációk. Bármilyen egyezés létező vállalkozással vagy termékkel a véletlen műve.</p>
<h2>5. Felelősség</h2>
<p>A szolgáltató mindent megtesz azért, hogy a weboldalon közölt információk pontosak és naprakészek legyenek, de nem vállal felelősséget az esetleges elírásokért, a weboldal átmeneti elérhetetlenségéért, illetve a weboldal használatából eredő közvetett károkért. A weboldalról elérhető külső weboldalak tartalmáért és adatkezeléséért azok üzemeltetői felelnek.</p>
<h2>6. Személyes adatok</h2>
<p>A személyes adatok kezeléséről az <a href="${P}">Adatkezelési tájékoztató</a>, a sütikről a <a href="${C}">Cookie szabályzat</a> ad részletes tájékoztatást.</p>
<h2>7. Fogyasztóvédelem és vitarendezés</h2>
<p>Panasz esetén kérem, először az üzemeltetőt keresd meg a fenti elérhetőségeken. Ha a vita békés úton nem rendezhető, a fogyasztók a romániai Országos Fogyasztóvédelmi Hatósághoz (ANPC – <a href="https://anpc.ro/" target="_blank" rel="noopener">anpc.ro</a>) fordulhatnak, illetve igénybe vehetik az alternatív vitarendezést (SAL – <a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener">anpc.ro/ce-este-sal</a>).</p>
<h2>8. Irányadó jog</h2>
<p>A jelen feltételekre a román jog az irányadó. A békés úton nem rendezhető jogvitákban a hatáskörrel és illetékességgel rendelkező romániai bíróságok járnak el.</p>
<h2>9. A feltételek módosítása</h2>
<p>A szolgáltató fenntartja a jogot a jelen feltételek módosítására. A módosítás a weboldalon való közzététellel lép hatályba.</p>`],

      privacy: ['Adatkezelési tájékoztató', `
<p class="note">Ez a tájékoztató az (EU) 2016/679 általános adatvédelmi rendelet (GDPR) 13. cikke alapján készült. Eltérés esetén a román nyelvű változat az irányadó.</p>
<h2>1. Az adatkezelő</h2>${id}
<h2>2. Milyen adatokat kezelek, milyen célból és milyen jogalapon</h2>
<table>
<tr><th>Helyzet</th><th>Kezelt adatok</th><th>Cél</th><th>Jogalap</th></tr>
<tr><td>Ajánlatkérés, kapcsolatfelvétel</td><td>név, e-mail-cím, telefonszám, cégnév, az üzenet tartalma</td><td>a megkeresés megválaszolása, árajánlat készítése</td><td>GDPR 6. cikk (1) bek. b) pont – a szerződéskötést megelőző lépések az érintett kérésére; f) pont – jogos érdek a megkeresések megválaszolásához</td></tr>
<tr><td>Szerződés teljesítése, számlázás</td><td>név / cégnév, cím, adóazonosító, elérhetőség, a megrendelt szolgáltatás adatai</td><td>a szerződés teljesítése, számla kiállítása, könyvelés</td><td>GDPR 6. cikk (1) bek. b) pont – szerződés teljesítése; c) pont – jogi kötelezettség (számviteli és adójogszabályok)</td></tr>
<tr><td>A weboldal működtetése</td><td>a tárhelyszolgáltató szervernaplói: IP-cím, a látogatás időpontja, böngésző típusa</td><td>a weboldal biztonságos működése, visszaélések megelőzése</td><td>GDPR 6. cikk (1) bek. f) pont – jogos érdek</td></tr>
</table>
<p>Az ajánlatkérő űrlapon csak a csillaggal jelölt mezők kitöltése szükséges. Kérlek, ne adj meg különleges (pl. egészségügyi) adatokat az üzenetben.</p>
<h2>3. Meddig őrzöm meg az adatokat</h2>
<ul>
<li>Megkeresések, ajánlatkérések: ha nem jön létre szerződés, az utolsó kapcsolatfelvételtől számított legfeljebb 12 hónapig.</li>
<li>Szerződéses és számlázási adatok: a számviteli és adójogszabályokban előírt megőrzési ideig.</li>
<li>Szervernaplók: a tárhelyszolgáltató beállításai szerint, jellemzően néhány hétig.</li>
</ul>
<h2>4. Kik férhetnek hozzá az adatokhoz</h2>
<p>Az adatokat nem adom el, és marketingcélból nem adom át harmadik félnek. Az adatokhoz a működéshez szükséges mértékben az alábbi adatfeldolgozók férhetnek hozzá:</p>
<ul>
<li>tárhelyszolgáltató: ${S.host.hu};</li>
<li>e-mail szolgáltató (a levelezés tárolása);</li>
<li>könyvelő (a számlázási adatok tekintetében);</li>
<li>Google Fonts (Google Ireland Ltd.) – a weboldal betűtípusai a Google szervereiről töltődnek be, ennek során a böngésződ IP-címe a Google-höz kerül. Sütit ez a szolgáltatás nem helyez el.</li>
</ul>
<p>Hatóság vagy bíróság részére csak jogszabályi kötelezettség alapján adok át adatot.</p>
<h2>5. Adattovábbítás az Európai Gazdasági Térségen kívülre</h2>
<p>A fenti szolgáltatók egyes esetekben az EGT-n kívül (például az Egyesült Államokban) is kezelhetnek adatot. Ilyenkor a továbbítás az EU–USA adatvédelmi keret (Data Privacy Framework) vagy az Európai Bizottság által elfogadott általános szerződési feltételek alapján történik.</p>
<h2>6. A jogaid</h2>
<p>A GDPR alapján jogod van:</p>
<ul>
<li>tájékoztatást és hozzáférést kérni a rólad kezelt adatokhoz;</li>
<li>a pontatlan adatok helyesbítését kérni;</li>
<li>az adatok törlését kérni („az elfeledtetéshez való jog”);</li>
<li>az adatkezelés korlátozását kérni;</li>
<li>az adataidat hordozható formában megkapni;</li>
<li>tiltakozni a jogos érdeken alapuló adatkezelés ellen;</li>
<li>kérni, hogy ne terjedjen ki rád kizárólag automatizált döntéshozatal (ilyet nem alkalmazok).</li>
</ul>
<p>A kérésedet az <a href="mailto:${S.email}">${S.email}</a> címre küldheted; legkésőbb egy hónapon belül válaszolok.</p>
<h2>7. Panasz benyújtása</h2>
<p>Ha úgy gondolod, hogy az adataid kezelése sérti a jogszabályokat, panaszt tehetsz a romániai adatvédelmi hatóságnál: Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru 28–30, Sector 1, București, <a href="https://www.dataprotection.ro/" target="_blank" rel="noopener">www.dataprotection.ro</a>.</p>
<h2>8. Sütik</h2>
<p>A sütikről a <a href="${C}">Cookie szabályzat</a> ad tájékoztatást.</p>
<h2>9. A tájékoztató módosítása</h2>
<p>A tájékoztatót szükség esetén frissítem; az aktuális változat mindig ezen az oldalon érhető el.</p>`],

      cookie: ['Cookie szabályzat', `
<h2>1. Mik azok a sütik?</h2>
<p>A sütik (cookie-k) kis szöveges fájlok, amelyeket egy weboldal a böngésződben tárol, például beállítások megjegyzésére vagy látogatottsági statisztikák készítésére.</p>
<h2>2. Milyen sütiket használ ez a weboldal?</h2>
<p><strong>Ez a weboldal nem helyez el sütiket a böngésződben.</strong> Nem használ látogatáselemző, hirdetési vagy közösségimédia-követő eszközöket, és a böngésző helyi tárhelyébe sem ment adatot. Emiatt sütikhez kapcsolódó hozzájárulást sem kér.</p>
<h2>3. Külső szolgáltatások</h2>
<ul>
<li><strong>Google Fonts</strong> – a betűtípusok a Google szervereiről töltődnek be. Ez sütit nem helyez el, de a böngésződ IP-címe a Google-höz kerül (részletek az <a href="${P}">Adatkezelési tájékoztatóban</a>).</li>
<li><strong>Külső hivatkozások</strong> – a referenciáknál bemutatott weboldalak saját sütiket használhatnak, miután rájuk kattintasz; ezekre az adott weboldal szabályzata vonatkozik.</li>
</ul>
<h2>4. Ha ez megváltozik</h2>
<p>Ha a weboldal a jövőben olyan eszközt kezd használni, amely nem feltétlenül szükséges sütiket helyez el (például látogatáselemzést), akkor ezt a szabályzatot frissítem, és az ilyen sütiket csak az előzetes hozzájárulásoddal aktiválom.</p>
<h2>5. Sütik kezelése a böngészőben</h2>
<p>A sütiket a böngésződ beállításaiban bármikor törölheted vagy letilthatod. Ennek a weboldalnak a működését ez nem befolyásolja.</p>`],
    },

    ro: {
      terms: ['Termeni și condiții', `
<p class="note">Site-ul este disponibil în limbile română și maghiară. În caz de neconcordanță, prevalează versiunea în limba română.</p>
<h2>1. Datele de identificare ale prestatorului</h2>${id}
<h2>2. Scopul site-ului</h2>
<p>Site-ul prezintă serviciile KP Studio: creare site-uri web, magazine online, optimizare SEO, modernizarea site-urilor și a magazinelor online existente, reclame video motion design, imagini publicitare și software la comandă pentru firme. Informațiile de pe site au caracter informativ și nu constituie o ofertă fermă.</p>
<h2>3. Cererea de ofertă și încheierea contractului</h2>
<p>Cererea de ofertă este gratuită și nu creează obligații contractuale nici pentru solicitant, nici pentru prestator. Prin intermediul site-ului nu se pot plasa comenzi și nu se pot efectua plăți. Contractul se încheie exclusiv în baza unei oferte scrise acceptate de părți sau a unui contract separat, care cuprinde conținutul lucrării, prețul, termenul și condițiile de plată.</p>
<h2>4. Proprietate intelectuală</h2>
<p>Conținutul site-ului – textele, elementele grafice, logoul KP Studio, animațiile și codul sursă – este proprietatea intelectuală a prestatorului și este protejat de Legea nr. 8/1996 privind dreptul de autor și drepturile conexe. Nu poate fi copiat, distribuit sau folosit în scop comercial fără acordul scris prealabil.</p>
<p>Denumirile, logourile și mărcile site-urilor prezentate în portofoliu aparțin titularilor lor de drept; prezentarea lor are exclusiv scopul de a ilustra lucrările prestatorului.</p>
<p>Brandurile din demonstrații (Zestra, Pulz, Nordvik, Tecton, Bruma, Verde) sunt fictive, iar imaginile aferente sunt ilustrații generate cu inteligență artificială. Orice asemănare cu o firmă sau un produs existent este întâmplătoare.</p>
<h2>5. Răspundere</h2>
<p>Prestatorul depune toate eforturile pentru ca informațiile de pe site să fie corecte și actualizate, dar nu răspunde pentru eventuale erori, pentru indisponibilitatea temporară a site-ului sau pentru daune indirecte rezultate din utilizarea site-ului. Pentru conținutul și prelucrările de date ale site-urilor externe accesibile de pe acest site răspund operatorii acestora.</p>
<h2>6. Date cu caracter personal</h2>
<p>Detalii despre prelucrarea datelor cu caracter personal găsești în <a href="${P}">Politica de confidențialitate</a>, iar despre cookie-uri în <a href="${C}">Politica de cookie-uri</a>.</p>
<h2>7. Protecția consumatorilor și soluționarea litigiilor</h2>
<p>În cazul unei reclamații, te rog să contactezi mai întâi prestatorul la datele de mai sus. Dacă disputa nu poate fi rezolvată pe cale amiabilă, consumatorii se pot adresa Autorității Naționale pentru Protecția Consumatorilor (ANPC – <a href="https://anpc.ro/" target="_blank" rel="noopener">anpc.ro</a>) sau pot apela la soluționarea alternativă a litigiilor (SAL – <a href="https://anpc.ro/ce-este-sal/" target="_blank" rel="noopener">anpc.ro/ce-este-sal</a>).</p>
<h2>8. Legea aplicabilă</h2>
<p>Prezenții termeni sunt guvernați de legea română. Litigiile care nu pot fi soluționate pe cale amiabilă sunt de competența instanțelor judecătorești române competente.</p>
<h2>9. Modificarea termenilor</h2>
<p>Prestatorul își rezervă dreptul de a modifica prezenții termeni. Modificările intră în vigoare la data publicării pe site.</p>`],

      privacy: ['Politica de confidențialitate', `
<p class="note">Această informare este întocmită în temeiul art. 13 din Regulamentul (UE) 2016/679 (GDPR). În caz de neconcordanță între versiuni, prevalează versiunea în limba română.</p>
<h2>1. Operatorul de date</h2>${id}
<h2>2. Ce date prelucrez, în ce scop și pe ce temei</h2>
<table>
<tr><th>Situație</th><th>Date prelucrate</th><th>Scop</th><th>Temei legal</th></tr>
<tr><td>Cerere de ofertă, contact</td><td>nume, adresă de e-mail, număr de telefon, denumirea firmei, conținutul mesajului</td><td>răspunsul la solicitare, întocmirea ofertei</td><td>art. 6 alin. (1) lit. b) GDPR – demersuri la cererea persoanei vizate înainte de încheierea unui contract; lit. f) – interesul legitim de a răspunde solicitărilor</td></tr>
<tr><td>Executarea contractului, facturare</td><td>nume / denumire, adresă, cod fiscal, date de contact, detaliile serviciului comandat</td><td>executarea contractului, emiterea facturii, contabilitate</td><td>art. 6 alin. (1) lit. b) GDPR – executarea contractului; lit. c) – obligație legală (legislația contabilă și fiscală)</td></tr>
<tr><td>Funcționarea site-ului</td><td>jurnalele serverului furnizorului de găzduire: adresă IP, data și ora accesării, tipul browserului</td><td>funcționarea în siguranță a site-ului, prevenirea abuzurilor</td><td>art. 6 alin. (1) lit. f) GDPR – interes legitim</td></tr>
</table>
<p>În formularul de cerere de ofertă sunt obligatorii doar câmpurile marcate cu asterisc. Te rog să nu incluzi în mesaj date din categorii speciale (de exemplu date privind sănătatea).</p>
<h2>3. Cât timp păstrez datele</h2>
<ul>
<li>Solicitări și cereri de ofertă: dacă nu se încheie un contract, cel mult 12 luni de la ultimul contact.</li>
<li>Date contractuale și de facturare: pe durata prevăzută de legislația contabilă și fiscală.</li>
<li>Jurnalele serverului: conform setărilor furnizorului de găzduire, de regulă câteva săptămâni.</li>
</ul>
<h2>4. Cine are acces la date</h2>
<p>Nu vând datele și nu le transmit terților în scop de marketing. În măsura necesară funcționării, la date pot avea acces următorii împuterniciți:</p>
<ul>
<li>furnizorul de găzduire: ${S.host.ro};</li>
<li>furnizorul de e-mail (stocarea corespondenței);</li>
<li>contabilul (pentru datele de facturare);</li>
<li>Google Fonts (Google Ireland Ltd.) – fonturile site-ului se încarcă de pe serverele Google, iar în acest proces adresa IP a browserului tău ajunge la Google. Acest serviciu nu plasează cookie-uri.</li>
</ul>
<p>Autorităților sau instanțelor le transmit date numai în baza unei obligații legale.</p>
<h2>5. Transferul datelor în afara Spațiului Economic European</h2>
<p>Unii dintre furnizorii de mai sus pot prelucra date și în afara SEE (de exemplu în Statele Unite). În aceste cazuri transferul are loc în baza Cadrului UE–SUA privind confidențialitatea datelor (Data Privacy Framework) sau a clauzelor contractuale standard adoptate de Comisia Europeană.</p>
<h2>6. Drepturile tale</h2>
<p>Conform GDPR ai dreptul:</p>
<ul>
<li>de a fi informat și de a avea acces la datele prelucrate despre tine;</li>
<li>la rectificarea datelor inexacte;</li>
<li>la ștergerea datelor („dreptul de a fi uitat”);</li>
<li>la restricționarea prelucrării;</li>
<li>la portabilitatea datelor;</li>
<li>de a te opune prelucrării bazate pe interes legitim;</li>
<li>de a nu face obiectul unei decizii bazate exclusiv pe prelucrare automată (nu aplic astfel de decizii).</li>
</ul>
<p>Poți trimite cererea la <a href="mailto:${S.email}">${S.email}</a>; răspund în cel mult o lună.</p>
<h2>7. Plângeri</h2>
<p>Dacă consideri că prelucrarea datelor tale încalcă legislația, poți depune plângere la Autoritatea Națională de Supraveghere a Prelucrării Datelor cu Caracter Personal (ANSPDCP), B-dul G-ral. Gheorghe Magheru 28–30, Sector 1, București, <a href="https://www.dataprotection.ro/" target="_blank" rel="noopener">www.dataprotection.ro</a>.</p>
<h2>8. Cookie-uri</h2>
<p>Informații despre cookie-uri găsești în <a href="${C}">Politica de cookie-uri</a>.</p>
<h2>9. Modificarea politicii</h2>
<p>Actualizez această informare ori de câte ori este necesar; versiunea curentă este întotdeauna disponibilă pe această pagină.</p>`],

      cookie: ['Politica de cookie-uri', `
<h2>1. Ce sunt cookie-urile?</h2>
<p>Cookie-urile sunt fișiere text de mici dimensiuni pe care un site le stochează în browserul tău, de exemplu pentru a reține setări sau pentru a realiza statistici de trafic.</p>
<h2>2. Ce cookie-uri folosește acest site?</h2>
<p><strong>Acest site nu plasează cookie-uri în browserul tău.</strong> Nu folosește instrumente de analiză a traficului, de publicitate sau de urmărire prin rețele sociale și nu salvează date în stocarea locală a browserului. Din acest motiv nu solicită un consimțământ legat de cookie-uri.</p>
<h2>3. Servicii externe</h2>
<ul>
<li><strong>Google Fonts</strong> – fonturile se încarcă de pe serverele Google. Serviciul nu plasează cookie-uri, dar adresa IP a browserului tău ajunge la Google (detalii în <a href="${P}">Politica de confidențialitate</a>).</li>
<li><strong>Linkuri externe</strong> – site-urile prezentate în portofoliu pot folosi propriile cookie-uri după ce le accesezi; pentru acestea se aplică politicile site-urilor respective.</li>
</ul>
<h2>4. Dacă situația se schimbă</h2>
<p>Dacă în viitor site-ul va folosi instrumente care plasează cookie-uri ce nu sunt strict necesare (de exemplu analiză de trafic), voi actualiza această politică și voi activa astfel de cookie-uri numai cu acordul tău prealabil.</p>
<h2>5. Gestionarea cookie-urilor din browser</h2>
<p>Poți șterge sau bloca oricând cookie-urile din setările browserului. Funcționarea acestui site nu este afectată.</p>`],
    },
  };
  const [title, html] = docs[lang][key];
  return { title, html, updated: (lang === 'ro' ? 'Ultima actualizare: ' : 'Utolsó frissítés: ') + S.updated[lang] };
}
