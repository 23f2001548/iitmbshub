/*
 * NLP course for /learn. The engine that draws it is course.js.
 * Topics and most examples follow the CampusX NLP playlist notes.
 * Texts are [English, Hinglish] pairs, ~word~ links to the glossary.
 */
window.COURSE=(()=>{
const V={intro:["zlUpTlaxAKI","Introduction to NLP"],pipe:["29qyNyNkLHs","End to End NLP Pipeline"],pre:["6C0sLtw5ctc","Text Preprocessing"],rep:["vo6gQz5lYRI","Text Representation: BoW, TF-IDF, N-grams"],w2v:["DDfLc5AHoJI","Word2vec Complete Tutorial"],cls:["Qbd7U9F0QQ8","Text Classification"],pos:["269IGagoJfs","POS Tagging, HMM and Viterbi"],quora:["1fvQU5yPjFs","Duplicate Question Pairs project"]};
const L=[];

/* ---------- interactive boxes. b() picks the language, F draws figures ---------- */
const X=s=>String(s).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const words=s=>s.toLowerCase().match(/[a-z0-9']+/g)||[];
const STOP=new Set("a an the is am are was were be been to of in on at for and or with this that it its i you he she we they my your his her our as by from do does did how what which who when where why can will".split(" "));
const box=(el,html,draw)=>{el.innerHTML=html;const go=()=>draw(q=>el.querySelector(q),q=>[...el.querySelectorAll(q)]);
  el.addEventListener("input",go);
  el.addEventListener("click",e=>{const p=e.target.closest("[data-pick]");if(!p)return;const i=el.querySelectorAll("input:not([type])");p.dataset.pick.split("|").forEach((v,j)=>i[j].value=v);go()});go()};
const picks=a=>`<div class="row">${a.map(x=>`<button data-pick="${X(x)}">${X(x.split("|")[0])}</button>`).join("")}</div>`;
const f2=v=>v.toFixed(2);
const D={
rules:(el,b,F)=>{const good=new Set("good great excellent amazing love loved wonderful best fantastic happy enjoy enjoyed".split(" ")),bad=new Set("bad terrible awful horrible hate hated worst poor disappointing sad boring".split(" "));
  box(el,`<label>${b(["Write a review","Review likho"])}<input value="This movie was great and I really enjoyed it"></label>${picks(["The worst film, boring story","This movie was not good","Good songs, bad acting"])}<div class="res" aria-live="polite"></div>`,q=>{const w=words(q("input").value),g=w.filter(x=>good.has(x)).length,n=w.filter(x=>bad.has(x)).length;
    q(".res").innerHTML=F.legend([[b(["happy word","khush word"]),1],[b(["angry word","gusse wala word"]),2]])+F.tokens(w.map(x=>good.has(x)?[x,"a"]:bad.has(x)?[x,"b"]:x))+`<p class="say">${g>n?"Positive":n>g?"Negative":"Neutral"} (${g} ${b(["happy","khush"])}, ${n} ${b(["angry","gussa"])})</p>`+(/\bnot\b|n't/.test(q("input").value)?`<p style="margin-top:8px">${b(["See the \"not\"? This rule never looks at it. You would need another rule, then another. That is why rules get hard to keep up.","\"not\" dikha? Yeh rule use dekhta hi nahi. Ek aur rule chahiye, phir ek aur. Isiliye rules sambhalna mushkil ho jaata hai."])}</p>`:"")})},

clean:(el,b)=>{const S=[["low",["Make it lowercase","Lowercase karo"],s=>s.toLowerCase()],["html",["Remove HTML tags","HTML tags hatao"],s=>s.replace(/<[^>]+>/g," ")],["url",["Remove links","Links hatao"],s=>s.replace(/https?:\/\/\S+|www\.\S+/gi," ")],["emo",["Turn 😍 into a word","😍 ko word banao"],s=>s.replace(/😍/gu," smiling_face_with_heart_eyes ")],["pun",["Remove punctuation","Punctuation hatao"],s=>s.replace(/[!-/:-@[-^`{-~]/g,"")],["sp",["Remove extra spaces","Faltu spaces hatao"],s=>s.split(/\s+/).filter(Boolean).join(" ")]];
  box(el,`<label>${b(["Messy text","Ganda text"])}<input value="${X("<p>Loved it!!   Full review: https://example.com/r/12 😍</p>")}"></label>${S.map((s,i)=>`<label class="ck"><input type="checkbox" ${i<2?"checked":""}>${X(b(s[1]))}</label>`).join("")}<p style="margin:12px 0 4px"><b>${b(["Result","Result"])}</b></p><pre class="res" aria-live="polite" style="white-space:pre-wrap"></pre>`,(q,all)=>{let s=q("input:not([type])").value;all("input[type=checkbox]").forEach((c,i)=>{if(c.checked)s=S[i][2](s)});q(".res").textContent=s||" "})},

stop:(el,b,F)=>box(el,`<label>${b(["Write a sentence","Sentence likho"])}<input value="The food was not good but the service was great"></label><label class="ck"><input type="checkbox">${b(["Keep \"not\" and \"no\"","\"not\" aur \"no\" ko rakho"])}</label><div class="res" aria-live="polite"></div>`,q=>{const keep=q("input[type=checkbox]").checked,s=new Set([...STOP,"but",...(keep?[]:["not","no"])]),w=words(q("input:not([type])").value);
    q(".res").innerHTML=F.tokens(w.map(x=>s.has(x)?[x,"x"]:[x,"a"]))+`<p>${b(["What the model gets: ","Model ko yeh milta hai: "])}<b>${X(w.filter(x=>!s.has(x)).join(" "))||"-"}</b></p>`}),

bow:(el,b,F)=>box(el,[["people watch campusx"],["campusx watch campusx"],["people write comment"],["campusx write comment"]].map((d,i)=>`<label>${b(["Document","Document"])} ${i+1}<input value="${d}"></label>`).join("")+`<div class="res" aria-live="polite"></div>`,(q,all)=>{const d=all("input").map(i=>words(i.value)),v=[...new Set(d.flat())].slice(0,14);
    q(".res").innerHTML=v.length?F.matrix(v,d.map((w,i)=>["D"+(i+1),v.map(x=>w.filter(y=>y===x).length)]),(r,c)=>d[r].includes(v[c]))+`<p>${b([`${v.length} different words, so every document becomes ${v.length} numbers.`,`${v.length} alag words, to har document ${v.length} numbers ban jaata hai.`])}</p>`:""}),

ngram:(el,b,F)=>box(el,`<label>${b(["Sentence","Sentence"])}<input value="I do not like this movie"></label><label>n = <output>2</output><input type="range" min="1" max="4" value="2" style="width:100%"></label><div class="res" aria-live="polite"></div>`,q=>{const n=+q("[type=range]").value,w=words(q("input:not([type])").value);q("output").textContent=n;const g=w.slice(0,Math.max(0,w.length-n+1)).map((_,i)=>w.slice(i,i+n).join(" "));
    q(".res").innerHTML=F.tokens(g.map(x=>[x,"a"]))+`<p>${b([`${w.length} words give ${g.length} pieces of size ${n}.`,`${w.length} words se size ${n} ke ${g.length} tukde bante hain.`])}</p>`}),

tfidf:(el,b,F)=>{const d=["people watch campusx","campusx watch campusx","people write comment","campusx write comment"].map(words),v=["people","watch","campusx","write","comment"];
  box(el,`<label>${b(["Pick a document","Document chuno"])}<select style="display:block;width:100%;padding:11px;margin-top:4px;font:inherit;border:2px solid var(--line);border-radius:6px;background:var(--bg);color:inherit">${d.map((x,i)=>`<option value="${i}" ${i===1?"selected":""}>D${i+1}: ${x.join(" ")}</option>`).join("")}</select></label><div class="res" aria-live="polite"></div>`,q=>{const w=d[+q("select").value];
    q(".res").innerHTML=`<div class="tw"><table class="tb mx"><thead><tr><th></th><th>TF</th><th>IDF</th><th>TF × IDF</th></tr></thead><tbody>${v.filter(x=>w.includes(x)).map(x=>{const n=w.filter(y=>y===x).length,df=d.filter(y=>y.includes(x)).length,idf=Math.log(4/df);return`<tr><th scope="row">${x}</th><td>${n}/3 = ${f2(n/3)}</td><td>ln(4/${df}) = ${f2(idf)}</td><td class="hl">${(n/3*idf).toFixed(3)}</td></tr>`}).join("")}</tbody></table></div>`+F.bars(v.map(x=>[x,w.filter(y=>y===x).length/3*Math.log(4/d.filter(y=>y.includes(x)).length)]),{max:.35,fmt:t=>t.toFixed(3)})})},

vec:(el,b,F)=>{const P={mango:[8.6,2.7],banana:[8.8,.8],apple:[8,1.8],dog:[2.2,8.4],cat:[1.6,8.9],cow:[2.9,8.8],car:[5.4,6],bus:[6.1,6.9]},k=Object.keys(P),sel=(i,v)=>`<label style="flex:1 1 160px;margin:0">${b(["Word","Word"])} ${i}<select style="display:block;width:100%;padding:11px;margin-top:4px;font:inherit;border:2px solid var(--line);border-radius:6px;background:var(--bg);color:inherit">${k.map(x=>`<option ${x===v?"selected":""}>${x}</option>`).join("")}</select></label>`;
  box(el,`<div class="row">${sel(1,"dog")}${sel(2,"cat")}</div><div class="res" aria-live="polite"></div>`,(q,all)=>{const[s,u]=all("select").map(x=>x.value),A=P[s],B=P[u],c=(A[0]*B[0]+A[1]*B[1])/Math.hypot(...A)/Math.hypot(...B);
    q(".res").innerHTML=`<div class="fig" style="margin:0 0 12px;background:var(--bg)">`+F.plot({h:330,x:[0,10],y:[0,10],xt:[0,5,10],yt:[0,5,10],alt:"Words as arrows from the origin",arrows:[{a:[0,0],b:A,s:1},{a:[0,0],b:B,s:2}],pts:k.map(x=>({x:P[x][0],y:P[x][1],l:x,s:x===s?1:x===u?2:0,r:5}))})+`</div><p class="say">${b(["Cosine similarity","Cosine similarity"])}: ${f2(c)}</p><p>${c>.98?b(["Almost the same direction. These words behave alike.","Direction lagbhag same. Yeh words ek jaise hain."]):c>.75?b(["Some overlap, but not close friends.","Thoda milta hai, par bahut kareeb nahi."]):b(["Very different directions. Different kinds of things.","Direction bahut alag. Alag tarah ki cheezein."])}</p>`})},

win:(el,b,F)=>{const w="the quick brown fox jumps over the lazy dog".split(" ");
  box(el,`<label>${b(["Move the target word","Target word ko hilao"])}<input type="range" class="p" min="0" max="8" value="3" style="width:100%"></label><label>${b(["Window size","Window size"])}: <output>2</output><input type="range" class="n" min="1" max="4" value="2" style="width:100%"></label><div class="res" aria-live="polite"></div>`,q=>{const p=+q(".p").value,n=+q(".n").value;q("output").textContent=n;const c=w.map((_,i)=>i).filter(i=>i!==p&&Math.abs(i-p)<=n);
    q(".res").innerHTML=F.legend([[b(["target","target"]),2],[b(["context","context"]),1]])+F.tokens(w.map((x,i)=>i===p?[x,"b"]:c.includes(i)?[x,"a"]:x))+`<p><b>CBOW</b>: ${c.map(i=>w[i]).join(", ")} → <b>?</b> (${b(["answer","jawab"])}: ${w[p]})</p><p><b>Skip-gram</b>: ${c.map(i=>`${w[p]} → ${w[i]}`).join(", ")}</p>`})},

conf:(el,b,F)=>{const M=[[.97,1],[.93,1],[.9,1],[.86,1],[.81,0],[.77,1],[.7,1],[.64,0],[.58,1],[.52,0],[.45,1],[.4,0],[.33,0],[.3,1],[.24,0],[.19,0],[.14,0],[.1,0],[.06,0],[.03,0]];
  box(el,`<label>${b(["Call it spam when the score is at least","Spam bolo jab score kam se kam ho"])} <output></output><input type="range" min="5" max="95" step="5" value="50" style="width:100%"></label><div class="res" aria-live="polite"></div>`,q=>{const t=q("[type=range]").value/100,c=(s,y)=>M.filter(m=>(m[0]>=t)===s&&m[1]===y).length,tp=c(true,1),fp=c(true,0),fn=c(false,1),tn=c(false,0),p=tp+fp?tp/(tp+fp):0,r=tp/(tp+fn);q("output").textContent=f2(t);
    q(".res").innerHTML=F.matrix([b(["said spam","spam bola"]),b(["said fine","theek bola"])],[[b(["really spam","asal mein spam"]),[`${tp} (TP)`,`${fn} (FN)`]],[b(["really fine","asal mein theek"]),[`${fp} (FP)`,`${tn} (TN)`]]],(i,j)=>i===j)+F.bars([["Accuracy",(tp+tn)/20],["Precision",p],["Recall",r],["F1",p+r?2*p*r/(p+r):0]],{max:1,fmt:v=>Math.round(v*100)+"%"})+`<p style="margin-top:14px">${b([`${fp} good mails lost to the spam folder, ${fn} spam mails reached the inbox.`,`${fp} achhi mails spam folder mein gayi, ${fn} spam mails inbox mein aa gayi.`])}</p>`})},

vit:(el,b,F)=>{const w=["Will","will","google","campusx"],T=[[["0.6 × 0.2","0.12"],["0.4 × 0.5","0.2"],["0 × 0","0"]],[["0.2 × 1 × 0.2","0.04"],["0","0"],["0.12 × 0.5 × 0","0"]],[["0.04 × 0 × 0.1","0"],["0","0"],["0.04 × 0.5 × 0.4","0.008"]],[["0.008 × 1 × 0.3","0.0024"],["0","0"],["0","0"]]],N=[
    ["First word: start probability × word probability. V cannot start a sentence here, so it is already 0.","Pehla word: start probability × word probability. Yahan V se sentence shuru nahi hota, isliye woh pehle hi 0."],
    ["Second \"will\": M → N is certain (1), and a noun can be \"will\" (0.2). Coming from N gives 0, so we keep only the path M → N.","Doosra \"will\": M → N pakka hai (1), aur noun \"will\" ho sakta hai (0.2). N se aane par 0 hai, isliye sirf M → N wala raasta rakha."],
    ["\"google\": from N we can go to V (0.5), and V says \"google\" with 0.4. As a noun it is 0, because no noun follows a noun in our data.","\"google\": N se V ja sakte hain (0.5), aur V \"google\" bolta hai 0.4 se. Noun ke roop mein 0, kyunki hamare data mein noun ke baad noun nahi aata."],
    ["\"campusx\": V → N is certain (1), and N says \"campusx\" with 0.3. One path is left alive.","\"campusx\": V → N pakka hai (1), aur N \"campusx\" bolta hai 0.3 se. Ek hi raasta zinda bacha."],
    ["Now read the winners backwards: N ← V ← N ← M. The answer is Will/M will/N google/V campusx/N.","Ab winners ko peeche se padho: N ← V ← N ← M. Jawab: Will/M will/N google/V campusx/N."]],win=[1,0,2,0];let s=0;
  el.innerHTML='<div class="res" aria-live="polite"></div><div class="row"></div>';
  const go=()=>{const n=Math.min(s,3);el.querySelector(".res").innerHTML=F.matrix(w,["N","M","V"].map((t,i)=>[t,w.map((_,j)=>j<=n?T[j][i][1]:"")]),(i,j)=>s>3?win[j]===i:j===s&&win[j]===i,"tag")+(s<4?`<p><b>${w[s]}</b>: ${["N","M","V"].map((t,i)=>`${t} = ${T[s][i][0]}${T[s][i][0]===T[s][i][1]?"":" = <b>"+T[s][i][1]+"</b>"}`).join("; ")}</p>`:"")+`<p>${b(N[s])}</p>`;
    el.querySelector(".row").innerHTML=`<button data-go="-1" ${s?"":"disabled"}>${b(["Back","Peeche"])}</button><button class="go" data-go="1" ${s>3?"disabled":""}>${b(["Next step","Agla step"])}</button>`};
  el.addEventListener("click",e=>{const g=e.target.closest("[data-go]");if(g){s+=+g.dataset.go;go();el.querySelector(`[data-go="${g.dataset.go}"]:not([disabled])`)?.focus()}});go()},

quora:(el,b,F)=>box(el,`<label>${b(["Question 1","Question 1"])}<input value="Who is the Prime Minister of India?"></label><label>${b(["Question 2","Question 2"])}<input value="Who is the current Prime Minister of India?"></label><div class="row">${[["Same question","Same question","Who is the Prime Minister of India?|Who is the current Prime Minister of India?"],["Only the country differs","Sirf country alag","Who is the Prime Minister of India?|Who is the Prime Minister of Pakistan?"],["Same meaning, new words","Matlab same, words naye","How to be a good coder?|How to become a great programmer?"]].map(x=>`<button data-pick="${x[2]}">${b(x)}</button>`).join("")}</div><div class="res" aria-live="polite"></div>`,(q,all)=>{const[a,c]=all("input").map(i=>words(i.value));if(!a.length||!c.length){q(".res").innerHTML="";return}
    const A=new Set(a),C=new Set(c),n=(s,u)=>[...s].filter(x=>u.has(x)).length,cut=(s,k)=>new Set([...s].filter(x=>STOP.has(x)===k)),r=(s,u,f)=>s.size&&u.size?n(s,u)/f(s.size,u.size):0,w1=cut(A,false),w2=cut(C,false),s1=cut(A,true),s2=cut(C,true);
    q(".res").innerHTML=F.bars([["word_share",n(A,C)/(A.size+C.size)],["cwc_min",r(w1,w2,Math.min)],["cwc_max",r(w1,w2,Math.max)],["csc_min",r(s1,s2,Math.min)],["ctc_min",r(A,C,Math.min)],["ctc_max",r(A,C,Math.max)],["first_word_eq",+(a[0]===c[0])],["last_word_eq",+(a.at(-1)===c.at(-1))]],{max:1,fmt:f2,lw:118})})
};

/* project code, kept as real files while it was tested */
const HELPER=`from difflib import SequenceMatcher
from nltk.corpus import stopwords
from rapidfuzz import fuzz
from scipy.sparse import csr_matrix, hstack

STOP = set(stopwords.words("english"))

def share(a, b, pick):
    return len(a & b) / max(pick(len(a), len(b)), 1)

def features(q1, q2):
    q1, q2 = q1.lower().strip(" ?"), q2.lower().strip(" ?")
    t1, t2 = q1.split() or [""], q2.split() or [""]
    a, b = set(t1), set(t2)
    w1, w2, s1, s2 = a - STOP, b - STOP, a & STOP, b & STOP
    same = SequenceMatcher(None, q1, q2, autojunk=False).find_longest_match().size
    return [
        # 7 basic
        len(q1), len(q2), len(t1), len(t2),
        len(a & b), len(a) + len(b), len(a & b) / (len(a) + len(b)),
        # 8 token
        share(w1, w2, min), share(w1, w2, max),
        share(s1, s2, min), share(s1, s2, max),
        share(a, b, min), share(a, b, max),
        int(t1[-1] == t2[-1]), int(t1[0] == t2[0]),
        # 3 length
        (len(t1) + len(t2)) / 2, abs(len(t1) - len(t2)),
        same / max(min(len(q1), len(q2)), 1),
        # 4 fuzzy
        fuzz.ratio(q1, q2), fuzz.partial_ratio(q1, q2),
        fuzz.token_sort_ratio(q1, q2), fuzz.token_set_ratio(q1, q2),
    ]

def build(ones, twos, cv):
    hand = csr_matrix([features(a, b) for a, b in zip(ones, twos)])
    return hstack([hand, cv.transform(ones), cv.transform(twos)]).tocsr()


if __name__ == "__main__":
    print([round(x, 2) for x in features("What is the capital of India?",
                                         "Which city is the capital of India country?")])`;
const HELPER_OUT="[28, 42, 6, 8, 5, 14, 0.36, 1.0, 0.5, 0.75, 0.75, 0.83, 0.62, 0, 0, 7.0, 2, 0.86, 77.14, 89.29, 74.29, 90.2]";
const P1=`from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

faq = {
    "How do I reset my password?": "Open Login, then tap Forgot password.",
    "When will my fees be refunded?": "Refunds take 7 working days.",
    "How can I download my hall ticket?": "Go to Exams, then Hall ticket.",
    "What is the last date to pay the fees?": "Pay before the 10th of this month.",
}

questions = list(faq)
tv = TfidfVectorizer(ngram_range=(1, 2), stop_words="english")
X = tv.fit_transform(questions)

def answer(text):
    scores = cosine_similarity(tv.transform([text]), X)[0]
    best = scores.argmax()
    if scores[best] < 0.2:
        return "Sorry, I don't know. A person will help you."
    return faq[questions[best]]

print(answer("i forgot my password"))
print(answer("hall ticket download link?"))
print(answer("is there a cricket match today"))`;
const P2=`from collections import Counter, defaultdict
from nltk.corpus import movie_reviews

after = defaultdict(Counter)
words = [w.lower() for w in movie_reviews.words()]
for first, second in zip(words, words[1:]):
    if second.isalpha():
        after[first][second] += 1

def suggest(text, n=3):
    last = text.lower().split()[-1]
    return [word for word, _ in after[last].most_common(n)]

print(suggest("this was a special"))
print(suggest("the box"))

text = ["the"]
for _ in range(6):
    text.append(suggest(text[-1], 1)[0])
print(" ".join(text))`;
const P3=`import re
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.naive_bayes import MultinomialNB
from sklearn.pipeline import make_pipeline

data = [
    ("I want to buy 100 units", "sales"),
    ("What is the price for 50 licences", "sales"),
    ("Can I get a discount on a bulk order", "sales"),
    ("Do you have a plan for schools", "sales"),
    ("My order has not arrived", "support"),
    ("The app crashes when I open it", "support"),
    ("I received a broken item", "support"),
    ("Tracking is stuck since Monday", "support"),
    ("Wrong amount charged on my card", "billing"),
    ("I was charged twice", "billing"),
    ("Please send the invoice again", "billing"),
    ("My refund is not in my bank account", "billing"),
]
texts, teams = zip(*data)
model = make_pipeline(TfidfVectorizer(ngram_range=(1, 2)),
                      MultinomialNB(alpha=0.1))
model.fit(texts, teams)

def route(message):
    order = re.search(r"\\b[A-Z]{2}\\d{6}\\b", message)   # rule for the order id
    chance = model.predict_proba([message])[0]
    team = str(model.classes_[chance.argmax()])
    if chance.max() < 0.5:                             # not sure? ask a person
        team = "human"
    return {"team": team, "order": order.group() if order else None}

print(route("I was charged twice for order AB123456"))
print(route("The app crashes every time"))
print(route("Good morning"))`;

/* Stage 1: the idea */
L.push({id:"what-is-nlp",s:0,v:[V.intro],
t:["What NLP is","NLP kya hai"],
goal:["Say what NLP does and spot it in the apps you use every day.","NLP kya karta hai yeh bata pao, aur roz ke apps mein use pehchano."],
b:[
{h:["The idea","Idea"],p:[
["You talk to people in a ~natural language~: Hindi, English, Tamil. Nobody sat down and designed it. It grew over thousands of years, so it is messy and full of exceptions.","Aap logon se ~natural language~ mein baat karte ho: Hindi, English, Tamil. Kisi ne baith kar ise design nahi kiya. Yeh hazaaron saal mein bani, isliye thodi uljhi hui hai aur exceptions se bhari hai."],
["You talk to a computer in a <b>formal language</b> like Python. One missing bracket and it refuses to run.","Computer se aap Python jaisi <b>formal language</b> mein baat karte ho. Ek bracket chhoot gaya to chalega hi nahi."],
["<b>Natural Language Processing (NLP)</b> is the work of making computers handle the messy kind. It has two halves: <b>understand</b> what a person said or wrote, and <b>generate</b> a reply a person would find normal.","<b>Natural Language Processing (NLP)</b> ka kaam hai ki computer is uljhi hui language ko sambhal sake. Iske do hisse hain: insaan ne jo bola ya likha use <b>samajhna</b>, aur aisa jawab <b>banana</b> jo insaan ko normal lage."],
{like:[["the ATM and the bank teller","ATM aur bank ka teller"],["An ATM makes you learn its buttons: language, account type, amount, confirm. An old person who has never used one gets stuck. A bank teller works the other way round. You say \"I want five thousand rupees\" and they figure out the rest. NLP tries to turn every machine into the teller.","ATM aapse apne buttons seekhwata hai: language, account type, amount, confirm. Jisne kabhi use nahi kiya woh bujurg atak jaate hain. Bank ka teller ulta kaam karta hai. Aap bolte ho \"paanch hazaar chahiye\" aur baaki woh samajh leta hai. NLP har machine ko teller banane ki koshish hai."]]},
{table:[[["","" ],["Natural language","Natural language"],["Formal language","Formal language"]],
[["Example","Example"],"Hindi, English","Python, SQL"],
[["Where it came from","Kahan se aayi"],["Grew on its own","Apne aap bani"],["People designed it","Logon ne design ki"]],
[["One sentence, many meanings?","Ek sentence, kai matlab?"],["Yes, all the time","Haan, aksar"],["Never","Kabhi nahi"]],
[["Small mistake","Chhoti galti"],["People still understand","Log phir bhi samajh jaate hain"],["The program stops","Program ruk jaata hai"]]]}
]},
{h:["Where you already use it","Aap ise pehle se kahan use karte ho"],p:[
["You have probably used NLP five times today without noticing.","Shayad aaj hi aapne paanch baar NLP use kiya hai, bina dhyaan diye."],
["<ul><li><b>Gmail</b> puts spam in its own folder and suggests replies like \"Yes, that works for me\".</li><li><b>Google</b> answers \"capital of Sri Lanka\" with Colombo, not only ten links.</li><li><b>Swiggy and Amazon</b> let a chatbot take the first question and call a human when it gets stuck.</li><li><b>Instagram and YouTube</b> scan comments for abuse.</li><li><b>Your keyboard</b> guesses the next word.</li></ul>","<ul><li><b>Gmail</b> spam ko alag folder mein daalta hai aur \"Yes, that works for me\" jaise reply suggest karta hai.</li><li><b>Google</b> \"capital of Sri Lanka\" poochne par seedha Colombo batata hai, sirf das links nahi.</li><li><b>Swiggy aur Amazon</b> pehla sawaal chatbot se handle karwate hain, atakne par insaan ko bulate hain.</li><li><b>Instagram aur YouTube</b> comments mein gaali-galoch dhoondhte hain.</li><li><b>Aapka keyboard</b> agla word guess karta hai.</li></ul>"]
]},
{h:["The common tasks","Common tasks"],p:[
["Big apps are built from a small set of basic jobs. Learn to name the job and you know what to search for when you build something.","Bade apps kuch basic kaamon se milkar bante hain. Kaam ka naam pata ho to banate waqt aapko pata hoga ki kya search karna hai."],
{table:[[["Task","Task"],["What goes in","Kya jaata hai"],["What comes out","Kya nikalta hai"]],
["~Text classification~",["\"Mumbai Indians won with a last-ball six\"","\"Mumbai Indians won with a last-ball six\""],["Sports","Sports"]],
["~Sentiment analysis~",["\"Camera is amazing but battery is bad\"","\"Camera is amazing but battery is bad\""],["Camera: positive, battery: negative","Camera: positive, battery: negative"]],
["~Named entity recognition~",["\"Rahul will go to Delhi on 30th March\"","\"Rahul will go to Delhi on 30th March\""],["Rahul: person, Delhi: place, 30th March: date","Rahul: person, Delhi: jagah, 30th March: date"]],
["~POS tagging~",["\"I want an early upgrade\"","\"I want an early upgrade\""],["want: verb, early: adjective, upgrade: noun","want: verb, early: adjective, upgrade: noun"]],
[["Machine translation","Machine translation"],["\"Aap kaise hain?\"","\"Aap kaise hain?\""],["\"How are you?\"","\"How are you?\""]],
[["Summarization","Summarization"],["A full news article","Poora news article"],["60 words, like the Inshorts app","60 words, jaise Inshorts app"]],
[["Question answering","Question answering"],["\"Who painted the Mona Lisa?\"","\"Who painted the Mona Lisa?\""],["Leonardo da Vinci","Leonardo da Vinci"]],
[["Topic modeling","Topic modeling"],["Thousands of articles, no labels","Hazaaron articles, bina label"],["Groups such as cricket, elections, films","Groups jaise cricket, elections, films"]],
[["Speech to text","Speech to text"],["Your voice","Aapki awaaz"],["Written words","Likhe hue words"]]]},
["A voice assistant is just several of these in a row.","Voice assistant inhi mein se kuch ko line mein jodkar banta hai."],
{fig:(b,F)=>F.flow([[b(["You speak","Aap bolte ho"]),"\"Set an alarm for 6\""],[b(["Speech to text","Speech to text"]),b(["sound becomes words","awaaz se words"])],[b(["Understand","Samajhna"]),b(["job: alarm, time: 6:00","kaam: alarm, time: 6:00"])],[b(["Write a reply","Jawab banana"]),"\"Alarm set for 6 AM\""],[b(["Text to speech","Text to speech"]),b(["words become sound","words se awaaz"])]],2),cap:["The highlighted step is where most of this course lives.","Highlight wala step hi is course ka main hissa hai."]}
]}],
mis:[["Thinking NLP means chatbots only. Spam filters, search and autocorrect are NLP too, and they came first.","Yeh sochna ki NLP matlab sirf chatbot. Spam filter, search aur autocorrect bhi NLP hain, aur pehle aaye."],["Mixing up classification and entity recognition. One gives a label to the whole text. The other finds pieces inside it.","Classification aur entity recognition ko mila dena. Ek poore text ko label deta hai. Doosra text ke andar se tukde dhoondhta hai."]],
tasks:[
{mc:["A company wants to know if each review is happy or angry. Which task is it?","Company jaanna chahti hai ki har review khush hai ya gussa. Yeh kaunsa task hai?"],o:["Sentiment analysis","Machine translation","Named entity recognition","Speech to text"],a:0,why:["Sentiment analysis finds the opinion in a text.","Sentiment analysis text mein se opinion nikalta hai."]},
{mc:["Which one is a natural language?","Inmein se natural language kaunsi hai?"],o:["Marathi","Python","SQL","HTML"],a:0,why:["Marathi grew among people. The other three were designed.","Marathi logon ke beech bani. Baaki teen design ki gayi hain."]},
{mc:["You must pull every company name out of 1,000 news stories. Which task?","1,000 news stories mein se har company ka naam nikalna hai. Kaunsa task?"],o:["Named entity recognition","Text classification","Summarization","Topic modeling"],a:0,why:["Names inside a text are entities.","Text ke andar ke naam entities kehlate hain."]},
{order:["Put the voice assistant steps in order.","Voice assistant ke steps ko order mein lagao."],o:[["Speech to text","Speech to text"],["Understand the request","Request ko samajhna"],["Write a reply","Jawab banana"],["Text to speech","Text to speech"]],why:["Sound to words, meaning, reply, then back to sound.","Awaaz se words, matlab, jawab, phir wapas awaaz."]}],
iq:[
[["What is NLP?","NLP kya hai?"],["A field that joins linguistics, computer science and AI so that computers can understand and generate human language. Give one example you know well, like spam filtering.","Linguistics, computer science aur AI ko jodne wala field, taaki computer insaani language samajh aur bana sake. Ek example do jo aapko achhe se aata ho, jaise spam filter."]],
[["Name four NLP tasks with an example of each.","Chaar NLP tasks example ke saath batao."],["Classification (spam or not), sentiment analysis (happy or angry review), NER (find names and dates), translation (Hindi to English).","Classification (spam hai ya nahi), sentiment analysis (khush ya gussa review), NER (naam aur date nikalna), translation (Hindi se English)."]]],
recap:[["Natural language grew on its own. Formal language was designed.","Natural language apne aap bani. Formal language design ki gayi."],["NLP has two halves: understand and generate.","NLP ke do hisse: samajhna aur banana."],["Big apps are chains of small tasks.","Bade apps chhote tasks ki chain hote hain."]]});

L.push({id:"why-hard",s:0,v:[V.intro],
t:["Why language is hard","Language mushkil kyun hai"],
goal:["Name the traps in human language before they break your model.","Insaani language ke traps pehchano, isse pehle ki woh aapka model tod dein."],
b:[
{h:["The idea","Idea"],p:[
["A computer can multiply two huge numbers in a blink, yet a simple sentence can defeat it. The reason: we leave out half of what we mean and trust the listener to fill it in.","Computer do bade numbers palak jhapakte multiply kar deta hai, phir bhi ek seedha sentence use hara sakta hai. Wajah: hum aadhi baat bolte hi nahi, sunne wale par bharosa karte hain ki woh samajh lega."],
{like:[["joining a friend group chat late","dost ke group chat mein late join karna"],["Someone writes \"not him again\" and everyone laughs. You know every word and still miss the joke, because you were not there for the story. A computer reads every sentence like that newcomer.","Kisi ne likha \"phir se woh\" aur sab hans rahe hain. Aapko har word pata hai par joke samajh nahi aaya, kyunki kahani ke waqt aap the hi nahi. Computer har sentence ko usi naye member ki tarah padhta hai."]]}]},
{h:["Eight traps","Aath traps"],p:[
["<h4>1. Ambiguity: one sentence, two meanings</h4><p>\"I saw the boy on the beach with my binoculars.\" Who has the binoculars, you or the boy? Both readings are correct English. This is ~ambiguity~.</p>","<h4>1. Ambiguity: ek sentence, do matlab</h4><p>\"I saw the boy on the beach with my binoculars.\" Doorbeen kiske paas hai, aapke ya ladke ke? English ke hisaab se dono sahi hain. Isi ko ~ambiguity~ kehte hain.</p>"],
{fig:(b,F)=>`<p class="ft">"I saw the boy on the beach with my binoculars"</p><div class="lg" style="display:grid;grid-template-columns:repeat(auto-fit,minmax(200px,1fr));gap:10px"><div style="border:2px solid var(--s1);border-radius:6px;padding:12px 14px"><b>${b(["Meaning 1","Matlab 1"])}</b><br>I saw <u>with my binoculars</u><br>${b(["the boy, who was on the beach","ladka beach par tha"])}</div><div style="border:2px solid var(--s2);border-radius:6px;padding:12px 14px"><b>${b(["Meaning 2","Matlab 2"])}</b><br>I saw the boy<br><u>who had my binoculars</u> ${b(["on the beach","beach par"])}</div></div>`},
["<h4>2. Same word, different meaning</h4><p>\"I <b>ran</b> to the store because we <b>ran</b> out of milk.\" The first is running. The second means finished. Words like this are called polysemous.</p>","<h4>2. Same word, alag matlab</h4><p>\"I <b>ran</b> to the store because we <b>ran</b> out of milk.\" Pehla matlab daudna. Doosra matlab khatam ho jaana. Aise words ko polysemous kehte hain.</p>"],
["<h4>3. Idioms and slang</h4><p>\"Piece of cake\" has no cake in it. \"Naak mein dam karna\" has nothing to do with noses. The meaning is not in the words.</p>","<h4>3. Idioms aur slang</h4><p>\"Piece of cake\" mein koi cake nahi hai. \"Naak mein dam karna\" ka naak se koi lena-dena nahi. Matlab words mein hota hi nahi.</p>"],
["<h4>4. Different words, same meaning</h4><p>Happy, joyful, cheerful, elated. To a program these are four unrelated strings until you teach it otherwise.</p>","<h4>4. Alag words, same matlab</h4><p>Happy, joyful, cheerful, elated. Jab tak aap na sikhao, program ke liye yeh chaar alag strings hain.</p>"],
["<h4>5. Sarcasm and tone</h4><p>\"That's just what I needed today!\" Said after getting help, it is thanks. Said after your bike breaks down, it is the opposite. The text is identical.</p>","<h4>5. Sarcasm aur tone</h4><p>\"That's just what I needed today!\" Madad milne par bolo to thanks hai. Bike kharab hone par bolo to bilkul ulta. Text ek jaisa hi hai.</p>"],
["<h4>6. Spelling mistakes</h4><p>\"I went to teh store to buy som groceries\". You read straight past it. A program that has never seen \"teh\" has no idea.</p>","<h4>6. Spelling mistakes</h4><p>\"I went to teh store to buy som groceries\". Aap aaram se padh lete ho. Jis program ne \"teh\" kabhi dekha nahi, use kuch pata nahi.</p>"],
["<h4>7. Creative writing</h4><p>A poem about falling leaves may really be about growing old.</p>","<h4>7. Creative writing</h4><p>Girte patton ki kavita asal mein budhaape ke baare mein ho sakti hai.</p>"],
["<h4>8. About 7,000 languages</h4><p>Different scripts, different word order, and very little training text for most of them. We also mix them: \"Kal ka meeting cancel hai\" is Hindi and English in one line.</p>","<h4>8. Lagbhag 7,000 languages</h4><p>Alag scripts, alag word order, aur zyaadatar ke liye training text bahut kam. Hum mix bhi karte hain: \"Kal ka meeting cancel hai\" ek hi line mein Hindi aur English hai.</p>"]]},
{h:["Why you should care","Aapko kyun jaanna chahiye"],p:[
["When a model gives a silly answer, look for one of these eight first. It tells you what to fix.","Jab model ajeeb jawab de, pehle in aath mein se koi dhoondho. Usse pata chalega kya theek karna hai."],
{table:[[["Trap","Trap"],["What usually helps","Aam taur par kya kaam aata hai"],["Lesson","Lesson"]],
[["Spelling mistakes","Spelling mistakes"],["Clean the text first","Pehle text saaf karo"],"5"],
[["\"Not good\" read as good","\"Not good\" ko good samajhna"],["Keep pairs of words together","Do words ko saath rakho"],"9"],
[["Synonyms","Synonyms"],["Give similar words similar numbers","Milte-julte words ko milte-julte numbers do"],"11, 12"],
[["Same word, different meaning","Same word, alag matlab"],["Look at the words around it","Aas-paas ke words dekho"],"16, 18"]]}]}],
mis:[["Testing a model only on clean, polite sentences. Real users make typos, mix languages and joke.","Model ko sirf saaf, seedhe sentences par test karna. Asli users typo karte hain, languages mix karte hain, mazaak karte hain."],["Expecting 100%. Even people disagree about sarcasm.","100% ki ummeed rakhna. Sarcasm par to log bhi aapas mein sehmat nahi hote."]],
tasks:[
{mc:["\"Great, the train is late again.\" Which trap is this?","\"Great, the train is late again.\" Yeh kaunsa trap hai?"],o:["Sarcasm","Spelling mistake","Synonyms","Many languages"],a:0,why:["The word says great. The person means the opposite.","Word great bol raha hai. Insaan ka matlab ulta hai."]},
{mc:["\"Break a leg!\" before a stage show is an example of...","Stage show se pehle \"Break a leg!\" bolna kis cheez ka example hai?"],o:[["an idiom","idiom"],["a typo","typo"],["a synonym","synonym"],["bad grammar","galat grammar"]],a:0,why:["It means good luck. The words alone never tell you that.","Iska matlab good luck hai. Sirf words se yeh pata nahi chalta."]},
{mc:["Which pair shows one word with two meanings?","Kis jode mein ek word ke do matlab hain?"],o:["river bank / State Bank","big / large","teh / the","happy / joyful"],a:0,why:["Same spelling, two meanings. Big and large are the reverse case.","Spelling same, matlab do. Big aur large iska ulta case hai."]}],
iq:[
[["Why is NLP harder than working with tables of numbers?","NLP numbers ki tables se mushkil kyun hai?"],["Numbers mean the same thing everywhere. Words change meaning with context, tone and culture, and there are endless ways to say one thing.","Numbers ka matlab har jagah same hota hai. Words ka matlab context, tone aur culture se badalta hai, aur ek baat kehne ke anginat tareeke hain."]],
[["Give an example of ambiguity.","Ambiguity ka example do."],["\"I saw the boy on the beach with my binoculars.\" Either I used them to see him, or he was holding them.","\"I saw the boy on the beach with my binoculars.\" Ya maine doorbeen se dekha, ya doorbeen uske paas thi."]]],
recap:[["Text leaves out tone, context and shared history.","Text mein tone, context aur purani baatein nahi hoti."],["One sentence can have two meanings, and two sentences can share one.","Ek sentence ke do matlab ho sakte hain, aur do sentences ka ek."],["Knowing the trap tells you which tool to pick.","Trap pata ho to sahi tool chunna aasaan hai."]]});

L.push({id:"three-approaches",s:0,v:[V.intro],
t:["Rules, ML or deep learning","Rules, ML ya deep learning"],
goal:["Know the three ways to solve an NLP problem and when each one wins.","NLP problem solve karne ke teen tareeke jaano, aur kab kaunsa sahi hai."],
b:[
{h:["The idea","Idea"],p:[
["In about seventy years of NLP, people have used three approaches. The newer ones did not kill the older ones. Good engineers mix them.","NLP ke lagbhag sattar saal mein teen approaches aaye. Naye walon ne purano ko khatam nahi kiya. Achhe engineers inhe mix karte hain."],
{fig:(b,F)=>F.flow([[b(["Rules","Rules"]),b(["1950s onwards. You write the logic","1950s se. Logic aap likhte ho"])],[b(["Machine learning","Machine learning"]),b(["1990s onwards. It learns from examples","1990s se. Examples se seekhta hai"])],[b(["Deep learning","Deep learning"]),b(["2010s onwards. It also learns what to look at","2010s se. Kya dekhna hai yeh bhi khud seekhta hai"])]])},
{like:[["teaching a new shop helper to spot fake notes","dukaan ke naye ladke ko nakli note pehchanna sikhana"],["<b>Rules:</b> you hand over a checklist. Watermark, thread, number panel. Fast, but a new kind of fake gets through. <b>Machine learning:</b> you show 500 real and 500 fake notes and say \"look at the paper, ink and size\". The helper works out how much each clue matters. <b>Deep learning:</b> you show a lakh notes and say nothing. The helper finds clues you never thought of, but cannot explain them well.","<b>Rules:</b> aap checklist de dete ho. Watermark, thread, number panel. Fast hai, par naye tareeke ka nakli note nikal jaata hai. <b>Machine learning:</b> aap 500 asli aur 500 nakli note dikhate ho aur bolte ho \"paper, ink aur size dekho\". Kaunsa clue kitna zaroori hai, yeh ladka khud nikalta hai. <b>Deep learning:</b> aap ek lakh note dikhate ho aur kuch nahi bolte. Ladka aise clues dhoondh leta hai jo aapne soche bhi nahi, par theek se samjha nahi paata."]]}]},
{h:["1. Rules","1. Rules"],p:[
["Rule-based methods are also called ~heuristics~. Think of them as a good jugaad: not perfect, but enough for the job in front of you. The most useful tool here is the ~regular expression~ (regex), a pattern for finding text.","Rule-based methods ko ~heuristics~ bhi kehte hain. Achha jugaad samjho: perfect nahi, par saamne wale kaam ke liye kaafi. Yahan sabse kaam ka tool ~regular expression~ (regex) hai, yaani text dhoondhne ka pattern."],
{code:["rules.py","rules.py"],rows:[
["import re","Python's built-in regex tool. Nothing to install.","Python ka built-in regex tool. Kuch install nahi karna."],
["",""],
["text = \"<p>Hello <b>World</b></p>\"","Text copied from a web page, tags included.","Web page se copy kiya text, tags ke saath."],
["print(re.sub(r\"<[^>]+>\", \"\", text))","<b>&lt;</b>, then anything that is not <b>&gt;</b>, then <b>&gt;</b>. Replace each match with nothing.","<b>&lt;</b>, phir <b>&gt;</b> ke alawa kuch bhi, phir <b>&gt;</b>. Har match ko khaali kar do."],
["",""],
["text = \"Mr. Smith met Dr. Jones and Mrs. Brown\"",""],
["print(re.findall(r\"\\b(?:Mr|Mrs|Ms|Dr)\\.\", text))","Find any of these four, followed by a dot. <b>\\b</b> means the word starts here.","In chaaron mein se koi, jiske baad dot ho. <b>\\b</b> matlab word yahin se shuru hota hai."]],
out:"Hello World\n['Mr.', 'Dr.', 'Mrs.']"},
["Two ready-made knowledge sources also belong here. <b>WordNet</b> is a dictionary that stores links between words: happy and joyful mean the same, a dog is an animal. <b>Open Mind Common Sense</b> is a big list of plain facts like \"fire is hot\".","Do ready-made knowledge sources bhi yahin aate hain. <b>WordNet</b> ek dictionary hai jo words ke rishte rakhti hai: happy aur joyful ka matlab same, dog ek animal hai. <b>Open Mind Common Sense</b> seedhe facts ki badi list hai, jaise \"fire is hot\"."]]},
{h:["Try it: a rule-based mood checker","Try karo: rules wala mood checker"],p:[
["This box counts happy words and angry words. Try the examples and find where it fails.","Yeh box khush words aur gusse wale words ginta hai. Examples try karo aur dekho kahan fail hota hai."],
{demo:D.rules}]},
{h:["2. Machine learning","2. Machine learning"],p:[
["In ~machine learning~ you do not write the rules. You collect examples with the right answer attached, and the computer finds the pattern.","~Machine learning~ mein rules aap nahi likhte. Aap examples jama karte ho jinke saath sahi jawab laga ho, aur pattern computer dhoondhta hai."],
["There is one catch. These programs only understand numbers, so the text has to become a list of numbers first. That step is called ~vectorization~, and lessons 8 to 12 are all about it. After that come classic algorithms: Naive Bayes, Logistic Regression, SVM.","Ek dikkat hai. Yeh programs sirf numbers samajhte hain, to pehle text ko numbers ki list banana padta hai. Is step ko ~vectorization~ kehte hain, aur lesson 8 se 12 isi par hain. Uske baad classic algorithms aate hain: Naive Bayes, Logistic Regression, SVM."],
["The weak spot: simple ML mostly counts words and forgets their order.","Kamzori: simple ML zyaadatar words ginta hai aur unka order bhool jaata hai."],
{fig:(b,F)=>`<p class="ft">${b(["Opposite news, same counts","Khabar ulti, ginti same"])}</p>${F.matrix(["the","dog","bit","man"],[["The dog bit the man",[2,1,1,1]],["The man bit the dog",[2,1,1,1]]])}`,cap:["Count words only, and these two sentences look exactly the same.","Sirf words gino to yeh do sentences bilkul same dikhte hain."]}]},
{h:["3. Deep learning","3. Deep learning"],p:[
["~Deep learning~ fixes two things. It reads words in order, and it works out for itself which clues matter. The names you will hear:","~Deep learning~ do cheezein theek karta hai. Woh words ko order mein padhta hai, aur kaunse clues zaroori hain yeh khud nikalta hai. Yeh naam aapko sunne ko milenge:"],
["<ul><li><b>RNN:</b> reads word by word and keeps a short memory. Forgets the start of a long text.</li><li><b>LSTM and GRU:</b> RNNs with a better memory.</li><li><b>Transformer</b> (2017): looks at all the words at once and decides which ones to pay attention to. BERT, GPT and today's chatbots are built on it.</li></ul>","<ul><li><b>RNN:</b> ek-ek word padhta hai aur chhoti memory rakhta hai. Lambe text ki shuruaat bhool jaata hai.</li><li><b>LSTM aur GRU:</b> behtar memory wale RNN.</li><li><b>Transformer</b> (2017): saare words ek saath dekhta hai aur tay karta hai kis par dhyaan dena hai. BERT, GPT aur aaj ke chatbots isi par bane hain.</li></ul>"]]},
{h:["Which one should you pick?","Kaunsa chunna chahiye?"],p:[
{table:[[["","" ],["Rules","Rules"],["Machine learning","Machine learning"],["Deep learning","Deep learning"]],
[["Data needed","Kitna data"],["Almost none","Lagbhag zero"],["Thousands of examples","Hazaaron examples"],["Lakhs, or a ready-trained model","Lakhon, ya pehle se trained model"]],
[["Can you explain the answer?","Jawab samjha sakte ho?"],["Yes, fully","Haan, poora"],["Mostly","Kaafi had tak"],["Hard","Mushkil"]],
[["Keeps word order","Word order rakhta hai"],["If your rule does","Agar rule mein ho"],["Mostly no","Zyaadatar nahi"],["Yes","Haan"]],
[["Cost to run","Chalane ka kharcha"],["Tiny","Bahut kam"],["Low","Kam"],["High, often a GPU","Zyaada, aksar GPU"]],
[["Pick it for","Kab chuno"],["Phone numbers, order IDs, dates","Phone numbers, order IDs, dates"],["Spam, sorting tickets","Spam, tickets sort karna"],["Chat, translation, subtle meaning","Chat, translation, baareek matlab"]]]},
["A real example of mixing: a support inbox uses regex to pull out the order ID, a small ML model to choose the department, and a large language model to draft the reply.","Mix karne ka asli example: support inbox mein regex se order ID nikalo, chhote ML model se department chuno, aur large language model se reply ka draft banwao."]]}],
mis:[["Starting with the biggest model. If a one-line regex solves it, ship the regex.","Sabse bade model se shuru karna. Agar ek line ka regex kaam kar de, wahi laga do."],["Thinking rules are outdated. Almost every real system has some.","Rules ko purana samajhna. Lagbhag har asli system mein kuch rules hote hi hain."]],
tasks:[
{mc:["You need all 10-digit phone numbers from 500 emails. Best tool?","500 emails se saare 10-digit phone numbers chahiye. Best tool?"],o:[["A regular expression","Regular expression"],["A Transformer","Transformer"],["An LSTM","LSTM"],["Topic modeling","Topic modeling"]],a:0,why:["The pattern is fixed, so a rule is quick and exact.","Pattern fixed hai, isliye rule fast aur bilkul sahi hai."]},
{fill:["Complete the line that removes HTML tags.","HTML tags hatane wali line poori karo."],code:"import re\nclean = re.___(r\"<[^>]+>\", \"\", text)",a:[["sub"]],why:["re.sub swaps every match with what you give, here nothing.","re.sub har match ko aapki di hui cheez se badal deta hai, yahan khaali."],hint:["Short for substitute.","Substitute ka short form."]},
{mc:["What must happen before an ML model can read text?","ML model text padh sake, usse pehle kya hona zaroori hai?"],o:[["Text becomes numbers","Text numbers bane"],["Text becomes speech","Text speech bane"],["Text is translated to English","Text English mein translate ho"],["Text is printed","Text print ho"]],a:0,why:["That step is vectorization.","Isi step ko vectorization kehte hain."]},
{mc:["Which approach learns by itself which clues matter?","Kaunsa approach khud seekhta hai ki kaunse clues zaroori hain?"],o:["Deep learning","Regex","WordNet",["A word list","Word list"]],a:0,why:["In classic ML you choose the features. Deep learning builds its own.","Classic ML mein features aap chunte ho. Deep learning apne khud banata hai."]}],
iq:[
[["When would you prefer rules over ML?","ML ke badle rules kab chunoge?"],["When the pattern is clear, when there is no labelled data, or when every decision must be explained. Dates and IDs are the classic case.","Jab pattern saaf ho, labelled data na ho, ya har decision samjhana zaroori ho. Dates aur IDs classic example hain."]],
[["What does deep learning give you over classic ML in NLP?","NLP mein deep learning classic ML se zyaada kya deta hai?"],["It keeps word order and learns features on its own. The price is more data, more compute and less explanation.","Word order bachta hai aur features khud seekhta hai. Badle mein zyaada data, zyaada compute aur kam explanation."]]],
recap:[["Rules: you write the logic. ML: it learns from your features. DL: it learns the features too.","Rules: logic aap likhte ho. ML: aapke features se seekhta hai. DL: features bhi khud seekhta hai."],["Start with the simplest thing that could work.","Sabse simple cheez se shuru karo jo kaam kar sakti ho."],["Real systems mix all three.","Asli systems teeno ko mix karte hain."]]});

L.push({id:"pipeline",s:0,v:[V.pipe],
t:["The NLP pipeline","NLP pipeline"],
goal:["See the full path from raw text to a working product.","Raw text se working product tak ka poora raasta dekho."],
b:[
{h:["The idea","Idea"],p:[
["Every NLP project walks the same road. This road is called a ~pipeline~. Know it, and you always know what comes next.","Har NLP project ek hi raaste par chalta hai. Is raaste ko ~pipeline~ kehte hain. Yeh pata ho to aage kya karna hai hamesha pata rahega."],
{like:[["a restaurant kitchen","restaurant ka kitchen"],["Buy the vegetables (collect data). Wash them (clean the text). Chop them (preprocess). Turn them into a form you can cook (features). Cook (model). Taste (evaluate). Serve (deploy). Listen to customers (monitor). Cook with rotten vegetables and no chef can save the dish.","Sabzi kharido (data jama karo). Dho lo (text saaf karo). Kaato (preprocess). Pakane layak banao (features). Pakao (model). Chakho (evaluate). Parso (deploy). Customers ki suno (monitor). Sabzi sadi hui ho to koi chef dish nahi bacha sakta."]]},
{fig:(b,F)=>F.flow([[b(["1. Get data","1. Data lao"]),b(["collect text","text jama karo"])],[b(["2. Prepare","2. Taiyaar karo"]),b(["clean, split","saaf, tukde"])],[b(["3. Features","3. Features"]),b(["text to numbers","text se numbers"])],[b(["4. Model","4. Model"]),b(["learn patterns","pattern seekho"])],[b(["5. Evaluate","5. Evaluate"]),b(["measure it","naap lo"])],[b(["6. Deploy","6. Deploy"]),b(["ship and watch","live karo, nazar rakho"])]]),cap:["It is a loop, not a line. A bad score at step 5 often sends you back to step 2.","Yeh seedhi line nahi, loop hai. Step 5 par kharab score aksar step 2 par wapas bhejta hai."]}]},
{h:["Step 1: get data","Step 1: data lao"],p:[
["Where can text come from?","Text kahan se aa sakta hai?"],
["<ul><li><b>You already have it:</b> a table, a database, old support tickets.</li><li><b>Someone else has it:</b> public datasets, APIs, websites, PDFs, images (read with OCR), audio (speech to text).</li><li><b>Nobody has it:</b> collect it from users or write and label some yourself.</li></ul>","<ul><li><b>Aapke paas hai:</b> table, database, purane support tickets.</li><li><b>Kisi aur ke paas hai:</b> public datasets, APIs, websites, PDFs, images (OCR se padho), audio (speech to text).</li><li><b>Kisi ke paas nahi:</b> users se jama karo ya khud likh kar label karo.</li></ul>"],
["Got data, but too little? ~Data augmentation~ makes new examples out of old ones.","Data hai par kam hai? ~Data augmentation~ purane examples se naye banata hai."],
{table:[[["Trick","Trick"],["Before","Pehle"],["After","Baad mein"]],
[["Synonyms","Synonyms"],"The movie was excellent","The film was superb"],
[["Swap two neighbours","Do paas ke words badlo"],"I am going to the market","I am going the to market"],
[["Back translation (to French and back)","Back translation (French mein jaakar wapas)"],"The movie was excellent","The film was great"],
[["Add noise","Noise daalo"],"Please send the bill","Plese send the bil"]]},
{note:["Before you scrape a website, check its terms and its robots.txt file. And never train on people's private messages without permission.","Website scrape karne se pehle uski terms aur robots.txt file dekho. Aur bina permission logon ke private messages par train mat karo."]}]},
{h:["Step 2: prepare the text","Step 2: text taiyaar karo"],p:[
["Three levels, and you rarely need all of them.","Teen level hain, aur saare shayad hi kabhi chahiye."],
["<ul><li><b>Cleaning:</b> remove HTML, links, broken characters, duplicates.</li><li><b>Basic:</b> split into words, lowercase, remove filler words, reduce words to a base form.</li><li><b>Advanced:</b> tag nouns and verbs, find names, work out that \"she\" means Priya.</li></ul>","<ul><li><b>Cleaning:</b> HTML, links, toote characters, duplicates hatao.</li><li><b>Basic:</b> words mein todo, lowercase karo, filler words hatao, words ko base form mein lao.</li><li><b>Advanced:</b> noun aur verb tag karo, naam dhoondho, samjho ki \"she\" matlab Priya.</li></ul>"]]},
{h:["Steps 3 and 4: features and model","Step 3 aur 4: features aur model"],p:[
["~Features~ are the numbers you feed the model. For a movie review: how many positive words, how many negative words, how long it is. Then you choose who does the learning: rules, an ML algorithm, a deep network, or a ready API that you pay per call.","~Features~ woh numbers hain jo aap model ko dete ho. Movie review ke liye: kitne positive words, kitne negative words, kitna lamba. Phir chuno ki seekhega kaun: rules, ML algorithm, deep network, ya ready API jiska har call par paisa lagta hai."],
["What decides it? Mostly how much data you have and what the problem needs.","Yeh kis baat se tay hota hai? Zyaadatar isse ki data kitna hai aur problem kaisi hai."]]},
{h:["Step 5: evaluate","Step 5: evaluate"],p:[
["There are two different questions here, and beginners forget the second one.","Yahan do alag sawaal hain, aur beginners doosra bhool jaate hain."],
["<ul><li><b>Is the model good?</b> Accuracy, precision, recall on data it has never seen. (Lesson 15.)</li><li><b>Does it help the business?</b> If your smart-reply model is 90% accurate and nobody taps the suggestions, it failed.</li></ul>","<ul><li><b>Model achha hai?</b> Jo data usne dekha nahi, us par accuracy, precision, recall. (Lesson 15.)</li><li><b>Business ka fayda hua?</b> Smart-reply model 90% accurate hai par suggestion par koi tap nahi karta, to woh fail hai.</li></ul>"]]},
{h:["Step 6: deploy, watch, update","Step 6: deploy, nazar rakho, update karo"],p:[
["To ~deploy~ is to let real people use it: behind an API, inside a chatbot, on a phone. Then keep watching, because language moves. A model trained in 2019 had never seen the word \"covid\". When live text stops looking like your training text, that is ~data drift~, and it is time to retrain.","~Deploy~ matlab asli log ise use karein: API ke peeche, chatbot ke andar, phone par. Phir nazar rakho, kyunki language badalti rehti hai. 2019 mein train hue model ne \"covid\" word kabhi dekha hi nahi tha. Jab live text training text jaisa na rahe, use ~data drift~ kehte hain, aur tab retrain karna padta hai."],
["A safe way to update: run the new model in <b>shadow mode</b>. It sees the same live inputs, but users still get the old model's answers. Switch only when the new one is clearly better.","Update ka safe tareeka: naye model ko <b>shadow mode</b> mein chalao. Woh wahi live inputs dekhta hai, par users ko jawab purane model ka milta hai. Naya saaf behtar ho tabhi badlo."]]},
{h:["Think it through: a spam filter","Socho: spam filter"],p:[
["Cover the right side and answer each one yourself first.","Right side ko dhak lo aur pehle khud jawab do."],
{table:[[["Step","Step"],["One sensible answer","Ek theek-thaak jawab"]],
[["Data","Data"],["Mails users already marked as spam","Woh mails jinhe users ne spam mark kiya"]],
[["Prepare","Taiyaari"],["Remove HTML, lowercase, but keep a count of links","HTML hatao, lowercase karo, par links ki ginti rakho"]],
[["Features","Features"],["Word counts, number of links, share of CAPITAL letters","Word counts, links ki sankhya, CAPITAL letters ka hissa"]],
[["Model","Model"],["Naive Bayes to begin with","Shuruaat Naive Bayes se"]],
[["Evaluate","Evaluate"],["Few good mails sent to spam matters most","Sabse zaroori: achhi mails spam mein kam jaayein"]],
[["Deploy and watch","Deploy aur nazar"],["Retrain weekly, spammers change tricks","Har hafte retrain, spammers tareeke badalte hain"]]]}]}],
mis:[["Jumping to the model on day one. Most of the gain comes from better data and cleaning.","Pehle hi din model par kood jaana. Zyaadatar fayda behtar data aur cleaning se aata hai."],["Forgetting to run live text through the same cleaning as training text.","Live text par wahi cleaning na chalana jo training text par chali thi."]],
tasks:[
{order:["Put the pipeline in order.","Pipeline ko order mein lagao."],o:[["Get data","Data lao"],["Clean and prepare","Saaf aur taiyaar karo"],["Make features","Features banao"],["Train a model","Model train karo"],["Evaluate","Evaluate karo"],["Deploy and watch","Deploy karo, nazar rakho"]],why:["And then round again.","Aur phir se wahi chakkar."]},
{mc:["Translating a sentence to French and back to get a new version is called...","Sentence ko French mein translate karke wapas laana, taaki naya version mile, kya kehlata hai?"],o:["Back translation","Shadow mode","Data drift","Tokenization"],a:0,why:["It is one of the data augmentation tricks.","Yeh data augmentation ka ek trick hai."]},
{mc:["Your model was great in January and poor in December, with no code change. Likely reason?","Model January mein badhiya tha, December mein kharab, code same hai. Wajah?"],o:["Data drift",["A syntax error","Syntax error"],["Too much lowercase","Zyaada lowercase"],["The GPU is old","GPU purana hai"]],a:0,why:["The live text changed, the model did not.","Live text badal gaya, model nahi badla."]}],
iq:[
[["Walk me through an NLP pipeline.","NLP pipeline samjhao."],["Data acquisition, text preparation, feature engineering, modeling, evaluation, deployment with monitoring. Pick one project, like spam, and give one line for each step. That beats reciting names.","Data acquisition, text preparation, feature engineering, modeling, evaluation, deployment aur monitoring. Ek project lo, jaise spam, aur har step par ek line bolo. Sirf naam ginane se yeh behtar hai."]],
[["You have only 200 labelled examples. What do you do?","Sirf 200 labelled examples hain. Kya karoge?"],["Try rules or a pre-trained model first, augment the data, and get more labels for the examples the model is least sure about.","Pehle rules ya pre-trained model try karo, data augment karo, aur jin examples par model sabse kam sure hai unke labels jama karo."]]],
recap:[["Data, prepare, features, model, evaluate, deploy.","Data, taiyaari, features, model, evaluate, deploy."],["It is a loop. Expect to go back.","Yeh loop hai. Wapas jaana normal hai."],["Garbage in, garbage out.","Kachra daaloge to kachra hi niklega."]]});

/* Stage 2: clean the text */
L.push({id:"cleaning",s:1,v:[V.pre],
t:["Clean messy text","Ganda text saaf karo"],
goal:["Turn raw web and chat text into plain words, in the right order.","Web aur chat ke raw text ko sahi order mein plain words banao."],
b:[
{h:["The idea","Idea"],p:[
["To a program, <b>Hello</b>, <b>hello</b> and <b>hello!</b> are three different words. Real text is full of such copies, plus tags, links and emoji. ~Preprocessing~ removes the differences that do not matter, so the ones that matter stand out.","Program ke liye <b>Hello</b>, <b>hello</b> aur <b>hello!</b> teen alag words hain. Asli text aisi copies se bhara hota hai, upar se tags, links aur emoji. ~Preprocessing~ faltu ke fark hata deta hai, taaki kaam ke fark dikhein."],
{like:[["washing vegetables before cooking","pakane se pehle sabzi dhona"],["You wash off mud, not vitamins. In the same way, remove noise and keep meaning. The mud is different for every dish: a link is dirt for a mood checker but gold for a spam filter.","Aap mitti dhote ho, vitamins nahi. Waise hi noise hatao, matlab rakho. Har dish ki mitti alag hoti hai: mood checker ke liye link kachra hai, spam filter ke liye sona."]]}]},
{h:["Try it: switch steps on and off","Try karo: steps on aur off karo"],p:[{demo:D.clean},
["Now turn on \"Remove punctuation\" but turn off \"Remove links\". The link becomes one ugly word. <b>Order matters:</b> remove links and tags while their special characters are still there.","Ab \"Remove punctuation\" on karo aur \"Remove links\" off. Link ek bhadda sa word ban jaata hai. <b>Order zaroori hai:</b> links aur tags tab hatao jab unke special characters maujood hon."]]},
{h:["The code, line by line","Code, line by line"],p:[
{code:["clean.py","clean.py"],rows:[
["import re, string","Two built-in tools: patterns, and a list of punctuation marks.","Do built-in tools: patterns, aur punctuation ki list."],
["import emoji","Install once: <b>pip install emoji</b>","Ek baar install karo: <b>pip install emoji</b>"],
["",""],
["text = \"<p>Loved it!! See https://example.com/r/12 😍</p>\"",""],
["",""],
["text = text.lower()","HELLO and hello become the same word.","HELLO aur hello ek hi word ban jaate hain."],
["text = re.sub(r\"<[^>]+>\", \" \", text)","Remove HTML tags. A space goes in their place, so two words never get glued.","HTML tags hatao. Unki jagah space, taaki do words chipke nahi."],
["text = re.sub(r\"https?://\\S+|www\\.\\S+\", \" \", text)","Remove links. <b>\\S+</b> means everything up to the next space.","Links hatao. <b>\\S+</b> matlab agle space tak sab kuch."],
["text = emoji.demojize(text, delimiters=(\" \", \" \"))","An emoji carries feeling, so turn it into words instead of deleting it.","Emoji mein feeling hoti hai, isliye delete karne ke badle use words mein badlo."],
["text = text.translate(str.maketrans(\"\", \"\", \"!?,.:;\"))","Delete these marks. Much faster than calling replace again and again.","Yeh marks delete karo. Baar baar replace karne se kaafi fast."],
["text = \" \".join(text.split())","Squeeze repeated spaces into one.","Kai spaces ko ek bana do."],
["print(text)",""]],
out:"loved it see smiling_face_with_heart-eyes"}]},
{h:["Chat words and spelling","Chat words aur spelling"],p:[
["Chats are full of short forms. A small dictionary handles them.","Chats short forms se bhari hoti hain. Chhoti si dictionary kaam kar deti hai."],
{code:["chat_words.py","chat_words.py"],rows:[
["CHAT = {\"imho\": \"in my humble opinion\", \"brb\": \"be right back\"}","Add the short forms your users really type.","Woh short forms daalo jo aapke users sach mein likhte hain."],
["",""],
["def expand(text):",""],
["    return \" \".join(CHAT.get(w.lower(), w) for w in text.split())","Look up each word. Not in the dictionary? Keep it as it is.","Har word dhoondho. Dictionary mein nahi hai? Jaisa hai waisa rakho."],
["",""],
["print(expand(\"IMHO he is the best\"))",""]],out:"in my humble opinion he is the best"},
["Spelling correction looks like magic, until it meets Indian names.","Spelling correction jaadu lagta hai, jab tak Indian naam na aa jaayein."],
{code:["spelling.py","spelling.py"],rows:[
["from textblob import TextBlob","Install once: <b>pip install textblob</b>","Ek baar install karo: <b>pip install textblob</b>"],
["",""],
["print(TextBlob(\"ceertain conditionas duriing seveal ggenerations\").correct())","Every word fixed.","Har word theek ho gaya."],
["print(TextBlob(\"Nitesh ate a samosa in Pune\").correct())","It only knows English words, so it \"fixes\" what was already right.","Ise sirf English words aate hain, to jo sahi tha use bhi \"theek\" kar diya."]],
out:"certain conditions during several generations\nBites ate a samoa in June"},
{note:["That second output is real. Never auto-correct names, places or product codes. It is also slow on big data, so many teams skip this step.","Doosra output asli hai. Naam, jagah ya product codes ko kabhi auto-correct mat karo. Bade data par yeh slow bhi hai, isliye kai teams yeh step chhod deti hain."]}]},
{h:["When not to clean","Kab saaf nahi karna"],p:[
{table:[[["Step","Step"],["When it hurts","Kab nuksaan karta hai"]],
[["Lowercase","Lowercase"],["\"US\" the country turns into \"us\" the pronoun","\"US\" desh se \"us\" (hum) ban jaata hai"]],
[["Remove links","Links hatana"],["Spam detection, where links are a clue","Spam detection, jahan links hi clue hain"]],
[["Remove punctuation","Punctuation hatana"],["\"!!!\" shows anger, \"?\" marks a question","\"!!!\" gussa dikhata hai, \"?\" sawaal"]],
[["Remove emoji","Emoji hatana"],["Mood of a tweet or a review","Tweet ya review ka mood"]]]},
["Large language models like BERT and GPT need very little cleaning. They were trained on raw text and use capitals and commas as clues. Remove HTML and duplicates, and leave the rest.","BERT aur GPT jaise bade models ko bahut kam cleaning chahiye. Woh raw text par train hue hain aur capitals aur commas ko clue ki tarah use karte hain. HTML aur duplicates hatao, baaki rehne do."]]}],
mis:[["Removing punctuation before links. You end up with words like httpsexamplecom.","Links se pehle punctuation hatana. httpsexamplecom jaise words ban jaate hain."],["Deleting emoji from reviews. 😍 and 😡 are often the clearest words in the text.","Reviews se emoji delete karna. 😍 aur 😡 aksar text ke sabse saaf words hote hain."],["Cleaning by habit. Ask of every step: does this remove noise or meaning?","Aadat se cleaning karna. Har step par poocho: noise hat raha hai ya matlab?"]],
tasks:[
{order:["Put these cleaning steps in a safe order.","In cleaning steps ko safe order mein lagao."],o:[["Remove HTML tags","HTML tags hatao"],["Remove links","Links hatao"],["Remove punctuation","Punctuation hatao"],["Squeeze extra spaces","Extra spaces hatao"]],why:["Tags and links need their special characters to be found.","Tags aur links ko dhoondhne ke liye unke special characters chahiye."]},
{fill:["Make the text lowercase.","Text ko lowercase karo."],code:"text = \"Hello World\"\ntext = text.___()",a:[["lower"]],why:["Now Hello and hello count as one word.","Ab Hello aur hello ek hi word ginenge."],hint:["The opposite of upper.","upper ka ulta."]},
{mc:["You are building a spam filter. Which step should you think twice about?","Aap spam filter bana rahe ho. Kis step par do baar sochna chahiye?"],o:[["Removing links","Links hatana"],["Removing HTML tags","HTML tags hatana"],["Squeezing spaces","Spaces kam karna"],["Removing duplicate mails","Duplicate mails hatana"]],a:0,why:["Many spam mails exist only to make you click a link.","Kai spam mails sirf link par click karwane ke liye hoti hain."]},
{mc:["Why put a space, not nothing, in place of an HTML tag?","HTML tag ki jagah khaali ke badle space kyun?"],code:"good<br>movie",o:[["Or \"good\" and \"movie\" join into one word","Warna \"good\" aur \"movie\" jud jaate hain"],["Spaces run faster","Space fast chalta hai"],["Python demands it","Python maangta hai"],["To count the tags","Tags ginne ke liye"]],a:0,why:["Without it you get goodmovie.","Bina space ke goodmovie ban jaata hai."]}],
iq:[
[["Which preprocessing steps do you use, and do you always use all of them?","Kaunse preprocessing steps use karte ho, aur kya hamesha saare?"],["Name the usual ones: lowercase, HTML, links, punctuation, emoji, stop words, base forms. Then say no, it depends on the task and the model, with one example such as keeping \"not\" for sentiment.","Aam steps batao: lowercase, HTML, links, punctuation, emoji, stop words, base forms. Phir bolo nahi, yeh task aur model par depend karta hai, ek example ke saath, jaise sentiment ke liye \"not\" rakhna."]],
[["Do BERT-like models need stop word removal and stemming?","Kya BERT jaise models ko stop word removal aur stemming chahiye?"],["Usually no. They learned from full sentences, and small words carry structure. Removing them often makes results worse.","Aam taur par nahi. Woh poore sentences se seekhe hain, aur chhote words structure dete hain. Hatane se result aksar kharab hota hai."]]],
recap:[["Clean noise, keep meaning.","Noise hatao, matlab rakho."],["Tags and links first, punctuation later.","Tags aur links pehle, punctuation baad mein."],["The task decides which steps you need.","Kaunse steps chahiye, yeh task tay karta hai."]]});

L.push({id:"tokens",s:1,v:[V.pre],
t:["Tokens and stop words","Tokens aur stop words"],
goal:["Split text into pieces and drop the ones that say little.","Text ko tukdon mein todo aur jo kuch khaas nahi kehte unhe hatao."],
b:[
{h:["The idea","Idea"],p:[
["A model cannot swallow a paragraph whole. ~Tokenization~ cuts text into small pieces called ~tokens~. A token is usually a word, but it can be a sentence, a part of a word or a single character.","Model poora paragraph ek saath nahi nigal sakta. ~Tokenization~ text ko chhote tukdon mein kaat-ta hai, jinhe ~tokens~ kehte hain. Token aam taur par ek word hota hai, par sentence, word ka hissa ya ek character bhi ho sakta hai."],
{like:[["cutting a roti before eating","khaane se pehle roti todna"],["You tear it into bites that fit your mouth. Bites too big and you choke, too small and it is crumbs. Words are usually the right bite size.","Aap use itne tukdon mein todte ho jo muh mein aa jaayein. Bada tukda atak jaata hai, bahut chhota chura ban jaata hai. Words aam taur par sahi size ka tukda hain."]]}]},
{h:["Three ways to split","Todne ke teen tareeke"],p:[
["Take this sentence and watch what each method does: <b>I'm going to Delhi, U.P. isn't far!</b>","Yeh sentence lo aur dekho har method kya karta hai: <b>I'm going to Delhi, U.P. isn't far!</b>"],
{fig:(b,F)=>`<p class="ft">1. split() ${b(["cuts at spaces only","sirf spaces par kaat-ta hai"])}</p>${F.tokens(["I'm","going","to",["Delhi,","b"],"U.P.","isn't",["far!","b"]])}<p class="ft" style="margin-top:16px">2. ${b(["Regex keeps letters only","Regex sirf letters rakhta hai"])}</p>${F.tokens(["I'm","going","to","Delhi",["U","b"],["P","b"],"isn't","far"])}<p class="ft" style="margin-top:16px">3. NLTK word_tokenize</p>${F.tokens(["I",["'m","a"],"going","to","Delhi",",",["U.P","a"],".","is",["n't","a"],"far","!"])}`,cap:["Orange boxes are mistakes. NLTK separates the comma and even finds the hidden \"not\" inside isn't. It is good, not perfect: it cut the last dot off U.P.","Orange boxes galtiyan hain. NLTK comma alag karta hai aur isn't ke andar chhupa \"not\" bhi nikaal leta hai. Achha hai, perfect nahi: U.P. ka aakhri dot alag kar diya."]},
{code:["tokens.py","tokens.py"],rows:[
["import nltk","Install once: <b>pip install nltk</b>","Ek baar install karo: <b>pip install nltk</b>"],
["nltk.download(\"punkt_tab\")","The splitting rules. Needed only the first time.","Todne ke rules. Sirf pehli baar chahiye."],
["from nltk.tokenize import word_tokenize, sent_tokenize",""],
["",""],
["print(word_tokenize(\"I am going to visit delhi!\"))","Words, with punctuation as its own token.","Words, aur punctuation alag token."],
["",""],
["t = \"Dr. Rao lives in Pune. Does he teach? Yes!\"",""],
["print(t.split(\".\"))","Breaks at the dot in \"Dr.\" and misses the question mark.","\"Dr.\" ke dot par toot jaata hai aur question mark chhod deta hai."],
["print(sent_tokenize(t))","Knows that \"Dr.\" does not end a sentence.","Ise pata hai ki \"Dr.\" par sentence khatam nahi hota."]],
out:"['I', 'am', 'going', 'to', 'visit', 'delhi', '!']\n['Dr', ' Rao lives in Pune', ' Does he teach? Yes!']\n['Dr. Rao lives in Pune.', 'Does he teach?', 'Yes!']"}]},
{h:["What about ChatGPT's tokens?","ChatGPT ke tokens kya hain?"],p:[
["Modern models cut words into <b>subwords</b>. A rare word like \"unhappiness\" may become <b>un</b> + <b>happi</b> + <b>ness</b>. The gain: the model never meets a word it cannot spell out, because it can build any word from pieces. When an AI company charges \"per token\", these are the pieces it counts.","Naye models words ko <b>subwords</b> mein kaat-te hain. \"unhappiness\" jaisa word <b>un</b> + <b>happi</b> + <b>ness</b> ban sakta hai. Fayda: model ke saamne aisa word aata hi nahi jo woh bana na sake, kyunki tukdon se koi bhi word ban jaata hai. Jab AI company \"per token\" paisa leti hai, to inhi tukdon ko ginti hai."]]},
{h:["Stop words","Stop words"],p:[
["~Stop words~ are the glue of a sentence: the, is, in, and. They appear everywhere, so they say little about the topic. For counting-based models we often remove them.","~Stop words~ sentence ka gond hain: the, is, in, and. Yeh har jagah aate hain, isliye topic ke baare mein kuch khaas nahi batate. Ginti wale models ke liye inhe aksar hata dete hain."],
{demo:D.stop},
["Notice what happened. \"Not good\" turned into \"good\", and the meaning flipped. NLTK's list has 198 words, and \"not\" and \"no\" are both in it.","Dekho kya hua. \"Not good\" se \"good\" ho gaya, aur matlab ulta. NLTK ki list mein 198 words hain, aur \"not\" aur \"no\" dono usme hain."],
{code:["stop_words.py","stop_words.py"],rows:[
["from nltk.corpus import stopwords","First time only: <b>nltk.download(\"stopwords\")</b>","Sirf pehli baar: <b>nltk.download(\"stopwords\")</b>"],
["",""],
["stop = set(stopwords.words(\"english\"))","A set makes each lookup quick. Build it once, outside any loop.","Set mein dhoondhna fast hai. Ise loop ke bahar ek hi baar banao."],
["words = \"the movie was not good\".split()",""],
["print([w for w in words if w not in stop])","The opinion is lost.","Opinion hi gayab ho gaya."],
["",""],
["keep = stop - {\"not\", \"no\", \"nor\"}","Take the negative words out of the list.","Negative words ko list se nikaal do."],
["print([w for w in words if w not in keep])","The opinion is safe.","Opinion bach gaya."]],
out:"['movie', 'good']\n['movie', 'not', 'good']"}]}],
mis:[["Calling stopwords.words(\"english\") inside a loop. It rereads the list for every word and can turn seconds into minutes.","stopwords.words(\"english\") ko loop ke andar call karna. Har word par list dobara padhi jaati hai, seconds ka kaam minutes mein hota hai."],["Checking \"This\" against a lowercase list. Lowercase first, or capital words slip through.","\"This\" ko lowercase list se check karna. Pehle lowercase karo, warna capital words nikal jaate hain."],["Removing \"not\" and then wondering why the sentiment model is confused.","\"not\" hata dena aur phir sochna ki sentiment model confuse kyun hai."]],
tasks:[
{mc:["How many tokens does this give?","Isse kitne tokens milenge?"],code:"\"I love NLP!\".split()",o:["3","4","2","10"],a:0,why:["split only cuts at spaces, so NLP! stays one piece.","split sirf spaces par kaat-ta hai, isliye NLP! ek hi tukda rehta hai."]},
{fill:["Keep only the words that are not stop words.","Sirf woh words rakho jo stop words nahi hain."],code:"clean = [w for w in words if w ___ ___ stop]",a:[["not"],["in"]],why:["not in checks that the word is missing from the set.","not in check karta hai ki word set mein nahi hai."],hint:["Two small English words.","Do chhote English words."]},
{mc:["For a review mood checker, which stop word should you keep?","Review ke mood checker ke liye kaunsa stop word rakhna chahiye?"],o:["not","the","is","of"],a:0,why:["It flips the meaning of the next word.","Yeh agle word ka matlab ulta kar deta hai."]},
{mc:["Why do modern models use subword tokens?","Naye models subword tokens kyun use karte hain?"],o:[["They can build words they never saw","Jo word kabhi nahi dekha use bhi bana sakte hain"],["They look nicer","Sundar dikhte hain"],["They remove punctuation","Punctuation hatate hain"],["They translate text","Text translate karte hain"]],a:0,why:["Any new word can be made from known pieces.","Koi bhi naya word jaane-pehchane tukdon se ban sakta hai."]}],
iq:[
[["What is tokenization and why is split() not enough?","Tokenization kya hai aur split() kaafi kyun nahi?"],["Cutting text into units. split() leaves punctuation stuck to words and fails on cases like \"Dr.\" and \"isn't\". Mention subword tokenization for modern models.","Text ko units mein kaatna. split() punctuation ko word se chipka chhod deta hai aur \"Dr.\" ya \"isn't\" par fail hota hai. Naye models ke liye subword tokenization ka naam lo."]],
[["When should you not remove stop words?","Stop words kab nahi hatane chahiye?"],["Sentiment (not, no), translation, question answering, and any deep model that reads whole sentences.","Sentiment (not, no), translation, question answering, aur har deep model jo poora sentence padhta hai."]]],
recap:[["Tokens are the bites your model eats.","Tokens woh tukde hain jo model khaata hai."],["Use a real tokenizer once punctuation matters.","Punctuation zaroori ho to asli tokenizer use karo."],["Stop word lists are a starting point. Edit them.","Stop word list bas shuruaat hai. Ise apne hisaab se badlo."]]});

L.push({id:"base-forms",s:1,v:[V.pre],
t:["Stemming and lemmatization","Stemming aur lemmatization"],
goal:["Bring walk, walks and walking back to one word, two different ways.","walk, walks aur walking ko ek word mein lao, do alag tareekon se."],
b:[
{h:["The idea","Idea"],p:[
["Search for \"running shoes\" and you also want pages that say \"run\" and \"runs\". To a computer those are three words. We bring them to one base form. There are two ways: a fast rough one and a slow careful one.","\"running shoes\" search karo to aapko \"run\" aur \"runs\" wale pages bhi chahiye. Computer ke liye yeh teen words hain. Hum inhe ek base form mein laate hain. Do tareeke hain: ek fast aur kaccha, ek slow aur dhyaan wala."],
{like:[["finding someone's family","kisi ki family dhoondhna"],["~Stemming~ chops off the surname ending and hopes it matches. Quick, sometimes silly. ~Lemmatization~ looks the person up in the family register. Slower, but you get the real name.","~Stemming~ surname ka end kaat kar ummeed karta hai ki match ho jaaye. Fast, kabhi kabhi ajeeb. ~Lemmatization~ family register mein dekhta hai. Slow, par asli naam milta hai."]]}]},
{h:["Side by side","Aamne saamne"],p:[
["These are real outputs from NLTK.","Yeh NLTK ke asli outputs hain."],
{table:[[["Word","Word"],["Stemming","Stemming"],["Lemmatization (as a verb)","Lemmatization (verb maan kar)"]],
["walk, walks, walking, walked","walk","walk"],
["studies","studi","study"],
["movie","movi","movie"],
["probably","probabl","probably"],
["ran","ran","run"],
["university, universe","univers, univers","university, universe"]]},
["Two lessons hide in this table. Stems are often not real words (<b>studi</b>), which is fine for a search index but bad to show a user. And stemming can glue unrelated words: university and universe became the same.","Is table mein do baatein chhupi hain. Stem aksar asli word nahi hota (<b>studi</b>), search index ke liye chalega, user ko dikhane ke liye nahi. Aur stemming alag words ko jod deta hai: university aur universe ek ho gaye."]]},
{h:["The code, line by line","Code, line by line"],p:[
{code:["base_forms.py","base_forms.py"],rows:[
["from nltk.stem import PorterStemmer, WordNetLemmatizer","First time only: <b>nltk.download(\"wordnet\")</b>","Sirf pehli baar: <b>nltk.download(\"wordnet\")</b>"],
["",""],
["stem = PorterStemmer().stem","Porter is the classic set of chopping rules for English.","Porter English ke liye kaatne ke classic rules hain."],
["lemma = WordNetLemmatizer().lemmatize","Looks words up in the WordNet dictionary.","Words ko WordNet dictionary mein dhoondhta hai."],
["",""],
["print([stem(w) for w in [\"walking\", \"studies\", \"ran\"]])",""],
["print(lemma(\"running\"))","Surprise: nothing changed. It assumes every word is a noun.","Surprise: kuch nahi badla. Yeh har word ko noun maan leta hai."],
["print(lemma(\"running\", \"v\"))","Tell it \"verb\" and it works.","\"verb\" bata do to kaam karta hai."],
["print(lemma(\"better\", \"a\"))","As an adjective, better goes back to good.","Adjective maan kar better wapas good ban jaata hai."]],
out:"['walk', 'studi', 'ran']\nrunning\nrun\ngood"},
{note:["This trips up almost everyone: the lemmatizer needs the part of speech. <b>v</b> verb, <b>a</b> adjective, <b>n</b> noun. Lesson 16 shows how to get it automatically.","Yahan lagbhag sab phaste hain: lemmatizer ko part of speech chahiye. <b>v</b> verb, <b>a</b> adjective, <b>n</b> noun. Ise automatic kaise nikaalein, yeh lesson 16 mein hai."]}]},
{h:["Which one should you use?","Kaunsa use karein?"],p:[
{table:[[["","" ],["Stemming","Stemming"],["Lemmatization","Lemmatization"]],
[["Speed","Speed"],["Very fast","Bahut fast"],["Slower","Slow"]],
[["Result is a real word?","Result asli word hai?"],["Not always","Hamesha nahi"],["Yes","Haan"]],
[["Good for","Kis ke liye"],["Search, huge data","Search, bahut bada data"],["Chatbots, reports, anything people read","Chatbots, reports, jo log padhenge"]]]},
["With modern deep models you usually need neither.","Naye deep models ke saath aksar dono ki zaroorat nahi."]]},
{h:["Everything in one function","Sab kuch ek function mein"],p:[
["Here is the whole stage as one function. You will use something like it in every classic NLP project.","Yeh raha poora stage ek function mein. Har classic NLP project mein aisa hi kuch use karoge."],
{snip:["preprocess.py","preprocess.py"],src:`import re
from nltk.corpus import stopwords
from nltk.stem import WordNetLemmatizer
from nltk.tokenize import word_tokenize

STOP = set(stopwords.words("english")) - {"not", "no", "nor"}
lemma = WordNetLemmatizer().lemmatize

def preprocess(text):
    text = text.lower()
    text = re.sub(r"<[^>]+>", " ", text)
    text = re.sub(r"https?://\\S+|www\\.\\S+", " ", text)
    words = word_tokenize(text)
    words = [w for w in words if w.isalpha() and w not in STOP]
    return " ".join(lemma(w, "v") for w in words)

print(preprocess("<b>The actors were NOT acting well</b>, see https://x.com/1"))`,out:"actors not act well see"},
["\"actors\" kept its s because we asked for verbs only. That is fine for most counting models. Tag the words first (lesson 16) if you need better.","\"actors\" ka s bach gaya kyunki humne sirf verb maange. Ginti wale models ke liye yeh theek hai. Behtar chahiye to pehle words ko tag karo (lesson 16)."]]}],
mis:[["Calling the lemmatizer without a part of speech and thinking it is broken.","Part of speech diye bina lemmatizer call karna aur sochna ki woh kharab hai."],["Doing both stemming and lemmatization. Pick one.","Stemming aur lemmatization dono karna. Ek chuno."],["Showing stems to users. \"studi\" looks like a bug.","Users ko stem dikhana. \"studi\" bug jaisa lagta hai."]],
tasks:[
{mc:["Which output comes from a stemmer?","Kaunsa output stemmer ka hai?"],o:["studies → studi","studies → study","better → good","ran → run"],a:0,why:["It chopped the end and left something that is not a word.","Usne end kaat diya aur jo bacha woh asli word nahi hai."]},
{fill:["Lemmatize this word as a verb.","Is word ko verb maan kar lemmatize karo."],code:"lemmatizer.lemmatize(\"eating\", \"___\")",a:[["v"]],why:["v is for verb, and the answer is eat.","v matlab verb, aur jawab eat."],hint:["One letter.","Ek letter."]},
{mc:["A search engine must handle 10 crore pages quickly. Which one?","Search engine ko 10 crore pages jaldi handle karne hain. Kaunsa?"],o:[["Stemming","Stemming"],["Lemmatization","Lemmatization"],["Both together","Dono ek saath"],["Neither can work","Koi kaam nahi karega"]],a:0,why:["Speed matters and nobody sees the stems.","Speed zaroori hai aur stems koi dekhta nahi."]},
{mc:["Why did university and universe get the same stem?","university aur universe ka stem same kyun aaya?"],o:[["The rules only chop endings","Rules sirf end kaat-te hain"],["They mean the same","Dono ka matlab same hai"],["A bug in Python","Python ka bug"],["Both are verbs","Dono verb hain"]],a:0,why:["A stemmer has no dictionary, so it cannot see they differ.","Stemmer ke paas dictionary nahi hoti, use fark dikhta nahi."]}],
iq:[
[["Stemming vs lemmatization?","Stemming aur lemmatization mein fark?"],["Both reduce a word to a base form. Stemming cuts endings by rule: fast, may give non-words. Lemmatization uses a dictionary and the part of speech: slower, gives real words. Example: studies becomes studi or study.","Dono word ko base form mein laate hain. Stemming rule se end kaat-ta hai: fast, kabhi non-word deta hai. Lemmatization dictionary aur part of speech use karta hai: slow, asli word deta hai. Example: studies se studi ya study."]],
[["Your lemmatizer returns \"running\" unchanged. Why?","Lemmatizer \"running\" ko waise hi lauta raha hai. Kyun?"],["NLTK treats words as nouns by default. Pass pos=\"v\" or tag the words first.","NLTK default mein words ko noun maanta hai. pos=\"v\" do ya pehle words ko tag karo."]]],
recap:[["Stemming chops, lemmatization looks up.","Stemming kaat-ta hai, lemmatization dhoondhta hai."],["The lemmatizer needs to know noun, verb or adjective.","Lemmatizer ko batana padta hai: noun, verb ya adjective."],["Keep one preprocess function and use it for training and live text alike.","Ek hi preprocess function rakho, training aur live text dono ke liye."]]});

/* Stage 3: words to numbers */
L.push({id:"bag-of-words",s:2,v:[V.rep],
t:["One-hot and bag of words","One-hot aur bag of words"],
goal:["Turn a sentence into a row of numbers by counting.","Ginti karke sentence ko numbers ki row banao."],
b:[
{h:["The idea","Idea"],p:[
["A model does maths, and you cannot multiply the word \"cricket\" by 3. So every text must become a ~vector~, a plain list of numbers. The oldest trick still works well: <b>count the words</b>.","Model maths karta hai, aur aap \"cricket\" word ko 3 se multiply nahi kar sakte. Isliye har text ko ~vector~ banna padta hai, yaani numbers ki seedhi list. Sabse purana trick aaj bhi achha chalta hai: <b>words gin lo</b>."],
{like:[["a thali order sheet","thali ka order sheet"],["The kitchen has a fixed list: roti, dal, rice, sabzi. Each table's order is just numbers in that list: 3, 1, 1, 0. Nobody writes down who asked first. A ~bag of words~ is the same: a fixed list of words, and a count under each.","Kitchen ke paas fixed list hai: roti, dal, rice, sabzi. Har table ka order bas us list mein numbers hai: 3, 1, 1, 0. Kisne pehle maanga, koi nahi likhta. ~Bag of words~ bhi yahi hai: words ki fixed list, aur har ek ke neeche ginti."]]},
["Four names you will hear all the time:","Chaar naam jo baar baar sunoge:"],
["<ul><li>~Corpus~: all your text together.</li><li>~Document~: one item in it, such as one review or one tweet.</li><li>~Vocabulary~: the list of different words in the corpus.</li><li><b>Word</b> or token: one piece.</li></ul>","<ul><li>~Corpus~: aapka saara text milakar.</li><li>~Document~: usme se ek item, jaise ek review ya ek tweet.</li><li>~Vocabulary~: corpus ke alag-alag words ki list.</li><li><b>Word</b> ya token: ek tukda.</li></ul>"]]},
{h:["First try: one-hot encoding","Pehli koshish: one-hot encoding"],p:[
["Take four tiny documents. We will use them for three lessons.","Chaar chhote documents lo. Teen lessons tak yahi chalenge."],
["<ul><li>D1: people watch campusx</li><li>D2: campusx watch campusx</li><li>D3: people write comment</li><li>D4: campusx write comment</li></ul>","<ul><li>D1: people watch campusx</li><li>D2: campusx watch campusx</li><li>D3: people write comment</li><li>D4: campusx write comment</li></ul>"],
["The vocabulary has 5 words. In ~one-hot encoding~ each word becomes a row of five numbers: a single 1 at its own place, 0 everywhere else.","Vocabulary mein 5 words hain. ~One-hot encoding~ mein har word paanch numbers ki row ban jaata hai: apni jagah par ek 1, baaki sab 0."],
{fig:(b,F)=>F.matrix(["people","watch","campusx","write","comment"],[["people",[1,0,0,0,0]],["watch",[0,1,0,0,0]],["campusx",[0,0,1,0,0]],["write",[0,0,0,1,0]],["comment",[0,0,0,0,1]]],(i,j)=>i===j)},
["Simple, but it has big problems. D1 becomes 3 rows, and a 10-word sentence becomes 10 rows, so sizes never match. With 50,000 words every row has 49,999 zeros. And \"good\" is exactly as far from \"great\" as it is from \"table\".","Simple hai, par dikkatein badi hain. D1 ki 3 rows banti hain, 10 words ke sentence ki 10, to size kabhi match nahi hota. 50,000 words hon to har row mein 49,999 zeros. Aur \"good\" ki doori \"great\" se utni hi hai jitni \"table\" se."]]},
{h:["Better: bag of words","Behtar: bag of words"],p:[
["Give each <b>document</b> one row, and count how often each word appears in it.","Har <b>document</b> ko ek row do, aur gino ki har word usme kitni baar aaya."],
{demo:D.bow},
["Edit a document and watch the table. Every document now has the same length, whatever its size. That is what a model needs.","Koi document badlo aur table dekho. Ab har document ki length same hai, chahe woh kitna bhi bada ho. Model ko yahi chahiye."]]},
{h:["The code, line by line","Code, line by line"],p:[
{code:["bow.py","bow.py"],rows:[
["from sklearn.feature_extraction.text import CountVectorizer","Install once: <b>pip install scikit-learn</b>","Ek baar install karo: <b>pip install scikit-learn</b>"],
["",""],
["docs = [\"people watch campusx\", \"campusx watch campusx\",",""],
["        \"people write comment\", \"campusx write comment\"]",""],
["",""],
["cv = CountVectorizer()","The counting machine. It also lowercases for you.","Ginne wali machine. Lowercase bhi khud kar deti hai."],
["X = cv.fit_transform(docs)","<b>fit</b> builds the vocabulary, <b>transform</b> counts.","<b>fit</b> vocabulary banata hai, <b>transform</b> ginti karta hai."],
["",""],
["print(cv.get_feature_names_out())","The columns, in alphabetical order.","Columns, alphabetical order mein."],
["print(X.toarray())","One row for each document. D2 has a 2 under campusx.","Har document ki ek row. D2 mein campusx ke neeche 2 hai."],
["print(cv.transform([\"campusx rocks\"]).toarray())","A new sentence. \"rocks\" was never seen, so it is silently dropped.","Naya sentence. \"rocks\" kabhi dekha nahi, to chup-chaap chhod diya."]],
out:"['campusx' 'comment' 'people' 'watch' 'write']\n[[1 0 1 1 0]\n [2 0 0 1 0]\n [0 1 1 0 1]\n [1 1 0 0 1]]\n[[1 0 0 0 0]]"},
{note:["Use <b>fit_transform</b> on training text and only <b>transform</b> on test or live text. Fit again and the columns change, so the model reads the wrong words.","Training text par <b>fit_transform</b>, aur test ya live text par sirf <b>transform</b>. Dobara fit karoge to columns badal jaayenge aur model galat words padhega."]}]},
{h:["Good and bad sides","Achha aur bura"],p:[
{table:[[["Good","Achha"],["Bad","Bura"]],
[["Easy to understand and explain","Samajhna aur samjhana aasaan"],["Forgets word order","Word order bhool jaata hai"]],
[["Same length for every document","Har document ki length same"],["Mostly zeros. This is called ~sparse~","Zyaadatar zeros. Ise ~sparse~ kehte hain"]],
[["Good first try for spam and topics","Spam aur topics ke liye achhi shuruaat"],["New words are ignored","Naye words ignore ho jaate hain"]],
[["Fast","Fast"],["Good and great look unrelated","good aur great alag lagte hain"]]]},
["A handy setting: <b>CountVectorizer(max_features=3000)</b> keeps only the 3,000 most common words. Smaller, faster, and often just as accurate.","Kaam ki setting: <b>CountVectorizer(max_features=3000)</b> sirf 3,000 sabse common words rakhta hai. Chhota, fast, aur aksar utna hi accurate."]]}],
mis:[["Calling fit_transform on the test set.","Test set par fit_transform call karna."],["Printing X and expecting a table. It is stored in a compact sparse form. Use X.toarray() on small data only.","X print karke table ki ummeed karna. Woh compact sparse form mein hota hai. X.toarray() sirf chhote data par use karo."]],
tasks:[
{mc:["Vocabulary: [cat, dog, runs]. What is the bag of words for \"dog runs dog\"?","Vocabulary: [cat, dog, runs]. \"dog runs dog\" ka bag of words kya hai?"],o:["[0, 2, 1]","[1, 1, 1]","[0, 1, 1]","[2, 0, 1]"],a:0,why:["No cat, dog twice, runs once.","cat nahi, dog do baar, runs ek baar."]},
{fill:["Use the vectorizer the right way on new text.","Naye text par vectorizer sahi tareeke se use karo."],code:"X_train = cv.___(train_docs)\nX_test = cv.___(test_docs)",a:[["fit_transform"],["transform"]],why:["Learn the words once, from training text only.","Words ek hi baar seekho, sirf training text se."],hint:["The first learns and counts. The second only counts.","Pehla seekhta aur ginta hai. Doosra sirf ginta hai."]},
{mc:["Your corpus has 10,000 different words. How long is the vector for a 5-word tweet?","Corpus mein 10,000 alag words hain. 5 words ke tweet ka vector kitna lamba hoga?"],o:["10,000","5","50,000","1"],a:0,why:["The length is the size of the vocabulary, not of the tweet.","Length vocabulary ki hoti hai, tweet ki nahi."]},
{mc:["What does bag of words lose?","Bag of words kya kho deta hai?"],o:[["The order of words","Words ka order"],["The count of words","Words ki ginti"],["Which words appear","Kaunse words aaye"],["The number of documents","Documents ki sankhya"]],a:0,why:["It is a bag. Shake it and nothing changes.","Yeh bag hai. Hilao to kuch nahi badalta."]}],
iq:[
[["What is the problem with one-hot encoding of words?","Words ki one-hot encoding mein kya dikkat hai?"],["Huge sparse vectors, a different size for each sentence, no idea of similarity, and unknown words cannot be shown.","Bahut bade sparse vectors, har sentence ka alag size, similarity ka koi idea nahi, aur unknown words dikhaye nahi ja sakte."]],
[["What is OOV and how does bag of words handle it?","OOV kya hai aur bag of words use kaise handle karta hai?"],["Out of vocabulary: a word not seen in training. Bag of words simply ignores it. Subword tokens or FastText handle it better.","Out of vocabulary: aisa word jo training mein nahi tha. Bag of words use ignore kar deta hai. Subword tokens ya FastText behtar handle karte hain."]]],
recap:[["Text becomes a row of counts, one column for each vocabulary word.","Text ginti ki row ban jaata hai, har vocabulary word ka ek column."],["fit on training text, transform everywhere else.","fit training text par, baaki har jagah transform."],["Order is lost. The next lesson brings some of it back.","Order kho jaata hai. Agla lesson thoda wapas laata hai."]]});

L.push({id:"ngrams",s:2,v:[V.rep],
t:["N-grams: keep some order","N-grams: thoda order bachao"],
goal:["Count pairs of words so that \"not good\" stays together.","Words ke jode gino taaki \"not good\" saath rahe."],
b:[
{h:["The idea","Idea"],p:[
["Bag of words sees \"not\" and \"good\" as two separate things. An ~n-gram~ is a run of <b>n</b> words side by side. Count the runs too, and a little of the order comes back.","Bag of words ko \"not\" aur \"good\" do alag cheezein dikhti hain. ~N-gram~ matlab <b>n</b> words jo saath-saath hain. In jodon ko bhi gino to thoda order wapas aa jaata hai."],
["n = 1 is a <b>unigram</b>, n = 2 a <b>bigram</b>, n = 3 a <b>trigram</b>.","n = 1 ko <b>unigram</b>, n = 2 ko <b>bigram</b>, n = 3 ko <b>trigram</b> kehte hain."],
{like:[["reading through a small window","chhoti khidki se padhna"],["Slide a window over the line that shows two words at a time. You write down each view. You never see the whole sentence, but you do see who stands next to whom.","Line par ek khidki sarkao jo do words dikhati hai. Har view likh lo. Poora sentence kabhi nahi dikhta, par kaun kiske bagal mein hai yeh dikhta hai."]]},
{demo:D.ngram}]},
{h:["Why it helps","Isse fayda kyun hai"],p:[
["Two reviews with opposite meanings: \"this movie is good\" and \"this movie is not good\".","Do reviews, matlab ulta: \"this movie is good\" aur \"this movie is not good\"."],
{fig:(b,F)=>F.bars([[b(["single words","ek-ek word"]),.89,1],[b(["words + pairs","words + jode"]),.76,2]],{title:b(["How similar do the two reviews look? (1 = identical)","Dono reviews kitne same dikhte hain? (1 = bilkul same)"]),max:1,fmt:v=>v.toFixed(2),lw:110}),cap:["With pairs, new columns appear: \"is good\" for one, \"is not\" and \"not good\" for the other. Now the model has something to hold on to.","Jodon ke saath naye columns aate hain: ek mein \"is good\", doosre mein \"is not\" aur \"not good\". Ab model ke paas pakadne ko kuch hai."]}]},
{h:["The code, line by line","Code, line by line"],p:[
{code:["ngrams.py","ngrams.py"],rows:[
["def ngrams(text, n):","First by hand, so there is no mystery.","Pehle haath se, taaki kuch chhupa na rahe."],
["    words = text.lower().split()",""],
["    return [\" \".join(words[i:i+n]) for i in range(len(words)-n+1)]","Start at each word and take n words. Stop when fewer than n are left.","Har word se shuru karo aur n words lo. n se kam bachein to ruk jao."],
["",""],
["print(ngrams(\"I do not like this movie\", 2))",""],
["",""],
["from sklearn.feature_extraction.text import CountVectorizer",""],
["cv = CountVectorizer(ngram_range=(1, 2))","From 1 to 2: single words and pairs together. This is the usual choice.","1 se 2 tak: ek-ek word aur jode dono. Yahi aam choice hai."],
["cv.fit([\"this movie is good\", \"this movie is not good\"])",""],
["print(cv.get_feature_names_out())","\"not good\" is now a column of its own.","\"not good\" ab apna alag column hai."]],
out:"['i do', 'do not', 'not like', 'like this', 'this movie']\n['good' 'is' 'is good' 'is not' 'movie' 'movie is' 'not' 'not good' 'this'\n 'this movie']"},
["Our four CampusX documents give six bigrams: people watch, watch campusx, campusx watch, people write, write comment, campusx write.","Hamare chaar CampusX documents se chhe bigrams bante hain: people watch, watch campusx, campusx watch, people write, write comment, campusx write."]]},
{h:["The price you pay","Iski keemat"],p:[
["More n means many more columns, and most of them appear only once. In 1,600 movie reviews there are 36,352 different single words. Pairs run into lakhs unless you drop the rare ones.","n badhao to columns bahut badh jaate hain, aur zyaadatar ek hi baar aate hain. 1,600 movie reviews mein 36,352 alag words hain. Rare jode na hatao to ginti lakhon mein jaati hai."],
["<ul><li><b>min_df=3</b>: keep only what appears in at least 3 documents.</li><li><b>max_features=5000</b>: keep only the 5,000 most common.</li><li>Going past n = 3 rarely pays.</li></ul>","<ul><li><b>min_df=3</b>: sirf woh rakho jo kam se kam 3 documents mein aaye.</li><li><b>max_features=5000</b>: sirf 5,000 sabse common rakho.</li><li>n = 3 se aage jaane ka fayda kam hi hota hai.</li></ul>"],
["N-grams of <b>letters</b> are useful too. \"th\", \"he\" and \"ing\" are common in English but not in Finnish, so letter pairs can tell you the language. They also survive typos: \"goood\" still shares go, oo and od with \"good\".","<b>Letters</b> ke n-grams bhi kaam aate hain. \"th\", \"he\" aur \"ing\" English mein common hain, Finnish mein nahi, to letter pairs se language pata chal jaati hai. Typo bhi jhel lete hain: \"goood\" aur \"good\" mein go, oo aur od phir bhi common hain."],
["The same idea ran old phone keyboards: after \"good\", which word came next most often? \"morning\". That is a <b>language model</b> in its simplest form.","Purane phone keyboards isi idea par chalte the: \"good\" ke baad sabse zyaada kaunsa word aaya? \"morning\". Yeh <b>language model</b> ka sabse simple roop hai."]]}],
mis:[["Removing stop words first and then making bigrams. \"not good\" is gone before you count it.","Pehle stop words hatana aur phir bigrams banana. \"not good\" ginne se pehle hi gayab."],["Using ngram_range=(2, 2) when you want both. That drops single words.","Dono chahiye par ngram_range=(2, 2) likhna. Isse single words nikal jaate hain."]],
tasks:[
{mc:["How many bigrams does a 6-word sentence have?","6 words ke sentence mein kitne bigrams hote hain?"],o:["5","6","12","3"],a:0,why:["words - n + 1 = 6 - 2 + 1 = 5.","words - n + 1 = 6 - 2 + 1 = 5."]},
{fill:["Count single words and pairs together.","Single words aur jode dono gino."],code:"cv = CountVectorizer(ngram_range=(___, ___))",a:[["1"],["2"]],why:["From 1-word pieces up to 2-word pieces.","1 word ke tukdon se 2 word tak."],hint:["Smallest n, then largest n.","Sabse chhota n, phir sabse bada n."]},
{mc:["Which one is a trigram from \"people watch campusx daily\"?","\"people watch campusx daily\" ka trigram kaunsa hai?"],o:["watch campusx daily","people campusx daily","people watch","daily"],a:0,why:["Three words that stand side by side.","Teen words jo saath-saath hain."]}],
iq:[
[["Why use n-grams, and what do they cost?","N-grams kyun use karte hain aur keemat kya hai?"],["They keep local order, so phrases like \"not good\" or \"New York\" survive. The cost is a much bigger, sparser vocabulary, which you control with min_df and max_features.","Aas-paas ka order bachta hai, jaise \"not good\" ya \"New York\". Keemat: bahut badi aur sparse vocabulary, jise min_df aur max_features se control karte hain."]],
[["What can n-grams still not do?","N-grams kya nahi kar sakte?"],["They miss links between far-apart words and do not know that \"very good\" and \"really good\" mean the same.","Door-door ke words ka rishta nahi pakadte, aur yeh nahi jaante ki \"very good\" aur \"really good\" ek hi baat hai."]]],
recap:[["An n-gram is n neighbours taken together.","N-gram matlab n padosi words ek saath."],["(1, 2) is a good default.","(1, 2) achha default hai."],["Cut rare pieces with min_df.","Rare tukde min_df se kaato."]]});

L.push({id:"tfidf",s:2,v:[V.rep],
t:["TF-IDF: which words matter","TF-IDF: kaunse words zaroori hain"],
goal:["Give rare, telling words a high score and common words a low one.","Rare aur kaam ke words ko zyaada score do, common words ko kam."],
b:[
{h:["The idea","Idea"],p:[
["In a pile of film reviews, the word \"movie\" is everywhere. It tells you nothing. \"Cinematography\" appears in a few, and there it tells you a lot. Plain counting treats both the same. ~TF-IDF~ fixes that.","Film reviews ke dher mein \"movie\" har jagah hai. Usse kuch pata nahi chalta. \"Cinematography\" kuch hi mein hai, aur wahan bahut kuch batata hai. Seedhi ginti dono ko barabar maanti hai. ~TF-IDF~ ise theek karta hai."],
{like:[["describing a missing person","khoye hue insaan ka hulia"],["\"Two eyes, one nose\" fits everyone. \"Green jacket, limps on the left leg\" finds the person. TF-IDF looks for the green jacket of each document: often seen here, rarely seen elsewhere.","\"Do aankhein, ek naak\" sab par fit hota hai. \"Hari jacket, baaye pair se langdata hai\" se insaan mil jaata hai. TF-IDF har document ki hari jacket dhoondhta hai: yahan baar baar, baaki jagah kam."]]}]},
{h:["Two numbers, multiplied","Do numbers, multiply"],p:[
{math:["<b>TF</b> = times the word appears in this document ÷ total words in this document<br><b>IDF</b> = log( number of documents ÷ documents that contain the word )<br><b>Score</b> = TF × IDF","<b>TF</b> = is document mein word kitni baar ÷ is document ke total words<br><b>IDF</b> = log( kul documents ÷ jin documents mein word hai )<br><b>Score</b> = TF × IDF"]},
["<b>TF</b> (term frequency) asks: how much does this document talk about it? <b>IDF</b> (inverse document frequency) asks: how special is the word overall? A word found in every document gets log(1) = 0. It is worth nothing.","<b>TF</b> (term frequency) poochta hai: yeh document iske baare mein kitna bolta hai? <b>IDF</b> (inverse document frequency) poochta hai: yeh word kitna khaas hai? Jo word har document mein hai use log(1) = 0 milta hai. Uski koi keemat nahi."],
["Same four documents. Pick one and follow the numbers.","Wahi chaar documents. Ek chuno aur numbers dekho."],
{demo:D.tfidf},
["In D2, campusx appears twice, yet it scores <b>lower</b> than watch. Three of the four documents contain it, so it is less special.","D2 mein campusx do baar hai, phir bhi uska score watch se <b>kam</b> hai. Chaar mein se teen documents mein hai, isliye kam khaas hai."]]},
{h:["Why the log?","Log kyun?"],p:[
["Without it, a rare word would drown everything else. Take 1,000 documents. A word in just one of them would weigh 1,000 against 1 for a common word. The log squeezes that to about 6.9 against 0.","Iske bina rare word sab par bhaari pad jaata. 1,000 documents lo. Jo word sirf ek mein hai uska weight 1,000 hota, common word ka 1. Log ise lagbhag 6.9 aur 0 kar deta hai."],
{fig:(b,F)=>F.plot({h:300,x:[0,1000],y:[0,7],xt:[0,250,500,750,1000],yt:[0,2,4,6],xl:b(["Documents that contain the word (out of 1,000)","Kitne documents mein word hai (1,000 mein se)"]),yl:"IDF",alt:"IDF falls quickly as a word appears in more documents",lines:[{s:1,d:[1,2,4,7,12,20,35,50,80,120,180,260,360,480,620,780,1000].map(x=>[x,Math.log(1000/x)])}],pts:[{x:50,y:Math.log(20),s:1,l:b(["cinematography: in 50, IDF 3.0","cinematography: 50 mein, IDF 3.0"])},{x:950,y:Math.log(1000/950),s:1,l:b(["the: in 950, IDF 0.05","the: 950 mein, IDF 0.05"]),a:"end",dx:6,dy:-14}]}),cap:["Rare words sit high on the left. Common words fall to almost zero.","Rare words left mein upar. Common words lagbhag zero par."]},
{note:["Books differ on the log. With log base 10, \"cinematography\" gives 1.3. With the natural log it gives 3.0. Every score changes by the same factor, so the ranking stays the same.","Alag books mein log alag hota hai. Log base 10 se \"cinematography\" 1.3 deta hai, natural log se 3.0. Saare scores ek hi factor se badalte hain, isliye ranking same rehti hai."]}]},
{h:["Build a tiny search engine","Chhota search engine banao"],p:[
["TF-IDF ran search engines for decades. Here is one in a dozen lines, for a shop's help page.","TF-IDF ne dashakon tak search engines chalaye. Yeh raha ek, darjan bhar lines mein, dukaan ke help page ke liye."],
{code:["search.py","search.py"],rows:[
["from sklearn.feature_extraction.text import TfidfVectorizer",""],
["from sklearn.metrics.pairwise import cosine_similarity","Measures how alike two rows are. More in the next lesson.","Do rows kitni milti hain yeh naapta hai. Agle lesson mein aur."],
["",""],
["pages = [\"refund not received for my order\", \"how to track my order\",",""],
["         \"change the delivery address\", \"refund money to my bank account\"]",""],
["",""],
["tv = TfidfVectorizer()","Used just like CountVectorizer.","Bilkul CountVectorizer jaise use hota hai."],
["X = tv.fit_transform(pages)","Learn the words and score every page.","Words seekho aur har page ko score do."],
["",""],
["q = tv.transform([\"where is my refund\"])","The question goes through the same machine.","Sawaal bhi usi machine se guzarta hai."],
["scores = cosine_similarity(q, X)[0]","One score for each page.","Har page ka ek score."],
["for i in scores.argsort()[::-1]:","Best first.","Sabse achha pehle."],
["    print(round(scores[i], 2), pages[i])",""]],
out:"0.47 refund money to my bank account\n0.47 refund not received for my order\n0.21 how to track my order\n0.0 change the delivery address"},
["Both refund pages came first, and the address page got zero. But try \"money back\" for \"refund\" and it fails: it matches letters, not meaning. The next lesson fixes that.","Dono refund pages upar aaye, aur address wale ko zero mila. Par \"refund\" ki jagah \"money back\" likho to fail: yeh spelling match karta hai, matlab nahi. Agla lesson ise theek karta hai."],
["If your hand-made numbers do not match scikit-learn, relax. It uses ln((1 + documents) ÷ (1 + documents with the word)) + 1, then scales every row to length 1. Same idea, safer maths.","Aapke haath ke numbers scikit-learn se match na karein to ghabrao mat. Woh ln((1 + documents) ÷ (1 + word wale documents)) + 1 use karta hai, phir har row ko length 1 par laata hai. Idea same, maths zyaada safe."]]}],
mis:[["Thinking a high TF-IDF means a word is common. It means common here and rare elsewhere.","Yeh sochna ki high TF-IDF matlab word common hai. Matlab hai: yahan common, baaki jagah rare."],["Computing IDF on training and test text together. Fit on training text only.","Training aur test text par saath mein IDF nikaalna. Fit sirf training text par karo."]],
tasks:[
{mc:["A word appears in every document. What is its plain IDF?","Ek word har document mein hai. Uska seedha IDF kya hai?"],o:["0","1","100",["As high as possible","Sabse zyaada"]],a:0,why:["log(N ÷ N) = log(1) = 0.","log(N ÷ N) = log(1) = 0."]},
{mc:["A 10-word document has \"virus\" 2 times. What is its TF?","10 words ke document mein \"virus\" 2 baar hai. TF kya hai?"],o:["0.2","2","20","0.5"],a:0,why:["2 ÷ 10 = 0.2.","2 ÷ 10 = 0.2."]},
{fill:["Score a new question with the vectorizer you already fitted.","Fit kiye hue vectorizer se naye sawaal ko score do."],code:"tv = TfidfVectorizer()\nX = tv.fit_transform(pages)\nq = tv.___([question])",a:[["transform"]],why:["Same columns, same IDF values.","Wahi columns, wahi IDF values."],hint:["Not fit_transform.","fit_transform nahi."]},
{mc:["In 1,000 cricket articles, which word likely gets the highest IDF?","1,000 cricket articles mein sabse zyaada IDF kis word ka hoga?"],o:["Duckworth","cricket","the","match"],a:0,why:["It appears only in the few articles about rain rules.","Yeh sirf baarish ke rules wale kuch articles mein aata hai."]}],
iq:[
[["Explain TF-IDF in one minute.","TF-IDF ek minute mein samjhao."],["TF: how often a word appears in this document. IDF: the log of total documents over documents with the word. Multiply them. High score means frequent here and rare elsewhere. Used in search and as features for classifiers.","TF: word is document mein kitni baar. IDF: kul documents ÷ word wale documents ka log. Dono multiply. High score matlab yahan zyaada, baaki jagah kam. Search mein aur classifier ke features mein use hota hai."]],
[["Why is there a log in IDF?","IDF mein log kyun hai?"],["So that very rare words do not swamp everything. It grows slowly.","Taaki bahut rare words sab par haavi na ho jaayein. Yeh dheere badhta hai."]]],
recap:[["Score = frequent here × rare elsewhere.","Score = yahan zyaada × baaki jagah kam."],["Great for search, and a strong first choice for classifiers.","Search ke liye badhiya, classifier ke liye mazboot pehli choice."],["Still blind to meaning and order.","Matlab aur order ab bhi nahi dikhta."]]});

L.push({id:"word-vectors",s:2,v:[V.w2v],
t:["Word vectors: numbers with meaning","Word vectors: matlab wale numbers"],
goal:["See how similar words can sit close together, and measure it.","Dekho milte-julte words paas kaise baithte hain, aur use naapo."],
b:[
{h:["The idea","Idea"],p:[
["So far good and great were as different as good and table. We want numbers where <b>similar words get similar numbers</b>. Such a list of numbers is a ~word embedding~.","Ab tak good aur great utne hi alag the jitne good aur table. Humein aise numbers chahiye jahan <b>milte-julte words ko milte-julte numbers</b> milein. Numbers ki aisi list ko ~word embedding~ kehte hain."],
{like:[["places on a map","map par jagah"],["Every city has two numbers, latitude and longitude. Nobody has to tell you Delhi is near Noida, the numbers show it. An embedding is a map for words: mango and banana live in one area, dog and cat in another. Only this map has 100 to 300 directions, not two.","Har sheher ke do numbers hain, latitude aur longitude. Delhi Noida ke paas hai, yeh batana nahi padta, numbers se dikhta hai. Embedding words ka map hai: mango aur banana ek ilaake mein, dog aur cat doosre mein. Bas is map mein do nahi, 100 se 300 directions hain."]]}]},
{h:["What could the numbers mean?","Numbers ka matlab kya ho sakta hai?"],p:[
["Suppose we score a few words by hand from 0 to 1.","Maan lo hum kuch words ko haath se 0 se 1 tak score dete hain."],
{fig:(b,F)=>F.matrix([b(["male","male"]),b(["royal","shaahi"]),b(["power","taaqat"])],[["king",["1.0","1.0","0.8"]],["queen",["0.0","1.0","0.6"]],["man",["1.0","0.1","0.7"]],["woman",["0.0","0.1","0.5"]]]),cap:["Made-up scores to show the idea. A real model finds its own directions, and they rarely have neat names.","Idea dikhane ke liye banaye hue scores. Asli model apni directions khud dhoondhta hai, aur unke saaf naam kam hi hote hain."]},
["Now do some strange maths: <b>king - man + woman</b>. Take away the maleness, keep the royalty.","Ab ajeeb sa maths karo: <b>king - man + woman</b>. Male hissa hatao, shaahi hissa rakho."],
{math:"[1.0, 1.0, 0.8] - [1.0, 0.1, 0.7] + [0.0, 0.1, 0.5] = <b>[0.0, 1.0, 0.6]</b>"},
["That is exactly <b>queen</b>. In a real model the answer is not exact, but queen is the nearest word.","Yeh bilkul <b>queen</b> hai. Asli model mein jawab exact nahi hota, par sabse paas wala word queen hi hota hai."],
{fig:(b,F)=>F.plot({h:330,x:[-.35,1.45],y:[-.1,1.25],xt:[0,1],yt:[0,1],xl:b(["male →","male →"]),yl:b(["royal →","shaahi →"]),alt:"king to queen is the same move as man to woman",arrows:[{a:[.95,.1],b:[.06,.1],s:2},{a:[.95,1],b:[.06,1],s:2}],pts:[{x:1,y:1,l:"king",s:1,dx:12},{x:0,y:1,l:"queen",s:1,dx:-12,a:"end"},{x:1,y:.1,l:"man",s:1,dx:12},{x:0,y:.1,l:"woman",s:1,dx:-12,a:"end"}]}),cap:["Both arrows are the same move. Man is to woman what king is to queen.","Dono arrows same kadam hain. Man ka woman se jo rishta, wahi king ka queen se."]}]},
{h:["How close are two words?","Do words kitne paas hain?"],p:[
["We compare the <b>direction</b> of two arrows with ~cosine similarity~. Same direction gives 1. At a right angle it is 0. Opposite gives -1.","Do arrows ki <b>direction</b> ko ~cosine similarity~ se compare karte hain. Same direction par 1. Right angle par 0. Ulti direction par -1."],
{demo:D.vec},
["Positions here are made up so they fit on a flat page.","Yahan ki positions banayi hui hain taaki page par dikh sakein."]]},
{h:["Use a ready-made set","Ready-made set use karo"],p:[
["You do not have to train these. Google released vectors for 30 lakh words and phrases, 300 numbers each, learned from about 100 billion words of news. That file is 1.5 GB, so start with this smaller set.","Inhe train karna zaroori nahi. Google ne 30 lakh words aur phrases ke vectors diye hain, har ek mein 300 numbers, lagbhag 100 billion news words se seekhe hue. Woh file 1.5 GB ki hai, to is chhote set se shuru karo."],
{code:["ready_vectors.py","ready_vectors.py"],rows:[
["import gensim.downloader as api","Install once: <b>pip install gensim</b>","Ek baar install karo: <b>pip install gensim</b>"],
["",""],
["wv = api.load(\"glove-wiki-gigaword-100\")","100 numbers for each word. The first run downloads about 130 MB.","Har word ke 100 numbers. Pehli baar lagbhag 130 MB download hota hai."],
["",""],
["print(wv.most_similar(\"cricket\"))","The nearest words on the map.","Map par sabse paas ke words."],
["print(wv.similarity(\"man\", \"woman\"))","Cosine similarity, between -1 and 1.","Cosine similarity, -1 aur 1 ke beech."],
["print(wv.most_similar(positive=[\"king\", \"woman\"], negative=[\"man\"]))","king + woman - man. The first answer is queen.","king + woman - man. Pehla jawab queen hai."]]},
{note:["Use positive and negative as above. If you do the maths yourself and search with the result, the top answer is often <b>king</b> itself, because the result stays very near king. This method leaves out your input words.","positive aur negative upar jaise use karo. Khud maths karke result se search karoge to top jawab aksar <b>king</b> hi aata hai, kyunki result king ke bahut paas rehta hai. Yeh method aapke input words ko chhod deta hai."]}]},
{h:["Where it breaks","Kahan toot-ta hai"],p:[
["<ul><li><b>One word, one place.</b> River bank and State Bank share a single vector. BERT fixes this by looking at the sentence.</li><li><b>Unknown words</b> have no vector. FastText builds one from letter pieces.</li><li><b>Opposites look alike.</b> Good and bad appear in the same kind of sentence, so they end up close.</li><li><b>Bias.</b> If old news calls every doctor \"he\", the vectors learn that too.</li></ul>","<ul><li><b>Ek word, ek jagah.</b> River bank aur State Bank ka vector ek hi hai. BERT sentence dekh kar ise theek karta hai.</li><li><b>Unknown words</b> ka vector nahi hota. FastText letters ke tukdon se bana leta hai.</li><li><b>Ulte words ek jaise lagte hain.</b> Good aur bad ek jaise sentences mein aate hain, isliye paas aa jaate hain.</li><li><b>Bias.</b> Purani news mein har doctor \"he\" ho to vectors bhi yahi seekhte hain.</li></ul>"]]}],
mis:[["Thinking each number has a clear meaning such as \"royal\". That was only our toy example.","Yeh sochna ki har number ka saaf matlab hai, jaise \"royal\". Woh sirf hamara toy example tha."],["Judging sentiment by closeness. Good and bad are neighbours.","Paas hone se sentiment tay karna. Good aur bad padosi hain."]],
tasks:[
{mc:["Which pair should have the highest cosine similarity?","Kis jode ki cosine similarity sabse zyaada honi chahiye?"],o:["coffee, tea","coffee, truck","tea, algebra","truck, algebra"],a:0,why:["They appear in the same kind of sentences.","Dono ek jaise sentences mein aate hain."]},
{mc:["Paris - France + Italy = ?","Paris - France + Italy = ?"],o:["Rome","Pizza","London","Europe"],a:0,why:["Take the \"capital of\" step and apply it to Italy.","\"Capital of\" wala kadam lo aur Italy par lagao."]},
{fill:["Ask for the answer to king - man + woman.","king - man + woman ka jawab maango."],code:"wv.most_similar(positive=[\"king\", \"woman\"], ___=[\"man\"])",a:[["negative"]],why:["Positive words are added, negative ones are taken away.","Positive words jodte hain, negative words ghataate hain."],hint:["The opposite of positive.","positive ka ulta."]},
{mc:["Two arrows point the same way. Cosine similarity?","Do arrows ek hi taraf hain. Cosine similarity?"],o:["1","0","-1","100"],a:0,why:["Length does not matter, only direction.","Length se fark nahi padta, sirf direction se."]}],
iq:[
[["Bag of words vs word embeddings?","Bag of words aur word embeddings mein fark?"],["Bag of words: long, sparse, one column per word, no meaning. Embeddings: short, dense, learned from context, and similar words are close.","Bag of words: lamba, sparse, har word ka column, matlab nahi. Embeddings: chhota, dense, context se seekha hua, milte-julte words paas."]],
[["Why cosine similarity and not plain distance?","Seedhi doori ke badle cosine similarity kyun?"],["Length often reflects how frequent a word is or how long a text is. Direction carries the meaning, so we compare angles.","Length aksar batati hai ki word kitna frequent hai ya text kitna lamba. Matlab direction mein hota hai, isliye angle compare karte hain."]]],
recap:[["An embedding is a place on a map of meaning.","Embedding matlab ke map par ek jagah hai."],["Cosine similarity compares directions.","Cosine similarity direction compare karti hai."],["Classic embeddings give one vector per word, whatever the sentence.","Classic embeddings har word ko ek hi vector dete hain, sentence koi bhi ho."]]});

L.push({id:"word2vec",s:2,v:[V.w2v],
t:["How Word2Vec learns","Word2Vec kaise seekhta hai"],
goal:["Understand CBOW and skip-gram, and train your own word vectors.","CBOW aur skip-gram samjho, aur apne word vectors train karo."],
b:[
{h:["The idea","Idea"],p:[
["\"I drank a hot cup of <b>chaika</b> this morning.\" You have never seen that word, yet you know it is a drink. Its neighbours told you. The linguist J. R. Firth said it in 1957: you know a word by the company it keeps.","\"I drank a hot cup of <b>chaika</b> this morning.\" Yeh word aapne kabhi nahi dekha, phir bhi pata hai ki peene ki cheez hai. Padosi words ne bataya. Linguist J. R. Firth ne 1957 mein yahi kaha tha: word ki pehchaan uski sangat se hoti hai."],
["~Word2Vec~, built at Google in 2013, turns this into a game. Play the game crores of times and good vectors fall out.","~Word2Vec~, jo Google mein 2013 mein bana, isi ko ek game bana deta hai. Game crores baar khelo to achhe vectors nikal aate hain."]]},
{h:["Two versions of the game","Game ke do version"],p:[
["Slide a window along the sentence. The middle word is the <b>target</b>, the ones around it are the <b>context</b>.","Sentence par khidki sarkao. Beech wala word <b>target</b> hai, aas-paas wale <b>context</b>."],
["<ul><li>~CBOW~: hide the target and guess it from the context. Like fill in the blanks. Faster, good for common words.</li><li>~Skip-gram~: see the target and guess the context. Slower, better for rare words and small data.</li></ul>","<ul><li>~CBOW~: target chhupao aur context se guess karo. Fill in the blanks jaisa. Fast, common words ke liye achha.</li><li>~Skip-gram~: target dekho aur context guess karo. Slow, rare words aur chhote data ke liye behtar.</li></ul>"],
{demo:D.win}]},
{h:["What happens inside","Andar kya hota hai"],p:[
{fig:(b,F)=>F.flow([[b(["Random numbers","Random numbers"]),b(["each word starts at a random spot","har word random jagah se shuru"])],[b(["Guess","Guess"]),b(["a tiny neural network predicts the missing word","chhota neural network missing word batata hai"])],[b(["Check","Check"]),b(["how wrong was it?","kitna galat tha?"])],[b(["Nudge","Thoda hilao"]),b(["move the numbers a little to be less wrong","numbers thode badlo taaki galti kam ho"])],[b(["Repeat","Repeat"]),b(["crores of windows","crores khidkiyan"])]]),cap:["When the game ends, throw the network away and keep the numbers. Those numbers are the vectors.","Game khatam hone par network phenk do aur numbers rakho. Wahi numbers vectors hain."]},
["Why does it work? \"Drank a cup of ___\" fits both tea and coffee. To guess well in the same places, tea and coffee must hold similar numbers. Nobody told the model they are drinks.","Yeh kaam kyun karta hai? \"Drank a cup of ___\" mein tea aur coffee dono fit hote hain. Ek hi jagah sahi guess karne ke liye tea aur coffee ke numbers milte-julte hone chahiye. Model ko kisi ne nahi bataya ki yeh drinks hain."],
["There is one trick for speed. Checking against lakhs of words each time is slow, so the model compares the right word with only a few random wrong ones. This is called <b>negative sampling</b>.","Speed ke liye ek trick hai. Har baar lakhon words se check karna slow hai, to model sahi word ko sirf kuch random galat words se compare karta hai. Ise <b>negative sampling</b> kehte hain."]]},
{h:["Train your own","Khud train karo"],p:[
["We will train on 2,000 movie reviews that come free with NLTK. It takes well under a minute.","Hum 2,000 movie reviews par train karenge jo NLTK ke saath free aate hain. Ek minute se kaafi kam lagta hai."],
{code:["train_w2v.py","train_w2v.py"],rows:[
["from nltk.corpus import movie_reviews","First time only: <b>nltk.download(\"movie_reviews\")</b>","Sirf pehli baar: <b>nltk.download(\"movie_reviews\")</b>"],
["from gensim.models import Word2Vec",""],
["",""],
["sents = [[w.lower() for w in s if w.isalpha()]",""],
["         for s in movie_reviews.sents()]","A list of sentences, each one a list of words. This is the shape gensim wants.","Sentences ki list, har sentence words ki list. gensim ko yahi shape chahiye."],
["",""],
["model = Word2Vec(sents,",""],
["    vector_size=100,","Numbers for each word. 100 to 300 is normal.","Har word ke numbers. 100 se 300 normal hai."],
["    window=5,","Look 5 words to each side.","Dono taraf 5 words dekho."],
["    min_count=5,","Skip words seen fewer than 5 times.","5 baar se kam aaye words chhodo."],
["    sg=1, epochs=10, seed=1, workers=1)","<b>sg=1</b> is skip-gram, <b>sg=0</b> is CBOW.","<b>sg=1</b> matlab skip-gram, <b>sg=0</b> matlab CBOW."],
["",""],
["print(model.wv.most_similar(\"funny\", topn=3))",""],
["print(model.wv.most_similar(\"alien\", topn=3))",""],
["print(model.wv.most_similar(\"good\", topn=3))",""]],
out:"[('suspenseful', 0.73), ('humorous', 0.71), ('amusing', 0.71)]\n[('aliens', 0.71), ('resurrection', 0.66), ('lifeform', 0.65)]\n[('decent', 0.72), ('bad', 0.69), ('great', 0.65)]"},
["Scores are rounded and yours may differ slightly. Look closely. For <b>alien</b> it found \"resurrection\", because Alien Resurrection is a film. And <b>bad</b> is right next to <b>good</b>: the opposites problem from last lesson, live.","Scores round kiye hue hain, aapke thode alag ho sakte hain. Dhyaan se dekho. <b>alien</b> ke liye \"resurrection\" mila, kyunki Alien Resurrection ek film hai. Aur <b>bad</b> bilkul <b>good</b> ke bagal mein hai: pichle lesson wali ulte words ki problem, saamne."]]},
{h:["Ready-made or your own?","Ready-made ya apna?"],p:[
{table:[[["Situation","Situation"],["Choose","Chuno"]],
[["Everyday English, small data","Aam English, chhota data"],["Ready-made vectors","Ready-made vectors"]],
[["Special vocabulary (medical, legal) and a lot of text","Khaas vocabulary (medical, legal) aur bahut text"],["Train your own","Khud train karo"]],
[["Many typos or new words","Bahut typos ya naye words"],["FastText","FastText"]],
[["Meaning depends on the sentence","Matlab sentence par depend karta hai"],["BERT-style embeddings","BERT jaise embeddings"]]]},
["Two cousins you will read about: <b>GloVe</b> counts which words appear together across the whole corpus and squeezes that table into vectors. <b>LSA</b> does something similar with older maths (SVD).","Do rishtedaar jinke baare mein padhoge: <b>GloVe</b> poore corpus mein ginta hai ki kaunse words saath aate hain aur us table ko vectors mein daba deta hai. <b>LSA</b> purane maths (SVD) se kuch aisa hi karta hai."]]}],
mis:[["Passing plain strings to Word2Vec. It needs lists of words, or it will learn vectors for single letters.","Word2Vec ko seedhi strings dena. Use words ki lists chahiye, warna woh ek-ek letter ke vectors seekhega."],["Training on 100 sentences and expecting king and queen. It needs lots of text.","100 sentences par train karke king aur queen ki ummeed karna. Bahut saara text chahiye."],["Asking for a word that is not in the vocabulary. Check with \"word\" in model.wv first.","Aisa word maangna jo vocabulary mein nahi hai. Pehle \"word\" in model.wv se check karo."]],
tasks:[
{mc:["Which one guesses the middle word from its neighbours?","Padosi words se beech wala word kaun guess karta hai?"],o:["CBOW","Skip-gram","TF-IDF","One-hot"],a:0,why:["Fill in the blanks is CBOW. Skip-gram goes the other way.","Fill in the blanks matlab CBOW. Skip-gram ulta jaata hai."]},
{fill:["Train a skip-gram model.","Skip-gram model train karo."],code:"model = Word2Vec(sents, vector_size=100, window=5, sg=___)",a:[["1"]],why:["sg stands for skip-gram. 1 is on, 0 means CBOW.","sg matlab skip-gram. 1 on hai, 0 matlab CBOW."],hint:["Switch it on.","Ise on karo."]},
{mc:["Sentence: \"we drink hot tea daily\", window 1, target \"hot\". What is the context?","Sentence: \"we drink hot tea daily\", window 1, target \"hot\". Context kya hai?"],o:["drink, tea","we, daily","drink","hot, tea"],a:0,why:["One word on each side.","Dono taraf ek-ek word."]},
{mc:["After training, what do we keep?","Training ke baad hum kya rakhte hain?"],o:[["The word vectors","Word vectors"],["The guesses","Guesses"],["The window","Khidki"],["The original sentences","Asli sentences"]],a:0,why:["The guessing game was only a way to get them.","Guess karne ka game unhe paane ka bas ek tareeka tha."]}],
iq:[
[["CBOW vs skip-gram?","CBOW aur skip-gram mein fark?"],["CBOW predicts the target from the context: faster, good for frequent words. Skip-gram predicts the context from the target: slower, better for rare words and small data.","CBOW context se target batata hai: fast, frequent words ke liye achha. Skip-gram target se context batata hai: slow, rare words aur chhote data ke liye behtar."]],
[["What is the main limit of Word2Vec, and what came after?","Word2Vec ki main kami kya hai, aur uske baad kya aaya?"],["One fixed vector per word, so \"bank\" has one meaning. Contextual models such as ELMo and BERT give a different vector in each sentence.","Har word ka ek fixed vector, isliye \"bank\" ka ek hi matlab. ELMo aur BERT jaise contextual models har sentence mein alag vector dete hain."]]],
recap:[["Words with the same neighbours get similar vectors.","Jin words ke padosi same, unke vectors milte-julte."],["CBOW fills the blank. Skip-gram names the neighbours.","CBOW blank bharta hai. Skip-gram padosi batata hai."],["Start with ready-made vectors. Train only when your text is special.","Ready-made vectors se shuru karo. Text khaas ho tabhi train karo."]]});

/* Stage 4: build a classifier */
L.push({id:"text-classification",s:3,v:[V.cls],
t:["What text classification is","Text classification kya hai"],
goal:["Know the three kinds, the real uses and the four ways to build one.","Teen types, asli uses aur banane ke chaar tareeke jaano."],
b:[
{h:["The idea","Idea"],p:[
["~Text classification~ puts a label on a text. Spam or not. Sports, politics or tech. It is probably the most used NLP task in companies, because the same recipe works everywhere.","~Text classification~ text par ek label lagata hai. Spam hai ya nahi. Sports, politics ya tech. Companies mein shayad yahi sabse zyaada use hone wala NLP task hai, kyunki ek hi recipe har jagah chalti hai."],
{like:[["sorting post at a post office","post office mein chitthi chhaantna"],["A new worker watches a senior drop letters into boxes for a week. After that, they do it alone. The letters with known boxes are ~labelled data~. The week of watching is training.","Naya worker ek hafta senior ko chitthiyan boxes mein daalte dekhta hai. Phir khud karta hai. Jin chitthiyon ka box pata hai woh ~labelled data~ hai. Dekhne wala hafta training hai."]]}]},
{h:["Three kinds","Teen types"],p:[
{table:[[["Kind","Type"],["Labels for each text","Har text ke labels"],["Example","Example"]],
[["Binary","Binary"],["One of 2","2 mein se ek"],["Spam or not spam","Spam ya not spam"]],
[["Multi-class","Multi-class"],["One of many","Bahut mein se ek"],["Sports, politics or business","Sports, politics ya business"]],
[["Multi-label","Multi-label"],["Any number","Jitne bhi"],["A Sachin story: sports, cricket and IPL together","Sachin ki story: sports, cricket aur IPL ek saath"]]]},
["Quick test: can two labels be right at the same time? If yes, it is multi-label.","Quick test: kya do labels ek saath sahi ho sakte hain? Haan to multi-label."]]},
{h:["Where it is used","Kahan use hota hai"],p:[
["<ul><li><b>Email:</b> spam filter, one of the first big successes of NLP.</li><li><b>Customer support:</b> \"I want to buy 100 units\" goes to sales, \"wrong amount charged\" goes to billing.</li><li><b>Reviews:</b> which products make people angry, and about what.</li><li><b>Language detection:</b> before Google Translate can translate, it must know the language.</li><li><b>Moderation:</b> catch hate speech and threats before people see them.</li></ul>","<ul><li><b>Email:</b> spam filter, NLP ki pehli badi safaltaon mein se ek.</li><li><b>Customer support:</b> \"I want to buy 100 units\" sales ko, \"wrong amount charged\" billing ko.</li><li><b>Reviews:</b> kaunsa product logon ko gussa dila raha hai, aur kis baat par.</li><li><b>Language detection:</b> Google Translate ko pehle language pata honi chahiye.</li><li><b>Moderation:</b> nafrat aur dhamki wale posts logon ke dekhne se pehle pakadna.</li></ul>"]]},
{h:["Four ways to build one","Banane ke chaar tareeke"],p:[
{table:[[["Way","Tareeka"],["Labelled data","Labelled data"],["Good","Achha"],["Watch out","Dhyaan do"]],
[["Rules","Rules"],["None","Zero"],["Quick, easy to explain","Jaldi, samjhana aasaan"],["Weak on real text","Asli text par kamzor"]],
[["Ready API or a chat model","Ready API ya chat model"],["None or a few examples","Zero ya thode examples"],["Working today","Aaj hi chalu"],["Cost per call, your data leaves your system","Har call ka paisa, data bahar jaata hai"]],
[["Machine learning","Machine learning"],["Thousands","Hazaaron"],["Cheap to run, you control it","Chalana sasta, control aapka"],["You prepare features","Features aap banate ho"]],
[["Fine-tuned deep model","Fine-tuned deep model"],["Hundreds to thousands","Sainkdon se hazaaron"],["Usually the most accurate","Aksar sabse accurate"],["Needs a GPU, harder to explain","GPU chahiye, samjhana mushkil"]]]},
{fig:(b,F)=>F.bars([[b(["Rules (word list)","Rules (word list)"]),64.5,2],["BoW + Naive Bayes",82,1],["TF-IDF + SVM",87,1]],{title:b(["Same 400 unseen movie reviews, % correct","Wahi 400 unseen movie reviews, % sahi"]),max:100,fmt:v=>v+"%",lw:132}),cap:["These were measured for this course. The word list is like the one in lesson 3. Learning from examples beats it easily, and you build that model in the next lesson.","Yeh is course ke liye naape gaye hain. Word list lesson 3 jaisi hai. Examples se seekhna use aaram se harata hai, aur woh model aap agle lesson mein banaoge."]}]},
{h:["A sensible order to try them","Kis order mein try karein"],p:[
["<ol><li>No labels? Start with rules or a ready model, and collect labels while it runs.</li><li>A few thousand labels? TF-IDF with a simple classifier. This is your ~baseline~.</li><li>Not good enough, and you can say <b>why</b>? Then move to a deep model.</li></ol>","<ol><li>Labels nahi hain? Rules ya ready model se shuru karo, aur saath mein labels jama karo.</li><li>Kuch hazaar labels hain? TF-IDF aur ek simple classifier. Yeh aapki ~baseline~ hai.</li><li>Kaafi nahi hai, aur aap <b>kyun</b> bata sakte ho? Tab deep model par jao.</li></ol>"]]}],
mis:[["Skipping the baseline. Without it, you cannot tell if the fancy model helped.","Baseline chhod dena. Uske bina pata nahi chalega ki bade model se fayda hua ya nahi."],["Using multi-class for a multi-label problem. Then a cricket story about politics can only be one of them.","Multi-label problem mein multi-class use karna. Phir cricket aur politics wali story sirf ek hi ban sakti hai."],["Sending private customer text to an outside API without asking.","Customers ka private text bina pooche bahar ke API ko bhejna."]],
tasks:[
{mc:["A film can be Sci-Fi, Thriller and Action at once. Which kind?","Film ek saath Sci-Fi, Thriller aur Action ho sakti hai. Kaunsa type?"],o:["Multi-label","Binary","Multi-class",["None of these","Inmein se koi nahi"]],a:0,why:["More than one label can be right.","Ek se zyaada labels sahi ho sakte hain."]},
{mc:["You must launch tomorrow with zero labelled data. What first?","Kal launch hai aur labelled data zero. Pehle kya?"],o:[["Rules or a ready model","Rules ya ready model"],["Train an SVM","SVM train karo"],["Train a deep network from zero","Zero se deep network train karo"],["Give up","Chhod do"]],a:0,why:["The other two need labelled examples.","Baaki dono ko labelled examples chahiye."]},
{mc:["Why build a simple baseline first?","Pehle simple baseline kyun banate hain?"],o:[["To know if later work really helps","Taaki pata chale aage ka kaam sach mein madad kar raha hai"],["Because it is always the best","Kyunki woh hamesha best hoti hai"],["To skip testing","Testing se bachne ke liye"],["The law says so","Kanoon hai"]],a:0,why:["A score means little until you compare it with something.","Score ka matlab tab banta hai jab kisi se compare karo."]}],
iq:[
[["Multi-class vs multi-label?","Multi-class aur multi-label mein fark?"],["Multi-class: exactly one label out of many. Multi-label: any number of labels, usually solved as one yes/no question per label.","Multi-class: bahut mein se theek ek label. Multi-label: jitne bhi labels, aam taur par har label ka alag haan/nahi sawaal."]],
[["How would you route support emails with no labelled data?","Bina labelled data ke support emails kaise route karoge?"],["Start with keyword rules or a chat model with a few examples, let agents correct mistakes, store the corrections as labels, then train a cheap classifier.","Keyword rules ya kuch examples ke saath chat model se shuru karo, agents galtiyan theek karein, unhe labels ki tarah save karo, phir sasta classifier train karo."]]],
recap:[["Binary, multi-class, multi-label.","Binary, multi-class, multi-label."],["Rules, API, ML, deep learning: go from simple to complex.","Rules, API, ML, deep learning: simple se complex jao."],["Always have a baseline.","Baseline hamesha rakho."]]});

L.push({id:"train-classifier",s:3,v:[V.cls],
t:["Train a review classifier","Review classifier train karo"],
goal:["Build a model that reads a movie review and says good or bad.","Aisa model banao jo movie review padh kar achha ya bura bataye."],
b:[
{h:["The plan","Plan"],p:[
["Everything so far meets here: get reviews, turn them into TF-IDF numbers, train, test. The famous dataset for this is IMDB with 50,000 reviews. We use a smaller one that comes free with NLTK: <b>2,000 movie reviews</b>, half positive, half negative. No sign-up needed.","Ab tak ka sab kuch yahan milta hai: reviews lo, TF-IDF numbers banao, train karo, test karo. Iska mashhoor dataset IMDB hai, 50,000 reviews. Hum chhota wala use karenge jo NLTK ke saath free aata hai: <b>2,000 movie reviews</b>, aadhe positive, aadhe negative. Sign-up nahi chahiye."],
{like:[["preparing for an exam","exam ki taiyaari"],["You study from 1,600 solved questions and keep 400 aside. Your real score is on those 400, because you never saw them. Testing on the questions you studied only proves you have a good memory.","Aap 1,600 solved questions se padhte ho aur 400 alag rakhte ho. Asli score unhi 400 par hai, kyunki woh aapne dekhe nahi. Padhe hue questions par test karna sirf yaad-daasht dikhata hai."]]},
{fig:(b,F)=>F.flow([[b(["2,000 reviews","2,000 reviews"]),"pos / neg"],[b(["Split","Split"]),b(["1,600 train, 400 test","1,600 train, 400 test"])],["TF-IDF",b(["words and pairs","words aur jode"])],[b(["Train","Train"]),"SVM"],[b(["Test","Test"]),b(["400 unseen reviews","400 unseen reviews"])]])}]},
{h:["The code, line by line","Code, line by line"],p:[
{code:["reviews.py","reviews.py"],rows:[
["from nltk.corpus import movie_reviews","First time only: <b>nltk.download(\"movie_reviews\")</b>","Sirf pehli baar: <b>nltk.download(\"movie_reviews\")</b>"],
["from sklearn.feature_extraction.text import TfidfVectorizer",""],
["from sklearn.metrics import accuracy_score",""],
["from sklearn.model_selection import train_test_split",""],
["from sklearn.pipeline import make_pipeline",""],
["from sklearn.svm import LinearSVC",""],
["",""],
["ids = movie_reviews.fileids()","Names like neg/cv000_29416.txt","Naam jaise neg/cv000_29416.txt"],
["texts = [movie_reviews.raw(i) for i in ids]","The reviews themselves.","Asli reviews."],
["labels = [i.split(\"/\")[0] for i in ids]","The folder name is the label: pos or neg.","Folder ka naam hi label hai: pos ya neg."],
["",""],
["X_train, X_test, y_train, y_test = train_test_split(",""],
["    texts, labels, test_size=0.2, random_state=42, stratify=labels)","Keep 20% aside. <b>stratify</b> keeps half pos, half neg in both parts. <b>random_state</b> gives the same split every run.","20% alag rakho. <b>stratify</b> dono hisson mein aadhe pos, aadhe neg rakhta hai. <b>random_state</b> se har baar same split."],
["",""],
["model = make_pipeline(","Glue the steps together, so test text always gets the same treatment.","Steps ko jodo, taaki test text par bhi hamesha wahi ho."],
["    TfidfVectorizer(ngram_range=(1, 2), min_df=3),","Single words and pairs, seen in 3 or more reviews.","Ek-ek word aur jode, jo 3 ya zyaada reviews mein hain."],
["    LinearSVC())","An SVM: it finds the line that best separates pos from neg.","SVM: pos aur neg ko sabse achhe se alag karne wali line dhoondhta hai."],
["model.fit(X_train, y_train)","All the learning happens here. A few seconds.","Saari seekh yahin hoti hai. Kuch seconds."],
["",""],
["print(accuracy_score(y_test, model.predict(X_test)))","Score on the 400 reviews it never saw.","Un 400 reviews par score jo usne dekhe nahi."],
["print(model.predict([\"great songs and brilliant acting\",",""],
["                     \"a boring mess with a stupid plot\"]))","Your own reviews.","Aapke apne reviews."]],
out:"0.87\n['pos' 'neg']"},
["87 out of 100 right, from about twenty lines and no GPU.","100 mein se 87 sahi, lagbhag bees lines mein aur bina GPU."]]},
{h:["What did it learn?","Usne kya seekha?"],p:[
["A simple model can show you its notes. These words pushed hardest towards each side.","Simple model apne notes dikha sakta hai. In words ne sabse zyaada kisi ek taraf dhakela."],
{fig:(b,F)=>`<p class="ft">${b(["Towards negative","Negative ki taraf"])}</p>${F.tokens(["bad","worst","plot","only","nothing","boring","script","unfortunately"].map(x=>[x,"b"]))}<p class="ft" style="margin-top:14px">${b(["Towards positive","Positive ki taraf"])}</p>${F.tokens(["great","well","very","the best","also","life","fun","excellent"].map(x=>[x,"a"]))}`,cap:["Interesting: \"plot\" and \"script\" are negative. People mostly mention the script when it is bad.","Mazedaar: \"plot\" aur \"script\" negative hain. Log script ki baat zyaadatar tab karte hain jab woh kharab ho."]}]},
{h:["Comparing recipes","Recipes compare karo"],p:[
["Same split, different recipes.","Same split, alag recipes."],
{fig:(b,F)=>F.bars([["BoW + GaussianNB",72.5],["Word2Vec average + LogReg",75.3],["BoW + Random Forest",81],["BoW + MultinomialNB",82],["TF-IDF pairs + LogReg",82.8],["TF-IDF pairs + SVM",87]],{title:b(["400 unseen reviews, % correct","400 unseen reviews, % sahi"]),max:100,fmt:v=>v+"%",lw:148}),cap:["GaussianNB used the top 3,000 words. Word2Vec was trained on the same small corpus.","GaussianNB ne top 3,000 words use kiye. Word2Vec isi chhote corpus par train hua."]},
["The CampusX lecture ran the same kind of test on 10,000 IMDB reviews. It got about 63% with GaussianNB, 85% with bag of words and Random Forest, 85% with TF-IDF and 77% with its own Word2Vec. The pattern is the same as ours.","CampusX lecture mein 10,000 IMDB reviews par aisa hi test hua. GaussianNB se lagbhag 63%, bag of words aur Random Forest se 85%, TF-IDF se 85% aur apne Word2Vec se 77%. Pattern hamare jaisa hi hai."],
["Two things to take from this:","Isse do baatein seekho:"],
["<ul><li><b>Match the model to the numbers.</b> GaussianNB expects bell-shaped values, and word counts are mostly zeros. MultinomialNB is made for counts, and it jumps from 72.5% to 82%.</li><li><b>Fancier is not always better.</b> Averaging word vectors blurs a 700-word review into one point.</li></ul>","<ul><li><b>Model ko numbers se match karo.</b> GaussianNB ko bell-shape values chahiye, aur word counts zyaadatar zero hote hain. MultinomialNB counts ke liye bana hai, aur 72.5% se 82% par pahunch jaata hai.</li><li><b>Fancy hamesha behtar nahi.</b> Word vectors ka average 700 words ke review ko ek point mein dhundhla kar deta hai.</li></ul>"],
{note:["With only 400 test reviews, one lucky split can move the score by 2 or 3 points. In five different splits this SVM gave 84.5% to 87.2%, average 85.7%. So say \"about 86%\", not \"87%\". The tool for this is <b>cross_val_score</b>.","Sirf 400 test reviews hon to ek lucky split score ko 2-3 point hila sakta hai. Paanch alag splits mein is SVM ne 84.5% se 87.2% diya, average 85.7%. To \"lagbhag 86%\" bolo, \"87%\" nahi. Iska tool <b>cross_val_score</b> hai."]}]},
{h:["Averaging word vectors","Word vectors ka average"],p:[
["How do you turn a whole review into one vector when each word has its own? The simplest way is to take the average.","Har word ka apna vector hai, to poore review ka ek vector kaise bane? Sabse simple: average lo."],
{math:"I = [0.1, 0.2], &nbsp;love = [0.5, 0.6], &nbsp;campusx = [0.2, 0.3]<br>average = [(0.1 + 0.5 + 0.2) ÷ 3, (0.2 + 0.6 + 0.3) ÷ 3] = <b>[0.27, 0.37]</b>"},
["A better version weighs each word by its TF-IDF, so that \"the\" does not count as much as \"masterpiece\".","Behtar version mein har word ko uske TF-IDF se weight do, taaki \"the\" ki keemat \"masterpiece\" jitni na ho."]]}],
mis:[["Fitting the vectorizer on all the data before splitting. The test set leaks in and your score is a lie. A pipeline prevents this.","Split se pehle poore data par vectorizer fit karna. Test set andar aa jaata hai aur score jhootha hota hai. Pipeline isse bachata hai."],["Testing on a review the model was trained on.","Usi review par test karna jispar train kiya."],["Expecting a model trained on long film reviews to work on phone reviews. \"Battery\" means nothing to it.","Lambe film reviews par train hue model se phone reviews ki ummeed karna. \"Battery\" ka use kuch pata nahi."]],
tasks:[
{fill:["Teach the model, then ask it.","Model ko sikhao, phir usse poocho."],code:"model.___(X_train, y_train)\nanswers = model.___(X_test)",a:[["fit"],["predict"]],why:["fit learns, predict answers.","fit seekhta hai, predict jawab deta hai."],hint:["Three letters, then seven.","Teen letters, phir saat."]},
{mc:["Why keep 400 reviews aside?","400 reviews alag kyun rakhte hain?"],o:[["To check on text it never saw","Taaki aise text par check ho jo usne dekha nahi"],["To save memory","Memory bachane ke liye"],["They are the bad ones","Woh kharab wale hain"],["To train faster only","Sirf fast train karne ke liye"]],a:0,why:["That is the only honest score.","Wahi imaandaar score hai."]},
{mc:["Word counts are your features. Which Naive Bayes fits?","Features word counts hain. Kaunsa Naive Bayes sahi hai?"],o:["MultinomialNB","GaussianNB",["Neither works on text","Text par koi kaam nahi karta"],["Both give the same score","Dono same score dete hain"]],a:0,why:["It is designed for counts. Ours gained almost 10 points.","Woh counts ke liye bana hai. Hamare test mein lagbhag 10 point ka fayda hua."]},
{order:["Put the training script in order.","Training script ko order mein lagao."],o:["texts, labels = load_reviews()","X_train, X_test, y_train, y_test = train_test_split(texts, labels)","model = make_pipeline(TfidfVectorizer(), LinearSVC())","model.fit(X_train, y_train)","print(model.score(X_test, y_test))"],why:["Load, split, build, train, test.","Load, split, banao, train, test."]}],
iq:[
[["What is data leakage? Give a text example.","Data leakage kya hai? Text ka example do."],["Information from the test set reaching training. Example: fitting TF-IDF on all documents before the split, or the same review sitting in both parts.","Test set ki information training tak pahunchna. Example: split se pehle saare documents par TF-IDF fit karna, ya same review dono hisson mein hona."]],
[["Your TF-IDF model gets 86%. How do you improve it?","TF-IDF model 86% de raha hai. Kaise behtar karoge?"],["Read the mistakes first. Then try n-grams, more labelled data, tuning the settings, combining models, and finally a fine-tuned transformer.","Pehle galtiyan padho. Phir n-grams, zyaada labelled data, settings ki tuning, models ko combine karna, aur aakhir mein fine-tuned transformer."]]],
recap:[["Split, pipeline, fit, predict.","Split, pipeline, fit, predict."],["TF-IDF with a linear model is a strong baseline.","TF-IDF aur linear model mazboot baseline hai."],["One split can be lucky. Use cross-validation.","Ek split lucky ho sakta hai. Cross-validation use karo."]]});

L.push({id:"metrics",s:3,v:[V.cls],
t:["Is it any good? Metrics","Model achha hai? Metrics"],
goal:["Read a confusion matrix and pick the right score for the job.","Confusion matrix padho aur kaam ke hisaab se sahi score chuno."],
b:[
{h:["The idea","Idea"],p:[
["Out of 1,000 mails, 10 are spam. A lazy model says \"not spam\" to everything. It is right 990 times: <b>99% accuracy</b>, and totally useless. Accuracy alone can fool you.","1,000 mails mein 10 spam hain. Aalsi model har mail ko \"not spam\" bolta hai. 990 baar sahi: <b>99% accuracy</b>, aur bilkul bekaar. Akeli accuracy dhokha de sakti hai."],
{like:[["a fishing net","machhli ka jaal"],["~Precision~: of everything in your net, how much is fish and not plastic? ~Recall~: of all the fish in the lake, how many did you catch? A tiny net gives clean fish but few. A giant net gets every fish, and a lot of plastic.","~Precision~: jaal mein jo aaya usme kitni machhli hai, plastic nahi? ~Recall~: talaab ki saari machhliyon mein se kitni pakdi? Chhota jaal saaf machhli deta hai par kam. Bada jaal saari machhliyan laata hai, saath mein bahut plastic."]]}]},
{h:["Four boxes","Chaar boxes"],p:[
["Every answer of a yes/no model lands in one of four boxes. This table is the ~confusion matrix~.","Haan/nahi model ka har jawab chaar mein se ek box mein jaata hai. Is table ko ~confusion matrix~ kehte hain."],
["<ul><li><b>TP</b>, true positive: spam, and it said spam.</li><li><b>TN</b>, true negative: fine, and it said fine.</li><li><b>FP</b>, false positive: a good mail thrown into spam.</li><li><b>FN</b>, false negative: spam that got into the inbox.</li></ul>","<ul><li><b>TP</b>, true positive: spam tha, aur spam bola.</li><li><b>TN</b>, true negative: theek tha, aur theek bola.</li><li><b>FP</b>, false positive: achhi mail spam mein phenk di.</li><li><b>FN</b>, false negative: spam jo inbox mein aa gaya.</li></ul>"],
{math:"Accuracy = (TP + TN) ÷ all<br>Precision = TP ÷ (TP + FP)<br>Recall = TP ÷ (TP + FN)<br>F1 = 2 × Precision × Recall ÷ (Precision + Recall)"},
["~F1~ is one number that is high only when both precision and recall are high.","~F1~ ek number hai jo tabhi high hota hai jab precision aur recall dono high hon."]]},
{h:["Try it: move the line","Try karo: line hilao"],p:[
["Most models give a score from 0 to 1, and <b>you</b> decide where \"spam\" begins. Here are 20 mails, 10 of them spam. Slide it.","Zyaadatar models 0 se 1 tak score dete hain, aur \"spam\" kahan se shuru ho yeh <b>aap</b> tay karte ho. Yahan 20 mails hain, 10 spam. Slider chalao."],
{demo:D.conf},
["Slide right: precision goes up and recall goes down. Slide left: the reverse. You rarely get both for free.","Right le jao: precision badhta hai, recall girta hai. Left: ulta. Dono ek saath free mein kam hi milte hain."]]},
{h:["Which one matters for you?","Aapke liye kaunsa zaroori hai?"],p:[
["Ask one question: <b>which mistake hurts more?</b>","Ek sawaal poocho: <b>kaunsi galti zyaada nuksaan karti hai?</b>"],
{table:[[["Job","Kaam"],["Worse mistake","Badi galti"],["Watch","Dekho"]],
[["Spam filter","Spam filter"],["Losing a job offer in spam (FP)","Job offer spam mein chala gaya (FP)"],["Precision","Precision"]],
[["Finding suicidal messages","Suicidal messages dhoondhna"],["Missing one (FN)","Ek bhi chhoot jaana (FN)"],["Recall","Recall"]],
[["Sorting news by topic","News ko topic se sort karna"],["Both about equal","Dono barabar"],["F1 or accuracy","F1 ya accuracy"]]]}]},
{h:["The code, line by line","Code, line by line"],p:[
["Our review model from the last lesson, looked at properly.","Pichle lesson ka review model, ab dhyaan se dekho."],
{code:["report.py","report.py"],rows:[
["from sklearn.metrics import classification_report, confusion_matrix",""],
["",""],
["pred = model.predict(X_test)",""],
["print(confusion_matrix(y_test, pred, labels=[\"neg\", \"pos\"]))","Rows are the truth, columns are what the model said.","Rows sach hain, columns model ka jawab."],
["print(classification_report(y_test, pred))","Precision, recall and F1 for each class.","Har class ka precision, recall aur F1."]],
out:"[[168  32]\n [ 20 180]]\n              precision    recall  f1-score   support\n\n         neg       0.89      0.84      0.87       200\n         pos       0.85      0.90      0.87       200\n\n    accuracy                           0.87       400\n   macro avg       0.87      0.87      0.87       400\nweighted avg       0.87      0.87      0.87       400"},
["Read the matrix: 32 bad reviews were called good, and only 20 good ones were called bad. This model is a little too cheerful.","Matrix padho: 32 bure reviews ko achha bola, aur sirf 20 achhe reviews ko bura. Yeh model thoda zyaada hi khush-mizaaj hai."]]},
{h:["When one class is tiny","Jab ek class bahut chhoti ho"],p:[
["Fraud, threats, rare diseases: one class may be 1% of the data. This is ~class imbalance~. What helps:","Fraud, dhamki, rare bimaari: ek class data ka 1% ho sakti hai. Ise ~class imbalance~ kehte hain. Kya madad karta hai:"],
["<ul><li><b>class_weight=\"balanced\"</b>: mistakes on the small class cost more. Try this first.</li><li>Collect more examples of the small class.</li><li>Repeat small-class examples or drop some of the big class. Do it on training data only.</li><li>Lower the threshold, as you did with the slider.</li></ul>","<ul><li><b>class_weight=\"balanced\"</b>: chhoti class ki galti mehngi. Sabse pehle yeh try karo.</li><li>Chhoti class ke aur examples jama karo.</li><li>Chhoti class ke examples repeat karo ya badi class ke kuch hatao. Sirf training data par.</li><li>Threshold neeche karo, jaise slider se kiya.</li></ul>"]]}],
mis:[["Reporting only accuracy on uneven data.","Uneven data par sirf accuracy batana."],["Mixing up precision and recall. Precision starts from what you caught, recall starts from what was out there.","Precision aur recall ko mila dena. Precision jo pakda usse shuru hota hai, recall jo bahar tha usse."],["Choosing the threshold on the test set. Use a separate validation set.","Test set par threshold chunna. Alag validation set use karo."]],
tasks:[
{mc:["TP = 8, FP = 2, FN = 4. Precision?","TP = 8, FP = 2, FN = 4. Precision?"],o:["0.8","0.67","0.57","0.5"],a:0,why:["8 ÷ (8 + 2) = 0.8.","8 ÷ (8 + 2) = 0.8."]},
{mc:["Same numbers: TP = 8, FP = 2, FN = 4. Recall?","Wahi numbers: TP = 8, FP = 2, FN = 4. Recall?"],o:["0.67","0.8","0.5","0.25"],a:0,why:["8 ÷ (8 + 4) = 0.67.","8 ÷ (8 + 4) = 0.67."]},
{mc:["A cancer test must not miss anyone who is ill. Which score comes first?","Cancer test mein koi bimaar chhootna nahi chahiye. Kaunsa score pehle?"],o:["Recall","Precision","Accuracy",["Speed","Speed"]],a:0,why:["Recall counts how many ill people you found.","Recall batata hai ki kitne bimaar log mile."]},
{mc:["99% of your data is class A, and the model scores 99% accuracy. What do you do?","Data ka 99% class A hai, aur model 99% accuracy deta hai. Kya karoge?"],o:[["Check recall for the small class","Chhoti class ka recall dekho"],["Celebrate and ship","Khushi manao aur ship karo"],["Delete class B","Class B delete karo"],["Train longer","Aur train karo"]],a:0,why:["Saying A every time also gives 99%.","Har baar A bolne se bhi 99% aata hai."]}],
iq:[
[["Precision vs recall, with an example where each matters.","Precision aur recall, example ke saath kab kaunsa zaroori?"],["Precision: of the things I flagged, how many were right. Spam filter. Recall: of the things I should have flagged, how many I got. Disease or safety checks.","Precision: jo flag kiya usme kitna sahi. Spam filter. Recall: jo flag karna chahiye tha usme kitna mila. Bimaari ya safety checks."]],
[["Why F1 and not the plain average?","Seedhe average ke badle F1 kyun?"],["F1 is the harmonic mean, so one bad score drags it down. Precision 1.0 and recall 0.0 average to 0.5, but F1 is 0.","F1 harmonic mean hai, isliye ek kharab score use neeche kheench leta hai. Precision 1.0 aur recall 0.0 ka average 0.5 hai, par F1 0."]]],
recap:[["Accuracy lies when classes are uneven.","Classes uneven hon to accuracy jhooth bolti hai."],["Precision: how clean is my net? Recall: how much did I catch?","Precision: jaal kitna saaf? Recall: kitna pakda?"],["Decide which mistake costs more, then set the threshold.","Kaunsi galti mehngi hai tay karo, phir threshold set karo."]]});

/* Stage 5: grammar and a full project */
L.push({id:"pos-tagging",s:4,v:[V.pos],
t:["POS tagging: noun, verb or what?","POS tagging: noun, verb ya kya?"],
goal:["Label every word with its job in the sentence, using spaCy.","spaCy se har word ko sentence mein uska kaam batao."],
b:[
{h:["The idea","Idea"],p:[
["School grammar comes back. ~POS tagging~ (part of speech) gives each word its job: noun, verb, adjective. The same word can have different jobs: \"<b>google</b> it\" is a verb, \"<b>Google</b> hired me\" is a noun.","School ki grammar wapas aayi. ~POS tagging~ (part of speech) har word ko uska kaam batata hai: noun, verb, adjective. Same word ke alag kaam ho sakte hain: \"<b>google</b> it\" mein verb, \"<b>Google</b> hired me\" mein noun."],
{like:[["one person, many roles","ek insaan, kai role"],["The same man is a doctor at the hospital, a father at home and a customer at the shop. To know his role, look at where he is standing. To know a word's role, look at its neighbours.","Wahi aadmi hospital mein doctor, ghar par papa aur dukaan par customer hai. Role jaanne ke liye dekho woh kahan khada hai. Word ka role jaanne ke liye uske padosi dekho."]]},
{table:[[["Tag","Tag"],["Job","Kaam"],["Examples","Examples"]],
["NOUN",["A thing, place or idea","Cheez, jagah ya idea"],"dog, city, happiness"],["PROPN",["A name","Naam"],"Delhi, Priya"],["VERB",["An action","Kaam"],"run, eat, think"],["AUX",["A helping verb","Helping verb"],"is, will, have"],["ADJ",["Describes a noun","Noun ke baare mein batata hai"],"beautiful, quick"],["ADV",["Describes a verb","Verb ke baare mein batata hai"],"quickly, very"],["PRON",["Stands in for a noun","Noun ki jagah aata hai"],"I, she, they"],["DET",["Introduces a noun","Noun se pehle aata hai"],"the, a, this"],["ADP",["Shows a relation","Rishta batata hai"],"in, on, at"]]}]},
{h:["What it is good for","Yeh kis kaam aata hai"],p:[
["<ul><li><b>Meaning:</b> \"I <b>left</b> the room\" (verb, went out) and \"to the <b>left</b> of the room\" (noun, a side).</li><li><b>Finding names:</b> most names are PROPN.</li><li><b>Better lemmas:</b> remember lesson 7? The lemmatizer needs exactly this.</li><li><b>Keywords:</b> keep nouns and adjectives of a review, and you often have its topic.</li></ul>","<ul><li><b>Matlab:</b> \"I <b>left</b> the room\" (verb, nikal gaya) aur \"to the <b>left</b> of the room\" (noun, ek taraf).</li><li><b>Naam dhoondhna:</b> zyaadatar naam PROPN hote hain.</li><li><b>Behtar lemma:</b> lesson 7 yaad hai? Lemmatizer ko yahi chahiye tha.</li><li><b>Keywords:</b> review ke noun aur adjective rakho, aksar topic mil jaata hai.</li></ul>"]]},
{h:["The code, line by line","Code, line by line"],p:[
["<b>spaCy</b> does all of it in one call. Install it once in your terminal:","<b>spaCy</b> yeh sab ek call mein kar deta hai. Terminal mein ek baar install karo:"],
{snip:["Terminal","Terminal"],src:"pip install spacy\npython -m spacy download en_core_web_sm"},
{code:["pos.py","pos.py"],rows:[
["import spacy",""],
["",""],
["nlp = spacy.load(\"en_core_web_sm\")","A small trained English model. It has already read lots of tagged text.","Chhota trained English model. Isne bahut saara tagged text padha hua hai."],
["doc = nlp(\"I will google about facebook\")","One call: it splits, tags and more.","Ek hi call: todta hai, tag karta hai, aur bhi bahut."],
["",""],
["for word in doc:",""],
["    print(word.text, word.pos_, word.tag_, spacy.explain(word.tag_))","<b>pos_</b> is the simple tag, <b>tag_</b> the detailed one. Do not forget the underscore.","<b>pos_</b> simple tag hai, <b>tag_</b> detail wala. Underscore mat bhoolna."]],
out:"I PRON PRP pronoun, personal\nwill AUX MD verb, modal auxiliary\ngoogle VERB VB verb, base form\nabout ADP IN conjunction, subordinating or preposition\nfacebook PROPN NNP noun, proper singular"},
["It knew that \"google\" is a verb here, with a small g and all.","Isne samajh liya ki yahan \"google\" verb hai, woh bhi chhote g ke saath."]]},
{h:["Even finer: read and read","Aur baareek: read aur read"],p:[
["These two are spelled the same but spoken differently.","In dono ki spelling same hai par bolne mein alag hain."],
{table:[[["Sentence","Sentence"],["Tag of \"read\"","\"read\" ka tag"],["Spoken as","Bolte hain"]],
["I read books on history",["VBP, present","VBP, present"],"reed"],
["I have read a book on history",["VBN, past participle","VBN, past participle"],"red"]]},
["A text-to-speech app needs this to say it right. Use simple tags (<b>pos_</b>) for most work and for many languages. Use detailed ones (<b>tag_</b>) when tense or number matters.","Text-to-speech app ko sahi bolne ke liye yahi chahiye. Zyaadatar kaam aur kai languages ke liye simple tags (<b>pos_</b>) use karo. Tense ya singular-plural zaroori ho to detail wale (<b>tag_</b>)."]]},
{h:["Bonus: names, for free","Bonus: naam, free mein"],p:[
{code:["names.py","names.py"],rows:[
["doc = nlp(\"Rahul will go to Delhi on 30th March to meet the Google team\")",""],
["for e in doc.ents:","The entities it found.","Jo entities mili."],
["    print(e.text, e.label_)","GPE means a city, state or country.","GPE matlab city, state ya country."]],
out:"Delhi GPE\n30th March DATE\nGoogle ORG"},
["It missed <b>Rahul</b>. Small models have seen few Indian names. For real work use a bigger model (en_core_web_trf) or train it on your own examples.","<b>Rahul</b> chhoot gaya. Chhote models ne Indian naam kam dekhe hain. Asli kaam ke liye bada model (en_core_web_trf) use karo ya apne examples par train karo."],
["To <b>see</b> the grammar as arrows, run <b>spacy.displacy.serve(doc, style=\"dep\")</b> and open the address it prints.","Grammar ko arrows mein <b>dekhne</b> ke liye <b>spacy.displacy.serve(doc, style=\"dep\")</b> chalao aur jo address print ho use kholo."]]}],
mis:[["Writing word.pos instead of word.pos_. Without the underscore you get a number.","word.pos_ ki jagah word.pos likhna. Underscore ke bina number milta hai."],["Removing stop words before tagging. The tagger needs the small words as clues.","Tagging se pehle stop words hatana. Tagger ko chhote words clue ke liye chahiye."],["Lowercasing first. Capital letters help it find names.","Pehle lowercase karna. Capital letters se naam dhoondhna aasaan hota hai."]],
tasks:[
{mc:["In \"She will book a table\", what is \"book\"?","\"She will book a table\" mein \"book\" kya hai?"],o:["VERB","NOUN","ADJ","DET"],a:0,why:["It is something she will do.","Yeh kuch hai jo woh karegi."]},
{fill:["Print the simple tag of each word.","Har word ka simple tag print karo."],code:"for word in nlp(\"I left the room\"):\n    print(word.text, word.___)",a:[["pos_"]],why:["pos_ with the underscore gives the text version.","Underscore wala pos_ text deta hai."],hint:["Three letters and an underscore.","Teen letters aur ek underscore."]},
{mc:["Which step helps the lemmatizer turn \"running\" into \"run\"?","Kaunsa step lemmatizer ko \"running\" se \"run\" banane mein madad karta hai?"],o:["POS tagging","TF-IDF",["Removing emoji","Emoji hatana"],["Sorting words","Words sort karna"]],a:0,why:["Once it knows \"running\" is a verb, it can look it up.","\"running\" verb hai yeh pata chale to dhoondh leta hai."]}],
iq:[
[["What is POS tagging and where have you used it?","POS tagging kya hai aur kahan use kiya?"],["Labelling each word with its grammatical role in context. Uses: better lemmatization, keyword extraction, name finding, word sense. spaCy gives it as token.pos_.","Har word ko context mein uska grammar role dena. Use: behtar lemmatization, keywords nikalna, naam dhoondhna, word ka sahi matlab. spaCy mein token.pos_."]],
[["Difference between pos_ and tag_ in spaCy?","spaCy mein pos_ aur tag_ mein fark?"],["pos_ is the coarse universal tag, such as VERB, and works across languages. tag_ is the detailed one, such as VBD for past tense.","pos_ mota universal tag hai, jaise VERB, aur sab languages mein chalta hai. tag_ detail wala hai, jaise past tense ke liye VBD."]]],
recap:[["A word's job depends on its neighbours.","Word ka kaam uske padosiyon par depend karta hai."],["spaCy: nlp(text), then word.pos_.","spaCy: nlp(text), phir word.pos_."],["Tag first, clean later.","Pehle tag karo, baad mein saaf."]]});

L.push({id:"hmm",s:4,v:[V.pos],
t:["How a tagger thinks: HMM","Tagger kaise sochta hai: HMM"],
goal:["Work out tag probabilities by hand from five sentences.","Paanch sentences se tag ki probabilities haath se nikaalo."],
b:[
{h:["The idea","Idea"],p:[
["How can a program know that \"will\" is a name in one place and a helping verb in another? The classic answer is the ~Hidden Markov Model~ (HMM). It weighs two clues:","Program kaise jaanta hai ki \"will\" ek jagah naam hai aur doosri jagah helping verb? Classic jawab hai ~Hidden Markov Model~ (HMM). Woh do clues tolta hai:"],
["<ul><li><b>The word itself:</b> how often is \"will\" a noun? This is the ~emission probability~.</li><li><b>The tag before it:</b> after a noun, how often comes a verb? This is the ~transition probability~.</li></ul>","<ul><li><b>Word khud:</b> \"will\" kitni baar noun hota hai? Yeh ~emission probability~ hai.</li><li><b>Usse pehle wala tag:</b> noun ke baad kitni baar verb aata hai? Yeh ~transition probability~ hai.</li></ul>"],
{like:[["guessing the weather from clothes","kapdon se mausam guess karna"],["Your roommate comes home each day and you see only the clothes: raincoat, T-shirt, raincoat. The weather is hidden. You guess it from two things: people wear raincoats when it rains (emission), and a rainy day is often followed by another (transition). In our case the words are the clothes and the tags are the weather.","Aapka roommate roz ghar aata hai aur aapko sirf kapde dikhte hain: raincoat, T-shirt, raincoat. Mausam chhupa hai. Aap do cheezon se guess karte ho: baarish mein log raincoat pehente hain (emission), aur baarish ke agle din aksar phir baarish hoti hai (transition). Yahan words kapde hain aur tags mausam."]]}]},
{h:["Our training data","Hamara training data"],p:[
["Five sentences, tagged by a person. N is a noun or name, V a verb, M a helping verb such as can or will.","Paanch sentences, insaan ne tag kiye. N noun ya naam, V verb, M helping verb jaise can ya will."],
{fig:(b,F)=>[[["S","x"],"Nitesh/N","loves/V","campusx/N",["E","x"]],[["S","x"],["Can/M","b"],"Nitesh/N","google/V","campusx/N",["E","x"]],[["S","x"],["Will/M","b"],"Ankita/N","google/V","campusx/N",["E","x"]],[["S","x"],"Ankita/N","loves/V",["will/N","a"],["E","x"]],[["S","x"],["Will/N","a"],"loves/V","google/N",["E","x"]]].map(r=>F.tokens(r.map(x=>x[0]==="S"||x[0]==="E"?x[0]:x))).join(""),cap:["S is the start and E the end of a sentence. Will is a helping verb in the third one, and a person in the last two.","S sentence ka start aur E end hai. Teesre mein Will helping verb hai, aur aakhri do mein ek insaan."]}]},
{h:["Clue 1: emission","Clue 1: emission"],p:[
["Of all the nouns, how many are \"will\"? Count and divide.","Saare nouns mein se kitne \"will\" hain? Gino aur divide karo."],
{math:"P(word | tag) = times this word has this tag ÷ times the tag appears"},
["There are 10 nouns, 2 modals and 5 verbs.","10 nouns, 2 modals aur 5 verbs hain."],
{fig:(b,F)=>F.matrix(["N (10)","M (2)","V (5)"],[["nitesh",["2/10 = 0.2",0,0]],["ankita",["2/10 = 0.2",0,0]],["campusx",["3/10 = 0.3",0,0]],["will",["2/10 = 0.2","1/2 = 0.5",0]],["google",["1/10 = 0.1",0,"2/5 = 0.4"]],["can",[0,"1/2 = 0.5",0]],["loves",[0,0,"3/5 = 0.6"]]],(i,j)=>i===3&&j<2||i===4&&j!==1),cap:["Check a column: it must add up to 1. Highlighted words have two possible tags, and those are the hard ones.","Column check karo: jod 1 hona chahiye. Highlight wale words ke do tags ho sakte hain, mushkil wahi hain."]}]},
{h:["Clue 2: transition","Clue 2: transition"],p:[
["Now ignore the words and look only at the tags. After each tag, what comes next?","Ab words bhool jao, sirf tags dekho. Har tag ke baad kya aata hai?"],
{math:"P(next tag | tag) = times this pair appears ÷ times the first tag appears"},
{fig:(b,F)=>F.matrix(["→ N","→ M","→ V","→ E"],[["S",["3/5 = 0.6","2/5 = 0.4",0,0]],["N",[0,0,"5/10 = 0.5","5/10 = 0.5"]],["M",["2/2 = 1",0,0,0]],["V",["5/5 = 1",0,0,0]]]),cap:["Read a row: a noun is followed by a verb half the time, and ends the sentence the other half.","Row padho: noun ke baad aadhi baar verb aata hai, aur aadhi baar sentence khatam."]},
["M → N is 1 here because both of our \"can/will\" sentences are questions (\"Can Nitesh...\"). With more data you would also see \"Nitesh will <b>go</b>\", so M → V too. A small training set gives a narrow view.","Yahan M → N 1 hai kyunki hamare dono \"can/will\" wale sentences sawaal hain (\"Can Nitesh...\"). Zyaada data hota to \"Nitesh will <b>go</b>\" bhi milta, yaani M → V bhi. Chhota training set chhoti duniya dikhata hai."]]},
{h:["Put them together","Dono ko jodo"],p:[
["The score of one full tagging is every emission times every transition along the way. For \"Will will google campusx\" tagged M N V N:","Ek poori tagging ka score = raaste ke saare emission × saare transition. \"Will will google campusx\" ko M N V N maan kar:"],
{math:"0.4×0.5 &nbsp;×&nbsp; 1×0.2 &nbsp;×&nbsp; 0.5×0.4 &nbsp;×&nbsp; 1×0.3 &nbsp;×&nbsp; 0.5 = <b>0.0012</b>"},
["Each pair is transition × emission, and the last 0.5 is N → E. The best tagging is the one with the highest score. But who will try them all? That is the next lesson.","Har jodi transition × emission hai, aur aakhri 0.5 N → E hai. Sabse achhi tagging woh hai jiska score sabse zyaada. Par saari kaun try karega? Woh agla lesson hai."]]}],
mis:[["Swapping the two. Emission links a tag to a word. Transition links a tag to the next tag.","Dono ko ulta kar dena. Emission tag ko word se jodta hai. Transition tag ko agle tag se."],["Dividing by the wrong total. For P(will | N), divide by the number of nouns, not by how often \"will\" appears.","Galat total se divide karna. P(will | N) mein nouns ki ginti se divide karo, \"will\" ki ginti se nahi."]],
tasks:[
{mc:["\"google\" is a verb 2 times, and there are 5 verbs. P(google | V)?","\"google\" 2 baar verb hai, aur kul 5 verbs hain. P(google | V)?"],o:["0.4","2.5","0.1","0.5"],a:0,why:["2 ÷ 5 = 0.4.","2 ÷ 5 = 0.4."]},
{mc:["P(V | N) = 0.5 tells you...","P(V | N) = 0.5 batata hai ki..."],o:[["after a noun, a verb comes half the time","noun ke baad aadhi baar verb aata hai"],["half of all words are verbs","aadhe words verb hain"],["a noun is half a verb","noun aadha verb hai"],["verbs come before nouns","verb noun se pehle aata hai"]],a:0,why:["It is a transition, from one tag to the next.","Yeh transition hai, ek tag se agle tag tak."]},
{mc:["What is \"hidden\" in this Hidden Markov Model?","Is Hidden Markov Model mein \"hidden\" kya hai?"],o:[["The tags","Tags"],["The words","Words"],["The dictionary","Dictionary"],["The spaces","Spaces"]],a:0,why:["You see the words. You must guess the tags.","Words dikhte hain. Tags guess karne padte hain."]},
{mc:["Practice from the notes: \"Dogs/N bark/V loudly/ADV\" and \"The/DET bark/N is/V rough/ADJ\". P(bark | N)?","Notes se practice: \"Dogs/N bark/V loudly/ADV\" aur \"The/DET bark/N is/V rough/ADJ\". P(bark | N)?"],o:["0.5","1","0.25","0"],a:0,why:["Two nouns, dogs and bark. One of them is bark.","Do nouns hain, dogs aur bark. Unme se ek bark hai."]}],
iq:[
[["Emission vs transition probability?","Emission aur transition probability mein fark?"],["Emission: P(word | tag), how likely a tag is to produce this word. Transition: P(tag | previous tag), how likely one tag is to follow another. Both come from counting tagged text.","Emission: P(word | tag), yeh tag yeh word kitna deta hai. Transition: P(tag | pichla tag), ek tag ke baad doosra kitna aata hai. Dono tagged text gin kar milte hain."]],
[["What is the Markov assumption?","Markov assumption kya hai?"],["The next tag depends only on the current one, not on the whole history. It is not fully true for language, but it makes the maths possible.","Agla tag sirf abhi wale tag par depend karta hai, poori history par nahi. Language ke liye poora sach nahi, par isse maths mumkin hota hai."]]],
recap:[["Two clues: the word, and the tag before it.","Do clues: word, aur usse pehle wala tag."],["Both are just counts divided by totals.","Dono bas ginti ÷ total hain."],["Multiply along the path to score a tagging.","Tagging ka score = raaste ke saare numbers multiply."]]});

L.push({id:"viterbi",s:4,v:[V.pos],
t:["Viterbi: the smart shortcut","Viterbi: smart shortcut"],
goal:["Find the best tags without trying every combination.","Har combination try kiye bina best tags dhoondho."],
b:[
{h:["The idea","Idea"],p:[
["\"Will will google campusx\" has 4 words and 3 possible tags for each. That is 3 × 3 × 3 × 3 = 81 taggings to check. Fine for a computer. Now a normal case: 20 words and 45 tags.","\"Will will google campusx\" mein 4 words hain aur har ek ke 3 tags ho sakte hain. Yaani 3 × 3 × 3 × 3 = 81 taggings. Computer ke liye theek. Ab normal case: 20 words aur 45 tags."],
{table:[[["Tags","Tags"],["Words","Words"],["Try everything","Sab try karo"],["Viterbi","Viterbi"]],
["3","4","81","4 × 3² = 36"],["45","10","3.4 × 10¹⁶","10 × 45² = 20,250"],["45","20","1.2 × 10³³","20 × 45² = 40,500"]]},
["The first way would outlive the universe. The ~Viterbi algorithm~ takes a blink.","Pehla tareeka universe ki umar se zyaada time lega. ~Viterbi algorithm~ palak jhapakte kar deta hai."],
{like:[["the best route from Pune to Delhi","Pune se Delhi ka best route"],["You go through some town at each stage. If you already know the best way to reach Indore, forget every other way to Indore. Whatever you do after Indore, those are never better. So at each stage keep <b>one best route per town</b>. That is all Viterbi does, with tags for towns.","Har stage par aap kisi sheher se guzarte ho. Agar Indore pahunchne ka best raasta pata hai, to Indore ke baaki raaste bhool jao. Indore ke baad kuch bhi karo, woh kabhi behtar nahi honge. To har stage par <b>har sheher ka ek best raasta</b> rakho. Viterbi bas yahi karta hai, sheher ki jagah tags ke saath."]]}]},
{h:["Walk through it","Chal kar dekho"],p:[
["Numbers come from the two tables of the last lesson. Each cell is the best score for ending at that tag. Press the button and check each product yourself.","Numbers pichle lesson ke do tables se hain. Har cell us tag par khatam hone ka best score hai. Button dabao aur har product khud check karo."],
{demo:D.vit},
["The rule for each cell: <b>best score before × transition × emission</b>. Take the largest one, and remember where you came from.","Har cell ka rule: <b>pichla best score × transition × emission</b>. Sabse bada lo, aur yaad rakho kahan se aaye."]]},
{h:["The answer","Jawab"],p:[
{fig:(b,F)=>F.flow([["Will","M"],["will","N"],["google","V"],["campusx","N"]]),cap:["In words: is it true that a person called Will will google campusx? The first \"Will\" asks the question, the second is the person.","Yaani: kya Will naam ka insaan campusx ko google karega? Pehla \"Will\" sawaal poochta hai, doosra insaan hai."]},
["We checked all 81 combinations by program too. Exactly one has a score above zero, and it is this one.","Humne program se saare 81 combinations bhi check kiye. Sirf ek ka score zero se upar hai, aur woh yahi hai."]]},
{h:["The code, line by line","Code, line by line"],p:[
["Counting and Viterbi together, in plain Python.","Ginti aur Viterbi dono, plain Python mein."],
{code:["viterbi.py","viterbi.py"],rows:[
["from collections import Counter",""],
["",""],
["data = [\"nitesh/N loves/V campusx/N\", \"can/M nitesh/N google/V campusx/N\",",""],
["        \"will/M ankita/N google/V campusx/N\", \"ankita/N loves/V will/N\",",""],
["        \"will/N loves/V google/N\"]","The five sentences.","Wahi paanch sentences."],
["",""],
["count, emit, move = Counter(), Counter(), Counter()","How often each tag, tag with word, and tag pair appears.","Har tag, tag aur word, aur tag ke jode kitni baar aaye."],
["for line in data:",""],
["    prev = \"S\"; count[\"S\"] += 1",""],
["    for item in line.split():",""],
["        word, tag = item.split(\"/\")",""],
["        count[tag] += 1; emit[tag, word] += 1; move[prev, tag] += 1",""],
["        prev = tag",""],
["    move[prev, \"E\"] += 1","The last tag goes to the end.","Aakhri tag end par jaata hai."],
["",""],
["E = lambda word, tag: emit[tag, word] / count[tag]","Emission.","Emission."],
["T = lambda a, b: move[a, b] / count[a]","Transition.","Transition."],
["",""],
["def viterbi(words, tags=\"NMV\"):",""],
["    best = {t: (T(\"S\", t) * E(words[0], t), [t]) for t in tags}","First word: start × emission. Store the score and the path.","Pehla word: start × emission. Score aur raasta rakho."],
["    for word in words[1:]:",""],
["        best = {t: max((p * T(prev, t) * E(word, t), path + [t])","For each tag, try every tag before it...","Har tag ke liye pichle har tag se try karo..."],
["                       for prev, (p, path) in best.items()) for t in tags}","...and keep only the best path.","...aur sirf best raasta rakho."],
["    return max((p * T(t, \"E\"), path) for t, (p, path) in best.items())","Finish with the step to the end.","End wale step ke saath khatam."],
["",""],
["score, path = viterbi(\"will will google campusx\".split())",""],
["print(round(score, 4), path)",""]],
out:"0.0012 ['M', 'N', 'V', 'N']"}]},
{h:["Is this still used?","Kya yeh aaj bhi use hota hai?"],p:[
["spaCy and other modern taggers use neural networks, which look at the whole sentence and handle new words. In our model a word it never saw has emission 0, and one zero wipes out the whole path. The usual patch is ~smoothing~: give unseen words a tiny chance instead of zero.","spaCy aur naye taggers neural networks use karte hain, jo poora sentence dekhte hain aur naye words sambhal lete hain. Hamare model mein jo word kabhi nahi dekha uska emission 0 hai, aur ek zero poora raasta mita deta hai. Iska ilaaj ~smoothing~ hai: unseen words ko zero ke badle thoda sa chance do."],
["The idea of keeping only the best path so far lives on. You will meet it again in speech recognition, in GPS, and in interviews, under the name ~dynamic programming~.","Ab tak ka best raasta hi rakhne wala idea zinda hai. Speech recognition, GPS aur interviews mein phir milega, naam hai ~dynamic programming~."]]}],
mis:[["Picking the best tag at each word and ignoring the rest. The best start can lead to a dead end. Keep one path for each tag.","Har word par sirf best tag chunna aur baaki chhod dena. Best shuruaat aage jaakar band gali ho sakti hai. Har tag ka ek raasta rakho."],["Forgetting to store where each score came from. Without that you cannot walk back.","Yeh na rakhna ki score kahan se aaya. Uske bina wapas nahi ja sakte."]],
tasks:[
{mc:["5 words, 4 tags. How many combinations if you try everything?","5 words, 4 tags. Sab try karo to kitne combinations?"],o:["1,024","20","625","80"],a:0,why:["4 × 4 × 4 × 4 × 4 = 1,024.","4 × 4 × 4 × 4 × 4 = 1,024."]},
{mc:["Best score so far 0.2, transition 0.5, emission 0.4. New score?","Ab tak ka best 0.2, transition 0.5, emission 0.4. Naya score?"],o:["0.04","1.1","0.2","0.4"],a:0,why:["0.2 × 0.5 × 0.4 = 0.04.","0.2 × 0.5 × 0.4 = 0.04."]},
{mc:["Two paths reach tag N with scores 0.03 and 0.01. What does Viterbi keep?","Do raaste tag N par 0.03 aur 0.01 se pahunche. Viterbi kya rakhega?"],o:["0.03","0.01",["Both","Dono"],["Their sum","Dono ka jod"]],a:0,why:["The weaker path can never win later, so drop it now.","Kamzor raasta aage kabhi nahi jeetega, abhi hata do."]},
{order:["Put Viterbi's steps in order.","Viterbi ke steps ko order mein lagao."],o:[["Score each tag for the first word","Pehle word ke har tag ka score"],["For the next word, keep the best path to each tag","Agle word par har tag ka best raasta rakho"],["At the last word, pick the highest score","Aakhri word par sabse bada score chuno"],["Walk back along the path","Raaste par peeche chalo"]],why:["Forward to score, backward to read the answer.","Aage jaakar score, peeche aakar jawab."]}],
iq:[
[["Explain Viterbi to a beginner.","Beginner ko Viterbi samjhao."],["Going word by word, it keeps only the best path to each tag. If a path to a tag is not the best now, it cannot become the best later. The time is words × tags², not tags to the power of words.","Word by word chalte hue har tag tak ka sirf best raasta rakhta hai. Jo raasta abhi best nahi, woh baad mein bhi nahi banega. Time words × tags² lagta hai, tags ki power words nahi."]],
[["What happens with an unknown word in an HMM, and what is the fix?","HMM mein unknown word aaye to kya hota hai, aur fix kya hai?"],["Its emission is zero, so every path becomes zero. Use smoothing, or clues such as endings (-ing, -ly) and capital letters.","Uska emission zero hai, to har raasta zero. Smoothing karo, ya clues lo jaise ending (-ing, -ly) aur capital letters."]]],
recap:[["Trying everything grows too fast.","Sab try karna bahut tezi se badhta hai."],["Keep one best path per tag, word by word.","Har word par, har tag ka ek best raasta rakho."],["This is dynamic programming at work.","Yahi dynamic programming hai."]]});

L.push({id:"quora-features",s:4,v:[V.quora],
t:["Project: are two questions the same?","Project: kya do questions same hain?"],
goal:["Turn a pair of questions into 22 smart numbers.","Do questions ko 22 smart numbers mein badlo."],
b:[
{h:["The problem","Problem"],p:[
["Quora had a headache. People ask the same thing in different words, so good answers get scattered over ten pages. They put a contest on Kaggle: given two questions, say if they are ~duplicates~.","Quora pareshan tha. Log ek hi baat alag words mein poochte hain, to achhe jawab das pages par bikhar jaate hain. Unhone Kaggle par contest rakha: do questions dekh kar batao ki ~duplicates~ hain ya nahi."],
{table:[[["Question 1","Question 1"],["Question 2","Question 2"],["Same?","Same?"]],
["Who is the Prime Minister of India?","Who is the current Prime Minister of India?",["Yes","Haan"]],
["Who is the Prime Minister of India?","Who is the Prime Minister of Pakistan?",["No","Nahi"]]]},
["See the trap? The second pair shares almost every word and still is a different question. This project uses everything you have learned, and it looks great on a resume because you can explain every step.","Trap dikha? Doosre jode mein lagbhag saare words same hain, phir bhi question alag hai. Is project mein ab tak ka sab kuch lagta hai, aur resume par achha lagta hai kyunki aap har step samjha sakte ho."]]},
{h:["Look at the data first","Pehle data dekho"],p:[
["Before any model, spend an hour with the data. Here is what the CampusX lecture found in the Kaggle file <b>train.csv</b>.","Model se pehle data ke saath ek ghanta bitao. CampusX lecture mein Kaggle ki file <b>train.csv</b> mein yeh mila."],
{table:[[["Question to ask","Kya poochna hai"],["Answer","Jawab"]],
[["How many pairs?","Kitne jode?"],"404,290"],
[["Anything missing?","Kuch missing hai?"],["3 empty questions. Drop those rows","3 khaali questions. Woh rows hatao"]],
[["Are the classes even?","Classes barabar hain?"],["No: 63% different, 37% duplicate","Nahi: 63% alag, 37% duplicate"]],
[["Do questions repeat?","Questions repeat hote hain?"],["Yes, 111,780 appear more than once","Haan, 111,780 ek se zyaada baar aate hain"]]]},
["The second last row gives you a line to beat: a model that always says \"different\" is already 63% right.","Upar se teesri row aapko ek line deti hai jise paar karna hai: jo model hamesha \"alag\" bole woh pehle hi 63% sahi hai."]]},
{h:["Baseline: bag of words","Baseline: bag of words"],p:[
["Take the 3,000 most common words. Count them in question 1, count them in question 2, put both rows side by side: 6,000 numbers. A Random Forest on 30,000 pairs gave <b>74.2%</b>.","3,000 sabse common words lo. Question 1 mein gino, question 2 mein gino, dono rows ko saath rakho: 6,000 numbers. 30,000 jodon par Random Forest ne <b>74.2%</b> diya."],
["Better than 63%, but the model never sees the main thing: <b>how the two questions relate</b>. So we tell it.","63% se behtar, par model ko asli baat dikhti hi nahi: <b>dono questions ka rishta</b>. To hum bata dete hain."]]},
{h:["Smart numbers by hand","Haath se smart numbers"],p:[
{like:[["comparing two shopping lists","do shopping lists compare karna"],["You would not read them out word by word. You would ask: how many items are common? Are both about the same length? Do they start with the same thing? Each question like that becomes one ~feature~.","Aap unhe word by word nahi padhoge. Poochoge: kitni cheezein common hain? Dono ki length lagbhag same hai? Shuruaat same hai? Aisa har sawaal ek ~feature~ ban jaata hai."]]},
{table:[[["Group","Group"],["How many","Kitne"],["What they ask","Kya poochte hain"]],
[["Basic","Basic"],"7",["Lengths, word counts, words in common, share of common words","Length, word count, common words, common words ka hissa"]],
[["Token","Token"],"8",["Overlap of real words (cwc), of stop words (csc), of all words (ctc), same first word, same last word","Asli words (cwc), stop words (csc), saare words (ctc) ka overlap, pehla word same, aakhri word same"]],
[["Length","Length"],"3",["Average length, difference, longest shared piece","Average length, fark, sabse lamba common tukda"]],
[["Fuzzy","Fuzzy"],"4",["How many letters must change to turn one into the other","Ek ko doosra banane mein kitne letters badalne padenge"]]]},
["Try your own pairs. These are eight of the 22.","Apne jode try karo. Yeh 22 mein se aath hain."],
{demo:D.quora},
["<b>_min</b> divides by the shorter question, <b>_max</b> by the longer one. For \"What is the capital of India?\" and \"Which city is the capital of India country?\" the real words are {capital, india} and {city, capital, india, country}. Two are common, so cwc_min = 2 ÷ 2 = 1 and cwc_max = 2 ÷ 4 = 0.5.","<b>_min</b> chhote question se divide karta hai, <b>_max</b> bade se. \"What is the capital of India?\" aur \"Which city is the capital of India country?\" ke asli words hain {capital, india} aur {city, capital, india, country}. Do common hain, to cwc_min = 2 ÷ 2 = 1 aur cwc_max = 2 ÷ 4 = 0.5."],
["Now press \"Same meaning, new words\". Good coder and great programmer share no real words, so cwc drops to 0. Counting cannot see meaning. That is the wall you will hit around 80%.","Ab \"Matlab same, words naye\" dabao. Good coder aur great programmer mein ek bhi asli word common nahi, to cwc 0. Ginti matlab nahi dekh sakti. Isi deewar se aap 80% ke aas-paas takraoge."]]},
{h:["Fuzzy matching","Fuzzy matching"],p:[
["~Edit distance~ counts the single-letter changes between two texts. teh → the takes 2. The <b>rapidfuzz</b> library turns it into a score from 0 to 100, in four flavours. (The lecture uses fuzzywuzzy, the older slower version with the same functions.)","~Edit distance~ do texts ke beech ek-ek letter ke badlaav ginta hai. teh → the mein 2 lagte hain. <b>rapidfuzz</b> library ise 0 se 100 ka score bana deti hai, chaar tareekon se. (Lecture mein fuzzywuzzy hai, wahi functions ka purana slow version.)"],
{table:[[["Function","Function"],["Good at","Kis mein achha"],["Example","Example"],["Score","Score"]],
["ratio",["Plain comparison","Seedha comparison"],"machine learning is what / what is machine learning","67"],
["token_sort_ratio",["Same words, new order","Words same, order naya"],["the same pair","wahi joda"],"100"],
["partial_ratio",["One inside the other","Ek doosre ke andar"],"What is AI / What is AI and how does it work?","100"],
["token_set_ratio",["Extra words on one side","Ek taraf extra words"],"PM of India? / current PM of India?","100"]]},
{note:["The third row shows why no single score is enough. partial_ratio says 100, yet \"What is AI\" and \"how does it work\" are not the same question. The model learns how far to trust each number.","Teesri row dikhati hai ki ek score kaafi kyun nahi. partial_ratio 100 bolta hai, par \"What is AI\" aur \"how does it work\" same question nahi hain. Kis number par kitna bharosa karna hai, yeh model seekhta hai."]}]}],
mis:[["Starting with 404,290 rows on a laptop. Begin with 30,000, get everything working, then grow.","Laptop par 404,290 rows se shuru karna. 30,000 se shuru karo, sab chala lo, phir badhao."],["Dividing by zero when a question has only stop words. Always guard against it.","Question mein sirf stop words hon to zero se divide ho jaana. Iska dhyaan hamesha rakho."]],
tasks:[
{mc:["Real words: {best, budget, laptop} and {cheap, budget, laptop}. cwc_min?","Asli words: {best, budget, laptop} aur {cheap, budget, laptop}. cwc_min?"],o:["0.67","1","0.5","0.33"],a:0,why:["2 common ÷ 3 in the shorter set.","2 common ÷ chhote set ke 3."]},
{mc:["Which score ignores word order?","Kaunsa score word order ko ignore karta hai?"],o:["token_sort_ratio","ratio","partial_ratio","edit distance"],a:0,why:["It sorts the words first, then compares.","Pehle words sort karta hai, phir compare."]},
{mc:["63% of the pairs are different. What accuracy does \"always say different\" get?","63% jode alag hain. \"Hamesha alag bolo\" ki accuracy?"],o:["63%","37%","50%","0%"],a:0,why:["Any real model must beat this.","Har asli model ko isse aage jaana hai."]},
{fill:["Count the common words of two sets.","Do sets ke common words gino."],code:"a, b = set(q1.split()), set(q2.split())\ncommon = len(a ___ b)",a:[["&"]],why:["& keeps what is in both sets.","& woh rakhta hai jo dono sets mein hai."],hint:["One symbol. It means and.","Ek symbol. Matlab and."]}],
iq:[
[["Why did hand-made features help over bag of words?","Bag of words ke upar haath ke features ne madad kyun ki?"],["Bag of words describes each question alone. The task is about the relation between two questions, and overlap features state that directly.","Bag of words har question ko akela dikhata hai. Task do questions ke rishte ka hai, aur overlap features wahi seedha batate hain."]],
[["What is Levenshtein distance?","Levenshtein distance kya hai?"],["The least number of single-character inserts, deletes or replaces that turn one string into the other. Used in spell check and fuzzy matching.","Ek string ko doosri banane ke liye kam se kam kitne single-character insert, delete ya replace. Spell check aur fuzzy matching mein use hota hai."]]],
recap:[["Explore the data and find the lazy baseline first.","Pehle data dekho aur aalsi baseline nikaalo."],["Features should describe the relation, not only the parts.","Features rishta batayein, sirf tukde nahi."],["Each feature is a simple question about the pair.","Har feature jode ke baare mein ek simple sawaal hai."]]});

L.push({id:"quora-ship",s:4,v:[V.quora],
t:["Train it and put it online","Train karo aur online daalo"],
goal:["Turn the 22 numbers into a working web app anyone can open.","22 numbers se ek web app banao jise koi bhi khol sake."],
b:[
{h:["Three small files","Teen chhoti files"],p:[
["Put all three in one folder, next to <b>train.csv</b>. The file is on Kaggle under \"Quora Question Pairs\" and needs a free account.","Teeno ko ek folder mein rakho, <b>train.csv</b> ke saath. File Kaggle par \"Quora Question Pairs\" mein hai, free account chahiye."],
{fig:(b,F)=>F.flow([["helper.py",b(["22 features + counts","22 features + counts"])],["train.py",b(["learns, saves the model","seekhta hai, model save karta hai"])],["model.joblib",b(["the saved brain","save kiya hua dimaag"])],["app.py",b(["the web page","web page"])]]),cap:["helper.py is used by both train.py and app.py. That is the safest way to treat live questions exactly like training questions.","helper.py ko train.py aur app.py dono use karte hain. Live questions ke saath bilkul training jaisa bartav karne ka yahi sabse safe tareeka hai."]},
{snip:["Terminal","Terminal"],src:"pip install pandas scikit-learn nltk rapidfuzz streamlit joblib\npython -c \"import nltk; nltk.download('stopwords')\""}]},
{h:["1. helper.py: the features","1. helper.py: features"],p:[
{snip:["helper.py","helper.py"],src:HELPER,out:HELPER_OUT},
["Those are the 22 numbers for the capital of India pair, in the order of the groups. Find the 1.0 and 0.5 you worked out in the last lesson.","Yeh capital of India wale jode ke 22 numbers hain, groups ke order mein. Pichle lesson ke 1.0 aur 0.5 dhoondho."]]},
{h:["2. train.py: learn and save","2. train.py: seekho aur save karo"],p:[
{code:["train.py","train.py"],rows:[
["import joblib",""],["import pandas as pd",""],["from sklearn.ensemble import RandomForestClassifier",""],["from sklearn.feature_extraction.text import CountVectorizer",""],["from sklearn.metrics import accuracy_score, confusion_matrix, log_loss",""],["from sklearn.model_selection import train_test_split",""],["from helper import build",""],["",""],
["df = pd.read_csv(\"train.csv\").dropna().sample(30000, random_state=2)","Drop the 3 broken rows, take 30,000 pairs.","3 kharab rows hatao, 30,000 jode lo."],
["train, test = train_test_split(df, test_size=0.2, random_state=1)","Split <b>before</b> counting any words.","Words ginne se <b>pehle</b> split karo."],["",""],
["cv = CountVectorizer(max_features=3000)",""],
["cv.fit(pd.concat([train.question1, train.question2]))","One vocabulary, learned from both columns of the training part.","Ek vocabulary, training hisse ke dono columns se."],["",""],
["X_train = build(train.question1, train.question2, cv)","22 + 3000 + 3000 = 6,022 columns.","22 + 3000 + 3000 = 6,022 columns."],
["X_test = build(test.question1, test.question2, cv)",""],["",""],
["model = RandomForestClassifier(n_jobs=-1, random_state=42)","A Random Forest is many decision trees that vote. <b>n_jobs=-1</b> uses all CPU cores.","Random Forest matlab bahut saare decision trees jo vote karte hain. <b>n_jobs=-1</b> saare CPU cores use karta hai."],
["model.fit(X_train, train.is_duplicate)",""],["",""],
["chance = model.predict_proba(X_test)[:, 1]","A chance from 0 to 1 instead of a flat yes or no.","Seedhe haan/nahi ke badle 0 se 1 tak chance."],
["print(\"accuracy\", accuracy_score(test.is_duplicate, chance >= 0.5))",""],
["print(\"log loss\", log_loss(test.is_duplicate, chance))",""],
["print(confusion_matrix(test.is_duplicate, chance >= 0.5))",""],["",""],
["joblib.dump((model, cv), \"model.joblib\")","Save both. The model is useless without the vocabulary it learned.","Dono save karo. Vocabulary ke bina model bekaar hai."]]},
{fig:(b,F)=>F.bars([[b(["Always \"different\"","Hamesha \"alag\""]),63.1,2],[b(["Bag of words","Bag of words"]),74.2],[b(["+ 7 basic","+ 7 basic"]),76.8],[b(["+ all 22","+ saare 22"]),80]],{title:b(["Random Forest on 30,000 pairs, % correct","30,000 jodon par Random Forest, % sahi"]),max:100,fmt:v=>v===80?b(["about 80%","kareeb 80%"]):v+"%",lw:112}),cap:["Scores from the CampusX lecture. Yours will be close, not identical.","Scores CampusX lecture se. Aapke paas-paas honge, bilkul same nahi."]}]},
{h:["Accuracy is not enough: log loss","Accuracy kaafi nahi: log loss"],p:[
["Two models both get a pair wrong. One said 51%, the other said 99%. The second one is worse, because it was so sure. ~Log loss~ punishes being confidently wrong. Lower is better.","Do models ek jode ko galat batate hain. Ek ne 51% kaha, doosre ne 99%. Doosra zyaada bura hai, kyunki use pakka yakeen tha. ~Log loss~ confident galti ki sazaa deta hai. Kam matlab behtar."],
{fig:(b,F)=>F.plot({h:290,x:[0,1],y:[0,4],xt:[0,.25,.5,.75,1],yt:[0,1,2,3,4],xl:b(["Chance the model gave to the right answer","Model ne sahi jawab ko kitna chance diya"]),yl:b(["Penalty","Sazaa"]),alt:"Penalty shoots up as the chance given to the right answer nears zero",lines:[{s:1,d:Array.from({length:60},(_,i)=>{const x=.019+i*.0166;return[x,-Math.log(x)]})}],pts:[{x:.9,y:.105,s:1,l:"0.9 → 0.11",dy:-14,a:"end",dx:18},{x:.51,y:.673,s:1,l:"0.51 → 0.67",dy:-9},{x:.1,y:2.303,s:1,l:"0.1 → 2.30"}]})},
["Now think like Quora. Merging two <b>different</b> questions hides someone's question. Missing a duplicate is only untidy. So a false positive hurts more: ask for a chance of 0.7 or 0.8 before you merge, and use the slider idea from lesson 15 to choose it.","Ab Quora ki tarah socho. Do <b>alag</b> questions ko jod diya to kisi ka question chhup gaya. Duplicate chhoot gaya to bas thoda bikhra hua hai. Yaani false positive zyaada bura hai: jodne se pehle 0.7 ya 0.8 chance maango, aur lesson 15 ke slider wale tareeke se chuno."]]},
{h:["3. app.py: a web page","3. app.py: web page"],p:[
["~Streamlit~ turns a Python script into a web page. No HTML.","~Streamlit~ Python script ko web page bana deta hai. HTML nahi chahiye."],
{code:["app.py","app.py"],rows:[
["import joblib",""],["import streamlit as st",""],["from helper import build","The same function that training used.","Wahi function jo training ne use kiya."],["",""],
["model, cv = joblib.load(\"model.joblib\")",""],["",""],
["st.title(\"Same question or not?\")",""],
["q1 = st.text_input(\"Question 1\")","A text box. q1 holds what the user typed.","Text box. User ne jo likha woh q1 mein."],
["q2 = st.text_input(\"Question 2\")",""],["",""],
["if st.button(\"Check\") and q1 and q2:","Only when clicked, and both boxes are filled.","Tabhi jab click ho, aur dono boxes bhare hon."],
["    chance = model.predict_proba(build([q1], [q2], cv))[0, 1]",""],
["    st.progress(float(chance))","A bar from 0 to 1.","0 se 1 tak ki bar."],
["    st.write(f\"Chance that they are duplicates: {chance:.0%}\")",""]]},
{snip:["Terminal","Terminal"],src:"python train.py\nstreamlit run app.py"},
["Your browser opens with your own AI app in it. Send it to a friend: push the folder to GitHub with a <b>requirements.txt</b>, sign in at share.streamlit.io and pick the repo. It is free. (The lecture uses Heroku, which stopped its free plan in 2022.)","Browser mein aapka apna AI app khulega. Dost ko bhejo: folder ko <b>requirements.txt</b> ke saath GitHub par daalo, share.streamlit.io par sign in karo aur repo chuno. Free hai. (Lecture mein Heroku hai, jiska free plan 2022 mein band ho gaya.)"],
{note:["Two things for the online version. Add <b>nltk.download(\"stopwords\")</b> at the top of helper.py, because the server starts empty. And GitHub refuses files over 100 MB, so if model.joblib is bigger, set <b>max_depth=20</b> in the forest or save with <b>compress=3</b>. Leave train.csv out of the repo.","Online version ke liye do baatein. helper.py ke top par <b>nltk.download(\"stopwords\")</b> daalo, kyunki server khaali shuru hota hai. Aur GitHub 100 MB se badi file nahi leta, to model.joblib bada ho to forest mein <b>max_depth=20</b> lagao ya <b>compress=3</b> se save karo. train.csv repo mein mat daalo."]}]},
{h:["How to go past 80%","80% se aage kaise"],p:[
["Pick one, measure, keep it only if it helps.","Ek chuno, naapo, fayda ho tabhi rakho."],
{table:[[["Idea","Idea"],["Effort","Mehnat"]],
[["Use all 404,290 pairs","Saare 404,290 jode use karo"],["Needs more memory or a cloud machine","Zyaada memory ya cloud machine"]],
[["Stem or lemmatize first","Pehle stem ya lemmatize karo"],["Small","Kam"]],
[["Swap bag of words for TF-IDF weighted word vectors","Bag of words ki jagah TF-IDF weight wale word vectors"],["Medium","Medium"]],
[["Try XGBoost and tune it","XGBoost try karo aur tune karo"],["Small","Kam"]],
[["Sentence embeddings (the sentence-transformers library)","Sentence embeddings (sentence-transformers library)"],["Medium. Biggest jump, because it sees meaning","Medium. Sabse bada fayda, kyunki matlab dikhta hai"]]]},
["That last one is where NLP stands today, and it is your natural next step after this course: Transformers, BERT and large language models.","Aakhri wala hi aaj ka NLP hai, aur is course ke baad aapka agla kadam: Transformers, BERT aur large language models."]]}],
mis:[["Saving only the model and forgetting the vectorizer.","Sirf model save karna aur vectorizer bhool jaana."],["Writing the features twice, once for training and once for the app. The two drift apart and the app gives odd answers.","Features do baar likhna, ek training ke liye, ek app ke liye. Dono alag ho jaate hain aur app ajeeb jawab deta hai."],["Loading a .joblib or .pkl file from a stranger. Opening one can run code on your computer.","Kisi anjaan ki .joblib ya .pkl file load karna. Kholne se hi aapke computer par code chal sakta hai."]],
tasks:[
{mc:["The answer is \"duplicate\". Which prediction gets the biggest log loss?","Sahi jawab \"duplicate\" hai. Kis prediction ka log loss sabse zyaada?"],o:["0.1","0.51","0.9","0.99"],a:0,why:["It was almost sure of the wrong answer.","Use galat jawab par lagbhag pakka yakeen tha."]},
{fill:["Save the model together with its vectorizer.","Model ko vectorizer ke saath save karo."],code:"joblib.___((model, cv), \"model.joblib\")\n# later, in the app\nmodel, cv = joblib.___(\"model.joblib\")",a:[["dump"],["load"]],why:["dump writes, load reads.","dump likhta hai, load padhta hai."],hint:["Put it down, then pick it up.","Pehle utaaro, phir uthao."]},
{mc:["Why does app.py import build from helper.py and not copy the code?","app.py code copy karne ke badle helper.py se build import kyun karta hai?"],o:[["So live text gets the same features as training","Taaki live text ko training wale features milein"],["Because Streamlit needs it","Streamlit maangta hai"],["To make the page faster","Page fast karne ke liye"],["To hide the code","Code chhupane ke liye"]],a:0,why:["One function, one truth.","Ek function, ek sach."]},
{order:["Put the project in order.","Project ko order mein lagao."],o:[["Explore the data","Data dekho"],["Build a baseline","Baseline banao"],["Add features","Features jodo"],["Train and measure","Train karo aur naapo"],["Save the model","Model save karo"],["Build the app","App banao"]],why:["The same pipeline as lesson 4.","Wahi lesson 4 wala pipeline."]}],
iq:[
[["Walk me through your NLP project.","Apna NLP project samjhao."],["Problem and why it matters, the data and its imbalance, baseline 74%, the features that took it to about 80%, why you watched false positives, how you deployed it, and what you would do next. Practise this in two minutes.","Problem aur kyun zaroori hai, data aur imbalance, baseline 74%, kaunse features se lagbhag 80% hua, false positives par nazar kyun rakhi, deploy kaise kiya, aur aage kya karoge. Do minute mein bolne ki practice karo."]],
[["Why log loss for this contest?","Is contest mein log loss kyun?"],["The site needs a trustworthy chance, not only yes or no, so it can choose its own cut-off. Log loss rewards honest probabilities.","Site ko sirf haan/nahi nahi, bharose wala chance chahiye, taaki woh apna cut-off chun sake. Log loss imaandaar probability ko inaam deta hai."]]],
recap:[["One helper file for training and app.","Training aur app ke liye ek hi helper file."],["Save the model and the vectorizer together.","Model aur vectorizer saath mein save karo."],["Put it online and talk about it. That is what gets noticed.","Online daalo aur uske baare mein baat karo. Nazar wahi aata hai."]]});

/* ---------- glossary, cheat sheet, projects ---------- */
const WORDS={
"nlp":["Natural Language Processing: teaching computers to work with human language.","Natural Language Processing: computer ko insaani language ke saath kaam karna sikhana."],
"natural language":["A language people speak, like Hindi or English. It grew on its own.","Woh language jo log bolte hain, jaise Hindi ya English. Apne aap bani."],
"text classification":["Putting a label on a text, such as spam or not spam.","Text par label lagana, jaise spam ya not spam."],
"sentiment analysis":["Finding out if a text is positive, negative or neutral.","Pata lagana ki text positive, negative ya neutral hai."],
"named entity recognition":["Finding names, places, dates and amounts inside a text.","Text ke andar se naam, jagah, date aur amount dhoondhna."],
"pos tagging":["Marking each word as noun, verb, adjective and so on.","Har word ko noun, verb, adjective wagairah mark karna."],
"ambiguity":["When one sentence can mean two things.","Jab ek sentence ke do matlab nikal sakein."],
"heuristic":["A practical rule that is good enough, though not perfect. A jugaad.","Kaam chalane wala rule, perfect nahi. Jugaad."],
"regular expression":["A pattern for finding text, such as \"any 10 digits in a row\".","Text dhoondhne ka pattern, jaise \"lagataar koi bhi 10 digits\"."],
"machine learning":["The computer finds the pattern from examples; you do not write the rules.","Computer examples se pattern khud dhoondhta hai; rules aap nahi likhte."],
"deep learning":["Machine learning with many-layered neural networks. It learns its own features.","Kai layers wale neural networks se machine learning. Features khud seekhta hai."],
"vectorization":["Turning text into a list of numbers.","Text ko numbers ki list mein badalna."],
"vector":["A list of numbers, like [2, 0, 1].","Numbers ki list, jaise [2, 0, 1]."],
"pipeline":["Steps joined in a fixed order, where each one feeds the next.","Fixed order mein jude hue steps, ek ka output agle ka input."],
"data augmentation":["Making new training examples by changing old ones a little.","Purane examples ko thoda badal kar naye banana."],
"feature":["One number the model looks at, such as the count of happy words.","Ek number jise model dekhta hai, jaise khush words ki ginti."],
"deploy":["To put your work where real users can use it.","Apna kaam wahan daalna jahan asli users use kar sakein."],
"data drift":["When live data slowly stops looking like the training data.","Jab live data dheere dheere training data jaisa nahi rehta."],
"preprocessing":["Cleaning and preparing text before a model sees it.","Model ko dene se pehle text ko saaf aur taiyaar karna."],
"tokenization":["Cutting text into small pieces.","Text ko chhote tukdon mein kaatna."],
"token":["One piece of text: a word, part of a word, or a punctuation mark.","Text ka ek tukda: word, word ka hissa, ya punctuation."],
"stop word":["A very common word such as the, is, in.","Bahut common word jaise the, is, in."],
"stemming":["Chopping word endings by rule. studies becomes studi.","Rule se word ka end kaatna. studies se studi."],
"lemmatization":["Finding the dictionary form of a word. studies becomes study.","Word ka dictionary wala roop dhoondhna. studies se study."],
"corpus":["All your text taken together.","Aapka saara text milakar."],
"document":["One item of the corpus: a review, a tweet, an article.","Corpus ka ek item: review, tweet ya article."],
"vocabulary":["The list of different words in the corpus.","Corpus ke alag-alag words ki list."],
"one-hot encoding":["A row of zeros with a single 1 at the word's own place.","Zeros ki row jisme word ki apni jagah par ek 1."],
"bag of words":["Describing a text by how often each word appears, ignoring order.","Text ko har word ki ginti se dikhana, order chhod kar."],
"sparse":["Mostly zeros.","Zyaadatar zeros."],
"n-gram":["n words standing side by side. \"not good\" is a 2-gram.","Saath khade n words. \"not good\" ek 2-gram hai."],
"tf-idf":["A score that is high when a word is common in this document and rare in the others.","Score jo tab high hota hai jab word is document mein zyaada aur baaki mein kam ho."],
"word embedding":["A short list of numbers for a word, where similar words get similar numbers.","Word ke liye numbers ki chhoti list, jahan milte-julte words ke numbers milte hain."],
"cosine similarity":["How much two vectors point the same way. 1 is same, 0 is unrelated.","Do vectors kitna ek hi taraf dekhte hain. 1 matlab same, 0 matlab koi rishta nahi."],
"word2vec":["A method from Google (2013) that learns word vectors by guessing neighbouring words.","Google ka tareeka (2013) jo padosi words guess karke word vectors seekhta hai."],
"cbow":["Continuous bag of words: guess the middle word from its neighbours.","Continuous bag of words: padosiyon se beech ka word guess karo."],
"skip-gram":["Guess the neighbours from the middle word.","Beech ke word se padosi guess karo."],
"labelled data":["Examples that come with the right answer.","Examples jinke saath sahi jawab bhi ho."],
"baseline":["A simple first result that later models must beat.","Pehla simple result jise baad ke models ko harana hai."],
"confusion matrix":["A table of what was true against what the model said.","Sach aur model ke jawab ki table."],
"precision":["Of everything the model flagged, the share that was right.","Model ne jo flag kiya, usme se kitna sahi tha."],
"recall":["Of everything it should have found, the share it did find.","Jo milna chahiye tha, usme se kitna mila."],
"f1":["One score that is high only if precision and recall are both high.","Ek score jo tabhi high hota hai jab precision aur recall dono high hon."],
"class imbalance":["When one class has far fewer examples than the other.","Jab ek class ke examples doosri se bahut kam hon."],
"hidden markov model":["A model that guesses hidden tags from visible words, using two kinds of probability.","Model jo dikhne wale words se chhupe tags guess karta hai, do tarah ki probability se."],
"emission probability":["P(word | tag): how likely this tag is to give this word.","P(word | tag): yeh tag yeh word kitna deta hai."],
"transition probability":["P(tag | previous tag): how likely one tag follows another.","P(tag | pichla tag): ek tag ke baad doosra kitna aata hai."],
"viterbi algorithm":["Finds the best sequence by keeping one best path per tag.","Har tag ka ek best raasta rakh kar best sequence dhoondhta hai."],
"dynamic programming":["Solving a big problem by saving the answers of small ones.","Chhote problems ke jawab save karke bada problem solve karna."],
"smoothing":["Giving unseen things a tiny probability instead of zero.","Unseen cheezon ko zero ke badle thodi si probability dena."],
"duplicate":["Here: two questions that ask for the same thing.","Yahan: do questions jo ek hi baat poochte hain."],
"edit distance":["How many single-letter changes turn one text into another.","Ek text ko doosra banane mein kitne single-letter badlaav lagte hain."],
"log loss":["A score that punishes confident wrong answers. Lower is better.","Score jo confident galat jawab ki sazaa deta hai. Kam behtar hai."],
"streamlit":["A Python library that turns a script into a web page.","Python library jo script ko web page bana deti hai."]
};
const CAPS={nlp:"NLP","pos tagging":"POS tagging","tf-idf":"TF-IDF",word2vec:"Word2Vec",cbow:"CBOW",f1:"F1","hidden markov model":"Hidden Markov Model","viterbi algorithm":"Viterbi algorithm"};
const CHEATS=[
["re.sub(r\"<[^>]+>\", \" \", text)","Remove HTML tags.","HTML tags hatao."],
["re.sub(r\"https?://\\S+\", \" \", text)","Remove links.","Links hatao."],
["\" \".join(text.split())","Squeeze extra spaces.","Extra spaces hatao."],
["word_tokenize(text)","Split into words (NLTK).","Words mein todo (NLTK)."],
["sent_tokenize(text)","Split into sentences (NLTK).","Sentences mein todo (NLTK)."],
["set(stopwords.words(\"english\")) - {\"not\"}","Stop words, but keep \"not\".","Stop words, par \"not\" rakho."],
["PorterStemmer().stem(w)","Fast, rough base form.","Fast, kaccha base form."],
["WordNetLemmatizer().lemmatize(w, \"v\")","Real base form of a verb.","Verb ka asli base form."],
["CountVectorizer(ngram_range=(1, 2))","Count words and pairs.","Words aur jode gino."],
["TfidfVectorizer(min_df=3)","TF-IDF, skipping rare words.","TF-IDF, rare words chhod kar."],
["vec.fit_transform(train) / vec.transform(test)","Learn on training text, reuse on the rest.","Training text par seekho, baaki par reuse karo."],
["cosine_similarity(a, b)","How alike two rows are.","Do rows kitni milti hain."],
["Word2Vec(sents, vector_size=100, window=5, sg=1)","Train skip-gram vectors.","Skip-gram vectors train karo."],
["wv.most_similar(\"cricket\")","Nearest words.","Sabse paas ke words."],
["make_pipeline(TfidfVectorizer(), LinearSVC())","A strong text classifier in one line.","Ek line mein mazboot text classifier."],
["train_test_split(X, y, stratify=y)","Keep part of the data for an honest test.","Imaandaar test ke liye data ka hissa alag rakho."],
["classification_report(y_test, pred)","Precision, recall and F1.","Precision, recall aur F1."],
["[(w.text, w.pos_) for w in nlp(text)]","POS tags with spaCy.","spaCy se POS tags."],
["[(e.text, e.label_) for e in nlp(text).ents]","Names, places and dates.","Naam, jagah aur dates."],
["fuzz.token_sort_ratio(a, b)","Compare two texts, ignoring word order.","Word order chhod kar do texts compare karo."],
["joblib.dump((model, vec), \"m.joblib\")","Save the model with its vectorizer.","Model ko vectorizer ke saath save karo."],
["streamlit run app.py","Open your app in the browser.","App ko browser mein kholo."]
];
const PROJECTS=[
{t:["Next word keyboard","Agla word batane wala keyboard"],when:["After lesson 9","Lesson 9 ke baad"],
x:["Build what your phone did ten years ago. Go through 2,000 movie reviews, count which word follows which, and suggest three words for whatever the user typed. Then let it write a sentence on its own. This code wrote \"the film is a few years ago\". Grammar almost works, meaning does not, and now you know why bigger models were needed.","Woh banao jo aapka phone das saal pehle karta tha. 2,000 movie reviews mein gino ki kis word ke baad kaunsa aata hai, aur user ke likhe par teen words suggest karo. Phir use khud sentence likhne do. Is code ne likha: \"the film is a few years ago\". Grammar lagbhag theek, matlab nahi, aur ab aapko pata hai ki bade models kyun chahiye the."],
hints:[["zip(words, words[1:]) gives every pair of neighbours.","zip(words, words[1:]) se har padosi joda milta hai."],["Use a defaultdict(Counter): one counter of next words for each word.","defaultdict(Counter) use karo: har word ke liye agle words ka ek counter."]],file:"keyboard.py",sol:P2},
{t:["Help desk that answers by itself","Khud jawab dene wala help desk"],when:["After lesson 10","Lesson 10 ke baad"],
x:["Write four questions and answers for your college or a shop. When someone types a message, find the closest question and print its answer. If nothing is close, say you do not know. Admitting it is what separates a useful bot from an annoying one.","Apne college ya kisi dukaan ke chaar questions aur jawab likho. Koi message likhe to sabse paas wala question dhoondho aur uska jawab print karo. Kuch paas na ho to bolo ki pata nahi. Yahi baat kaam ke bot ko pareshan karne wale bot se alag karti hai."],
hints:[["Lesson 10 has a search engine. The questions are your pages.","Lesson 10 mein search engine hai. Questions hi aapke pages hain."],["scores.argmax() gives the position of the best match. Look at its score before you answer.","scores.argmax() best match ki position deta hai. Jawab dene se pehle uska score dekho."]],file:"helpdesk.py",sol:P1},
{t:["Message router for a company","Company ke liye message router"],when:["After lesson 15","Lesson 15 ke baad"],
x:["A shop gets messages all day. Send each one to sales, support or billing, pull out the order ID (two capital letters and six digits), and pass it to a person when the model is not sure. This mixes rules and machine learning, just like real systems.","Dukaan ko din bhar messages aate hain. Har ek ko sales, support ya billing bhejo, order ID nikaalo (do capital letters aur chhe digits), aur model sure na ho to insaan ko do. Isme rules aur machine learning dono hain, bilkul asli systems jaise."],
hints:[["A regex for the ID: \\b[A-Z]{2}\\d{6}\\b","ID ka regex: \\b[A-Z]{2}\\d{6}\\b"],["predict_proba gives a chance for each team. If the largest is below 0.5, answer \"human\".","predict_proba har team ka chance deta hai. Sabse bada 0.5 se kam ho to \"human\" bolo."],["Twelve examples are enough to see it work. A real one needs hundreds.","Kaam karta dekhne ke liye baarah examples kaafi hain. Asli ke liye sainkdon chahiye."]],file:"router.py",sol:P3}
];
return {id:"nlp",
ui:{title:["Learn NLP, one step at a time","NLP seekho, ek-ek step karke"],
intro:["From \"what is a token\" to your own AI web app. You need basic Python: lists, loops and functions. Everything else is explained here, with pictures, things to try, and code that was run before it was printed.","\"Token kya hota hai\" se aapke apne AI web app tak. Basic Python aani chahiye: lists, loops aur functions. Baaki sab yahan samjhaya hai, pictures ke saath, try karne wali cheezon ke saath, aur aise code ke saath jo chala kar dekha gaya hai."],
order:["Go in order if you are new. Each lesson uses the one before it. Your progress is saved in this browser.","Naye ho to order mein chalo. Har lesson pichle par bana hai. Aapki progress isi browser mein save hoti hai."],
words:["Words","Words"],
credit:["Topics follow the CampusX NLP playlist by Nitish Singh, and each lesson links to its video. The explanations, exercises and pictures here are our own. This page is not run by CampusX.","Topics Nitish Singh ki CampusX NLP playlist ke hisaab se hain, aur har lesson mein uska video link hai. Yahan ke explanations, exercises aur pictures hamare apne hain. Yeh page CampusX ka nahi hai."]},
stages:[{t:["The idea","Idea"],c:"blue"},{t:["Clean the text","Text saaf karo"],c:"green"},{t:["Words to numbers","Words se numbers"],c:"amber"},{t:["Build a classifier","Classifier banao"],c:"red"},{t:["Grammar and a full project","Grammar aur poora project"],c:"ink"}],
lessons:L,words:WORDS,caps:CAPS,cheats:CHEATS,projects:PROJECTS};
})();
