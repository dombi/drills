/* ============ 💎 KÉTARCÚ KRISTÁLY — szókészlet (az első 40 szó, 2026-12-15) ============
   Csak adat. Terv: terv/ketarcu-kristaly-tervlap.html · a motor: src/magyar-ketarcu.js (1. kód-kör).
   Ellenőrzés + átnéző lap: python terv/ketarcu-szokeszlet-build.py

   EGY SZÓ = EGY SOR-CSOPORT:
     [ szó, fok, fajta, [csali az 1. archoz, csali a 2. archoz], ARC1, ARC2, [külön F3-csalik] ]
     ARC = [ jelentés, segítő mondat, F3-mondat, 3 példamondat ]
   fok: 1 = kézzelfogható, rokon jelentések · 2 = főleg azonos alakú szavak
   fajta: "rokon" · "idegen" · "" (nem egyértelmű: a „Rokon vagy idegen?” feladatba, F5, ne kerüljön)
   F1 (a másik arc): a nagy lapon az egyik arc egyik mondata, csalinak ugyanannak az arcnak a másik kettő, a jó a másik arc
     bármelyik mondata → mindkét irányban megy. A *csillagok között* a kiemelt szó.
   F2 (két jelentés, egy szó): a két jelentés (+ segítő mondat az első lépcsőn); válasz: a szó és a két csali.
   F3 (közös hiány): a két F3-mondat, a ___ helyén a szó, a rag ki van írva; válasz: a szó és a két csali.
   A csalik szabálya: mindegyik CSAK a saját oldalára illik, oda viszont tényleg (nyelvtanilag is, a névelővel együtt).
   ⚠️ Félretéve a későbbi felvételi gyakorlónak: F2-ben terem, szám, fogoly, verem, szeg, szél, dob, szemben, szamár;
     viccben (F6) szám, betűz, fél, bocs, hat, egér. */

