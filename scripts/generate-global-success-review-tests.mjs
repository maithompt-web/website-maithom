import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";

const output = path.resolve("downloads/de-on-tap-global-success");
await mkdir(output, { recursive: true });

const g = (grade, topics, vocab, grammar, writing) => ({ grade, topics, vocab, grammar, writing });
const m = (text, options, answer) => ({ text, options, answer });

const grades = [
  g(1, "Chào hỏi, màu sắc, số đếm, gia đình, đồ dùng học tập, con vật và đồ chơi",
    [["🔴","red","blue","green"],["🟡","yellow","pink","black"],["3️⃣","three","five","seven"],["👩","mother","father","brother"],["✏️","pencil","book","bag"],["🐶","dog","fish","bird"],["🪁","kite","doll","ball"],["🤖","robot","car","teddy bear"]],
    [m("Choose the morning greeting.",["Good morning","Goodbye","Good night"],"A"),m("Complete: H_llo.",["a","e","i"],"B"),m("How many stars? ⭐⭐⭐⭐",["two","four","six"],"B"),m("This is my ___. 👨",["father","sister","mother"],"A"),m("What is this? 📚",["Books","Pens","Rulers"],"A"),m("I like my ___. 🧸",["kite","teddy bear","car"],"B"),m("Goodbye! — ___.",["Bye!","Hello!","One."],"A"),m("Complete: bl_e",["a","u","i"],"B"),m("Complete: d_g",["o","e","a"],"A"),m("Choose a happy face.",["😀","😢","😡"],"A")],
    "Write your name and two English words you remember."),
  g(2, "Trường học, bạn bè, gia đình, ngôi nhà, cơ thể, đồ chơi, thời tiết và hoạt động hằng ngày",
    [["🎒","school bag","book","chair"],["👧","sister","brother","father"],["🛏️","bed","table","door"],["👃","nose","mouth","ear"],["🧸","teddy bear","kite","robot"],["☀️","sunny","rainy","windy"],["🚌","bus","bike","train"],["📖","read a book","watch TV","play football"]],
    [m("Is this your pencil? — Yes, ___.",["it is","this is","I am"],"A"),m("He is my friend. ___ is funny.",["He","She","It"],"A"),m("There ___ a bed in my room.",["are","is","am"],"B"),m("I have two ___.",["nose","eyes","head"],"B"),m("I have a robot ___ a ball.",["and","but","because"],"A"),m("It is rainy. Take an ___.",["umbrella","kite","book"],"A"),m("I ___ my teeth every morning.",["brush","play","watch"],"A"),m("She ___ TV after dinner.",["watch","watches","watching"],"B"),m("I go to school ___ bus.",["by","on","at"],"A"),m("Arrange: like / I / drawing",null,"I like drawing.")],
    "Write three short sentences about your day."),
  g(3, "Bản thân, tuổi, bạn bè, trường học, gia đình, nhà ở, hoạt động và sở thích",
    [["9️⃣","nine","seven","ten"],["👫","friends","family","teachers"],["📚","library","classroom","canteen"],["🏠","house","school","park"],["🛏️","bedroom","kitchen","garden"],["⚽","play football","play chess","skip rope"],["🟣","purple","pink","blue"],["🪑","chair","desk","board"]],
    [m("How old are you? — I am ___ years old.",["fine","nine","name"],"B"),m("___ is Tony.",["This","These","Those"],"A"),m("Are they your friends? — Yes, ___.",["they are","it is","I am"],"A"),m("Please ___ your book.",["open","opens","opening"],"A"),m("There ___ a gym at my school.",["are","is","be"],"B"),m("My house has two ___.",["bedroom","bedrooms","bed room"],"B"),m("I ___ football at break time.",["play","plays","am play"],"A"),m("This is Linda. ___ is my friend.",["He","She","It"],"B"),m("Don't ___ in the classroom.",["run","runs","running"],"A"),m("Arrange: is / Where / book / my / ?",null,"Where is my book?")],
    "Write four sentences about your school or your best friend."),
  g(4, "Quốc gia, ngày tháng, sinh nhật, thú cưng, môn học, sở thích, quá khứ và tương lai đơn",
    [["🇻🇳","Vietnam","Japan","Australia"],["📅","Monday","May","morning"],["🎂","birthday","holiday","weekend"],["🐱","cat","dog","rabbit"],["➗","Maths","English","Music"],["🏸","badminton","football","chess"],["🏖️","beach","school","zoo"],["🏅","Sports Day","Teachers' Day","birthday party"]],
    [m("Where are you from? — I am from ___.",["Vietnamese","Vietnam","English"],"B"),m("What day is it today? — It is ___.",["May","Monday","morning"],"B"),m("My birthday is ___ June.",["on","in","at"],"B"),m("Do you have any pets? — Yes, I ___.",["have","do","am"],"B"),m("I like ___ badminton.",["play","playing","plays"],"B"),m("She ___ to the zoo last Sunday.",["goes","went","go"],"B"),m("I have Maths ___ Tuesday.",["on","in","at"],"A"),m("There ___ two cats in the garden.",["is","are","am"],"B"),m("Tomorrow, I ___ visit my grandparents.",["am","will","did"],"B"),m("Rewrite in the past: I play football.",null,"I played football.")],
    "Write five sentences about your last weekend."),
  g(5, "Địa chỉ, thói quen, kỳ nghỉ, sức khỏe, nghề nghiệp, chỉ đường, thời tiết và so sánh",
    [["🏠","address","village","street"],["⏰","get up","go to bed","have lunch"],["🤒","fever","headache","toothache"],["👨‍⚕️","doctor","teacher","farmer"],["✈️","pilot","driver","writer"],["🏦","bank","post office","hospital"],["🌦️","weather forecast","temperature","storm"],["🏞️","countryside","city","island"]],
    [m("What's your address? — It's ___ 25 Green Street.",["in","at","on"],"B"),m("I ___ get up early on weekdays.",["always","yesterday","tomorrow"],"A"),m("Where did you go? — I ___ to Hue.",["go","went","goes"],"B"),m("You should ___ some warm water.",["drink","drinks","drinking"],"A"),m("He is ___ engineer.",["a","an","the"],"B"),m("I would like ___ a pilot.",["be","to be","being"],"B"),m("Go straight and turn left ___ the corner.",["at","in","on"],"A"),m("Tomorrow will be ___ than today.",["hot","hotter","hottest"],"B"),m("Life in the countryside is ___ than city life.",["peaceful","more peaceful","most peaceful"],"B"),m("Rewrite: She goes to school. (yesterday)",null,"She went to school yesterday.")],
    "Write six sentences about a place you would like to visit."),
  g(6, "School, houses, friends, neighbourhood, natural wonders, Tet, television, sports, cities, environment and robots",
    [["🏫","school","house","museum"],["🛋️","living room","bedroom","kitchen"],["😊","friendly","lazy","shy"],["🏙️","neighbourhood","country","village"],["⛰️","mountain","island","waterfall"],["📺","television","computer","radio"],["⚽","sports","games","films"],["🤖","robot","machine","housework"]],
    [m("My new school ___ a large playground.",["have","has","having","to have"],"B"),m("There ___ two bedrooms in my house.",["is","are","am","be"],"B"),m("Lan is very ___. She always helps others.",["kind","lazy","shy","tall"],"A"),m("The cinema is ___ the bank and the post office.",["between","under","behind of","from"],"A"),m("Everest is ___ mountain in the world.",["high","higher","the highest","highest"],"C"),m("You ___ bring fireworks to school.",["must","mustn't","should","can"],"B"),m("We ___ to Singapore last year.",["go","went","have go","are going"],"B"),m("If we recycle more, we ___ the environment.",["protect","protected","will protect","protecting"],"C"),m("I have never ___ to London.",["be","been","went","being"],"B"),m("Rewrite: My house has a garden.",null,"There is a garden in my house.")],
    "Write 80 words about ways to make your school greener."),
  g(7, "Hobbies, healthy living, community service, music and arts, food, traffic, films, festivals and energy",
    [["📷","photography","painting","gardening"],["🥗","healthy food","fast food","drink"],["🤝","community service","school activity","festival"],["🎨","art","music","film"],["🍚","rice","noodles","soup"],["🚦","traffic","road","vehicle"],["🎬","film","festival","concert"],["☀️","solar energy","wind power","electricity"]],
    [m("My brother enjoys ___ photos.",["take","taking","to taking","took"],"B"),m("You should ___ more vegetables.",["eat","eating","ate","eats"],"A"),m("We ___ books to children last month.",["donate","donated","have donate","donating"],"B"),m("She plays the piano very ___.",["good","well","best","better"],"B"),m("How ___ rice do you need?",["many","much","few","some"],"B"),m("This school is different ___ my old school.",["to","from","with","at"],"B"),m("You must ___ a helmet when riding.",["wear","wearing","wore","wears"],"A"),m("The film was exciting, ___ the ending was sad.",["because","although","but","so"],"C"),m("Wind power ___ more widely in the future.",["uses","will be used","used","is use"],"B"),m("Change to passive: People grow rice here.",null,"Rice is grown here.")],
    "Write 100 words about saving energy at school."),
  g(8, "Leisure, countryside, teenagers, ethnic groups, customs, environment, shopping and natural disasters",
    [["📱","social media","online game","website"],["🌾","countryside","city","town"],["🧑‍🤝‍🧑","teenagers","children","adults"],["🎎","custom","costume","festival"],["🛒","online shopping","market","supermarket"],["♻️","recycling","pollution","rubbish"],["🌪️","typhoon","earthquake","drought"],["🏡","lifestyle","community","family"]],
    [m("Teenagers spend time ___ social media.",["use","using","to use","used"],"B"),m("The countryside is ___ than the city.",["peaceful","more peaceful","most peaceful","peacefully"],"B"),m("You ___ respect other people's opinions.",["should","shouldn't","mustn't","can't"],"A"),m("We ___ our grandparents this weekend.",["visit","visited","are visiting","visits"],"C"),m("By the time we arrived, the ceremony ___.",["started","had started","starts","has started"],"B"),m("The river ___ by factory waste for years.",["polluted","has polluted","has been polluted","is polluting"],"C"),m("The rescue team asked residents ___ indoors.",["stay","staying","to stay","stayed"],"C"),m("If people reduced plastic, the environment ___.",["is cleaner","was cleaner","would be cleaner","will be cleaner"],"C"),m("The teacher suggested ___ a campaign.",["organise","organising","to organising","organised"],"B"),m("Report: 'I am preparing for the storm,' Lan said.",null,"Lan said that she was preparing for the storm.")],
    "Write 120 words about how teenagers can live more responsibly."),
  g(9, "Local community, city life, healthy living, global cultures, Viet Nam then and now, environment and future careers",
    [["🏺","artisan","craft village","workshop"],["🏙️","city life","community","suburb"],["🧘","healthy living","stress","habit"],["🌍","global culture","local custom","heritage"],["🌉","development","transport","building"],["🌱","environment","climate","energy"],["💼","career","job","skill"],["💻","digital skills","technology","project"]],
    [m("The artisan ___ the craft from his grandfather.",["passed down","took over","found out","looked after"],"A"),m("The city is becoming increasingly ___.",["crowd","crowded","crowding","crowds"],"B"),m("I wish I ___ less stressed.",["am","were","will be","have been"],"B"),m("She asked me where I ___.",["live","lived","will live","am living"],"B"),m("This is the village ___ my mother was born.",["which","where","who","whose"],"B"),m("Viet Nam ___ dramatically in recent decades.",["changes","changed","has changed","is change"],"C"),m("Public transport should ___.",["improve","be improved","improved","improving"],"B"),m("If I ___ the opportunity, I would study abroad.",["have","had","will have","am having"],"B"),m("By 2030, many jobs ___ by technology.",["transform","transformed","will have been transformed","are transforming"],"C"),m("Report: 'Don't stay up late,' my mother said.",null,"My mother told me not to stay up late.")],
    "Write 150 words about how students can prepare for future study and work.")
];

