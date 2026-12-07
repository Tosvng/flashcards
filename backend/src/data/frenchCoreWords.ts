/**
 * Core French vocabulary, one entry per line: french|english|IPA|tag, plus an optional fifth field replacing the English
 * as the on-card cue when the English word would give the answer away (e.g. lion, taxi).
 * Tag: m / f = noun gender, v = verb, a = adjective, x = anything else.
 * Concrete, picturable words come first, as in Fluent Forever's advice to start with them.
 */
export const FRENCH_CORE_WORDS = `
chat|cat|ʃa|m
chien|dog|ʃjɛ̃|m
oiseau|bird|wazo|m
poisson|fish|pwasɔ̃|m
cheval|horse|ʃəval|m
vache|cow|vaʃ|f
cochon|pig|kɔʃɔ̃|m
mouton|sheep|mutɔ̃|m
chèvre|goat|ʃɛvʁ|f
poule|hen|pul|f
canard|duck|kanaʁ|m
lapin|rabbit|lapɛ̃|m
souris|mouse|suʁi|f
renard|fox|ʁənaʁ|m
loup|wolf|lu|m
ours|bear|uʁs|m
lion|lion|ljɔ̃|m|big wild cat with a mane, called the king of the jungle
tigre|tiger|tigʁ|m
éléphant|elephant|elefɑ̃|m
singe|monkey|sɛ̃ʒ|m
serpent|snake|sɛʁpɑ̃|m
grenouille|frog|ɡʁənuj|f
tortue|turtle|tɔʁty|f
araignée|spider|aʁeɲe|f
abeille|bee|abɛj|f
papillon|butterfly|papijɔ̃|m
fourmi|ant|fuʁmi|f
escargot|snail|ɛskaʁɡo|m
requin|shark|ʁəkɛ̃|m
baleine|whale|balɛn|f
pain|bread|pɛ̃|m
fromage|cheese|fʁɔmaʒ|m
beurre|butter|bœʁ|m
lait|milk|lɛ|m
œuf|egg|œf|m
eau|water|o|f
vin|wine|vɛ̃|m
bière|beer|bjɛʁ|f
café|coffee|kafe|m
thé|tea|te|m
jus|juice|ʒy|m
sucre|sugar|sykʁ|m
sel|salt|sɛl|m
poivre|pepper (spice)|pwavʁ|m
viande|meat|vjɑ̃d|f
poulet|chicken (meat)|pulɛ|m
jambon|ham|ʒɑ̃bɔ̃|m
saucisse|sausage|sosis|f
riz|rice|ʁi|m
soupe|soup|sup|f
salade|salad|salad|f
pomme|apple|pɔm|f
banane|banana|banan|f
fraise|strawberry|fʁɛz|f
cerise|cherry|səʁiz|f
citron|lemon|sitʁɔ̃|m
raisin|grape|ʁɛzɛ̃|m
poire|pear|pwaʁ|f
pêche|peach|pɛʃ|f
tomate|tomato|tɔmat|f
carotte|carrot|kaʁɔt|f
oignon|onion|ɔɲɔ̃|m
champignon|mushroom|ʃɑ̃piɲɔ̃|m
gâteau|cake|ɡɑto|m
chocolat|chocolate|ʃɔkɔla|m
glace|ice cream|ɡlas|f
bonbon|candy|bɔ̃bɔ̃|m
miel|honey|mjɛl|m
assiette|plate|asjɛt|f
verre|glass (for drinking)|vɛʁ|m
tasse|cup|tas|f
bouteille|bottle|butɛj|f
fourchette|fork|fuʁʃɛt|f
couteau|knife|kuto|m
cuillère|spoon|kɥijɛʁ|f
bol|bowl|bɔl|m
tête|head|tɛt|f
visage|face|vizaʒ|m
œil|eye|œj|m
oreille|ear|ɔʁɛj|f
nez|nose|ne|m
bouche|mouth|buʃ|f
dent|tooth|dɑ̃|f
langue|tongue|lɑ̃ɡ|f
cou|neck|ku|m
épaule|shoulder|epol|f
bras|arm|bʁa|m
main|hand|mɛ̃|f
doigt|finger|dwa|m
dos|back (body)|do|m
ventre|belly|vɑ̃tʁ|m
jambe|leg|ʒɑ̃b|f
genou|knee|ʒənu|m
pied|foot|pje|m
cœur|heart|kœʁ|m
sang|blood|sɑ̃|m
os|bone|ɔs|m
peau|skin|po|f
cerveau|brain|sɛʁvo|m
joue|cheek|ʒu|f
lèvre|lip|lɛvʁ|f
barbe|beard|baʁb|f
front|forehead|fʁɔ̃|m
chemise|shirt|ʃəmiz|f
pantalon|pants|pɑ̃talɔ̃|m
jupe|skirt|ʒyp|f
robe|dress|ʁɔb|f
manteau|coat|mɑ̃to|m
veste|jacket|vɛst|f
pull|sweater|pyl|m
chaussure|shoe|ʃosyʁ|f
chaussette|sock|ʃosɛt|f
chapeau|hat|ʃapo|m
gant|glove|ɡɑ̃|m
écharpe|scarf|eʃaʁp|f
ceinture|belt|sɛ̃tyʁ|f
cravate|tie (clothing)|kʁavat|f
sac|bag|sak|m
botte|boot|bɔt|f
parapluie|umbrella|paʁaplɥi|m
bague|ring (jewelry)|baɡ|f
montre|wristwatch|mɔ̃tʁ|f
poche|pocket|pɔʃ|f
maison|house|mɛzɔ̃|f
appartement|apartment|apaʁtəmɑ̃|m
chambre|bedroom|ʃɑ̃bʁ|f
cuisine|kitchen|kɥizin|f
salon|living room|salɔ̃|m
jardin|garden|ʒaʁdɛ̃|m
porte|door|pɔʁt|f
fenêtre|window|fənɛtʁ|f
mur|wall|myʁ|m
toit|roof|twa|m
plafond|ceiling|plafɔ̃|m
sol|floor (ground)|sɔl|m
escalier|staircase|ɛskalje|m
clé|key|kle|f
lit|bed|li|m
table|table|tabl|f|piece of furniture with a flat top and legs, used for meals
chaise|chair|ʃɛz|f
canapé|sofa|kanape|m
armoire|wardrobe|aʁmwaʁ|f
étagère|shelf|etaʒɛʁ|f
tiroir|drawer|tiʁwaʁ|m
miroir|mirror|miʁwaʁ|m
lampe|lamp|lɑ̃p|f
tapis|rug|tapi|m
rideau|curtain|ʁido|m
oreiller|pillow|ɔʁɛje|m
couverture|blanket|kuvɛʁtyʁ|f
baignoire|bathtub|bɛɲwaʁ|f
douche|shower|duʃ|f
savon|soap|savɔ̃|m
serviette|towel|sɛʁvjɛt|f
brosse|brush|bʁɔs|f
balai|broom|balɛ|m
poubelle|trash can|pubɛl|f
frigo|fridge|fʁiɡo|m
four|oven|fuʁ|m
bougie|candle|buʒi|f
cheminée|fireplace|ʃəmine|f
mère|mother|mɛʁ|f
père|father|pɛʁ|m
frère|brother|fʁɛʁ|m
sœur|sister|sœʁ|f
fils|son|fis|m
fille|daughter|fij|f
enfant|child|ɑ̃fɑ̃|m
bébé|baby|bebe|m
mari|husband|maʁi|m
femme|woman|fam|f
homme|man|ɔm|m
garçon|boy|ɡaʁsɔ̃|m
ami|friend|ami|m
voisin|neighbor|vwazɛ̃|m
oncle|uncle|ɔ̃kl|m
tante|aunt|tɑ̃t|f
docteur|doctor|dɔktœʁ|m
professeur|teacher|pʁɔfesœʁ|m
étudiant|student|etydjɑ̃|m
roi|king|ʁwa|m
reine|queen|ʁɛn|f
policier|police officer|pɔlisje|m
boulanger|baker|bulɑ̃ʒe|m
chanteur|singer|ʃɑ̃tœʁ|m
peintre|painter (artist)|pɛ̃tʁ|m
fermier|farmer|fɛʁmje|m
soldat|soldier|sɔlda|m
voleur|thief|vɔlœʁ|m
soleil|sun|sɔlɛj|m
lune|moon|lyn|f
étoile|star|etwal|f
ciel|sky|sjɛl|m
nuage|cloud|nɥaʒ|m
pluie|rain|plɥi|f
neige|snow|nɛʒ|f
vent|wind|vɑ̃|m
orage|thunderstorm|ɔʁaʒ|m
brouillard|fog|bʁujaʁ|m
feu|fire|fø|m
terre|earth|tɛʁ|f
mer|sea|mɛʁ|f
lac|lake|lak|m
rivière|river|ʁivjɛʁ|f
montagne|mountain|mɔ̃taɲ|f
colline|hill|kɔlin|f
forêt|forest|fɔʁɛ|f
arbre|tree|aʁbʁ|m
fleur|flower|flœʁ|f
herbe|grass|ɛʁb|f
feuille|leaf|fœj|f
rose|rose (flower)|ʁoz|f|flower with thorns, often red, given on Valentine's Day
plage|beach|plaʒ|f
sable|sand|sabl|m
île|island|il|f
pierre|stone|pjɛʁ|f
désert|desert|dezɛʁ|m
ombre|shadow|ɔ̃bʁ|f
lumière|light (illumination)|lymjɛʁ|f
ville|city|vil|f
village|village|vilaʒ|m|very small town in the countryside
rue|street|ʁy|f
route|road|ʁut|f
pont|bridge|pɔ̃|m
parc|park|paʁk|m
magasin|store|maɡazɛ̃|m
marché|market|maʁʃe|m
boulangerie|bakery|bulɑ̃ʒʁi|f
pharmacie|pharmacy|faʁmasi|f
banque|bank|bɑ̃k|f
hôpital|hospital|ɔpital|m
école|school|ekɔl|f
bibliothèque|library|biblijɔtɛk|f
musée|museum|myze|m
église|church|eɡliz|f
château|castle|ʃɑto|m
restaurant|restaurant|ʁɛstoʁɑ̃|m|place where a meal is cooked and served to you
hôtel|hotel|otɛl|m
cinéma|movie theater|sinema|m
gare|train station|ɡaʁ|f
aéroport|airport|aeʁɔpɔʁ|m
ferme|farm|fɛʁm|f
piscine|swimming pool|pisin|f
trottoir|sidewalk|tʁɔtwaʁ|m
immeuble|apartment building|imœbl|m
tour|tower|tuʁ|f
voiture|car|vwatyʁ|f
bus|bus|bys|m|large vehicle that carries many passengers along a city route
train|train|tʁɛ̃|m|long vehicle that runs on rails
avion|airplane|avjɔ̃|m
bateau|boat|bato|m
vélo|bicycle|velo|m
moto|motorcycle|moto|f
camion|truck|kamjɔ̃|m
taxi|taxi|taksi|m|car with a driver that you pay to take you somewhere
métro|subway|metʁo|m
roue|wheel|ʁu|f
billet|ticket|bijɛ|m
valise|suitcase|valiz|f
passeport|passport|paspɔʁ|m
fusée|rocket|fyze|f
hélicoptère|helicopter|elikɔptɛʁ|m
livre|book|livʁ|m
cahier|notebook|kaje|m
stylo|pen|stilo|m
crayon|pencil|kʁɛjɔ̃|m
papier|paper|papje|m
classe|classroom|klas|f
lettre|letter (of the alphabet)|lɛtʁ|f
question|question|kɛstjɔ̃|f|what you ask when you want an answer
ordinateur|computer|ɔʁdinatœʁ|m
tableau|painting (artwork)|tablo|m
règle|ruler|ʁɛɡl|f
gomme|eraser|ɡɔm|f
colle|glue|kɔl|f
dictionnaire|dictionary|diksjɔnɛʁ|m
journal|newspaper|ʒuʁnal|m
téléphone|telephone|telefɔn|m
télévision|television|televizjɔ̃|f
radio|radio|ʁadjo|f|device that plays broadcast music and news
photo|photograph|foto|f
clavier|keyboard|klavje|m
écran|screen|ekʁɑ̃|m
boîte|box|bwat|f
panier|basket|panje|m
corde|rope|kɔʁd|f
clou|nail (hardware)|klu|m
marteau|hammer|maʁto|m
échelle|ladder|eʃɛl|f
horloge|clock|ɔʁlɔʒ|f
réveil|alarm clock|ʁevɛj|m
argent|money|aʁʒɑ̃|m
pièce|coin|pjɛs|f
portefeuille|wallet|pɔʁtəfœj|m
cadeau|gift|kado|m
jouet|toy|ʒwɛ|m
ballon|ball|balɔ̃|m
poupée|doll|pupe|f
drapeau|flag|dʁapo|m
couronne|crown|kuʁɔn|f
trésor|treasure|tʁezɔʁ|m
machine|machine|maʃin|f|device with moving parts that does work using power
paquet|package|pakɛ|m
sport|sport|spɔʁ|m|physical activity such as football or swimming
football|soccer|futbol|m
musique|music|myzik|f
chanson|song|ʃɑ̃sɔ̃|f
guitare|guitar|ɡitaʁ|f
piano|piano|pjano|m|keyboard instrument with black and white keys
film|movie|film|m
jeu|game|ʒø|m
fête|party|fɛt|f
danse|dance|dɑ̃s|f
équipe|team|ekip|f
cirque|circus|siʁk|m
jour|day|ʒuʁ|m
nuit|night|nɥi|f
matin|morning|matɛ̃|m
soir|evening|swaʁ|m
semaine|week|səmɛn|f
mois|month|mwa|m
année|year|ane|f
heure|hour|œʁ|f
minute|minute|minyt|f|sixty seconds
lundi|Monday|lœ̃di|x
mardi|Tuesday|maʁdi|x
mercredi|Wednesday|mɛʁkʁədi|x
jeudi|Thursday|ʒødi|x
vendredi|Friday|vɑ̃dʁədi|x
samedi|Saturday|samdi|x
dimanche|Sunday|dimɑ̃ʃ|x
janvier|January|ʒɑ̃vje|x
février|February|fevʁije|x
mars|March|maʁs|x
avril|April|avʁil|x
mai|May|mɛ|x
juin|June|ʒɥɛ̃|x
juillet|July|ʒɥijɛ|x
août|August|ut|x
septembre|September|sɛptɑ̃bʁ|x
octobre|October|ɔktɔbʁ|x
novembre|November|nɔvɑ̃bʁ|x
décembre|December|desɑ̃bʁ|x
printemps|spring (season)|pʁɛ̃tɑ̃|m
été|summer|ete|m
automne|autumn|oton|m
hiver|winter|ivɛʁ|m
rouge|red|ʁuʒ|a
bleu|blue|blø|a
vert|green|vɛʁ|a
jaune|yellow|ʒon|a
noir|black|nwaʁ|a
blanc|white|blɑ̃|a
gris|gray|ɡʁi|a
marron|brown|maʁɔ̃|a
violet|purple|vjɔlɛ|a
couleur|color|kulœʁ|f
un|one|œ̃|x
deux|two|dø|x
trois|three|tʁwa|x
quatre|four|katʁ|x
cinq|five|sɛ̃k|x
six|six|sis|x|the number that comes after five
sept|seven|sɛt|x
huit|eight|ɥit|x
neuf|nine|nœf|x
dix|ten|dis|x
onze|eleven|ɔ̃z|x
douze|twelve|duz|x
vingt|twenty|vɛ̃|x
cent|one hundred|sɑ̃|x
mille|one thousand|mil|x
manger|to eat|mɑ̃ʒe|v
boire|to drink|bwaʁ|v
dormir|to sleep|dɔʁmiʁ|v
marcher|to walk|maʁʃe|v
courir|to run|kuʁiʁ|v
sauter|to jump|sote|v
nager|to swim|naʒe|v
voler|to fly|vɔle|v
conduire|to drive|kɔ̃dɥiʁ|v
parler|to speak|paʁle|v
écouter|to listen|ekute|v
regarder|to watch|ʁəɡaʁde|v
lire|to read|liʁ|v
écrire|to write|ekʁiʁ|v
dessiner|to draw|desine|v
chanter|to sing|ʃɑ̃te|v
danser|to dance|dɑ̃se|v
jouer|to play|ʒwe|v
rire|to laugh|ʁiʁ|v
pleurer|to cry|plœʁe|v
sourire|to smile|suʁiʁ|v
aimer|to love|eme|v
ouvrir|to open|uvʁiʁ|v
fermer|to close|fɛʁme|v
casser|to break|kase|v
couper|to cut|kupe|v
laver|to wash|lave|v
nettoyer|to clean|netwaje|v
chercher|to look for|ʃɛʁʃe|v
trouver|to find|tʁuve|v
acheter|to buy|aʃte|v
vendre|to sell|vɑ̃dʁ|v
payer|to pay|peje|v
travailler|to work|tʁavaje|v
étudier|to study|etydje|v
apprendre|to learn|apʁɑ̃dʁ|v
comprendre|to understand|kɔ̃pʁɑ̃dʁ|v
penser|to think|pɑ̃se|v
savoir|to know a fact|savwaʁ|v
voir|to see|vwaʁ|v
entendre|to hear|ɑ̃tɑ̃dʁ|v
dire|to say|diʁ|v
demander|to ask|dəmɑ̃de|v
répondre|to answer|ʁepɔ̃dʁ|v
appeler|to call|aple|v
donner|to give|dɔne|v
prendre|to take|pʁɑ̃dʁ|v
mettre|to put|mɛtʁ|v
porter|to carry|pɔʁte|v
tirer|to pull|tiʁe|v
pousser|to push|puse|v
tomber|to fall|tɔ̃be|v
monter|to go up|mɔ̃te|v
descendre|to go down|desɑ̃dʁ|v
arriver|to arrive|aʁive|v
partir|to leave|paʁtiʁ|v
entrer|to enter|ɑ̃tʁe|v
sortir|to go out|sɔʁtiʁ|v
rester|to stay|ʁɛste|v
attendre|to wait|atɑ̃dʁ|v
aider|to help|ede|v
commencer|to begin|kɔmɑ̃se|v
finir|to finish|finiʁ|v
choisir|to choose|ʃwaziʁ|v
gagner|to win|ɡaɲe|v
perdre|to lose|pɛʁdʁ|v
cacher|to hide|kaʃe|v
envoyer|to send|ɑ̃vwaje|v
recevoir|to receive|ʁəsəvwaʁ|v
habiter|to reside|abite|v
vivre|to be alive|vivʁ|v
rêver|to dream|ʁeve|v
oublier|to forget|ublije|v
montrer|to show|mɔ̃tʁe|v
rencontrer|to meet|ʁɑ̃kɔ̃tʁe|v
grand|tall|ɡʁɑ̃|a
petit|small|pəti|a
gros|fat|ɡʁo|a
mince|thin|mɛ̃s|a
long|long|lɔ̃|a|the opposite of short, when talking about length
court|short|kuʁ|a
large|wide|laʁʒ|a
haut|high|o|a
bas|low|ba|a
bon|good|bɔ̃|a
mauvais|bad|movɛ|a
beau|beautiful|bo|a
laid|ugly|lɛ|a
nouveau|new|nuvo|a
vieux|old|vjø|a
jeune|young|ʒœn|a
chaud|hot|ʃo|a
froid|cold|fʁwa|a
facile|easy|fasil|a
difficile|difficult|difisil|a
rapide|fast|ʁapid|a
lent|slow|lɑ̃|a
fort|strong|fɔʁ|a
faible|weak|fɛbl|a
lourd|heavy|luʁ|a
léger|light (not heavy)|leʒe|a
plein|full|plɛ̃|a
vide|empty|vid|a
propre|clean|pʁɔpʁ|a
sale|dirty|sal|a
riche|rich|ʁiʃ|a
pauvre|poor|povʁ|a
heureux|happy|ørø|a
triste|sad|tʁist|a
fatigué|tired|fatiɡe|a
malade|sick|malad|a
drôle|funny|dʁol|a
gentil|kind|ʒɑ̃ti|a
intelligent|intelligent|ɛ̃teliʒɑ̃|a|clever and quick to understand things
timide|shy|timid|a
ouvert|open (not closed)|uvɛʁ|a
mouillé|wet|muje|a
sec|dry|sɛk|a
cher|expensive|ʃɛʁ|a
oui|yes|wi|x
non|no|nɔ̃|x
merci|thank you|mɛʁsi|x
bonjour|hello|bɔ̃ʒuʁ|x
bonsoir|good evening|bɔ̃swaʁ|x
salut|hi|saly|x
pardon|sorry|paʁdɔ̃|x
ici|here|isi|x
loin|far|lwɛ̃|x
près|near|pʁɛ|x
devant|in front of|dəvɑ̃|x
derrière|behind|dɛʁjɛʁ|x
dans|in|dɑ̃|x
sur|on top of|syʁ|x
sous|under|su|x
avec|with|avɛk|x
sans|without|sɑ̃|x
toujours|always|tuʒuʁ|x
jamais|never|ʒamɛ|x
souvent|often|suvɑ̃|x
demain|tomorrow|dəmɛ̃|x
hier|yesterday|jɛʁ|x
maintenant|now|mɛ̃tnɑ̃|x
beaucoup|a lot|boku|x
très|very|tʁɛ|x
quand|when|kɑ̃|x
pourquoi|why|puʁkwa|x
vie|life|vi|f
mort|death|mɔʁ|f
amour|love (noun)|amuʁ|m
peur|fear|pœʁ|f
rêve|dream (noun)|ʁɛv|m
santé|health|sɑ̃te|f
nom|name|nɔ̃|m
âge|age|ɑʒ|m
monde|world|mɔ̃d|m
bruit|noise|bʁɥi|m
odeur|smell (noun)|ɔdœʁ|f
goût|taste (noun)|ɡu|m
âne|donkey|ɑn|m
cerf|deer|sɛʁ|m
hibou|owl|ibu|m
aigle|eagle|ɛɡl|m
dauphin|dolphin|dofɛ̃|m
girafe|giraffe|ʒiʁaf|f
mouche|fly (insect)|muʃ|f
perroquet|parrot|pɛʁɔkɛ|m
crocodile|crocodile|kʁɔkɔdil|m|large reptile with a long snout that lives in rivers
chameau|camel|ʃamo|m
pingouin|penguin|pɛ̃ɡwɛ̃|m
coq|rooster|kɔk|m
taureau|bull|tɔʁo|m
pâtes|pasta|pat|x
patate|potato|patat|f
concombre|cucumber|kɔ̃kɔ̃bʁ|m
haricot|bean|aʁiko|m
ail|garlic|aj|m
confiture|jam|kɔ̃fityʁ|f
farine|flour|faʁin|f
huile|oil|ɥil|f
biscuit|cookie|biskɥi|m
casserole|saucepan|kasʁɔl|f
poêle|frying pan|pwal|f
déjeuner|lunch|deʒœne|m
dîner|dinner|dine|m
repas|meal|ʁəpa|m
fruit|fruit|fʁɥi|m|sweet food that grows on trees, like an apple
légume|vegetable|leɡym|m
noix|walnut|nwa|f
ongle|fingernail|ɔ̃ɡl|m
poitrine|chest|pwatʁin|f
sourcil|eyebrow|suʁsi|m
poumon|lung|pumɔ̃|m
gorge|throat|ɡɔʁʒ|f
cheville|ankle|ʃəvij|f
poignet|wrist|pwaɲɛ|m
cheveux|hair|ʃəvø|x
casquette|cap|kaskɛt|f
collier|necklace|kɔlje|m
bouton|button|butɔ̃|m
maillot|swimsuit|majo|m
garage|garage|ɡaʁaʒ|m|building where a car is kept
balcon|balcony|balkɔ̃|m
drap|bed sheet|dʁa|m
lavabo|bathroom sink|lavabo|m
peigne|comb|pɛɲ|m
fauteuil|armchair|fotœj|m
cousin|cousin|kuzɛ̃|m|the child of your aunt or uncle
infirmière|nurse|ɛ̃fiʁmjɛʁ|f
avocat|lawyer|avɔka|m
cuisinier|cook|kɥizinje|m
patron|boss|patʁɔ̃|m
client|customer|klijɑ̃|m
personne|person|pɛʁsɔn|f
fleuve|large river|flœv|m
vallée|valley|vale|f
océan|ocean|ɔseɑ̃|m
racine|root|ʁasin|f
éclair|lightning|eklɛʁ|m
campagne|countryside|kɑ̃paɲ|f
chaleur|heat|ʃalœʁ|f
saison|season|sɛzɔ̃|f
stade|stadium|stad|m
port|harbor|pɔʁ|m
usine|factory|yzin|f
pays|country|pei|m
quartier|neighborhood|kaʁtje|m
carrefour|intersection|kaʁfuʁ|m
mairie|town hall|meʁi|f
frontière|border|fʁɔ̃tjɛʁ|f
moteur|engine|mɔtœʁ|m
essence|gasoline|esɑ̃s|f
voyage|trip|vwajaʒ|m
ambulance|ambulance|ɑ̃bylɑ̃s|f|vehicle that rushes sick people to the hospital
phrase|sentence|fʁaz|f
leçon|lesson|ləsɔ̃|f
examen|exam|eɡzamɛ̃|m
mot|word|mo|m
ciseaux|scissors|sizo|x
message|message|mesaʒ|m|short note that you send to someone
internet|internet|ɛ̃tɛʁnɛt|m|worldwide network that connects computers
caméra|video camera|kameʁa|f
outil|tool|uti|m
chose|thing|ʃoz|f
tennis|tennis|tenis|m|sport played with rackets and a net
natation|swimming (sport)|natasjɔ̃|f
peinture|painting (art form)|pɛ̃tyʁ|f
dessin|drawing|desɛ̃|m
promenade|walk (noun)|pʁɔmnad|f
seconde|second (time)|səɡɔ̃d|f
temps|time|tɑ̃|m
orange|orange (fruit)|ɔʁɑ̃ʒ|f|round citrus fruit with a thick peel and juicy segments
citrouille|pumpkin|sitʁuj|f
sorcière|witch|sɔʁsjɛʁ|f
`;