var KETARCU_SOROK = [
/* ── 1. fok ── */
["fül", 1, "rokon", ["fej", "perem"],
  ["testrész", "ezzel hallunk", "Fázik a ___em, sapkát veszek.", "Fázik a *fülem*.", "A nyuszi *füle* hosszú.", "Befogta a *fülét*, mert nagy volt a zaj."],
  ["a bögre része", "itt fogjuk meg", "Letört a bögre ___e.", "A bögre *füle* letört.", "A kosarat a *fülénél* fogva vittük.", "Ennek a fazéknak két *füle* van."]],
["szem", 1, "rokon", ["fül", "fürt"],
  ["testrész", "ezzel látunk", "Reggel megmostam a ___em.", "A cicának zöld *szeme* van.", "Becsukta a *szemét*, és elaludt.", "Könnyes lett a *szeme* a hagymától."],
  ["egy kevés a szőlőből", "egyetlen kis golyó", "Kértem egy ___ szőlőt.", "Megettem az utolsó *szem* szőlőt.", "Egy *szem* borsó legurult az asztalról.", "A tyúk minden *szem* kukoricát fölcsipeget."]],
["nyelv", 1, "rokon", ["fog", "fűző"],
  ["a szánkban van", "ezzel nyaljuk a fagyit", "Nyitott szájban jól látszik a ___.", "A forró tea megégette a *nyelvemet*.", "A kutya lógatta a *nyelvét* a melegben.", "Kék lett a *nyelvem* az áfonyától."],
  ["a cipő része", "puha lap a lábfejünk fölött", "Kilóg a cipőből a ___.", "Igazítsd meg a cipőd *nyelvét*!", "Becsúszott a bakancsom *nyelve*.", "A csizmának nincs *nyelve*, csak a fűzős cipőnek."]],
["fog", 1, "rokon", ["nyelv", "darab"],
  ["a szánkban van", "ezzel rágunk", "„Szép egészséges ez a ___” – mondta az orvos.", "Kiesett az első *fogam*.", "Este is megmosom a *fogamat*.", "A hódnak erős *foga* van."],
  ["a fésű része", "hegyes, és sok van belőle egymás mellett", "A fésűről letört egy ___.", "A fésűnek kitört két *foga*.", "Ennek a gereblyének ritka a *foga*.", "A fűrész *fogai* elkoptak."]],
["láb", 1, "rokon", ["hát", "szék"],
  ["testrész", "ezen járunk", "A hosszú úton megfájdult a ___am.", "Sáros lett a *lábam*.", "A gólya fél *lábon* alszik.", "Elfáradt a *lába* a futástól."],
  ["az asztalhoz tartozik", "ezen áll az asztal", "Az asztalhoz négy ___ tartozik.", "Billeg az asztal egyik *lába*.", "A szék *lába* megkarcolta a padlót.", "Az ágynak letört a *lába*."]],
["orr", 1, "rokon", ["arc", "kormány"],
  ["kipirul a hidegben", "ezzel szagolunk", "A hidegtől piros lett az ___om.", "Náthás vagyok, folyik az *orrom*.", "A kutya *orra* hideg és nedves.", "A hóembernek répa az *orra*."],
  ["a hajó része", "legelöl van", "Kijavították a hajó ___át.", "A kapitány a hajó *orrában* állt.", "A cipőm *orra* kilyukadt.", "A repülő *orra* lassan fölemelkedett."]],
["nyak", 1, "rokon", ["váll", "oldal"],
  ["testrész", "erre tekerjük a sálat", "Meleg kendőt terítettem a ___amra.", "A zsiráfnak hosszú a *nyaka*.", "Sálat kötött a *nyakába*.", "Elaludtam a *nyakamat*, most fáj."],
  ["az üveg része", "a kupak alatt van, ott keskeny", "Elrepedt az üveg ___a.", "Az üveget a *nyakánál* fogta meg.", "A hegedűnek hosszú *nyaka* van.", "A váza *nyakába* csak egy szál virág fér."]],
["hát", 1, "rokon", ["váll", "huzat"],
  ["testrész", "erre vesszük az iskolatáskát", "Nehéz zsákot vitt a ___án.", "A *hátamon* viszem a táskát.", "A teve *hátán* púp van.", "A teknős a *hátára* fordult."],
  ["a szék része", "ennek dőlünk neki", "Elszakadt a szék ___a.", "A kabátot a szék *hátára* tettem.", "Ennek a padnak nincs *háta*.", "Kényelmes a fotel magas *háta*."]],
["fej", 1, "rokon", ["fül", "zsák"],
  ["testrész", "ezen van a hajunk", "Elbújt a paplan alá, csak a ___e látszott ki.", "Kalap volt a *fején*.", "Beütöttem a *fejemet* a polcba.", "A bagoly hátra tudja fordítani a *fejét*."],
  ["ennyi káposztát veszünk", "egy egész, kerek darabot", "Vettünk egy ___ káposztát.", "Kettévágtam egy *fej* káposztát.", "Két *fej* salátát hoztunk a piacról.", "Pucolj meg egy *fej* hagymát!"]],
["kar", 1, "rokon", ["csont", "rugó"],
  ["a testünk része", "a vállunktól a kezünkig ér", "Eltört a ___om.", "A baba a *karomban* aludt el.", "Az úszónak erős *karja* van.", "Széttárta a *karját*, és megölelt."],
  ["a fotel része", "erre könyökölünk", "Nyikorog a fotel ___ja.", "A cica a fotel *karjára* ugrott.", "A hintaszék *karja* fából van.", "Letettem a könyvet a kanapé *karjára*."]],
["szárny", 1, "rokon", ["láb", "oldal"],
  ["a madár testrésze", "ezzel repül", "A madár kinyújtotta a ___át.", "A pillangó *szárnya* színes.", "A kacsa a *szárnya* alá dugta a fejét.", "A denevérnek nagy *szárnya* van."],
  ["a nagy kapu egyik fele", "kettő van belőle, kétfelé nyílnak", "Nyikorgott a kapu egyik ___a.", "Csak a kapu bal *szárnyát* nyitották ki.", "Az ajtó mindkét *szárnya* tárva volt.", "Becsapódott az ablak egyik *szárnya*."]],
["toll", 1, "rokon", ["tojás", "ceruza"],
  ["a fészekben is találsz ilyet", "könnyű, a madár testét borítja", "A fészekben egy ___ maradt.", "A páva *tolla* színes.", "A tyúk elhullatott egy *tollat*.", "Puha *toll* van a párnában."],
  ["írunk vele", "tinta van benne", "Írás közben leesett a ___.", "Kifogyott a *tollam*, nem ír.", "Kék *tollal* írtam a leckét.", "Kölcsönkértem egy *tollat* a feladathoz."]],
["levél", 1, "rokon", ["alma", "csomag"],
  ["a fán nő", "zöld, ősszel lehullik", "Az ágon egy zöld ___ himbálózott.", "Lehullott az utolsó *levél*.", "A hernyó lyukat rágott a *levélbe*.", "Ősszel sárga lett a *levél*."],
  ["a postás hozza", "borítékban van", "A postástól kaptam: ma érkezett egy ___.", "A *levélben* ez állt: „Jövök szombaton!”", "Bélyeget ragasztott a *levélre*.", "A nagymamának írt *levél* két oldal lett."]],
["egér", 1, "rokon", ["macska", "billentyűzet"],
  ["négylábú állat", "kicsi, hosszú farkú, szereti a sajtot", "A kamrában motoszkált egy ___.", "Az *egér* elbújt a lyukában.", "A macska meglátta az *egeret*.", "Cincogott egy *egér* a padláson."],
  ["a számítógéphez tartozik", "kattintunk vele", "A számítógépemhez új ___ kell.", "Kattints kétszer az *egérrel*!", "Elem kell a számítógép *egerébe*.", "Az *egér* a billentyűzet mellett van."]],
["körte", 1, "rokon", ["szilva", "gyertya"],
  ["gyümölcs", "sárga, lent kövérebb", "Leesett a fáról egy érett ___.", "Édes és lédús ez a *körte*.", "A nagyapa *körtét* szedett a kertben.", "A *körtéből* lekvárt főztünk."],
  ["este világít", "a lámpába csavarjuk", "Kiégett a ___, sötét lett a szobában.", "Új *körtét* csavartunk a lámpába.", "Kiégett a *körte* a folyosón.", "Vigyázz, forró a *körte*, most kapcsoltam le!"]],
["korona", 1, "rokon", ["palást", "törzs"],
  ["a király viseli", "a fején van", "A királyon arany ___ csillogott.", "A királylány *koronáján* drágakő ragyog.", "A király levette a *koronáját*.", "A *korona* aranyból készült."],
  ["a fa része", "az ágak és a levelek együtt", "A viharban megsérült a fán a ___.", "A madarak a fa *koronájában* fészkelnek.", "A hársfa *koronája* árnyékot ad.", "Tavasszal kizöldül a fák *koronája*."]],
["csiga", 1, "rokon", ["giliszta", "kifli"],
  ["kis állat", "a hátán hordja a házát", "Eső után a kertben mászott egy ___.", "A *csiga* behúzta a szarvát.", "Egy *csiga* rágta meg a salátát.", "Lassan mászik a *csiga* a falon."],
  ["péksütemény", "föltekert tészta", "Uzsonnára egy kakaós ___ volt.", "Két kakaós *csigát* kérek!", "Frissen sült *csiga* illata szállt.", "A *csigán* olvadt a cukormáz."]],
["daru", 1, "rokon", ["gólya", "markoló"],
  ["nagy madár", "szürke, ősszel csapatban elrepül", "A réten egy hosszú lábú ___ lépkedett.", "Ősszel a *daruk* délre repülnek.", "A *daru* tojást rakott a nádasban.", "Hosszú csőrével magot keresett a *daru*."],
  ["munkagép", "a magasba emeli a terhet", "Az építkezésen egy sárga ___ dolgozott.", "A *daru* betont emelt a tetőre.", "A *daru* kezelője fent ül a fülkében.", "A kikötőben *daru* rakja a hajókat."]],
["zebra", 1, "rokon", ["tigris", "lámpa"],
  ["csíkos állat", "a lóra hasonlít", "Az állatkertben egy csíkos ___ sétált.", "A *zebra* füvet legelt.", "A *zebra* elfutott az oroszlán elől.", "Megszületett a *zebra* csikója."],
  ["az úttestnél van", "itt megyünk át gyalog", "Az iskola előtt van egy ___, ott megyünk át.", "Az autó megállt a *zebra* előtt.", "Újrafestették a *zebrát* az úton.", "A *zebrán* is nézz körül!"]],
["gomb", 1, "rokon", ["zseb", "csengő"],
  ["a kabáton van", "a lyukába bújtatjuk", "Hiányzik egy ___ a kabátomról.", "Leszakadt egy *gomb* az ingemről.", "Nagymama fölvarrta a *gombot*.", "A hóember *gombjai* kavicsból vannak."],
  ["meg lehet nyomni", "a liftben is van, számmal", "Ha megnyomod, világít a ___.", "A liftben a hármas *gombot* nyomd meg!", "Beragadt a távirányító *gombja*.", "A piros *gomb* kikapcsolja a gépet."]],

/* ── 2. fok ── */
["vár", 2, "idegen", ["palota", "marad"],
  ["itt élt régen a király", "vastag fala és bástyája van", "A dombon egy régi ___ áll.", "A *vár* kapuját lovagok őrizték.", "Fölmásztunk a *vár* tornyába.", "A hegyen romos *vár* áll."],
  ["nem megy el", "mert valaki mindjárt jön", "Petra még a megállóban ___.", "A kutya az ajtónál *vár* a gazdájára.", "Anya a buszra *vár*.", "Mindenki a csengetést *várja*."]],
["ég", 2, "idegen", ["nap", "tűz"],
  ["mennybolt", "fönt kék, felhős", "Szép kék ma az ___.", "Tele van csillaggal az *ég*.", "Sötét felhő jött az *égen*.", "Papírsárkány úszott az *égen*."],
  ["lángol", "úgy, mint a tűz", "A kandallóban ___ a fa.", "A gyertya egész este *ég*.", "Karácsonykor sok gyertya *ég*.", "A nedves fa rosszul *ég*."],
  ["óceán", "ropog"]],
["nyúl", 2, "idegen", ["róka", "fut"],
  ["erdei állat", "hosszú fülű, nagyokat ugrik", "A bokorból kiugrott egy ___.", "A *nyúl* répát rágcsál.", "A réten átszaladt egy *nyúl*.", "A *nyúl* bundája télen vastagabb."],
  ["szeretné elérni", "kinyújtja érte a kezét", "A kislány a labda után ___.", "Bence a süti után *nyúl*.", "A baba a csörgőért *nyúl*.", "Lábujjhegyen *nyúl* a felső polcra."]],
["tűz", 2, "idegen", ["kályha", "varr"],
  ["melegít", "lángja van", "Hideg estén jól melegít a ___.", "Pattog a *tűz* a kandallóban.", "A tűzoltók eloltották a *tüzet*.", "Szalonnát sütöttünk a *tűz* fölött."],
  ["a ruhára erősíti", "gombostűvel", "Nagymama virágot ___ a kalapjára.", "Március 15-én mindenki kokárdát *tűz* a kabátjára.", "Csillogó csatot *tűz* a hajába.", "Kitűzőt *tűz* a táskájára."]],
["él", 2, "idegen", ["lakik", "hegy"],
  ["ott van az otthona", "például a hal a vízben", "A medve az erdőben ___.", "A pingvin hideg tájon *él*.", "A vakond a föld alatt *él*.", "A hal vízben *él*."],
  ["a kés része", "ezzel vág", "Kicsorbult a kés ___e.", "Megfente a kés *élét*.", "A fejsze *éle* már tompa.", "Ne nyúlj az olló *éléhez*!"]],
["áll", 2, "idegen", ["térdel", "arc"],
  ["nem ül és nem fekszik", "a két lábán van", "A lovag a király előtt ___.", "A gyerek a sorban *áll*.", "A gólya fél lábon *áll*.", "A tanító a tábla előtt *áll*."],
  ["testrész", "a szánk alatt van", "Csupa csoki lett az ___a.", "Fölkötötte a sálat az *álláig*.", "Nagyapa *állán* szakáll nőtt.", "Szörp csöpögött az *állára*."]],
["szív", 2, "idegen", ["tüdő", "kortyol"],
  ["a mellkasunkban van", "dobog", "Futás közben gyorsan dolgozik a ___.", "Hallom, hogy dobog a *szíved*.", "Az orvos meghallgatta a *szívemet*.", "Az elefánt *szíve* lassan ver."],
  ["így issza a szörpöt", "szalmaszállal", "A kisfiú szalmaszállal ___ja a szörpöt.", "A pillangó nektárt *szív* a virágból.", "Szalmaszállal *szívja* a limonádét.", "A porszívó fölszedi a port, mert erősen *szív*."]],
["lép", 2, "idegen", ["ugrik", "méz"],
  ["megmozdul a lábával", "egyet előre, szép nyugodtan", "A táncos egy nagyot ___ előre.", "A baba egyet *lép*, aztán leül.", "A ló óvatosan *lép* a jégre.", "Jaj, pocsolyába *lépett*!"],
  ["a kaptárban van", "a méhek viaszból építik", "A kaptárban sárgán csillog a ___.", "A méhek *lépet* építenek.", "Csorog a méz a *lépből*.", "A *lép* sok kis hatszögből áll."]],
["zár", 2, "", ["nyit", "kilincs"],
  ["ezt teszi az ajtóval", "utána már nem lehet bemenni", "A portás ajtót ___.", "A könyvtár hatkor *zár*.", "Apa este kulcsra *zárja* az ajtót.", "A bolt vasárnap korán *zár*."],
  ["az ajtón van", "ebbe dugjuk a kulcsot", "Elromlott az ajtón a ___.", "Beletört a kulcs a *zárba*.", "A ládán rozsdás *zár* lógott.", "Új *zárat* szereltek az ajtóra."]],
["csap", 2, "idegen", ["zuhany", "üt"],
  ["folyik belőle a víz", "a mosdó fölött van", "Egész éjjel csöpögött a ___.", "Zárd el a *csapot*!", "A konyhai *csap* alatt mostam meg az almát.", "Hideg víz folyt a *csapból*."],
  ["odavág", "tenyérrel, nagyot szól", "Mérgében az asztalra ___.", "A cica a mancsával a gombolyagra *csap*.", "Örömében a barátja tenyerébe *csap*.", "A bálna a farkával a vízre *csapott*."]],
["nyár", 2, "idegen", ["tél", "fenyő"],
  ["évszak", "ilyenkor van a nagy szünet", "Idén hosszú volt a ___.", "Jön a *nyár*, megyünk a tóra!", "Meleg volt ez a *nyár*.", "Véget ért a *nyár*, kezdődik az iskola."],
  ["fa", "magas, remegő levelű", "A patak mellett egy magas ___ susog.", "A *nyár* levele a legkisebb szélben is remeg.", "Gólya fészkel a *nyár* legfelső ágán.", "Kidőlt az öreg *nyár* a vihar után."]],
["ősz", 2, "idegen", ["tavasz", "szőke"],
  ["évszak", "lehullanak a levelek", "Nemsokára itt a hűvös ___.", "*Ősszel* szüreteljük a szőlőt.", "Szeptemberben kezdődik az *ősz*.", "Esős, ködös volt az *ősz*."],
  ["ilyen színű lehet a haj", "idős korban, ezüstös", "Annak a bácsinak ___ a haja.", "Nagyapa *ősz* haja ezüstösen csillog.", "Anya talált egy *ősz* hajszálat.", "Az *ősz* szakállú varázsló elmosolyodott."]],
["fal", 2, "idegen", ["plafon", "rág"],
  ["a szoba része", "erre akasztjuk a képeket", "Kifestették, szép fehér lett a ___.", "Képet akasztottunk a *falra*.", "A *fal* téglából van.", "A pók a *falon* mászott."],
  ["eszik", "mohón, gyorsan", "Az éhes farkas húst ___.", "Az éhes kutya csak *fal* és *fal*.", "Ne *fald* a süteményt, egyél lassan!", "A hernyó egész nap leveleket *fal*."]],
["nő", 2, "idegen", ["lány", "hízik"],
  ["nem férfi", "felnőtt, például az anyukák", "A padon egy kedves ___ ült.", "Egy *nő* vezette a buszt.", "Az a kalapos *nő* a tanítónk.", "Két *nő* beszélgetett a piacon."],
  ["egyre nagyobb lesz", "egyre magasabb is", "A kiskutya napról napra ___.", "A palánta gyorsan *nő*.", "Megint *nő* a hajam.", "A bambusz nagyon magasra *nő*."]],
["fűz", 2, "idegen", ["tölgy", "köt"],
  ["fa", "hosszú ágai a vízig lógnak", "A tóparton egy öreg ___ hajolt a víz fölé.", "A *fűz* ágai a vízig érnek.", "A *fűz* vesszőjéből kosarat fonnak.", "Kacsák pihentek a *fűz* árnyékában."],
  ["így készíti a nyakláncot", "gyöngyöt húz a fonalra", "Anna nyakláncot ___ gyöngyből.", "Gyöngyöket *fűz* a cérnára.", "Nagymama cérnát *fűz* a tűbe.", "A kisfiú gesztenyét *fűz* madzagra."]],
["nyom", 2, "", ["ösvény", "tapogat"],
  ["a hóban látszik", "a lábunk hagyja", "A hóban keskeny ___ látszott.", "Az őz *nyoma* a patakhoz vezetett.", "A sárban medve *nyomát* láttuk.", "A cica mancsának *nyoma* ott maradt a padlón."],
  ["hozzáér az ujjával", "erősen, hogy megszólaljon", "Az ujjával a csengőt ___ja.", "Hiába *nyomja* a csengőt, nem szól.", "Az orvos megkérdezte: fáj, ha itt *nyomom*?", "Pecsétet *nyom* a papírra."]],
["fő", 2, "idegen", ["sül", "fontos"],
  ["a tűzhelyen van", "forró, bugyogó vízben", "A konyhában már ___ az ebéd.", "A fazékban *fő* a krumpli.", "A leves lassan *fő*.", "A tészta nyolc percig *fő*."],
  ["nagyon lényeges", "mindennél előbbre való", "Most az a ___, hogy vigyázzunk egymásra.", "Az a *fő*, hogy jól érezted magad!", "A *fő* szabály: figyelj a másikra!", "A folyó *fő* ága erre kanyarodik."]],
["ér", 2, "idegen", ["megy", "folt"],
  ["eljut oda", "már nincs úton, ott van", "A vonat délben a városba ___.", "Mindjárt a kapuhoz *ér*.", "Elsőnek *ér* a célba.", "Estére a tengerhez *ér* a hajó."],
  ["kéken látszik a bőrünkön", "vér folyik benne", "A karján látszott egy kék ___.", "Az *érben* vér folyik.", "Kidagadt egy *ér* a homlokán.", "A kézfejünkön látszik néhány kék *ér*."]],
["mer", 2, "idegen", ["tud", "önt"],
  ["képes megtenni", "van hozzá bátorsága", "Zoli föl ___ mászni a fára.", "A kismadár még nem *mer* repülni.", "Ki *mer* bemenni a sötét barlangba?", "Már egyedül is be *mer* ugrani a vízbe."],
  ["levest tesz a tányérba", "nagy kanállal, a fazékból", "Nagy kanállal levest ___ a tányérba.", "Vödörrel vizet *mer* a kútból.", "A szakács levest *mer* a tálakba.", "Tenyerével vizet *mer* a patakból."]],
["görög", 2, "idegen", ["pattog", "olasz"],
  ["így mozog a labda", "gurul a földön", "A labda lassan a kapu felé ___.", "A dió az asztal alá *görög*.", "A kő lefelé *görög* a lejtőn.", "A leejtett alma messzire *görög*."],
  ["egy másik nép", "Athén a fővárosuk", "A szomszédunk ___, messziről költözött ide.", "A *görög* salátában olajbogyó van.", "A *görög* mesékben sok a hős.", "A nyáron egy *görög* szigeten voltunk."]]
];

/* sorból szó-tárgy: { szo, fok, fajta, csali:[a,b], csali3:[a,b], arc:[{jel, segit, hiany, pelda:[3]}, {…}] } */
var KETARCU_SZAVAK = KETARCU_SOROK.map(function (s) {
  function arc(a) { return { jel: a[0], segit: a[1], hiany: a[2], pelda: a.slice(3) }; }
  return { szo: s[0], fok: s[1], fajta: s[2], csali: s[3], csali3: s[6] || s[3], arc: [arc(s[4]), arc(s[5])] };
});
