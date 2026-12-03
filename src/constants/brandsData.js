const brandNames = `
ADIB
ADVANCED CLINICALS
AIRSPUN
AL-FAKHAR
AMERICAN BEST
AMIKA
ANASTASIA BEVERLY HILLS
ANUA
APLB
ARD AL ZAAFARAN
ARENCIA
ARIANA GRANDE
ASDAAF
AUSTRALIAN GOLD
AXIS-Y
BALI BODY
BANANA BOAT
BARBICIDE
BATH & BODY WORKS
BAYER
BEAUTY INSIDER
BEAUTY OF JOSEON
BEAUTY WORKS X MOLLY MAE
BEAUTYBLENDER®
BEN NYE
bene
BENEFIT COSMETICS
BOBBI BROWN
BOOBY TAPE
BRAGG
BUMPOLOGY
BURBERRY
BURT’S BEES
BVLGARI
BY BEAUTY BAY
BY TERRY
CACHAREL
CELIMAX
CENTELLA
CERAVE
CHANEL
CHARLOTTE TILBURY
CHLOE
CHRISTIAN DIOR
CLARINS
CLINIQUE
COACH
COLGATE
COLOR WOW HAIR
COLOURPOP
COOL
COSRX
COUNTRY FARMS
COVER GIRL
CREST
CURU NANDA
DANESSA MYRICKS
DEGREE
DELINA
DIFEEL DIFFERENT FEEL
DIOR
DOLCE & GABANA
DON
DOSE OF COLORS
DOVE
DR DENNIS
DR.ALTHEA
DR.JART
DR.MELAXIN
DR.TUNG'S
DRUNK ELEPHANT
ELF
EMBRYOLISSE
EPI
EQQUALBERRY
ESTEE LAUDER
ESTHEMAX USA
EVOGEN
EVOLUTIONOFSMOOTH (eos)
FACELIFT
FENTY BEAUTY
FINO HAIR
FIRST AID BEAUTY
FRANCK OLIVIER
FRANK BODY
FRESH
GILETTE
GIORGIO ARMANI
GISOU
GIVENCHY
GLOSSIER
GLOW RECIPE
GOLI NUTRITION
GOT2B SCHWARZKOPF
GRANDE COSMETICS
GREENLEM
GUCCI
GUERLAIN
GUESS
HAIRBURST
HAIRTAMIN
HAUS LABS BY LADY GAGA
HEIMISH
HI SMILE
HOURGLASS
HUDA BEAUTY
IBRAQ IBRAHIM AL QURASHI
ICON LONDON
IM FROM
IM SORRY FOR MY SKIN
INGLOT
INNBEAUTY PROJECT
IT COSMETICS
J.CAT BEAUTY
JEFFREY STAR
JUICY COUTURE
K- SECRET
K18 Biomimetic Hairscience
K18 HAIR
KARSELL
KAT VON D
KAYALI
KERATIN COMPLEX
Kiehl's Since 1851
KIKO MILANO
KIM KARDASHIAN WAIST
KOPARI
KOSAS
KYLIE COSMETICS
LACOME
LANCOME
LANEIGE
LATTAFA
LAURA MERCIER
LEYLA MILANI HAIR
LILLY GHALICHI
LOVINGTAN
MAC COSMETICS
MADE BY MITCHELL
MAGIC COLLECTION
MAKEUP BY MARIO
MAKEUP FOR EVER
MALIN+GOETZ
MARC JACOBS
MARIO BADESCU
MARVIS
MARY & MAY
MATRIX HAIR
MAYBELLINE NEW YORK
MEDICUBE
MERIT
MERYANA'S BOUTIQUE
MIELLE
MILK BEAUTY
MOM'S BATH RECIPE
MORPHE
MOSHINO
MUGLER
MUSK TAHARA
NAIL-AID
NAQAWAH
NARCISO RODRIGUEZ
NARS COSMETICS
NATASHA DENONA
NATURE'S ANSWER
NEW
NOW SUPPLEMENTS
NUBIAN
NUMBUZIN
NUSUK
NYX PROFESSIONAL MAKEUP
O'KEEFFE'S
O.M.G
OFRA COSMETICS
OLAPLEX
ONE/SIZE BY PATRICK STARRR
OPALESCENCE
ORAL-B
OSMA
P.LOUISE COSMETICS
PANOXYL
PARIS HILTON
PATRICK TA
PAULA'S CHOICE
PAW PAW
PERSONAL CARE GIFT SETS & KITS
PETER THOMAS
PIXI BEAUTY
PRADA
quimika
R.E.M BEAUTY
RARE BEAUTY
RCMA MAKEUP
REAL TECHNIQUE
REFY
REVLON
REVLON PRO COLLECTION
REVOLUTION BEAUTY
RHODE
SAIE
SALLY HANSEN
SASSI
SCALPICIN
SEAPURI
SECRET
SECRET KEY
SENNA BROW
SEPHORA
SHEGLAM
SIGMA BEAUTY
SKI SUITS
SKIN1004
SKKN BY KIM KARDASHIAN
Snapaholicshop
SOL DE JANEIRO
SOME BY MI
SONNY ANGEL
SPORT RESEARCH
STANLEY 1913
STRIDEX
STYLPRO
SUDOCREM
SUGAR BEAR HAIR
SUMMER FRIDAYS
TAHARI
TARTE COSMETICS
TATCHA
THE BALM
THE ORDINARY
TOM FORD
TOO FACED
TOWER 28
TRULY BEAUTY
ULTA BEAUTY
URBAN DECAY
VAGISIL
VALENTINO
VASELINE
VENUS
VERSACE
VICTORIA SECRET
VITAMIN
WESTBARNCO
WET BRUSH
WISHFUL
YVES SAINT LAURENT
ZIMAYA
`.trim();