const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const shuffleOptions = (entry) => entry.options ? entry.options.map((x,i)=>`${String.fromCharCode(65+i)}. ${esc(x)}`).join("") : "";

function vocabQuestion(row, i) {
  const [emoji, correct, d1, d2] = row;
  const opts = i % 3 === 0 ? [correct,d1,d2] : i % 3 === 1 ? [d1,correct,d2] : [d1,d2,correct];
  const answer = String.fromCharCode(65 + opts.indexOf(correct));
  return { text:`Choose the correct word: <span class="emoji">${emoji}</span>`, options:opts, answer };
}

function renderQuestion(item, index) {
  const choices = item.options ? `<div class="choices">${item.options.map((x,i)=>`<span>${String.fromCharCode(65+i)}. ${esc(x)}</span>`).join("")}</div>` : `<div class="write-lines"><i></i><i></i><i></i></div>`;
  return `<li><div class="question">${item.text}</div>${choices}</li>`;
}

function makeTests(item) {
  const vqs = item.vocab.map(vocabQuestion);
  return [
    { label:"Đề 1 · Ôn tập từ vựng", time:20, items:[...vqs.slice(0,6),...item.grammar.slice(0,2)] },
    { label:"Đề 2 · Kiểm tra giữa kỳ", time:35, items:[...vqs.slice(4,8),...item.grammar.slice(0,6)] },
    { label:"Đề 3 · Kiểm tra cuối kỳ", time:45, items:[...item.grammar,{text:item.writing,options:null,answer:"Student's own answer / Học sinh tự viết theo yêu cầu."}] }
  ];
}

function renderTest(test, index) {
  return `<section class="test"><div class="test-head"><span>${test.label}</span><b>Thời gian gợi ý: ${test.time} phút</b></div><div class="student"><span>Họ và tên: ................................................</span><span>Lớp: ............</span><span>Điểm: ............</span></div><ol>${test.items.map(renderQuestion).join("")}</ol></section>`;
}

function renderAnswers(tests) {
  return tests.map((test, ti) => `<div class="answer-block"><h3>Đề ${ti+1}</h3><p>${test.items.map((x, qi)=>`<strong>${qi+1}.</strong> ${esc(x.answer)}`).join(" &nbsp; · &nbsp; ")}</p></div>`).join("");
}

function page(item) {
  const tests = makeTests(item);
  const title = `Bộ đề ôn tập và kiểm tra Tiếng Anh Lớp ${item.grade} – Global Success`;
  return `<!DOCTYPE html><html lang="vi"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>${title}</title><meta name="description" content="Bộ 3 đề ôn tập, giữa kỳ và cuối kỳ Tiếng Anh lớp ${item.grade} theo chương trình Global Success, có đáp án cuối tài liệu."><style>:root{--navy:#1D3557;--terra:#D96C4A;--gold:#F2B134;--ink:#1d2433;--muted:#687083;--line:#dfe3ea;--cream:#f7f3ed}*{box-sizing:border-box}body{margin:0;color:var(--ink);font:15px/1.55 Arial,sans-serif;background:#edf1f6}.page{width:min(920px,100%);margin:24px auto;padding:42px;background:#fff;box-shadow:0 20px 60px #1d355720}.cover{min-height:520px;display:grid;place-content:center;text-align:center;border:4px solid var(--navy);border-radius:28px;padding:45px;background:linear-gradient(145deg,#fff,#f3eee7)}.cover .grade{display:inline-block;margin:auto;padding:8px 18px;border-radius:999px;color:#fff;background:var(--terra);font-weight:800}.cover h1{max-width:700px;margin:22px auto 12px;color:var(--navy);font-size:42px;line-height:1.15}.cover p{max-width:680px;margin:8px auto;color:var(--muted)}.brand{margin-top:34px;color:var(--navy);font-weight:800;letter-spacing:.08em}.intro{margin:35px 0;padding:22px;border-left:6px solid var(--gold);background:#fff9e7}.test{page-break-before:always;margin-top:35px}.test-head{display:flex;justify-content:space-between;gap:16px;align-items:center;padding:18px 22px;border-radius:14px;color:#fff;background:linear-gradient(120deg,var(--navy),#355f83)}.test-head span{font-size:22px;font-weight:800}.test-head b{font-size:12px}.student{display:flex;flex-wrap:wrap;justify-content:space-between;gap:15px;margin:18px 0;padding:12px 16px;border:1px solid var(--line);border-radius:10px}.test ol{padding-left:28px}.test li{margin:0 0 19px;padding-left:5px;break-inside:avoid}.question{font-weight:700}.emoji{font-size:25px}.choices{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:7px 18px;margin-top:7px;color:#36456e}.write-lines i{display:block;height:25px;border-bottom:1px dotted #8390ae}.answers{page-break-before:always;margin-top:40px;padding-top:25px;border-top:5px solid var(--terra)}.answers h2{color:var(--navy);font-size:30px}.answer-block{margin:18px 0;padding:18px;border-radius:12px;background:var(--cream)}.answer-block h3{margin:0 0 8px;color:var(--terra)}.answer-block p{margin:0}.note{margin-top:26px;padding:16px;border-radius:10px;background:#fff4ef;color:#6b321f}.footer{text-align:center;margin-top:35px;color:var(--muted);font-size:12px}@media(max-width:650px){.page{margin:0;padding:22px}.cover h1{font-size:30px}.choices{grid-template-columns:1fr}.test-head{align-items:flex-start;flex-direction:column}}@media print{*{-webkit-print-color-adjust:exact!important;print-color-adjust:exact!important;color-adjust:exact!important}body{background:#fff}.page{width:100%;margin:0;padding:0;box-shadow:none}.cover{min-height:250mm}.test{min-height:250mm}.footer{display:none}@page{size:A4;margin:14mm}}</style></head><body><main class="page"><section class="cover"><span class="grade">LỚP ${item.grade} · GLOBAL SUCCESS</span><h1>${title}</h1><p>03 đề theo mức độ tăng dần · Có đáp án cuối tài liệu · Phù hợp in A4 cho học sinh tự luyện</p><p><strong>Trọng tâm:</strong> ${item.topics}</p><div class="brand">TEACHER MAI THƠM · CAMKEY ENGLISH</div></section><section class="intro"><strong>Hướng dẫn sử dụng:</strong> Học sinh làm lần lượt từng đề và không xem đáp án trước. Phụ huynh hoặc giáo viên có thể in riêng phần đề; phần đáp án được bố trí ở cuối tài liệu để thuận tiện đối chiếu.</section>${tests.map(renderTest).join("")}<section class="answers"><h2>Đáp án và hướng dẫn đối chiếu</h2>${renderAnswers(tests)}<div class="note">Với câu viết mở, đáp án là gợi ý. Giáo viên và phụ huynh đánh giá thêm tính đúng ngữ pháp, từ vựng, chính tả và mức độ hoàn thành yêu cầu.</div></section><div class="footer">Teacher Mai Thơm · Tài liệu học tập miễn phí · maithom.vn</div></main></body></html>`;
}

for (const item of grades) {
  await writeFile(path.join(output, `bo-de-tieng-anh-lop-${item.grade}-global-success.html`), page(item), "utf8");
}
console.log(`Generated ${grades.length} resources at ${output}`);