const junk = new Set([
  "NEW", "COOL", "DON", "SKI SUITS", "VITAMIN", "SNAPAHOLICSHOP",
  "PERSONAL CARE GIFT SETS & KITS", "BEAUTY INSIDER",
  "K18 BIOMIMETIC HAIRSCIENCE", 
  "CHRISTIAN DIOR",            
]);

const slug = (name) => name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
const href = (name) =>
  `https://snapaholicshop.com/collections/vendors?q=${encodeURIComponent(name)}`;

const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

/* دومين كل براند — منه بنسحب الشعار من الإنترنت. البراندات اللي مش مذكورة بتبيّن الحروف الأولى */
const brandDomains = new Map([
  ["ADVANCED CLINICALS", "advancedclinicals.com"],
  ["AMIKA", "amika.com"],
  ["ANASTASIA BEVERLY HILLS", "anastasiabeverlyhills.com"],
  ["ANUA", "anua.com"],
  ["ARIANA GRANDE", "arianagrande.com"],
  ["AUSTRALIAN GOLD", "australiangold.com"],
  ["AXIS-Y", "axis-y.com"],
  ["BALI BODY", "balibody.com"],
  ["BANANA BOAT", "bananaboat.com"],
  ["BARBICIDE", "barbicide.com"],
  ["BATH & BODY WORKS", "bathandbodyworks.com"],
  ["BAYER", "bayer.com"],
  ["BEAUTY OF JOSEON", "beautyofjoseon.com"],
  ["BEAUTY WORKS X MOLLY MAE", "beautyworksonline.com"],
  ["BEAUTYBLENDER®", "beautyblender.com"],
  ["BEN NYE", "bennye.com"],
  ["BENEFIT COSMETICS", "benefitcosmetics.com"],
  ["BOBBI BROWN", "bobbibrowncosmetics.com"],
  ["BOOBY TAPE", "boobytape.com"],
  ["BRAGG", "bragg.com"],
  ["BURBERRY", "burberry.com"],
  ["BURT’S BEES", "burtsbees.com"],
  ["BVLGARI", "bulgari.com"],
  ["BY BEAUTY BAY", "beautybay.com"],
  ["BY TERRY", "byterry.com"],
  ["CACHAREL", "cacharel.com"],
  ["CELIMAX", "celimax.co.kr"],
  ["CERAVE", "cerave.com"],
  ["CHANEL", "chanel.com"],
  ["CHARLOTTE TILBURY", "charlottetilbury.com"],
  ["CHLOE", "chloe.com"],
  ["CLARINS", "clarins.com"],
  ["CLINIQUE", "clinique.com"],
  ["COACH", "coach.com"],
  ["COLGATE", "colgate.com"],
  ["COLOR WOW HAIR", "colorwowhair.com"],
  ["COLOURPOP", "colourpop.com"],
  ["COSRX", "cosrx.com"],
  ["COUNTRY FARMS", "countryfarms.com"],
  ["COVER GIRL", "covergirl.com"],
  ["CREST", "crest.com"],
  ["DANESSA MYRICKS", "danessamyricksbeauty.com"],
  ["DEGREE", "degreedeodorant.com"],
  ["DELINA", "parfums-de-marly.com"],
  ["DIFEEL DIFFERENT FEEL", "difeel.com"],
  ["DIOR", "dior.com"],
  ["DOLCE & GABANA", "dolcegabbana.com"],
  ["DOSE OF COLORS", "doseofcolors.com"],
  ["DOVE", "dove.com"],
  ["DR DENNIS", "drdennisgross.com"],
  ["DR.ALTHEA", "dralthea.com"],
  ["DR.JART", "drjart.com"],
  ["DR.MELAXIN", "drmelaxin.com"],
  ["DR.TUNG'S", "drtungs.com"],
  ["DRUNK ELEPHANT", "drunkelephant.com"],
  ["ELF", "elfcosmetics.com"],
  ["EMBRYOLISSE", "embryolisse.com"],
  ["EQQUALBERRY", "eqqualberry.com"],
  ["ESTEE LAUDER", "esteelauder.com"],
  ["ESTHEMAX USA", "esthemax.com"],
  ["EVOLUTIONOFSMOOTH (eos)", "evolutionofsmooth.com"],
  ["FENTY BEAUTY", "fentybeauty.com"],
  ["FIRST AID BEAUTY", "firstaidbeauty.com"],
  ["FRANCK OLIVIER", "franckolivier.com"],
  ["FRANK BODY", "frankbody.com"],
  ["FRESH", "fresh.com"],
  ["GILETTE", "gillette.com"],
  ["GIORGIO ARMANI", "armani.com"],
  ["GISOU", "gisou.com"],
  ["GIVENCHY", "givenchy.com"],
  ["GLOSSIER", "glossier.com"],
  ["GLOW RECIPE", "glowrecipe.com"],
  ["GOLI NUTRITION", "goli.com"],
  ["GOT2B SCHWARZKOPF", "got2b.com"],
  ["GRANDE COSMETICS", "grandecosmetics.com"],
  ["GUCCI", "gucci.com"],
  ["GUERLAIN", "guerlain.com"],
  ["GUESS", "guess.com"],
  ["HAIRBURST", "hairburst.com"],
  ["HAIRTAMIN", "hairtamin.com"],
  ["HAUS LABS BY LADY GAGA", "hauslabs.com"],
  ["HEIMISH", "heimish.com"],
  ["HI SMILE", "hismileteeth.com"],
  ["HOURGLASS", "hourglasscosmetics.com"],
  ["HUDA BEAUTY", "hudabeauty.com"],
  ["IM FROM", "imfrom.com"],
  ["IM SORRY FOR MY SKIN", "imsorryformyskin.com"],
  ["INGLOT", "inglot.com"],
  ["INNBEAUTY PROJECT", "innbeautyproject.com"],
  ["IT COSMETICS", "itcosmetics.com"],
  ["J.CAT BEAUTY", "jcatbeauty.com"],
  ["JEFFREY STAR", "jeffreestarcosmetics.com"],
  ["JUICY COUTURE", "juicycouture.com"],
  ["K18 HAIR", "k18hair.com"],
  ["KAT VON D", "katvond.com"],
  ["KAYALI", "kayali.com"],
  ["KERATIN COMPLEX", "keratincomplex.com"],
  ["Kiehl's Since 1851", "kiehls.com"],
  ["KIKO MILANO", "kikocosmetics.com"],
  ["KIM KARDASHIAN WAIST", "skims.com"],
  ["KOPARI", "kopari.com"],
  ["KOSAS", "kosas.com"],
  ["KYLIE COSMETICS", "kyliecosmetics.com"],
  ["LANCOME", "lancome.com"],
  ["LANEIGE", "laneige.com"],
  ["LATTAFA", "lattafaperfumes.com"],
  ["LAURA MERCIER", "lauramercier.com"],
  ["LEYLA MILANI HAIR", "leylamilanihair.com"],
  ["LILLY GHALICHI", "lillyghalichi.com"],
  ["MAC COSMETICS", "maccosmetics.com"],
  ["MADE BY MITCHELL", "madebymitchell.com"],
  ["MAKEUP BY MARIO", "makeupbymario.com"],
  ["MAKEUP FOR EVER", "makeupforever.com"],
  ["MALIN+GOETZ", "malinandgoetz.com"],
  ["MARC JACOBS", "marcjacobs.com"],
  ["MARIO BADESCU", "mariobadescu.com"],
  ["MARVIS", "marvis.it"],
  ["MARY & MAY", "maryandmay.com"],
  ["MATRIX HAIR", "matrix.com"],
  ["MAYBELLINE NEW YORK", "maybelline.com"],
  ["MEDICUBE", "medicube.us"],
  ["MERIT", "meritbeauty.com"],
  ["MIELLE", "mielleorganics.com"],
  ["MILK BEAUTY", "milkmakeup.com"],
  ["MOM'S BATH RECIPE", "momsbathrecipe.com"],
  ["MORPHE", "morphe.com"],
  ["MOSHINO", "moschino.com"],
  ["MUGLER", "mugler.com"],
  ["NAIL-AID", "nailaid.com"],
  ["NARCISO RODRIGUEZ", "narcisorodriguezparfums.com"],
  ["NARS COSMETICS", "narscosmetics.com"],
  ["NATASHA DENONA", "natashadenona.com"],
  ["NATURE'S ANSWER", "naturesanswer.com"],
  ["NOW SUPPLEMENTS", "nowfoods.com"],
  ["NUMBUZIN", "numbuzin.com"],
  ["NYX PROFESSIONAL MAKEUP", "nyxcosmetics.com"],
  ["O'KEEFFE'S", "okeeffescompany.com"],
  ["OFRA COSMETICS", "ofracosmetics.com"],
  ["OLAPLEX", "olaplex.com"],
  ["ONE/SIZE BY PATRICK STARRR", "onesize.com"],
  ["OPALESCENCE", "opalescence.com"],
  ["ORAL-B", "oralb.com"],
  ["P.LOUISE COSMETICS", "plouise.com"],
  ["PANOXYL", "panoxyl.com"],
  ["PATRICK TA", "patrickta.com"],
  ["PAULA'S CHOICE", "paulaschoice.com"],
  ["PETER THOMAS", "peterthomasroth.com"],
  ["PIXI BEAUTY", "pixibeauty.com"],
  ["PRADA", "prada.com"],
  ["R.E.M BEAUTY", "rembeauty.com"],
  ["RARE BEAUTY", "rarebeauty.com"],
  ["RCMA MAKEUP", "rcmamakeup.com"],
  ["REAL TECHNIQUE", "realtechniques.com"],
  ["REFY", "refy.com"],
  ["REVLON", "revlon.com"],
  ["REVLON PRO COLLECTION", "revlon.com"],
  ["REVOLUTION BEAUTY", "revolutionbeauty.com"],
  ["RHODE", "rhodeskin.com"],
  ["SAIE", "saie.com"],
  ["SALLY HANSEN", "sallyhansen.com"],
  ["SCALPICIN", "scalpicin.com"],
  ["SECRET", "secret.com"],
  ["SECRET KEY", "secretkey.com"],
  ["SENNA BROW", "sennacosmetics.com"],
  ["SEPHORA", "sephora.com"],
  ["SHEGLAM", "sheglam.com"],
  ["SIGMA BEAUTY", "sigmabeauty.com"],
  ["SKIN1004", "skin1004.com"],
  ["SKKN BY KIM KARDASHIAN", "skkn.com"],
  ["SOL DE JANEIRO", "soldejaneiro.com"],
  ["SOME BY MI", "somebymi.com"],
  ["SPORT RESEARCH", "sportresearch.com"],
  ["STANLEY 1913", "stanley1913.com"],
  ["STRIDEX", "stridex.com"],
  ["STYLPRO", "stylpro.com"],
  ["SUDOCREM", "sudocrem.com"],
  ["SUGAR BEAR HAIR", "sugarbearhair.com"],
  ["SUMMER FRIDAYS", "summerfridays.com"],
  ["TAHARI", "tahari.com"],
  ["TARTE COSMETICS", "tarte.com"],
  ["TATCHA", "tatcha.com"],
  ["THE BALM", "thebalm.com"],
  ["THE ORDINARY", "theordinary.com"],
  ["TOM FORD", "tomfordbeauty.com"],
  ["TOO FACED", "toofaced.com"],
  ["TOWER 28", "tower28beauty.com"],
  ["ULTA BEAUTY", "ulta.com"],
  ["URBAN DECAY", "urbandecay.com"],
  ["VAGISIL", "vagisil.com"],
  ["VALENTINO", "valentino.com"],
  ["VASELINE", "vaseline.com"],
  ["VENUS", "gillettevenus.com"],
  ["VERSACE", "versace.com"],
  ["VICTORIA SECRET", "victoriassecret.com"],
  ["WET BRUSH", "wetbrush.com"],
  ["WISHFUL", "wishfulskin.com"],
  ["YVES SAINT LAURENT", "yslbeauty.com"],
  ["CeraVe", "cerave.com"],
  ["Huda Beauty", "hudabeauty.com"],
  ["Charlotte Tilbury", "charlottetilbury.com"],
  ["Tarte", "tarte.com"],
  ["Mielle", "mielleorganics.com"],
  ["The Ordinary", "theordinary.com"],
  ["Fenty Beauty", "fentybeauty.com"],
  ["Dior", "dior.com"],
].map(([name, domain]) => [normalize(name), domain]));

const domainOf = (name) => brandDomains.get(normalize(name)) ?? null;

export const brands = brandNames
  .split(/\r?\n/)
  .map((name) => name.trim())
  .filter((name) => name && !junk.has(name.toUpperCase()))
  .sort((a, b) => a.localeCompare(b))
  .map((name, index) => ({ id: `${index}-${slug(name)}`, name, href: href(name), domain: domainOf(name) }));

export const featuredBrands = [
  "Huda Beauty", "Charlotte Tilbury", "Tarte", "Mielle",
  "The Ordinary", "CeraVe", "Fenty Beauty", "Dior",
].map((name) => ({ id: slug(name), name, href: href(name), domain: domainOf(name) }));
