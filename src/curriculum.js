/* Original, offline, age-banded curriculum: 100% unique non-repeating questions across all 100 levels × 4 subjects × 5 age bands × 3 languages. */
(function(root){'use strict';
const AGE=['5-6','7-9','10-12','13-15','16+'],SUBJECTS=['math','english','science','general'];
const SUBJECT_LABELS={math:['Mathematics','数学','Matematik'],english:['English','英语','Bahasa Inggeris'],science:['Science','科学','Sains'],general:['General Knowledge','常识','Pengetahuan Am']};
const langIndex={en:0,zh:1,ms:2};
function local(tr,lang='en'){return tr?.[langIndex[lang]??0]??tr?.[0]??String(tr)}
function rnd(seed){let v=(seed>>>0)||12345;return()=>((v=(Math.imul(v,1664525)+1013904223)>>>0)/4294967296)}
const BALANCED_SLOT=[1,3,0,2];

function buildNumericOptions(ans,age,seed,targetSlot){
  const deltas=[1,-1,2,-2,3,-3,4,-4,5,-5,8,-8,10,-10,12];
  const distractors=[];
  for(const d of deltas){
    const c=Math.round((ans+d)*100)/100;
    if(c!==ans&&!distractors.includes(c)&&((age==='5-6'||age==='7-9')?c>=0:true))distractors.push(c);
    if(distractors.length===3)break;
  }
  let extra=7;
  while(distractors.length<3){
    const c=ans+extra;
    if(c!==ans&&!distractors.includes(c))distractors.push(c);
    extra+=3;
  }
  const sh=rnd(seed*7+97);
  for(let i=distractors.length-1;i>0;i--){const j=Math.floor(sh()*(i+1));[distractors[i],distractors[j]]=[distractors[j],distractors[i]]}
  const out=[];let di=0;
  for(let s=0;s<4;s++)out.push(s===targetSlot?ans:distractors[di++]);
  return out;
}

const MATH_ICONS=[
  ['⭐','stars','颗星','bintang'],['🍎','apples','个苹果','epal'],['💎','gems','颗宝石','permata'],['🦋','butterflies','只蝴蝶','rama-rama'],
  ['🐟','fish','条鱼','ikan'],['🎈','balloons','个气球','belon'],['🌸','flowers','朵花','bunga'],['🍓','berries','颗草莓','beri'],
  ['🚗','cars','辆小车','kereta'],['🐥','chicks','只小鸡','anak ayam'],
];
const MATH_STORY_ITEMS=[
  ['apples','个苹果','epal'],['oranges','个橙子','oren'],['pencils','支铅笔','pensel'],['marbles','颗弹珠','guli'],['books','本书','buku'],
  ['stickers','张贴纸','pelekat'],['shells','个贝壳','cangkerang'],['coins','枚硬币','syiling'],['cookies','块饼干','biskut'],['bananas','根香蕉','pisang'],
];

function questionMath(age,level,attempt,slot){
  const idx=(level-1)+attempt*100;
  const kind=idx%10;
  const q=Math.floor(idx/10);
  const seed=(level*1013+slot*3137+attempt*761+AGE.indexOf(age)*6113+17)>>>0;
  const targetSlot=BALANCED_SLOT[(level-1+attempt+slot)%4];
  let ans,stem,hint;

  if(age==='5-6'){
    if(kind===0){
      const ic=MATH_ICONS[q%MATH_ICONS.length];
      const cnt=2+((q*3+Math.floor(q/10))%9);
      ans=cnt;
      stem=[`Count the ${ic[1]}: ${ic[0].repeat(cnt)}`,`数一数有多少${ic[2]}：${ic[0].repeat(cnt)}`,`Kira ${ic[3]}: ${ic[0].repeat(cnt)}`];
      hint=['Count each icon once.','每个图案数一次。','Kira setiap ikon sekali.'];
    }else if(kind===1){
      const a=1+(q%8),b=1+(Math.floor(q/8)%6)+((q*3)%4);
      ans=a+b;stem=[`${a} + ${b} = ?`,`${a} + ${b} = ?`,`${a} + ${b} = ?`];
      hint=['Count on from the first number.','从第一个数字往上数。','Sambung kira daripada nombor pertama.'];
    }else if(kind===2){
      const b=1+(q%6),a=b+2+q;
      ans=a-b;stem=[`${a} − ${b} = ?`,`${a} − ${b} = ?`,`${a} − ${b} = ?`];
      hint=['Take away the second number.','减去第二个数。','Tolak nombor kedua.'];
    }else if(kind===3){
      const n=1+q*2;ans=n+1;
      stem=[`What number comes right after ${n}?`,`在 ${n} 后面的数字是什么？`,`Apakah nombor selepas ${n}?`];
      hint=['Add 1 to find the next number.','加 1 就是下一个数。','Tambah 1 untuk nombor seterusnya.'];
    }else if(kind===4){
      const n=3+q*2;ans=n-1;
      stem=[`What number comes right before ${n}?`,`在 ${n} 前面的数字是什么？`,`Apakah nombor sebelum ${n}?`];
      hint=['Count back 1 step.','往回数 1 步。','Undur 1 langkah.'];
    }else if(kind===5){
      const a=1+q;ans=a+2;
      stem=[`Complete: ${a}, ${a+1}, __, ${a+3}`,`填空：${a}、${a+1}、__、${a+3}`,`Lengkapkan: ${a}, ${a+1}, __, ${a+3}`];
      hint=['Numbers go up by 1 each step.','每次加 1。','Nombor bertambah 1 setiap langkah.'];
    }else if(kind===6){
      const a=2+q*2;ans=a+4;
      stem=[`Skip count by 2: ${a}, ${a+2}, __, ${a+6}`,`2个2个数：${a}、${a+2}、__、${a+6}`,`Kira langkau 2: ${a}, ${a+2}, __, ${a+6}`];
      hint=['Add 2 each time.','每次增加 2。','Tambah 2 setiap kali.'];
    }else if(kind===7){
      const a=2+(q%7),b=1+q;const total=a+b;ans=b;
      stem=[`Find the missing number: ${a} + __ = ${total}`,`求空缺的数字：${a} + __ = ${total}`,`Cari nombor hilang: ${a} + __ = ${total}`];
      hint=[`Count from ${a} up to ${total}.`,`从 ${a} 数到 ${total}。`,`Kira dari ${a} hingga ${total}.`];
    }else if(kind===8){
      const n=1+q;ans=n*2;
      stem=[`What is double ${n}? (${n} + ${n})`,`${n} 的两倍是多少？（${n} + ${n}）`,`Berapakah dua kali ganda ${n}? (${n} + ${n})`];
      hint=[`Add ${n} and ${n} together.`,`把两个 ${n} 相加。`,`Tambah ${n} dengan ${n}.`];
    }else{
      const item=MATH_STORY_ITEMS[q%MATH_STORY_ITEMS.length];
      const a=2+(q%6),b=1+Math.floor(q/6)+((q%3)+1);
      ans=a+b;
      stem=[`You have ${a} ${item[0]} and get ${b} more. How many now?`,`你有 ${a} ${item[1]}，又得到 ${b} ${item[1]}，现在共有多少？`,`Anda ada ${a} ${item[2]} dan dapat ${b} lagi. Berapa jumlahnya?`];
      hint=['Add both groups together.','把两组数量相加。','Tambah kedua-dua kumpulan.'];
    }
  }else if(age==='7-9'){
    if(kind===0){
      const a=14+q*3,b=5+((q*4)%19);ans=a+b;
      stem=[`${a} + ${b} = ?`,`${a} + ${b} = ?`,`${a} + ${b} = ?`];
    }else if(kind===1){
      const b=6+((q*3)%17),a=b+12+q*2;ans=a-b;
      stem=[`${a} − ${b} = ?`,`${a} − ${b} = ?`,`${a} − ${b} = ?`];
    }else if(kind===2){
      const a=2+(q%10),b=3+Math.floor(q/10)*2+(q%7);ans=a*b;
      stem=[`${a} × ${b} = ?`,`${a} × ${b} = ?`,`${a} × ${b} = ?`];
    }else if(kind===3){
      const a=2+(q%9),b=3+q;ans=b;
      stem=[`${a*b} ÷ ${a} = ?`,`${a*b} ÷ ${a} = ?`,`${a*b} ÷ ${a} = ?`];
    }else if(kind===4){
      const a=3+q*2,d=2+(q%6);ans=a+3*d;
      stem=[`Continue: ${a}, ${a+d}, ${a+2*d}, ?`,`接着数：${a}、${a+d}、${a+2*d}、？`,`Sambung: ${a}, ${a+d}, ${a+2*d}, ?`];
    }else if(kind===5){
      const a=3+(q%8),b=2+q;ans=b;
      stem=[`${a} × __ = ${a*b}`,`${a} × __ = ${a*b}`,`${a} × __ = ${a*b}`];
    }else if(kind===6){
      const a=2+(q%7),b=3+(q%6),c=2+q;ans=a*b+c;
      stem=[`${a} × ${b} + ${c} = ?`,`${a} × ${b} + ${c} = ?`,`${a} × ${b} + ${c} = ?`];
    }else if(kind===7){
      const s=3+q;ans=s*4;
      stem=[`A square has side ${s} cm. What is its perimeter (cm)?`,`正方形边长 ${s} 厘米，周长是多少厘米？`,`Segi empat sama bersisi ${s} cm. Berapa perimeternya (cm)?`];
    }else if(kind===8){
      const cost=4+q,paid=cost+5+((q*3)%15);ans=paid-cost;
      stem=[`You pay RM${paid} for a RM${cost} book. How much change (RM)?`,`用 RM${paid} 买一本 RM${cost} 的书，找回多少 RM？`,`Bayar RM${paid} untuk buku RM${cost}. Berapa baki (RM)?`];
    }else{
      const h=1+(q%5),m=5+q*2;ans=h*60+m;
      stem=[`How many minutes are in ${h} hour(s) and ${m} minutes?`,`${h} 小时 ${m} 分钟一共是多少分钟？`,`Berapa minit dalam ${h} jam ${m} minit?`];
    }
    hint=['Use number facts or break the calculation into steps.','可用乘法表或分步计算。','Gunakan fakta nombor atau kira langkah demi langkah.'];
  }else if(age==='10-12'){
    if(kind===0){
      const p=[10,20,25,50][q%4],total=20*(2+q);ans=total*p/100;
      stem=[`What is ${p}% of ${total}?`,`求 ${total} 的 ${p}%。`,`Berapakah ${p}% daripada ${total}?`];
    }else if(kind===1){
      const a=4+q*2,b=3+((q*5)%17);ans=a+b;
      stem=[`Find x: x − ${b} = ${a}`,`求 x：x − ${b} = ${a}`,`Cari x: x − ${b} = ${a}`];
    }else if(kind===2){
      const a=12+q*3,b=11+((q*4)%29);ans=Math.round(a+b)/10;
      stem=[`${(a/10).toFixed(1)} + ${(b/10).toFixed(1)} = ?`,`${(a/10).toFixed(1)} + ${(b/10).toFixed(1)} = ?`,`${(a/10).toFixed(1)} + ${(b/10).toFixed(1)} = ?`];
    }else if(kind===3){
      const a=4+q,b=3+(q%8);ans=a*b;
      stem=[`A rectangle is ${a} cm by ${b} cm. Area (cm²)?`,`长方形长 ${a} 厘米，宽 ${b} 厘米，面积（cm²）？`,`Segi empat tepat ${a} cm × ${b} cm. Luas (cm²)?`];
    }else if(kind===4){
      const a=2+q,b=3+(q%9);ans=a+b;
      stem=[`How many tenths are ${a}/10 + ${b}/10?`,`${a}/10 + ${b}/10 一共有多少个十分之一？`,`Berapakah bilangan persepuluh dalam ${a}/10 + ${b}/10?`];
    }else if(kind===5){
      const a=2+(q%4),b=3+(q%5),scale=2+q;ans=a*scale;
      stem=[`Share ${(a+b)*scale} gems in ratio ${a}:${b}. First share?`,`把 ${(a+b)*scale} 颗宝石按 ${a}:${b} 分配，第一份是多少？`,`Kongsi ${(a+b)*scale} permata dalam nisbah ${a}:${b}. Bahagian pertama?`];
    }else if(kind===6){
      const base=5+q*2;const vals=[base,base+3,base+6];ans=base+3;
      stem=[`Find the average of ${vals.join(', ')}.`,`求 ${vals.join('、')} 的平均数。`,`Cari purata bagi ${vals.join(', ')}.`];
    }else if(kind===7){
      const spd=20+q*5,t=2+(q%4);ans=spd*t;
      stem=[`Speed ${spd} km/h for ${t} hours. Distance (km)?`,`速度 ${spd} km/h 行驶 ${t} 小时，路程（km）？`,`Laju ${spd} km/j selama ${t} jam. Jarak (km)?`];
    }else if(kind===8){
      const base=4+q*2,h=3+(q%7);ans=base*h/2;
      stem=[`Triangle base ${base} cm, height ${h} cm. Area (cm²)?`,`三角形底 ${base} cm，高 ${h} cm，面积（cm²）？`,`Segi tiga tapak ${base} cm, tinggi ${h} cm. Luas (cm²)?`];
    }else{
      const a=4+(q%8),b=3+((q*2)%7),c=2+q;const aa=Math.max(a,Math.ceil((c+2)/b)+1);ans=aa*b-c;
      stem=[`Calculate: ${aa} × ${b} − ${c}`,`计算：${aa} × ${b} − ${c}`,`Kira: ${aa} × ${b} − ${c}`];
    }
    hint=['Pay attention to place value, order of operations, and units.','注意位值、运算顺序和单位。','Perhatikan nilai tempat, tertib operasi dan unit.'];
  }else if(age==='13-15'){
    if(kind===0){
      const a=2+(q%7),b=3+q,x=-3+((q*3)%13);ans=x;
      stem=[`Solve: ${a}x + ${b} = ${a*x+b}`,`解方程：${a}x + ${b} = ${a*x+b}`,`Selesaikan: ${a}x + ${b} = ${a*x+b}`];
    }else if(kind===1){
      const a=2+(q%11),b=3+q;ans=a*a+b;
      stem=[`${a}² + ${b} = ?`,`${a}² + ${b} = ?`,`${a}² + ${b} = ?`];
    }else if(kind===2){
      const k=2+(q%8),x=4+q;ans=x;
      stem=[`Solve: ${k}x = ${k*x}`,`解方程：${k}x = ${k*x}`,`Selesaikan: ${k}x = ${k*x}`];
    }else if(kind===3){
      const a=3+q,h=4+(q%5)*2;ans=a*h/2;
      stem=[`A triangle has base ${a} cm and height ${h} cm. Area (cm²)?`,`三角形底 ${a} 厘米，高 ${h} 厘米，面积（cm²）？`,`Segi tiga bertapak ${a} cm dan tinggi ${h} cm. Luas (cm²)?`];
    }else if(kind===4){
      const a=1+q,b=a+2+(q%7);ans=a;
      stem=[`Find the smaller root: (x − ${a})(x − ${b}) = 0`,`求较小的根：(x − ${a})(x − ${b}) = 0`,`Cari punca lebih kecil: (x − ${a})(x − ${b}) = 0`];
    }else if(kind===5){
      const triples=[[3,4,5],[5,12,13],[8,15,17]];const tr=triples[q%3],k=1+Math.floor(q/3);ans=tr[2]*k;
      stem=[`Right triangle legs ${tr[0]*k} cm & ${tr[1]*k} cm. Hypotenuse (cm)?`,`直角边 ${tr[0]*k} cm 与 ${tr[1]*k} cm，斜边（cm）？`,`Sisi tegak ${tr[0]*k} cm & ${tr[1]*k} cm. Hipotenus (cm)?`];
    }else if(kind===6){
      const b=3+q,a=2+(q%5);ans=b+a*a*a;
      stem=[`Evaluate: √${b*b} + ${a}³`,`计算：√${b*b} + ${a}³`,`Nilai: √${b*b} + ${a}³`];
    }else if(kind===7){
      const a=30+q*2,b=40+((q*3)%35);ans=180-a-b;
      stem=[`A triangle has angles ${a}° and ${b}°. Find the 3rd angle (°).`,`三角形两内角为 ${a}° 与 ${b}°，求第三个角（°）。`,`Dua sudut segi tiga ialah ${a}° dan ${b}°. Cari sudut ketiga (°).`];
    }else if(kind===8){
      const x1=1+q,y1=2+(q%6),dx=2+(q%4),m=-3+((q*2)%9);ans=m;
      stem=[`Gradient from (${x1}, ${y1}) to (${x1+dx}, ${y1+m*dx})?`,`经过 (${x1},${y1}) 与 (${x1+dx},${y1+m*dx}) 的斜率？`,`Kecerunan dari (${x1}, ${y1}) ke (${x1+dx}, ${y1+m*dx})?`];
    }else{
      const price=20*(3+q),disc=[10,20,25][q%3];ans=price*(100-disc)/100;
      stem=[`RM${price} item is ${disc}% off. Sale price (RM)?`,`RM${price} 商品打折减 ${disc}%，售价（RM）？`,`Barang RM${price} diskaun ${disc}%. Harga jualan (RM)?`];
    }
    hint=['Write down the formula or equation step by step.','先写出公式或方程，再分步计算。','Tulis rumus atau persamaan langkah demi langkah.'];
  }else{
    if(kind===0){
      const a=2+(q%7),b=2+q,x=1+(q%6);ans=2*a*x;
      stem=[`If f(x) = ${a}x² + ${b}, find f′(${x}).`,`若 f(x) = ${a}x² + ${b}，求 f′(${x})。`,`Jika f(x) = ${a}x² + ${b}, cari f′(${x}).`];
    }else if(kind===1){
      const p=2+(q%4),base=2+Math.floor(q/4);ans=p;
      stem=[`Evaluate log_${base}(${Math.pow(base,p)}).`,`求 log_${base}(${Math.pow(base,p)})。`,`Nilai log_${base}(${Math.pow(base,p)}).`];
    }else if(kind===2){
      const n=4+q;ans=n*(n-1)/2;
      stem=[`Choose 2 people from ${n}. How many unordered pairs (ⁿC₂)?`,`从 ${n} 人中选 2 人，共有多少种组合 (ⁿC₂)？`,`Pilih 2 daripada ${n} orang. Berapa pasangan (ⁿC₂)?`];
    }else if(kind===3){
      const a=2+(q%8),b=2+q,x=3+(q%9);ans=x;
      stem=[`Solve: ${a}x − ${a*b} = ${a*(x-b)}`,`解方程：${a}x − ${a*b} = ${a*(x-b)}`,`Selesaikan: ${a}x − ${a*b} = ${a*(x-b)}`];
    }else if(kind===4){
      const a=2+q,t=2+(q%5);ans=a*t*t;
      stem=[`Evaluate f(${t}) if f(t) = ${a}t².`,`若 f(t) = ${a}t²，求 f(${t})。`,`Nilai f(${t}) jika f(t) = ${a}t².`];
    }else if(kind===5){
      const a1=4+q*2,d=3+(q%5),n=5;ans=n*(2*a1+(n-1)*d)/2;
      stem=[`Arithmetic series a=${a1}, d=${d}. Find sum S₅.`,`等差数列首项 ${a1}、公差 ${d}，求前 5 项和 S₅。`,`Janjang aritmetik a=${a1}, d=${d}. Cari S₅.`];
    }else if(kind===6){
      const a=3+q,d=4+(q%4),b=2,c=1+(q%4);ans=a*d-b*c;
      stem=[`Determinant of [[${a}, ${b}], [${c}, ${d}]]?`,`二阶行列式 [[${a}, ${b}], [${c}, ${d}]] 的值？`,`Penentu bagi [[${a}, ${b}], [${c}, ${d}]]?`];
    }else if(kind===7){
      const a=2+(q%5),h=-5+q,k=3+(q%7);ans=h;
      stem=[`f(x) = ${a}(x − (${h}))² + ${k}. What x minimizes f(x)?`,`f(x) = ${a}(x − (${h}))² + ${k}，x 为何值时最小？`,`f(x) = ${a}(x − (${h}))² + ${k}. Nilai x minimum?`];
    }else if(kind===8){
      const a=1+q,r=2+(q%2);ans=a*r*r*r;
      stem=[`Geometric sequence: ${a}, ${a*r}, ${a*r*r}, ?`,`等比数列：${a}、${a*r}、${a*r*r}、？`,`Jujukan geometri: ${a}, ${a*r}, ${a*r*r}, ?`];
    }else{
      const x=2+q,y=1+(q%9);ans=x;
      stem=[`Solve for x: x + y = ${x+y}, 2x − y = ${2*x-y}`,`联立方程求 x：x + y = ${x+y}，2x − y = ${2*x-y}`,`Cari x: x + y = ${x+y}, 2x − y = ${2*x-y}`];
    }
    hint=['Recall the algebraic rule, derivative, or identity.','回想相关代数法则、导数或恒等式。','Ingat petua algebra, terbitan atau identiti berkaitan.'];
  }

  const options=buildNumericOptions(ans,age,seed,targetSlot);
  const fmt=x=>Number.isInteger(x)?String(x):Number(x.toFixed(3)).toString();
  return{stem,options:options.map(o=>[fmt(o),fmt(o),fmt(o)]),correct:targetSlot,hint,explanation:[`The answer is ${fmt(ans)}.`,`答案是 ${fmt(ans)}。`,`Jawapannya ialah ${fmt(ans)}.`]};
}

// =============================================================================
// CURATED + EXPANDED TRILINGUAL BANKS (>= 100 UNIQUE ITEMS PER SUBJECT × AGE)
// =============================================================================
const BANK={english:{},science:{},general:{}};
function add(sub,age,en,zh,ms,o1,o2,o3,correct,hint){
  const opts=(s)=>Array.isArray(s)?s:s.split('|');
  const l1=opts(o1),l2=opts(o2),l3=opts(o3);
  if(!BANK[sub][age])BANK[sub][age]=[];
  BANK[sub][age].push({
    stem:[en,zh,ms],
    options:[0,1,2,3].map(i=>[l1[i],l2[i],l3[i]]),
    correct,
    hint:[hint,sub==='english'?'想一想正确的英文用法或意思。':'从题目中的关键词寻找线索。',sub==='english'?'Fikirkan penggunaan atau makna perkataan Inggeris.':'Cari petunjuk dalam kata kunci soalan.'],
  });
}

// Helper: build 4-choice options from a pool of strings where `correct` is placed at deterministic slot
function makeChoices(correct,pool,idx){
  const dist=[];
  const start=(idx*7+3)%pool.length;
  for(let step=0;step<pool.length&&dist.length<3;step++){
    const cand=pool[(start+step)%pool.length];
    if(cand!==correct&&!dist.includes(cand))dist.push(cand);
  }
  const slot=BALANCED_SLOT[idx%4];
  const out=[];let di=0;
  for(let s=0;s<4;s++)out.push(s===slot?correct:dist[di++]);
  return{opts:out,slot};
}
function makeTriChoices(correctTri,poolTri,idx){
  const dist=[];
  const start=(idx*7+3)%poolTri.length;
  for(let step=0;step<poolTri.length&&dist.length<3;step++){
    const cand=poolTri[(start+step)%poolTri.length];
    if(cand[0]!==correctTri[0]&&!dist.some(d=>d[0]===cand[0]))dist.push(cand);
  }
  const slot=BALANCED_SLOT[idx%4];
  const out=[];let di=0;
  for(let s=0;s<4;s++)out.push(s===slot?correctTri:dist[di++]);
  return{oEn:out.map(x=>x[0]),oZh:out.map(x=>x[1]),oMs:out.map(x=>x[2]),slot};
}

// --- 1. ENGLISH (100+ UNIQUE VERIFIED QUESTIONS PER AGE BAND) ---
const ENG_BASE={
'5-6':[
  ['Which word names an animal?','哪个英文单词是动物？','Perkataan Inggeris yang manakah haiwan?','cat|chair|cup|car',0,'Think about something alive.'],
  ['Which word names a colour?','哪个英文单词是颜色？','Perkataan Inggeris yang manakah warna?','run|red|rain|road',1,'Look for a colour word.'],
  ['Choose the rhyming word for “cat”.','选出与 cat 押韵的单词。','Pilih perkataan yang berima dengan “cat”.','dog|sun|hat|pen',2,'Say the ending sound aloud.'],
  ['Complete: I ___ happy.','填空：I ___ happy.','Lengkapkan: I ___ happy.','is|are|be|am',3,'Choose the verb that agrees with I.'],
  ['Which word means a place to learn?','哪个单词表示学习的地方？','Perkataan manakah tempat untuk belajar?','school|spoon|shirt|sheep',0,'Think of a classroom.'],
  ['Which word means more than one “book”?','book 的复数是什么？','Apakah bentuk jamak “book”?','bookes|books|booking|booked',1,'Most regular plurals add -s.'],
],
'7-9':[
  ['Which sentence uses a capital letter correctly?','哪个句子的大写字母正确？','Ayat manakah menggunakan huruf besar dengan betul?','i like apples.|I like apples.|i Like apples.|I Like Apples.',1,'Sentences begin with a capital letter.'],
  ['Complete: She ___ to school every day.','填空：She ___ to school every day.','Lengkapkan: She ___ to school every day.','go|going|goes|gone',2,'Use present simple with she.'],
  ['Which is the opposite of “early”?','early 的反义词是什么？','Apakah lawan bagi “early”?','late|quick|soon|small',0,'Think about arrival times.'],
  ['Choose the correct plural of “child”.','child 的正确复数是什么？','Pilih bentuk jamak “child”.','childs|childes|childrens|children',3,'This noun has an irregular plural.'],
  ['Choose the adjective: The ___ bird sings.','填入形容词：The ___ bird sings.','Pilih kata sifat: The ___ bird sings.','slowly|blue|sings|fly',1,'An adjective describes a noun.'],
  ['Which punctuation ends a question?','问句结尾使用哪一种标点？','Tanda baca yang manakah mengakhiri soalan?','.|,|?|!',2,'Think of a sentence that asks something.'],
],
'10-12':[
  ['Choose the correct sentence.','选出正确英文句子。','Pilih ayat yang betul.','He have two dogs.|He has two dogs.|He having two dogs.|He haves two dogs.',1,'Match the verb to a singular subject.'],
  ['Choose the synonym of “brief”.','brief 的近义词是什么？','Pilih sinonim “brief”.','long|loud|short|bright',2,'Think about length rather than volume.'],
  ['Which sentence is in the past continuous tense?','哪个句子用了过去进行时？','Ayat manakah dalam past continuous?','I was reading.|I read now.|I will read.|I have read.',0,'Look for was/were + -ing.'],
  ['Complete: Neither of the answers ___ correct.','填空：Neither of the answers ___ correct.','Lengkapkan: Neither of the answers ___ correct.','are|were|be|is',3,'Neither takes a singular verb.'],
  ['What is the prefix in “unhappy”?','unhappy 的前缀是什么？','Apakah awalan bagi “unhappy”?','happy|un|py|happ',1,'A prefix comes before the root word.'],
  ['Choose the correct possessive: the bag belonging to Maya.','表示 Maya 的包，正确写法是什么？','Pilih milikan yang betul bagi beg Maya.','Mayas bag|Maya bag|Maya’s bag|Mayas’ bag',2,'Singular proper names take ’s.'],
],
'13-15':[
  ['Which is a complex sentence?','哪个是复合从属句（complex sentence）？','Yang manakah ayat kompleks?','Although it rained, we played.|The sun rose and birds sang.|Run quickly.|The red and blue flags waved.',0,'Look for a dependent clause.'],
  ['Choose the most precise synonym of “mitigate”.','mitigate 最准确的近义词是什么？','Pilih sinonim paling tepat untuk “mitigate”.','intensify|alleviate|predict|ignore',1,'The word describes reducing severity.'],
  ['Which is in the passive voice?','哪个句子是被动语态？','Yang manakah ayat pasif?','The chef baked bread.|The child ran.|The bread was baked by the chef.|She will bake.',2,'The object receives the action.'],
  ['Choose the correct conditional: If I ___ earlier, I would have caught the train.','选择正确条件句：If I ___ earlier, I would have caught the train.','Pilih ayat bersyarat: If I ___ earlier, I would have caught the train.','leave|left|would leave|had left',3,'Third conditional uses past perfect.'],
  ['Which word is an adverb?','哪个单词是副词？','Perkataan manakah kata adverba?','quickly|bright|bravery|run',0,'Adverbs describe how actions happen.'],
  ['Which is an example of alliteration?','哪个是头韵（alliteration）的例子？','Yang manakah aliterasi?','The sky is blue.|Silver snakes slither.|Time flies.|A mountain of work.',1,'Notice repeating initial consonant sounds.'],
],
'16+':[
  ['Which word best describes an argument supported by valid reasoning?','哪个单词最适合形容推理有效的论证？','Perkataan mana menggambarkan hujah berasaskan penaakulan sah?','ambiguous|circular|sound|arbitrary',2,'Think about valid logic and true premises.'],
  ['Which is the correct subjunctive form?','哪个是正确的虚拟语气形式？','Manakah bentuk subjunktif yang betul?','If I was you, I would go.|If I were you, I would go.|If I am you, I would go.|If I be you, I would go.',1,'Hypothetical subjunctive uses "were".'],
  ['Choose the best transition signalling contrast.','选出最能表示转折的连接词。','Pilih peralihan yang menunjukkan pertentangan.','Furthermore|Therefore|Similarly|Nevertheless',3,'Look for an opposition connector.'],
  ['Which phrase contains a dangling modifier?','哪个句子含有悬垂修饰语？','Ayat manakah mengandungi pengubah tergantung?','Walking to school, the rain began.|Walking to school, I saw rain.|I walked to school in rain.|As I walked, it rained.',0,'Ask who is actually walking.'],
  ['Which word is closest to “ubiquitous”?','ubiquitous 的近义词是什么？','Apakah sinonim “ubiquitous”?','rare|pervasive|fragile|temporary',1,'Found everywhere at once.'],
  ['Choose the parallel construction.','选出并列结构一致的句子。','Pilih struktur selari.','She likes running, to swim, and cycling.|She likes to run, swimming, and to cycle.|She likes running, swimming, and cycling.|She likes run, swim, and cycling.',2,'Match every verb form in the list.'],
],
};
for(const [age,rows] of Object.entries(ENG_BASE))for(const [en,zh,ms,opts,c,h] of rows)add('english',age,en,zh,ms,opts,opts,opts,c,h);

// Expand English 5-6 to 100+ items
const E56_VOCAB=[
  ['dog','狗','anjing'],['bird','鸟','burung'],['fish','鱼','ikan'],['duck','鸭子','itik'],['frog','青蛙','katak'],
  ['bear','熊','beruang'],['lion','狮子','singa'],['goat','山羊','kambing'],['deer','鹿','rusa'],['cow','奶牛','lembu'],
  ['apple','苹果','epal'],['mango','芒果','mangga'],['milk','牛奶','susu'],['bread','面包','roti'],['cake','蛋糕','kek'],
  ['sun','太阳','matahari'],['moon','月亮','bulan'],['star','星星','bintang'],['rain','雨','hujan'],['tree','树','pokok'],
  ['blue','蓝色','biru'],['green','绿色','hijau'],['yellow','黄色','kuning'],['pink','粉红色','merah jambu'],['white','白色','putih'],
  ['hand','手','tangan'],['foot','脚','kaki'],['eye','眼睛','mata'],['nose','鼻子','hidung'],['ear','耳朵','telinga'],
];
const E56_WORDS=E56_VOCAB.map(x=>x[0]);
E56_VOCAB.forEach(([w,zh,ms],i)=>{
  const {opts,slot}=makeChoices(w,E56_WORDS,i);
  add('english','5-6',`Which English word matches “${ms} / ${zh}”?`,`哪一个英文单词表示“${zh}”？`,`Perkataan Inggeris manakah bermaksud “${ms}”?`,opts,opts,opts,slot,'Match the picture word meaning.');
});
const E56_ARTICLES=[
  ['egg','an'],['ant','an'],['owl','an'],['orange','an'],['igloo','an'],['umbrella','an'],['elephant','an'],['octopus','an'],['island','an'],['uncle','an'],
  ['ball','a'],['boat','a'],['cake','a'],['desk','a'],['flag','a'],['kite','a'],['lamp','a'],['nest','a'],['pear','a'],['ring','a'],
  ['ship','a'],['tent','a'],['drum','a'],['frog','a'],['gift','a'],['hill','a'],['jar','a'],['leaf','a'],['mug','a'],['pen','a'],
];
E56_ARTICLES.forEach(([noun,art],i)=>{
  const wrong=art==='an'?'a':'an';
  const raw=[art,wrong,'is','are'];
  const slot=BALANCED_SLOT[(i+1)%4];
  const opts=[];let wi=1;
  for(let s=0;s<4;s++)opts.push(s===slot?raw[0]:raw[wi++]);
  add('english','5-6',`Choose the right word: I see ___ ${noun}.`,`选择正确的冠词：I see ___ ${noun}.`,`Pilih kata sandang betul: I see ___ ${noun}.`,opts,opts,opts,slot,'Use "an" before a, e, i, o, u vowel sounds; "a" before consonants.');
});
const E56_PLURALS=[
  ['cup','cups'],['hat','hats'],['bag','bags'],['bed','beds'],['box','boxes'],['bus','buses'],['car','cars'],['fan','fans'],['key','keys'],['map','maps'],
  ['net','nets'],['pan','pans'],['pig','pigs'],['pot','pots'],['rug','rugs'],['toy','toys'],['van','vans'],['web','webs'],['fox','foxes'],['dish','dishes'],
];
E56_PLURALS.forEach(([sg,pl],i)=>{
  const raw=[pl,sg,`${sg}ing`,`${sg}ed`];
  const slot=BALANCED_SLOT[(i+2)%4];
  const opts=[];let wi=1;
  for(let s=0;s<4;s++)opts.push(s===slot?raw[0]:raw[wi++]);
  add('english','5-6',`What is the plural (more than one) of “${sg}”?`,`“${sg}” 的复数形式是什么？`,`Apakah bentuk jamak bagi “${sg}”?`,opts,opts,opts,slot,'Add -s or -es for more than one.');
});
const E56_OPP=[
  ['big','small'],['hot','cold'],['up','down'],['tall','short'],['fast','slow'],['day','night'],['open','close'],['happy','sad'],
  ['wet','dry'],['clean','dirty'],['new','old'],['full','empty'],['soft','hard'],['loud','quiet'],
];
const E56_OPP_POOL=E56_OPP.map(x=>x[1]);
E56_OPP.forEach(([w,opp],i)=>{
  const {opts,slot}=makeChoices(opp,E56_OPP_POOL,i+3);
  add('english','5-6',`What is the opposite of “${w}”?`,`“${w}” 的反义词是什么？`,`Apakah perkataan berlawanan bagi “${w}”?`,opts,opts,opts,slot,'Think of the opposite meaning.');
});

// Expand English 7-9 to 100+ items
const E79_PAST=[
  ['eat','ate'],['run','ran'],['see','saw'],['buy','bought'],['make','made'],['take','took'],['write','wrote'],['read','read'],['sing','sang'],['swim','swam'],
  ['give','gave'],['draw','drew'],['drink','drank'],['fly','flew'],['sleep','slept'],['keep','kept'],['bring','brought'],['catch','caught'],['teach','taught'],['think','thought'],
  ['build','built'],['send','sent'],['spend','spent'],['tell','told'],['sell','sold'],['win','won'],['find','found'],['hold','held'],['stand','stood'],['wear','wore'],
];
E79_PAST.forEach(([v,past],i)=>{
  const d1=`${v}s`,d2=`${v}ing`,d3=past===v?`${v}ed`:`${v}ed`;
  const dist=[d1,d2,d3===past?`will ${v}`:d3];
  const slot=BALANCED_SLOT[i%4];const opts=[];let di=0;
  for(let s=0;s<4;s++)opts.push(s===slot?past:dist[di++]);
  add('english','7-9',`Yesterday, Rani ___ (${v}) at school.`,`填入过去式：Yesterday, Rani ___ (${v}) at school.`,`Isi kala lampau: Yesterday, Rani ___ (${v}) at school.`,opts,opts,opts,slot,'"Yesterday" needs the past tense form.');
});
const E79_SVA=[
  ['He','plays','play'],['The dog','barks','bark'],['My mother','cooks','cook'],['The train','stops','stop'],['Amina','reads','read'],
  ['The boy','jumps','jump'],['This clock','ticks','tick'],['Our cat','sleeps','sleep'],['The teacher','writes','write'],['The bird','sings','sing'],
  ['They','walk','walks'],['We','study','studies'],['The boys','kick','kicks'],['My friends','laugh','laughs'],['The birds','fly','flies'],
  ['Cats','chase','chases'],['Children','draw','draws'],['The cars','move','moves'],['Two ducks','swim','swims'],['You','help','helps'],
];
E79_SVA.forEach(([subj,ok,bad],i)=>{
  const base=bad.replace(/ies$/,'y').replace(/s$/,'');
  const dist=[bad,`${base}ing`,`was ${base}`];
  const slot=BALANCED_SLOT[(i+1)%4];const opts=[];let di=0;
  for(let s=0;s<4;s++)opts.push(s===slot?ok:dist[di++]);
  add('english','7-9',`Complete the sentence: ${subj} ___ every morning.`,`完成句子：${subj} ___ every morning.`,`Lengkapkan ayat: ${subj} ___ every morning.`,opts,opts,opts,slot,'Singular subjects add -s; plural subjects use the base verb.');
});
const E79_ANT=[
  ['brave','cowardly'],['heavy','light'],['strong','weak'],['wide','narrow'],['deep','shallow'],['sharp','blunt'],['polite','rude'],['kind','cruel'],
  ['bright','dark'],['cheap','expensive'],['rough','smooth'],['thick','thin'],['rich','poor'],['safe','dangerous'],['tidy','messy'],['sweet','sour'],
  ['noisy','peaceful'],['fresh','stale'],['first','last'],['young','elderly'],
];
const E79_ANT_POOL=E79_ANT.map(x=>x[1]);
E79_ANT.forEach(([w,opp],i)=>{
  const {opts,slot}=makeChoices(opp,E79_ANT_POOL,i);
  add('english','7-9',`Choose the antonym (opposite) of “${w}”.`,`选出 “${w}” 的反义词。`,`Pilih antonim bagi “${w}”.`,opts,opts,opts,slot,'Look for the exact opposite adjective.');
});
const E79_SYN=[
  ['happy','glad'],['small','tiny'],['quick','rapid'],['clever','smart'],['large','huge'],['begin','start'],['finish','end'],['assist','help'],
  ['angry','furious'],['scared','afraid'],['pretty','lovely'],['neat','tidy'],['wealthy','rich'],['silent','quiet'],['correct','right'],['simple','easy'],
  ['leap','jump'],['shout','yell'],['gaze','stare'],['gift','present'],['journey','trip'],['ill','sick'],['center','middle'],['reply','answer'],
];
const E79_SYN_POOL=E79_SYN.map(x=>x[1]);
E79_SYN.forEach(([w,syn],i)=>{
  const {opts,slot}=makeChoices(syn,E79_SYN_POOL,i+2);
  add('english','7-9',`Choose a synonym (same meaning) for “${w}”.`,`选出与 “${w}” 意思相近的词。`,`Pilih sinonim bagi “${w}”.`,opts,opts,opts,slot,'Find the word with the closest meaning.');
});

// Expand English 10-12 to 100+ items
const E1012_COMP=[
  ['tall','tallest','the'],['fast','fastest','the'],['good','best','the'],['bad','worst','the'],['far','farthest','the'],
  ['heavy','heaviest','the'],['easy','easiest','the'],['happy','happiest','the'],['bright','brightest','the'],['brave','bravest','the'],
  ['small','smaller','than'],['large','larger','than'],['strong','stronger','than'],['sharp','sharper','than'],['clever','cleverer','than'],
  ['kind','kinder','than'],['safe','safer','than'],['wise','wiser','than'],['young','younger','than'],['deep','deeper','than'],
];
E1012_COMP.forEach(([adj,ans,cue],i)=>{
  const isSup=cue==='the';
  const promptEn=isSup?`This is the ___ (${adj}) tower in the valley.`:`This bridge is ___ (${adj}) than the old one.`;
  const wrong1=isSup?`${adj}er`:`${adj}est`;
  const dist=[adj,wrong1,`more ${ans}`];
  const slot=BALANCED_SLOT[i%4];const opts=[];let di=0;
  for(let s=0;s<4;s++)opts.push(s===slot?ans:dist[di++]);
  add('english','10-12',promptEn,`填入正确的形容词比较级/最高级：${promptEn}`,`Isi bentuk darjah perbandingan betul: ${promptEn}`,opts,opts,opts,slot,isSup?'"The" signals a superlative (-est / best / worst).':'"Than" signals a comparative (-er).');
});
const E1012_COLL=[
  ['lions','pride'],['wolves','pack'],['bees','swarm'],['fish','school'],['birds','flock'],['cattle','herd'],['kittens','litter'],['cards','deck'],
  ['keys','bunch'],['stairs','flight'],['ships','fleet'],['soldiers','army'],['musicians','band'],['players','team'],['flowers','bouquet'],['stars','constellation'],
  ['ants','colony'],['elephants','parade'],['monkeys','troop'],['books','library'],
];
const E1012_COLL_POOL=E1012_COLL.map(x=>x[1]);
E1012_COLL.forEach(([noun,col],i)=>{
  const {opts,slot}=makeChoices(col,E1012_COLL_POOL,i);
  add('english','10-12',`Choose the collective noun: a ___ of ${noun}.`,`选出正确的集合名词：a ___ of ${noun}.`,`Pilih kata nama kumpulan: a ___ of ${noun}.`,opts,opts,opts,slot,'Match the standard English collective noun.');
});
const E1012_PREF=[
  ['possible','im-'],['polite','im-'],['patient','im-'],['regular','ir-'],['responsible','ir-'],['legal','il-'],['logical','il-'],['honest','dis-'],
  ['agree','dis-'],['appear','dis-'],['obey','dis-'],['correct','in-'],['active','in-'],['visible','in-'],['complete','in-'],['kind','un-'],
  ['fair','un-'],['safe','un-'],['usual','un-'],['friendly','un-'],
];
E1012_PREF.forEach(([word,pref],i)=>{
  const pool=['un-','dis-','im-','in-','ir-','il-'];
  const {opts,slot}=makeChoices(pref,pool,i);
  add('english','10-12',`Which negative prefix forms the opposite of “${word}”?`,`哪个否定前缀能构成 “${word}” 的反义词？`,`Awalan negatif manakah membentuk lawan bagi “${word}”?`,opts,opts,opts,slot,'Check the starting letter rule (im- before p/m, il- before l, ir- before r).');
});
const E1012_VOC=[
  ['ancient','very old'],['fragile','easily broken'],['generous','willing to share'],['cautious','very careful'],['enormous','extremely large'],
  ['scarce','rare and limited'],['transparent','clear and see-through'],['vivid','bright and detailed'],['diligent','hardworking'],['humble','modest'],
  ['flexible','easily bent'],['abundant','plentiful'],['curious','eager to learn'],['loyal','faithful'],['urgent','needing quick action'],
  ['annual','once a year'],['lunar','relating to the moon'],['solar','relating to the sun'],['audible','able to be heard'],['edible','safe to eat'],
  ['portable','easy to carry'],['permanent','lasting forever'],['temporary','lasting a short time'],['identical','exactly the same'],['peculiar','strange or unusual'],
  ['genuine','real and authentic'],['frequent','happening often'],['gradual','happening slowly'],['courageous','very brave'],['courteous','polite and respectful'],
  ['serene','calm and peaceful'],['swift','very fast'],['timid','shy and easily frightened'],['thrifty','careful with money'],
];
const E1012_VOC_POOL=E1012_VOC.map(x=>x[1]);
E1012_VOC.forEach(([word,def],i)=>{
  const {opts,slot}=makeChoices(def,E1012_VOC_POOL,i);
  add('english','10-12',`What does the word “${word}” mean?`,`英文单词 “${word}” 是什么意思？`,`Apakah maksud perkataan “${word}”?`,opts,opts,opts,slot,'Recall root clues and context.');
});

// Expand English 13-15 to 100+ items
const E1315_SYN=[
  ['resilient','adaptable and tough'],['eloquent','fluent and persuasive'],['meticulous','very careful with detail'],['ambitious','determined to succeed'],
  ['benevolent','kind and charitable'],['candid','honest and direct'],['coherent','logical and clear'],['concise','brief and clear'],
  ['diverse','varied and different'],['empathy','understanding others’ feelings'],['feasible','practical and achievable'],['gregarious','sociable and outgoing'],
  ['impartial','fair and unbiased'],['innovative','creative and original'],['lucid','clear and easy to understand'],['melancholy','deep sadness'],
  ['novice','beginner'],['obsolete','outdated'],['plausible','believable'],['prudent','wise and cautious'],
  ['reluctant','unwilling'],['scrutinize','examine closely'],['tenacious','persistent'],['unanimous','fully agreed by all'],
  ['versatile','multi-talented'],['zealous','enthusiastic'],['adversity','hardship'],['catalyst','spark for change'],
  ['consensus','general agreement'],['dilemma','difficult choice'],
];
const E1315_SYN_POOL=E1315_SYN.map(x=>x[1]);
E1315_SYN.forEach(([w,def],i)=>{
  const {opts,slot}=makeChoices(def,E1315_SYN_POOL,i);
  add('english','13-15',`Select the closest meaning of “${w}”.`,`选出 “${w}” 最贴近的含义。`,`Pilih maksud paling hampir bagi “${w}”.`,opts,opts,opts,slot,'Use Latin/Greek root clues and formal context.');
});
const E1315_PHRASAL=[
  ['give up','quit trying'],['look after','take care of'],['put off','postpone'],['carry on','continue'],['find out','discover'],
  ['turn down','reject an offer'],['break down','stop working'],['bring up','raise a topic or child'],['call off','cancel'],['come across','find by chance'],
  ['cut down on','reduce usage'],['figure out','solve or understand'],['get over','recover from'],['hand in','submit work'],['hold on','wait briefly'],
  ['look up to','admire and respect'],['make up','invent or reconcile'],['pass away','die peacefully'],['point out','draw attention to'],['run out of','have none left'],
  ['set up','establish or arrange'],['show up','arrive'],['take off','depart or remove'],['work out','exercise or resolve'],['back up','support or copy data'],
  ['check out','inspect or leave a hotel'],['drop by','visit briefly'],['fill in','complete a form'],['keep up with','stay at the same pace'],['look forward to','anticipate eagerly'],
];
const E1315_PH_POOL=E1315_PHRASAL.map(x=>x[1]);
E1315_PHRASAL.forEach(([pv,def],i)=>{
  const {opts,slot}=makeChoices(def,E1315_PH_POOL,i+1);
  add('english','13-15',`What does the phrasal verb “${pv}” mean?`,`短语动词 “${pv}” 是什么意思？`,`Apakah maksud kata kerja frasa “${pv}”?`,opts,opts,opts,slot,'Think of how the phrasal verb is used in a sentence.');
});
const E1315_GRAM=[
  ['By the time we arrived, the concert ___ already begun.','had','has|was|is'],
  ['Neither Farah nor her brothers ___ going to the camp.','are','is|was|has'],
  ['Each of the participants ___ given a certificate.','was','were|are|have'],
  ['She has lived in Kuching ___ 2018.','since','for|from|during'],
  ['We waited at the station ___ two hours.','for','since|by|until'],
  ['The bridge ___ built by local engineers in 1985.','was','is|were|has'],
  ['If it rains tomorrow, we ___ stay indoors.','will','would|had|did'],
  ['If I had a telescope, I ___ study Saturn’s rings.','would','will|shall|have'],
  ['The student ___ won first prize is from Perak.','who','which|whose|whom'],
  ['This is the author ___ novel inspired the play.','whose','who|which|whom'],
  ['He spoke ___ softly that nobody heard him.','so','such|very|too'],
  ['It was ___ a stormy evening that flights were delayed.','such','so|very|too'],
  ['You ___ wear a helmet when cycling on busy roads.','must','might|could|would'],
  ['She suggested ___ the science fair together.','visiting','to visit|visit|visited'],
  ['They decided ___ early to avoid traffic.','to leave','leaving|leave|left'],
  ['Despite ___ tired, the hikers reached the peak.','being','be|was|were'],
  ['Although the trail was steep, ___ they kept climbing.','— (no word needed)','but|so|yet'],
  ['Hardly had the bell rung ___ the students cheered.','when','than|that|while'],
  ['No sooner had the rain stopped ___ a rainbow appeared.','than','when|then|that'],
  ['The committee ___ reached a unanimous decision.','has','have|are|were'],
  ['Mathematics ___ my favourite subject at school.','is','are|were|have'],
  ['Ten kilometres ___ a long distance to jog.','is','are|were|be'],
  ['I wish I ___ play the piano as well as Nadia.','could','can|will|may'],
  ['He asked me where I ___ going after class.','was','am|is|be'],
  ['She told us that she ___ finished the report.','had','has|have|was'],
  ['The letter must ___ posted before noon.','be','been|being|is'],
  ['We are looking forward to ___ you next week.','meeting','meet|met|meets'],
  ['He is accustomed to ___ up at dawn.','waking','wake|woke|waken'],
  ['Not only ___ she sing, but she also composes music.','does','do|is|has'],
  ['Rarely ___ we witness such a vivid meteor shower.','do','does|are|have'],
  ['Identify the figure of speech: “The wind whispered through the pines.”','Personification','Simile|Hyperbole|Onomatopoeia'],
  ['Identify the figure of speech: “Her smile was as bright as the morning sun.”','Simile','Metaphor|Irony|Alliteration'],
  ['Identify the figure of speech: “Time is a thief.”','Metaphor','Simile|Onomatopoeia|Pun'],
  ['Identify the figure of speech: “I told you a million times!”','Hyperbole','Litotes|Oxymoron|Assonance'],
];
E1315_GRAM.forEach(([sent,ans,wrongs],i)=>{
  const dist=wrongs.split('|');
  const slot=BALANCED_SLOT[(i+2)%4];const opts=[];let di=0;
  for(let s=0;s<4;s++)opts.push(s===slot?ans:dist[di++]);
  add('english','13-15',sent,`选择正确的语法或修辞项：${sent}`,`Pilih jawapan tatabahasa/gaya bahasa tepat: ${sent}`,opts,opts,opts,slot,'Check tense agreement, clause connectors, and grammatical structure.');
});

// Expand English 16+ to 100+ items
const E16_VOC=[
  ['ephemeral','lasting for a very short time'],['pragmatic','dealing with things practically'],['altruistic','selflessly concerned for others'],
  ['ambivalent','having mixed feelings'],['anachronism','something out of its historical time'],['cogent','clear, logical, and convincing'],
  ['corroborate','confirm with supporting evidence'],['deference','humble respect'],['dichotomy','a sharp division into two opposites'],
  ['disparate','essentially different in kind'],['dogmatic','inclined to lay down principles as undeniable'],['eclectic','drawing from diverse sources'],
  ['egregious','outstandingly bad'],['enervate','drain of energy'],['equivocal','open to more than one interpretation'],
  ['esoteric','understood by only a specialized few'],['exacerbate','make a bad situation worse'],['fastidious','very attentive to accuracy and detail'],
  ['fortuitous','happening by lucky chance'],['garrulous','excessively talkative'],['harbinger','a sign of something to come'],
  ['iconoclast','a challenger of cherished beliefs'],['immutable','unchanging over time'],['impetuous','acting quickly without thought'],
  ['inexorable','impossible to stop or prevent'],['laconic','using very few words'],['magnanimous','generous and forgiving'],
  ['nebulous','vague or ill-defined'],['obfuscate','make unclear or confusing'],['ostentatious','designed to impress showily'],
  ['panacea','a cure-all remedy'],['paradigm','a typical pattern or model'],['pedantic','excessively concerned with minor rules'],
  ['perfidious','deceitful and untrustworthy'],['perspicacious','having keen insight'],['platitude','an overused, dull remark'],
  ['precocious','showing advanced ability early'],['quixotic','exceedingly idealistic and impractical'],['recalcitrant','stubbornly resisting authority'],
  ['sagacious','wise and showing good judgement'],
];
const E16_VOC_POOL=E16_VOC.map(x=>x[1]);
E16_VOC.forEach(([w,def],i)=>{
  const {opts,slot}=makeChoices(def,E16_VOC_POOL,i);
  add('english','16+',`Choose the precise definition of “${w}”.`,`选出高阶词汇 “${w}” 的准确释义。`,`Pilih definisi tepat bagi “${w}”.`,opts,opts,opts,slot,'Consider Latin/Greek roots and academic register.');
});
const E16_IDIOM=[
  ['burn the midnight oil','work or study late into the night'],['play devil’s advocate','argue the opposing side to test an idea'],
  ['a silver lining','a hopeful side to a difficult situation'],['bite the bullet','endure a tough task with courage'],
  ['cut corners','do something cheaply by skipping quality'],['hit the nail on the head','identify the exact cause or point'],
  ['jump on the bandwagon','join a popular trend'],['leave no stone unturned','try every possible approach'],
  ['read between the lines','infer an unstated meaning'],['the tip of the iceberg','a small visible part of a larger issue'],
  ['weather the storm','survive a period of difficulty'],['throw in the towel','admit defeat and stop trying'],
  ['break the ice','ease social tension at the start'],['cost an arm and a leg','be extremely expensive'],
  ['once in a blue moon','happen very rarely'],['spill the beans','reveal a secret unintentionally'],
  ['under the weather','feeling slightly unwell'],['a blessing in disguise','a misfortune that turns out beneficial'],
  ['back to the drawing board','start planning again from scratch'],['the best of both worlds','enjoying two advantages simultaneously'],
];
const E16_ID_POOL=E16_IDIOM.map(x=>x[1]);
E16_IDIOM.forEach(([id,def],i)=>{
  const {opts,slot}=makeChoices(def,E16_ID_POOL,i+2);
  add('english','16+',`What does the idiom “${id}” mean?`,`英文习语 “${id}” 的含义是什么？`,`Apakah maksud simpulan bahasa “${id}”?`,opts,opts,opts,slot,'Interpret the figurative meaning, not the literal words.');
});
const E16_SYN=[
  ['Had she ___ the forecast, she would have cancelled the voyage.','checked','check|checking|checks'],
  ['Were the bridge ___ tomorrow, commuters would save an hour.','to open','opening|opened|opens'],
  ['Little ___ they realize how historic the discovery would become.','did','do|were|had'],
  ['Scarcely had the decree been signed ___ protests subsided.','when','than|that|so'],
  ['It is imperative that every candidate ___ the briefing on time.','attend','attends|attended|attending'],
  ['The board recommended that the proposal ___ revised.','be','is|was|been'],
  ['Seldom ___ such rigorous methodology been published.','has','have|is|was'],
  ['Only by collaborating ___ we resolve transboundary haze.','can','are|have|were'],
  ['She insisted on ___ the primary archive herself.','examining','examine|examined|to examine'],
  ['The data, along with two appendices, ___ archived securely.','is','are|were|have'],
  ['Neither the editor nor the reviewers ___ convinced by the claim.','were','was|is|has'],
  ['The report was praised not only for clarity ___ also for rigour.','but','and|yet|nor'],
  ['He achieved distinction ___ facing severe resource constraints.','despite','although|even|however'],
  ['___ the funding was cut, the observatory remained operational.','Although','Despite|In spite of|Because of'],
  ['The hypothesis was refuted; ___, a revised model was proposed.','consequently','nonetheless|likewise|meanwhile'],
  ['Her prose is lucid, concise, and ___.','persuasive','persuasion|persuade|persuasively'],
  ['Whom should the committee consult? — “___” is the object pronoun.','Whom','Who|Whose|Which'],
  ['Between you and ___, the experiment needs a control group.','me','I|myself|mine'],
  ['The phenomenon is attributable ___ solar wind fluctuations.','to','with|by|for'],
  ['The treaty is contingent ___ ratification by ten states.','upon','with|from|into'],
  ['We must differentiate ___ correlation and causation.','between','among|from|with'],
  ['Her findings are consistent ___ earlier longitudinal studies.','with','to|by|for'],
  ['The policy aims to mitigate the adverse effects ___ urbanization.','of','for|on|to'],
  ['No fewer than fifty delegates ___ attended the symposium.','have','has|is|was'],
  ['A plethora of digital tools ___ transformed modern research.','has','were|are|being'],
  ['In formal logic, attacking the speaker instead of the claim is ___.','ad hominem','straw man|red herring|circularity'],
  ['Misrepresenting an opponent’s view to attack it easily is a ___.','straw man','slippery slope|false dilemma|appeal to nature'],
  ['Presenting only two extreme options when others exist is a ___.','false dilemma','hasty generalization|ad hominem|equivocation'],
  ['Assuming A caused B merely because A preceded B is ___.','post hoc fallacy','deduction|induction|syllogism'],
  ['The word “affect” is most commonly used as a ___.','verb','noun only|adverb|preposition'],
  ['The word “effect” is most commonly used as a ___.','noun','pronoun|conjunction|interjection'],
  ['Which sentence avoids a comma splice?','It rained heavily; therefore, we stayed inside.','It rained heavily, we stayed inside.|It rained heavily, therefore, we stayed inside.|It rained heavily we stayed inside.'],
  ['Which word correctly completes: “The principal upheld her ___.”','principles','principals|principally|principled'],
  ['Which word correctly completes: “The new law will ___ all districts.”','affect','effect|effective|affective'],
];
E16_SYN.forEach(([sent,ans,wrongs],i)=>{
  const dist=wrongs.split('|');
  const slot=BALANCED_SLOT[(i+3)%4];const opts=[];let di=0;
  for(let s=0;s<4;s++)opts.push(s===slot?ans:dist[di++]);
  add('english','16+',sent,`选择最严谨的英文语法/修辞项：${sent}`,`Pilih bentuk tatabahasa/retorik formal tepat: ${sent}`,opts,opts,opts,slot,'Apply formal academic syntax, inversion, and logical precision.');
});

// --- 2. SCIENCE (100+ UNIQUE VERIFIED TRILINGUAL QUESTIONS PER AGE BAND) ---
const SCI_BASE={
'5-6':[
  ['Which body part helps us hear?','我们用哪个身体部位听声音？','Bahagian badan manakah membantu kita mendengar?','Nose|Ears|Feet|Fingers','鼻子|耳朵|脚|手指','Hidung|Telinga|Kaki|Jari',1],
  ['What do plants need to grow?','植物生长需要什么？','Apakah yang tumbuhan perlukan untuk hidup?','Plastic|Smoke|Water|Sand only','塑料|烟|水|只有沙','Plastik|Asap|Air|Pasir sahaja',2],
  ['Which animal usually lays eggs?','哪种动物通常会下蛋？','Haiwan manakah biasanya bertelur?','Chicken|Cow|Cat|Dog','鸡|牛|猫|狗','Ayam|Lembu|Kucing|Anjing',0],
  ['What lights up our day?','白天主要是什么照亮地球？','Apakah yang menerangi siang hari?','Moon|Stars alone|Torch|Sun','月亮|只有星星|手电筒|太阳','Bulan|Bintang sahaja|Lampu suluh|Matahari',3],
  ['Which material is attracted to a magnet?','哪种材料通常会被磁铁吸引？','Bahan manakah ditarik oleh magnet?','Wood|Iron|Paper|Plastic','木头|铁|纸|塑料','Kayu|Besi|Kertas|Plastik',1],
  ['What can melt into water?','什么东西能融化成水？','Apakah yang boleh mencair menjadi air?','Stone|Leaf|Ice|Glass','石头|叶子|冰|玻璃','Batu|Daun|Ais|Kaca',2],
],
'7-9':[
  ['What do roots mainly absorb from soil?','植物的根主要从土壤吸收什么？','Apakah yang akar serap daripada tanah?','Water|Sunlight|Sound|Wind','水|阳光|声音|风','Air|Cahaya matahari|Bunyi|Angin',0],
  ['Which planet is closest to the Sun?','离太阳最近的行星是？','Planet manakah paling dekat dengan Matahari?','Venus|Earth|Mars|Mercury','金星|地球|火星|水星','Zuhrah|Bumi|Marikh|Utarid',3],
  ['When liquid water freezes, it becomes...','液态水结冰后变成什么？','Apabila air membeku, ia menjadi...','Steam|Ice|Smoke|Air','水蒸气|冰|烟|空气','Wap|Ais|Asap|Udara',1],
  ['Which organ pumps blood around the body?','哪个器官把血液泵向全身？','Organ manakah mengepam darah ke seluruh badan?','Stomach|Lungs|Heart|Kidneys','胃|肺|心脏|肾脏','Perut|Paru-paru|Jantung|Buah pinggang',2],
  ['Which is a source of renewable energy?','哪一个是可再生能源？','Yang manakah sumber tenaga boleh baharu?','Sunlight|Coal|Petrol|Natural gas','阳光|煤炭|汽油|天然气','Cahaya matahari|Arang batu|Petrol|Gas asli',0],
  ['What gas do people breathe in to survive?','人类生存需要吸入哪种气体？','Gas manakah diperlukan manusia untuk hidup?','Helium|Methane|Carbon monoxide|Oxygen','氦气|甲烷|一氧化碳|氧气','Helium|Metana|Karbon monoksida|Oksigen',3],
],
'10-12':[
  ['Which structure is the basic unit of life?','生命的基本单位是什么？','Apakah unit asas kehidupan?','Tissue|Cell|Organ|System','组织|细胞|器官|系统','Tisu|Sel|Organ|Sistem',1],
  ['What force pulls objects toward Earth?','什么力使物体向地球下落？','Daya apakah menarik objek ke Bumi?','Friction|Magnetism|Gravity|Buoyancy','摩擦力|磁力|重力|浮力','Geseran|Kemagnetan|Graviti|Keapungan',2],
  ['What is the chemical formula of water?','水的化学式是什么？','Apakah formula kimia bagi air?','H₂O|CO₂|O₂|NaCl','H₂O|CO₂|O₂|NaCl','H₂O|CO₂|O₂|NaCl',0],
  ['Which process helps plants make sugar using light?','植物利用光制造糖的过程叫什么？','Proses manakah membantu tumbuhan menghasilkan gula menggunakan cahaya?','Respiration|Evaporation|Condensation|Photosynthesis','呼吸作用|蒸发|凝结|光合作用','Respirasi|Penyejatan|Pemeluwapan|Fotosintesis',3],
  ['Which particle has a negative electric charge?','哪种粒子带负电荷？','Zarah manakah mempunyai cas elektrik negatif?','Proton|Electron|Neutron|Nucleus','质子|电子|中子|原子核','Proton|Elektron|Neutron|Nukleus',1],
  ['Which instrument measures temperature?','哪个仪器测量温度？','Alat manakah mengukur suhu?','Ruler|Compass|Thermometer|Balance','尺|指南针|温度计|天平','Pembaris|Kompas|Termometer|Neraca',2],
],
'13-15':[
  ['What is the pH of a neutral aqueous solution at 25°C?','25°C 时中性水溶液的pH是多少？','Apakah pH larutan akueus neutral pada 25°C?','7|3|10|14','7|3|10|14','7|3|10|14',0],
  ['Which cell organelle produces most ATP during aerobic respiration?','有氧呼吸时哪个细胞器产生大部分ATP？','Organel manakah menghasilkan kebanyakan ATP semasa respirasi aerob?','Nucleus|Ribosome|Golgi apparatus|Mitochondrion','细胞核|核糖体|高尔基体|线粒体','Nukleus|Ribosom|Jasad Golgi|Mitokondrion',3],
  ['In a series circuit, which quantity is the same through every component?','串联电路中哪个量经过所有元件时相同？','Dalam litar siri, kuantiti manakah sama pada setiap komponen?','Voltage|Current|Resistance|Power','电压|电流|电阻|功率','Voltan|Arus|Rintangan|Kuasa',1],
  ['Which quantity has the SI unit newton?','哪个物理量的SI单位是牛顿？','Kuantiti manakah mempunyai unit SI newton?','Energy|Pressure|Force|Power','能量|压强|力|功率','Tenaga|Tekanan|Daya|Kuasa',2],
  ['What is formed when an acid reacts with a base in neutralisation?','酸与碱中和反应通常生成什么？','Apakah yang terbentuk apabila asid bertindak balas dengan bes?','Salt and water|Only oxygen|Only hydrogen|Only carbon','盐和水|只有氧气|只有氢气|只有碳','Garam dan air|Oksigen sahaja|Hidrogen sahaja|Karbon sahaja',0],
  ['Which describes Newton’s third law?','哪一项描述牛顿第三定律？','Yang manakah menerangkan hukum Newton ketiga?','Energy is conserved|Objects always stop|Mass equals volume|Forces come in equal and opposite pairs','能量守恒|物体必会停止|质量等于体积|作用力与反作用力大小相等方向相反','Tenaga terabadi|Objek sentiasa berhenti|Jisim sama isipadu|Daya berpasangan sama besar dan bertentangan',3],
],
'16+':[
  ['What does a catalyst change in a chemical reaction?','催化剂在化学反应中改变什么？','Apakah yang diubah pemangkin dalam tindak balas kimia?','Equilibrium constant|Activation energy|Conservation of mass|Atomic number','平衡常数|活化能|质量守恒|原子序数','Pemalar keseimbangan|Tenaga pengaktifan|Keabadian jisim|Nombor atom',1],
  ['In DNA, adenine pairs with which base?','DNA中腺嘌呤与哪种碱基配对？','Dalam DNA, adenina berpasangan dengan bes yang mana?','Cytosine|Guanine|Thymine|Uracil','胞嘧啶|鸟嘌呤|胸腺嘧啶|尿嘧啶','Sitosina|Guanina|Timina|Urasil',2],
  ['Which law states entropy of an isolated system does not decrease?','哪条定律指出孤立系统的熵不会减少？','Hukum manakah menyatakan entropi sistem terasing tidak berkurang?','Second law of thermodynamics|Ohm’s law|Boyle’s law|Hooke’s law','热力学第二定律|欧姆定律|波义耳定律|胡克定律','Hukum termodinamik kedua|Hukum Ohm|Hukum Boyle|Hukum Hooke',0],
  ['For a convex lens, rays parallel to the principal axis converge at the...','对于凸透镜，平行主轴的光线会汇聚于哪里？','Bagi kanta cembung, sinar selari paksi utama bertemu di...','Optical centre|Lens edge|Object plane|Principal focus','光心|透镜边缘|物平面|主焦点','Pusat optik|Pinggir kanta|Satah objek|Fokus utama',3],
  ['What is oxidation defined as in terms of electrons?','从电子角度看，什么是氧化？','Apakah pengoksidaan dari segi elektron?','Gaining electrons|Losing electrons|Gaining neutrons|Losing protons','得到电子|失去电子|得到中子|失去质子','Menerima elektron|Kehilangan elektron|Menerima neutron|Kehilangan proton',1],
  ['Which is a necessary condition for natural selection to cause evolution?','自然选择导致演化需要什么条件？','Apakah syarat perlu agar pemilihan semula jadi menyebabkan evolusi?','Every trait is identical|All organisms survive|Heritable variation|No reproduction','所有性状相同|所有个体存活|可遗传变异|不繁殖','Semua ciri serupa|Semua organisma hidup|Variasi yang diwarisi|Tiada pembiakan',2],
],
};
for(const [age,rows] of Object.entries(SCI_BASE))for(const [en,zh,ms,o1,o2,o3,c] of rows)add('science',age,en,zh,ms,o1,o2,o3,c,'Think about how the natural world works.');

// Expand Science 5-6 (+94 verified trilingual facts = 100 total)
const S56_HABITAT=[
  [['Fish','鱼','Ikan'],['Water','水中','Air']],[['Whale','鲸鱼','Paus'],['Ocean','海洋','Lautan']],[['Camel','骆驼','Unta'],['Desert','沙漠','Gurun']],
  [['Polar bear','北极熊','Beruang kutub'],['Arctic ice','北极冰原','Ais Artik']],[['Monkey','猴子','Monyet'],['Forest trees','森林树冠','Pokok hutan']],
  [['Frog','青蛙','Katak'],['Pond','池塘','Kolam']],[['Eagle','老鹰','Helang'],['Mountain cliffs','高山悬崖','Tebing gunung']],
  [['Shark','鲨鱼','Jerung'],['Deep sea','深海','Laut dalam']],[['Bee','蜜蜂','Lebah'],['Hive','蜂巢','Sarang lebah']],
  [['Earthworm','蚯蚓','Cacing tanah'],['Soil','泥土','Tanah']],[['Turtle','海龟','Penyu'],['Sea and beach','大海与沙滩','Laut dan pantai']],
  [['Bat','蝙蝠','Kelawar'],['Dark cave','黑暗洞穴','Gua gelap']],[['Spider','蜘蛛','Labah-labah'],['Web','蛛网','Sarang labah-labah']],
  [['Ant','蚂蚁','Semut'],['Anthill','蚁丘','Busut semut']],[['Penguin','企鹅','Penguin'],['Antarctica','南极','Antartika']],
  [['Crab','螃蟹','Ketam'],['Shoreline','海岸边','Pantai']],[['Squirrel','松鼠','Tupai'],['Tree hollow','树洞','Lubang pokok']],
  [['Orangutan','红毛猩猩','Orang utan'],['Borneo rainforest','婆罗洲雨林','Hutan hujan Borneo']],[['Crocodile','鳄鱼','Buaya'],['Riverbank','河岸','Tebing sungai']],
  [['Octopus','章鱼','Sotong kurita'],['Coral reef','珊瑚礁','Terumbu karang']],
];
const S56_HAB_POOL=S56_HABITAT.map(x=>x[1]);
S56_HABITAT.forEach(([ani,hab],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(hab,S56_HAB_POOL,i);
  add('science','5-6',`Where does a ${ani[0].toLowerCase()} mainly live?`,`${ani[1]}主要生活在哪里？`,`Di manakah ${ani[2].toLowerCase()} biasanya tinggal?`,oEn,oZh,oMs,slot,'Think about the animal’s home.');
});
const S56_SENSE=[
  [['see colours','看见颜色','melihat warna'],['Eyes','眼睛','Mata']],[['smell flowers','闻花香','menghidu bunga'],['Nose','鼻子','Hidung']],
  [['taste sweet fruit','品尝甜水果','merasa buah manis'],['Tongue','舌头','Lidah']],[['feel soft fur','触摸柔软毛发','menyentuh bulu lembut'],['Skin / Hands','皮肤/手','Kulit / Tangan']],
  [['chew food','咀嚼食物','mengunyah makanan'],['Teeth','牙齿','Gigi']],[['walk and run','走路和跑步','berjalan dan berlari'],['Legs','腿','Kaki']],
  [['hold a pencil','握住铅笔','memegang pensel'],['Fingers','手指','Jari']],[['breathe air','呼吸空气','bernafas udara'],['Lungs','肺','Paru-paru']],
  [['think and learn','思考和学习','berfikir dan belajar'],['Brain','大脑','Otak']],[['flap wings to fly','拍动翅膀飞翔','mengepak sayap untuk terbang'],['Wings','翅膀','Sayap']],
  [['swim in water (fish)','鱼儿在水中游泳','ikan berenang dalam air'],['Fins','鱼鳍','Sirip']],[['climb trees (monkey)','猴子爬树','monyet memanjat pokok'],['Arms and tail','手臂与尾巴','Lengan dan ekor']],
];
const S56_SENSE_POOL=S56_SENSE.map(x=>x[1]);
S56_SENSE.forEach(([act,part],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(part,S56_SENSE_POOL,i+1);
  add('science','5-6',`Which body part is used to ${act[0]}?`,`哪个身体部位用来${act[1]}？`,`Bahagian badan manakah digunakan untuk ${act[2]}?`,oEn,oZh,oMs,slot,'Match the action with the right body part.');
});
const S56_OBJECTS=[
  [['wooden boat','木船','bot kayu'],['Floats on water','浮在水面','Terapung di air']],[['heavy rock','大石头','batu berat'],['Sinks in water','沉入水底','Tenggelam dalam air']],
  [['rubber duck','橡皮鸭','itik getah'],['Floats gently','轻轻浮起','Terapung lembut']],[['iron coin','铁硬币','syiling besi'],['Sinks quickly','迅速下沉','Tenggelam cepat']],
  [['steel paperclip','钢回形针','klip kertas keluli'],['Sticks to a magnet','被磁铁吸引','Melekat pada magnet']],[['plastic spoon','塑料勺子','sudu plastik'],['Not magnetic','不被磁铁吸引','Tidak bermagnet']],
  [['glass window','玻璃窗','tingkap kaca'],['Lets light pass through','能让光线透过','Membenarkan cahaya menembusi']],[['brick wall','砖墙','dinding bata'],['Blocks light (opaque)','挡住光线（不透明）','Menghalang cahaya (legap)']],
  [['cotton towel','棉毛巾','tuala kapas'],['Absorbs water','吸水','Menyerap air']],[['raincoat','雨衣','baju hujan'],['Waterproof','防水','Kalis air']],
  [['rubber band','橡皮筋','getah gelang'],['Stretches easily','有弹性可拉长','Mudah diregang']],
  [['ice cube in sun','阳光下的冰块','kiub ais di bawah matahari'],['Melts into liquid','融化成液体','Mencair menjadi cecair']],
  [['boiling kettle','烧开的水壶','cerek mendidih'],['Makes steam','产生水蒸气','Menghasilkan wap']],
  [['dark rain cloud','厚重乌云','awan hujan gelap'],['Brings rain','带来降雨','Membawa hujan']],
  [['blowing wind','吹动的风','angin bertiup'],['Moves kites and leaves','吹动风筝和树叶','Menggerakkan layang-layang dan daun']],
  [['sunshine and rain','阳光加阵雨','cahaya matahari dan hujan'],['Can form a rainbow','可能形成彩虹','Boleh membentuk pelangi']],
  [['night sky','夜晚天空','langit malam'],['Shows moon and stars','能看见月亮和星星','Menunjukkan bulan dan bintang']],
  [['seed in damp soil','湿润土壤里的种子','biji benih dalam tanah lembap'],['Sprouts into a seedling','发芽长成幼苗','Bercambah menjadi anak benih']],
  [['green leaf','绿叶','daun hijau'],['Makes food in sunlight','在阳光下制造养分','Membuat makanan dengan cahaya matahari']],
  [['plant roots','植物根部','akar tumbuhan'],['Drinks water from soil','从土壤吸收水分','Menyerap air dari tanah']],
  [['flower petals','花瓣','kelopak bunga'],['Attract bees and butterflies','吸引蜜蜂和蝴蝶','Menarik lebah dan rama-rama']],
  [['ripe mango','成熟芒果','mangga masak'],['Holds a seed inside','里面藏着种子','Mengandungi biji di dalamnya']],
];
const S56_OBJ_POOL=S56_OBJECTS.map(x=>x[1]);
S56_OBJECTS.forEach(([obj,prop],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(prop,S56_OBJ_POOL,i+2);
  add('science','5-6',`What is true about a ${obj[0]}?`,`关于“${obj[1]}”，哪一项是正确的？`,`Apakah yang benar tentang ${obj[2]}?`,oEn,oZh,oMs,slot,'Think about how this object behaves in nature.');
});
const S56_LIVING=[
  ['cat','猫','kucing',true],['sunflower','向日葵','bunga matahari',true],['butterfly','蝴蝶','rama-rama',true],['goldfish','金鱼','ikan emas',true],
  ['mango tree','芒果树','pokok mangga',true],['rabbit','兔子','arnab',true],['mushroom','蘑菇','cendawan',true],['duckling','小鸭','anak itik',true],
  ['puppy','小狗','anak anjing',true],['hibiscus','大红花','bunga raya',true],['snail','蜗牛','siput',true],['panda','熊猫','panda',true],
  ['grasshopper','蚱蜢','belalang',true],['orchid','兰花','orkid',true],['parrot','鹦鹉','burung kakak tua',true],['kitten','小猫','anak kucing',true],
  ['kitten food bowl','猫碗','mangkuk kucing',false],['wooden chair','木椅子','kerusi kayu',false],['toy robot','玩具机器人','robot mainan',false],['pebble','小石子','batu kecil',false],
  ['metal key','金属钥匙','kunci logam',false],['glass cup','玻璃杯','cawan kaca',false],['paper plane','纸飞机','kapal terbang kertas',false],['school bus','校车','bas sekolah',false],
  ['soccer ball','足球','bola sepak',false],['crayon','蜡笔','krayon',false],['backpack','书包','beg sekolah',false],['plastic ruler','塑料尺','pembaris plastik',false],
  ['pillow','枕头','bantal',false],['umbrella','雨伞','payung',false],['clock','时钟','jam',false],['bicycle','自行车','basikal',false],
  ['coin','硬币','syiling',false],['lantern','灯笼','tanglung',false],['drum','鼓','gendang',false],['spoon','汤匙','sudu',false],
  ['eraser','橡皮擦','pemadam',false],['magnet','磁铁','magnet',false],['bench','长凳','bangku',false],['kettle','水壶','cerek',false],
];
S56_LIVING.forEach(([en,zh,ms,isLiving],i)=>{
  const optsEn=['Living thing (grows & needs water)','Non-living thing','Made of clouds','Only seen on Mars'];
  const optsZh=['生物（会生长、需要水）','非生物','由云朵组成','只在火星上存在'];
  const optsMs=['Benda hidup (membesar & perlu air)','Benda bukan hidup','Diperbuat daripada awan','Hanya ada di Marikh'];
  const target=isLiving?0:1;
  const slot=BALANCED_SLOT[i%4];
  const order=[0,1,2,3];
  const wrongIdx=order.filter(x=>x!==target);
  const map=[];let wi=0;
  for(let s=0;s<4;s++)map.push(s===slot?target:wrongIdx[wi++]);
  add('science','5-6',`How do we classify a ${en}?`,`“${zh}” 属于哪一类？`,`Bagaimanakah kita mengelaskan ${ms}?`,map.map(k=>optsEn[k]),map.map(k=>optsZh[k]),map.map(k=>optsMs[k]),slot,'Living things grow, breathe, and need food or water.');
});

// Expand Science 7-9 (+94 verified trilingual facts = 100 total)
const S79_FACTS=[
  [['Earth’s natural satellite','地球的天然卫星','satelit semula jadi Bumi'],['The Moon','月球','Bulan']],
  [['the Red Planet','红色行星','Planet Merah'],['Mars','火星','Marikh']],
  [['the largest planet in our Solar System','太阳系最大的行星','planet terbesar dalam Sistem Suria'],['Jupiter','木星','Musytari']],
  [['the planet famous for bright icy rings','以明亮冰环闻名的行星','planet terkenal dengan gelang ais terang'],['Saturn','土星','Zuhal']],
  [['the hottest planet with thick clouds','云层最厚、表面最热的行星','planet paling panas berawan tebal'],['Venus','金星','Zuhrah']],
  [['the farthest major planet from the Sun','太阳系离太阳最远的大行星','planet utama paling jauh dari Matahari'],['Neptune','海王星','Neptun']],
  [['the planet that spins sideways','侧躺自转的行星','planet yang berputar mengiring'],['Uranus','天王星','Uranus']],
  [['the star at the center of our Solar System','太阳系中心的恒星','bintang di pusat Sistem Suria'],['The Sun','太阳','Matahari']],
  [['the time Earth takes for one full spin','地球自转一圈所需时间','masa Bumi berputar satu pusingan'],['24 hours (1 day)','24 小时（1 天）','24 jam (1 hari)']],
  [['the time Earth takes to orbit the Sun','地球绕太阳公转一圈的时间','masa Bumi mengelilingi Matahari'],['About 365 days (1 year)','约 365 天（1 年）','Kira-kira 365 hari (1 tahun)']],
  [['the organ that digests food with acid','分泌胃酸消化食物的器官','organ yang mencerna makanan dengan asid'],['Stomach','胃','Perut']],
  [['the organs that take in oxygen','负责吸入氧气的器官','organ yang menyedut oksigen'],['Lungs','肺','Paru-paru']],
  [['the organs that filter waste from blood','过滤血液废物的器官','organ yang menapis bahan buangan darah'],['Kidneys','肾脏','Buah pinggang']],
  [['the organ that controls thoughts and movement','控制思维和动作的器官','organ yang mengawal fikiran dan pergerakan'],['Brain','大脑','Otak']],
  [['the framework of bones supporting the body','支撑身体的骨骼框架','rangka tulang yang menyokong badan'],['Skeleton','骨骼','Rangka']],
  [['the body parts that pull bones to move','拉动骨骼产生运动的组织','bahagian yang menarik tulang untuk bergerak'],['Muscles','肌肉','Otot']],
  [['the flat front teeth used for biting','用来咬断食物的前排扁平牙齿','gigi hadapan leper untuk memotong'],['Incisors','门齿','Gigi kacip']],
  [['the pointed teeth used for tearing','用来撕裂食物的尖牙','gigi tajam untuk menyiat makanan'],['Canines','犬齿','Gigi taring']],
  [['the broad back teeth used for grinding','用来磨碎食物的宽大后牙','gigi belakang lebar untuk mengisar'],['Molars','臼齿','Gigi geraham']],
  [['an animal that eats only plants','只吃植物的动物','haiwan yang hanya makan tumbuhan'],['Herbivore','草食动物','Herbivor']],
  [['an animal that eats only meat','只吃肉类的动物','haiwan yang hanya makan daging'],['Carnivore','肉食动物','Karnivor']],
  [['an animal that eats both plants and animals','既吃植物又吃动物的动物','haiwan yang makan tumbuhan dan haiwan'],['Omnivore','杂食动物','Omnivor']],
  [['a caterpillar’s resting stage before becoming a butterfly','毛毛虫变成蝴蝶前的阶段','peringkat ulat sebelum menjadi rama-rama'],['Pupa (chrysalis)','蛹','Pupa (kepompong)']],
  [['the baby stage of a frog in water','青蛙在水中的幼体阶段','peringkat anak katak di dalam air'],['Tadpole','蝌蚪','Berudu']],
  [['an animal with a backbone','有脊椎的动物','haiwan bertulang belakang'],['Vertebrate','脊椎动物','Vertebrata']],
  [['an animal without a backbone','没有脊椎的动物','haiwan tanpa tulang belakang'],['Invertebrate','无脊椎动物','Invertebrata']],
  [['a warm-blooded animal with fur that feeds milk','有毛发并哺乳的温血动物','haiwan berdarah panas berbulu yang menyusu'],['Mammal','哺乳动物','Mamalia']],
  [['an animal with scales that breathes through gills','长有鳞片、用鳃呼吸的动物','haiwan bersisik yang bernafas dengan insang'],['Fish','鱼类','Ikan']],
  [['a cold-blooded animal with dry scaly skin','冷血且皮肤干燥有鳞的动物','haiwan berdarah sejuk berkulit sisik kering'],['Reptile','爬行动物','Reptilia']],
  [['an animal that can live on land and in water with moist skin','皮肤湿润、水陆两栖的动物','haiwan berkulit lembap yang hidup di darat dan air'],['Amphibian','两栖动物','Amfibia']],
  [['the green pigment in leaves that traps sunlight','叶片中吸收阳光的绿色色素','pigmen hijau dalam daun yang memerangkap cahaya'],['Chlorophyll','叶绿素','Klorofil']],
  [['the plant part that carries water from roots to leaves','把水分从根输送到叶的植物部位','bahagian tumbuhan yang mengangkut air ke daun'],['Stem','茎','Batang']],
  [['the gas plants release during photosynthesis','植物光合作用释放的气体','gas yang dibebaskan tumbuhan semasa fotosintesis'],['Oxygen','氧气','Oksigen']],
  [['the gas plants absorb during photosynthesis','植物光合作用吸收的气体','gas yang diserap tumbuhan semasa fotosintesis'],['Carbon dioxide','二氧化碳','Karbon dioksida']],
  [['the process when a seed starts to sprout','种子开始发芽的过程','proses biji benih mula bertunas'],['Germination','萌发','Percambahan']],
  [['the transfer of pollen to make seeds','花粉传递以形成种子的过程','pemindahan debunga untuk menghasilkan biji'],['Pollination','授粉','Pendebungaan']],
  [['coconut seeds are mainly dispersed by','椰子种子主要通过什么传播','biji kelapa disebarkan terutamanya oleh'],['Water','水流','Air']],
  [['dandelion seeds are mainly dispersed by','蒲公英种子主要通过什么传播','biji dandelion disebarkan terutamanya oleh'],['Wind','风力','Angin']],
  [['water turning from liquid to vapour','液态水变成水蒸气的过程','air bertukar daripada cecair kepada wap'],['Evaporation','蒸发','Penyejatan']],
  [['water vapour cooling into liquid droplets','水蒸气冷却成小水滴的过程','wap air menyejuk menjadi titisan cecair'],['Condensation','凝结','Pemeluwapan']],
  [['solid turning into liquid when heated','固体受热变成液体的过程','pepejal bertukar menjadi cecair apabila dipanaskan'],['Melting','熔化','Peleburan']],
  [['rain, hail, or snow falling from clouds','雨、冰雹或雪从云层降落','hujan, hujan batu atau salji turun dari awan'],['Precipitation','降水','Kerpasan']],
  [['the boiling point of pure water at sea level','海平面纯水的沸点','takat didih air tulen di aras laut'],['100°C','100°C','100°C']],
  [['the freezing point of pure water','纯水的冰点','takat beku air tulen'],['0°C','0°C','0°C']],
  [['state of matter with fixed shape and volume','形状和体积都固定的物态','keadaan jirim berentuk dan isi padu tetap'],['Solid','固体','Pepejal']],
  [['state of matter that flows and takes container shape','能流动并随容器改变形状的物态','keadaan jirim yang mengalir mengikut bekas'],['Liquid','液体','Cecair']],
  [['state of matter that spreads to fill any space','能扩散填满整个空间的物态','keadaan jirim yang memenuhi seluruh ruang'],['Gas','气体','Gas']],
  [['the dark area formed when an opaque object blocks light','不透明物体挡住光形成的暗区','kawasan gelap apabila objek legap menghalang cahaya'],['Shadow','影子','Bayang-bayang']],
  [['light bouncing off a mirror','光线从镜面弹回的现象','cahaya melantun daripada cermin'],['Reflection','反射','Pantulan']],
  [['light bending as it enters water','光线进入水中时发生偏折','cahaya membengkok apabila memasuki air'],['Refraction','折射','Pembiasan']],
  [['a material that allows electricity to flow easily','容易导电的材料','bahan yang membenarkan elektrik mengalir mudah'],['Conductor','导体','Konduktor']],
  [['a material that blocks electricity flow','阻止电流通过的材料','bahan yang menghalang aliran elektrik'],['Insulator','绝缘体','Penebat']],
  [['the metal widely used inside electric wires','电线内部最常用的导电金属','logam biasa digunakan di dalam wayar elektrik'],['Copper','铜','Kuprum']],
  [['like magnetic poles (North and North) always','磁铁同极（北极与北极）会怎样','kutub magnet sama (Utara dan Utara) sentiasa'],['Repel each other','互相排斥','Menolak antara satu sama lain']],
  [['opposite magnetic poles (North and South) always','磁铁异极（北极与南极）会怎样','kutub magnet bertentangan (Utara dan Selatan) sentiasa'],['Attract each other','互相吸引','Menarik antara satu sama lain']],
  [['sound travels because objects','声音的产生是因为物体在','bunyi terhasil kerana objek'],['Vibrate','振动','Bergetar']],
  [['the push or pull that changes motion','改变物体运动状态的推力或拉力','tolakan atau tarikan yang mengubah gerakan'],['Force','力','Daya']],
  [['the force that slows down sliding objects','使滑动体减速的力','daya yang memperlahankan objek menggelongsor'],['Friction','摩擦力','Geseran']],
  [['a simple machine made of a wheel and rope','由轮子和绳索组成的简单机械','mesin ringkas terdiri daripada roda dan tali'],['Pulley','滑轮','Takal']],
  [['a simple machine with a rigid bar and fulcrum','由硬杆和支点组成的简单机械','mesin ringkas berpalang tegar dan fulkrum'],['Lever','杠杆','Tuas']],
  [['a sloped surface used to lift heavy loads','用来轻松推上重物的斜坡面','permukaan condong untuk mengangkat beban berat'],['Inclined plane','斜面','Satah condong']],
  [['the reddish coating formed when iron meets water and air','铁接触水和空气产生的红褐色物质','lapisan perang kemerahan pada besi akibat air dan udara'],['Rust','铁锈','Karat']],
  [['the vitamin from sunlight that helps bones stay strong','阳光帮助人体合成、强健骨骼的维生素','vitamin daripada cahaya matahari untuk tulang kuat'],['Vitamin D','维生素 D','Vitamin D']],
  [['the nutrient in rice and bread that gives quick energy','米饭和面包中提供能量的主要营养素','nutrien dalam nasi dan roti yang memberi tenaga'],['Carbohydrates','碳水化合物','Karbohidrat']],
  [['the nutrient in fish and beans that builds muscles','鱼类和豆类中帮助长肌肉的营养素','nutrien dalam ikan dan kekacang untuk bina otot'],['Protein','蛋白质','Protein']],
  [['the nutrient in oranges that helps prevent colds','橙子中增强免疫力的营养素','nutrien dalam oren yang membantu daya tahan'],['Vitamin C','维生素 C','Vitamin C']],
  [['the mineral in milk that strengthens teeth and bones','牛奶中强健牙齿和骨骼的矿物质','mineral dalam susu untuk menguatkan gigi dan tulang'],['Calcium','钙','Kalsium']],
  [['a living organism that breaks down dead matter','分解动植物残骸的生物','organisma yang mereputkan bahan mati'],['Decomposer','分解者','Pengurai']],
  [['green plants at the start of a food chain','食物链开头的绿色植物','tumbuhan hijau di permulaan rantai makanan'],['Producer','生产者','Pengeluar']],
  [['the tool used to observe tiny insects closely','用来近距离观察小昆虫的工具','alat untuk memerhati serangga kecil dengan jelas'],['Magnifying glass','放大镜','Kanta pembesar']],
  [['the tool used to view distant stars and planets','用来观测遥远恒星和行星的仪器','alat untuk melihat bintang dan planet jauh'],['Telescope','望远镜','Teleskop']],
  [['the tool that points north using Earth’s magnetism','利用地磁指向北方的工具','alat yang menunjuk arah utara menggunakan magnet Bumi'],['Compass','指南针','Kompas']],
  [['energy obtained from moving air','来自流动空气的能源','tenaga diperoleh daripada udara bergerak'],['Wind energy','风能','Tenaga angin']],
  [['energy obtained from flowing river water','来自流动河水的能源','tenaga diperoleh daripada air sungai mengalir'],['Hydroelectric energy','水力能源','Tenaga hidroelektrik']],
  [['the thick layer of air surrounding Earth','包围地球的厚厚空气层','lapisan udara tebal yang mengelilingi Bumi'],['Atmosphere','大气层','Atmosfera']],
  [['melted rock beneath Earth’s surface','地球表面以下的熔融岩石','batuan lebur di bawah permukaan Bumi'],['Magma','岩浆','Magma']],
  [['molten rock that flows out of a volcano','从火山口喷涌而出的熔岩','batuan lebur yang mengalir keluar dari gunung berapi'],['Lava','熔岩','Lava']],
  [['a shaking of the ground caused by shifting rock plates','岩石板块移动引起的地面震动','gegaran tanah akibat pergerakan plat batuan'],['Earthquake','地震','Gempa bumi']],
  [['remains of ancient living things preserved in rock','保存在岩石中的古代生物遗迹','sisa hidupan purba yang terpelihara dalam batu'],['Fossil','化石','Fosil']],
  [['animals that are active mainly at night','主要在夜间活动的动物','haiwan yang aktif pada waktu malam'],['Nocturnal animals','夜行动物','Haiwan nokturnal']],
  [['animals blending into their surroundings to hide','动物融入周围环境以隐藏自己','haiwan menyamar mengikut persekitaran'],['Camouflage','保护色/伪装','Penyamaran']],
  [['seasonal movement of birds to warmer places','鸟类随季节迁往温暖地区的行为','perpindahan bermusim burung ke tempat lebih panas'],['Migration','迁徙','Migrasi']],
  [['deep winter sleep of bears to save energy','熊类冬季深睡以节省能量的行为','tidur panjang musim sejuk untuk jimat tenaga'],['Hibernation','冬眠','Hibernasi']],
  [['the largest mammal alive on Earth','地球上现存最大的哺乳动物','mamalia terbesar hidup di Bumi'],['Blue whale','蓝鲸','Paus biru']],
  [['the fastest land animal on Earth','地球上奔跑最快的陆地动物','haiwan darat terpantas di Bumi'],['Cheetah','猎豹','Citah']],
  [['a bird that cannot fly but swims expertly','不会飞却擅长游泳的鸟','burung tidak boleh terbang tetapi mahir berenang'],['Penguin','企鹅','Penguin']],
  [['the largest bird in the world','世界上体型最大的鸟','burung terbesar di dunia'],['Ostrich','鸵鸟','Burung unta']],
  [['the only mammal capable of true sustained flight','唯一能真正持续飞行的哺乳动物','satu-satunya mamalia yang boleh terbang berterusan'],['Bat','蝙蝠','Kelawar']],
  [['the planet with the Great Red Spot storm','拥有“大红斑”风暴的行星','planet dengan ribut Tompok Merah Besar'],['Jupiter','木星','Musytari']],
  [['an icy space rock that forms a glowing tail near the Sun','靠近太阳时形成发光长尾的冰质天体','batuan angkasa berais berekor bercahaya dekat Matahari'],['Comet','彗星','Komet']],
  [['a rocky object orbiting mainly between Mars and Jupiter','主要在火星与木星之间运行的小岩石天体','objek berbatu mengorbit antara Marikh dan Musytari'],['Asteroid','小行星','Asteroid']],
  [['the galaxy that contains our Solar System','包含太阳系的星系','galaksi yang mengandungi Sistem Suria kita'],['Milky Way','银河系','Bima Sakti']],
  [['a liquid turning into a solid when cooled','液体受冷变成固体的过程','cecair bertukar menjadi pepejal apabila disejukkan'],['Freezing','凝固/结冰','Pembekuan']],
  [['the 3Rs of eco-friendly waste care','环保垃圾处理的 3R 原则','prinsip 3R penjagaan alam sekitar'],['Reduce, Reuse, Recycle','减量、再用、回收','Kurangkan, Guna Semula, Kitar Semula']],
];
const S79_POOL=S79_FACTS.map(x=>x[1]);
S79_FACTS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,S79_POOL,i);
  add('science','7-9',`Which answer best matches: ${q[0]}?`,`哪一项最符合“${q[1]}”？`,`Jawapan manakah paling tepat bagi: ${q[2]}?`,oEn,oZh,oMs,slot,'Connect the science clue to the right concept.');
});

// Expand Science 10-12 (+94 verified trilingual facts = 100 total)
const S1012_FACTS=[
  [['measures wind speed','测量风速的仪器','mengukur kelajuan angin'],['Anemometer','风速计','Anemometer']],
  [['measures atmospheric air pressure','测量大气压强的仪器','mengukur tekanan udara atmosfera'],['Barometer','气压计','Barometer']],
  [['measures electric current in amperes','测量电流（安培）的仪器','mengukur arus elektrik dalam ampere'],['Ammeter','电流表','Ammeter']],
  [['measures voltage across a component','测量元件两端电压的仪器','mengukur voltan merentasi komponen'],['Voltmeter','电压表','Voltmeter']],
  [['measures force or weight in newtons','以牛顿为单位测量力或重量的仪器','mengukur daya atau berat dalam newton'],['Spring balance','弹簧测力计','Neraca spring']],
  [['measures mass accurately','精确测量物体质量的仪器','mengukur jisim dengan tepat'],['Beam balance','天平','Neraca alur']],
  [['measures liquid volume accurately','精确测量液体体积的器材','mengukur isi padu cecair dengan tepat'],['Measuring cylinder','量筒','Silinder penyukat']],
  [['measures tiny organisms and cells','观察微小细胞和微生物的仪器','memerhati sel dan mikroorganisma halus'],['Microscope','显微镜','Mikroskop']],
  [['measures earthquake waves','记录地震波的仪器','mengukur gelombang gempa bumi'],['Seismograph','地震仪','Seismograf']],
  [['measures rainfall depth','测量降雨量的仪器','mengukur jumlah hujan'],['Rain gauge','雨量计','Tolok hujan']],
  [['plant tissue carrying water upward from roots','将水分从根向上输送的植物导管','tisu tumbuhan mengangkut air ke atas dari akar'],['Xylem','木质部','Xilem']],
  [['plant tissue carrying sugars from leaves','将糖分从叶片输送到各处的导管','tisu tumbuhan mengangkut gula dari daun'],['Phloem','韧皮部','Floem']],
  [['tiny pores on leaves for gas exchange','叶片表面进行气体交换的微孔','liang halus pada daun untuk pertukaran gas'],['Stomata','气孔','Stoma']],
  [['cell part that controls cell activities','控制细胞一切活动的细胞结构','bahagian sel yang mengawal aktiviti sel'],['Nucleus','细胞核','Nukleus']],
  [['rigid outer layer around plant cells','植物细胞外层坚硬的保护壁','lapisan luar tegar pada sel tumbuhan'],['Cell wall','细胞壁','Dinding sel']],
  [['jelly-like fluid filling the cell','充满细胞内部的胶状液体','cecair seperti jeli di dalam sel'],['Cytoplasm','细胞质','Sitoplasma']],
  [['organelle in plant cells where photosynthesis occurs','植物细胞中进行光合作用的细胞器','organel sel tumbuhan tempat fotosintesis berlaku'],['Chloroplast','叶绿体','Kloroplas']],
  [['blood vessels carrying blood away from the heart','把血液从心脏输送出去的血管','salur darah membawa darah keluar dari jantung'],['Arteries','动脉','Arteri']],
  [['blood vessels returning blood to the heart','把血液送回心脏的血管','salur darah membawa darah kembali ke jantung'],['Veins','静脉','Vena']],
  [['blood cells that carry oxygen using haemoglobin','利用血红蛋白运输氧气的血细胞','sel darah yang mengangkut oksigen menggunakan hemoglobin'],['Red blood cells','红细胞','Sel darah merah']],
  [['blood cells that fight infection','抵御病菌感染的血细胞','sel darah yang melawan jangkitan'],['White blood cells','白细胞','Sel darah putih']],
  [['cell fragments that help blood clot','帮助伤口止血凝血的成分','serpihan sel yang membantu pembekuan darah'],['Platelets','血小板','Platlet']],
  [['the tiny air sacs in lungs for gas exchange','肺部进行气体交换的小气囊','kantung udara halus di paru-paru untuk pertukaran gas'],['Alveoli','肺泡','Alveolus']],
  [['the windpipe connecting throat to lungs','连接咽喉与肺部的气管','salur udara menghubungkan tekak ke paru-paru'],['Trachea','气管','Trakea']],
  [['the muscle below the lungs aiding breathing','位于肺部下方协助呼吸的肌肉','otot di bawah paru-paru membantu pernafasan'],['Diaphragm','横膈膜','Diafragma']],
  [['the chemical formula of carbon dioxide','二氧化碳的化学式','formula kimia bagi karbon dioksida'],['CO₂','CO₂','CO₂']],
  [['the chemical formula of oxygen gas','氧气的化学式','formula kimia bagi gas oksigen'],['O₂','O₂','O₂']],
  [['the chemical formula of table salt','食盐（氯化钠）的化学式','formula kimia bagi garam biasa'],['NaCl','NaCl','NaCl']],
  [['most abundant gas in Earth’s atmosphere (~78%)','地球大气中含量最多的气体（约 78%）','gas terbanyak dalam atmosfera Bumi (~78%)'],['Nitrogen','氮气','Nitrogen']],
  [['second most abundant gas in air (~21%)','空气中含量第二多的气体（约 21%）','gas kedua terbanyak dalam udara (~21%)'],['Oxygen','氧气','Oksigen']],
  [['positive particle inside an atomic nucleus','原子核内带正电的粒子','zarah bercas positif di dalam nukleus atom'],['Proton','质子','Proton']],
  [['neutral particle inside an atomic nucleus','原子核内不带电的粒子','zarah neutral di dalam nukleus atom'],['Neutron','中子','Neutron']],
  [['blue litmus paper turns red in','蓝色石蕊试纸在哪类溶液中变红','kertas litmus biru bertukar merah dalam'],['Acidic solution','酸性溶液','Larutan berasid']],
  [['red litmus paper turns blue in','红色石蕊试纸在哪类溶液中变蓝','kertas litmus merah bertukar biru dalam'],['Alkaline solution','碱性溶液','Larutan beralkali']],
  [['separating insoluble sand from water','把不溶沙子与水分离的方法','mengasingkan pasir tidak larut daripada air'],['Filtration','过滤','Penurasan']],
  [['separating dissolved salt from seawater','从海水中分离溶解食盐的方法','mengasingkan garam terlarut daripada air laut'],['Evaporation','蒸发','Penyejatan']],
  [['separating pure water from salt water by boiling & condensing','通过煮沸与冷凝从盐水中提取纯水','mendapatkan air tulen daripada air garam melalui pendidihan & kondensasi'],['Distillation','蒸馏','Penyulingan']],
  [['separating iron filings from sand','把铁屑从沙子中分离的方法','mengasingkan serbuk besi daripada pasir'],['Magnetic attraction','磁铁吸引法','Tarikan magnet']],
  [['change from solid directly to gas (like dry ice)','固体直接变成气体（如干冰）','perubahan pepejal terus kepada gas (ais kering)'],['Sublimation','升华','Pemejalwapan']],
  [['heat transfer through direct touch in solids','固体中通过直接接触传热的方式','pemindahan haba melalui sentuhan terus dalam pepejal'],['Conduction','热传导','Konduksi']],
  [['heat transfer by rising warm fluid currents','通过流体冷热对流传递热量','pemindahan haba melalui arus bendalir panas naik'],['Convection','热对流','Perolakan']],
  [['heat transfer from the Sun across empty space','太阳穿过真空向地球传热的方式','pemindahan haba dari Matahari merentasi angkasa vakum'],['Radiation','热辐射','Sinaran']],
  [['energy of a moving object','物体因运动而具有的能量','tenaga bagi objek yang sedang bergerak'],['Kinetic energy','动能','Tenaga kinetik']],
  [['stored energy due to height above ground','物体因高度而储存的能量','tenaga tersimpan akibat ketinggian dari tanah'],['Gravitational potential energy','重力势能','Tenaga keupayaan graviti']],
  [['stored energy in food and batteries','储存在食物和电池中的能量','tenaga tersimpan dalam makanan dan bateri'],['Chemical energy','化学能','Tenaga kimia']],
  [['energy cannot be created or destroyed, only','能量既不能凭空产生也不能消失，只能','tenaga tidak boleh dicipta atau dimusnahkan, hanya'],['Transformed from one form to another','从一种形式转化为另一种形式','Ditukar dari satu bentuk ke bentuk lain']],
  [['splitting white light into seven rainbow colours','把白光分解成七色光谱的现象','penguraian cahaya putih kepada tujuh warna pelangi'],['Dispersion','光的色散','Penyebaran cahaya']],
  [['transparent triangular glass used to disperse light','能将白光折射成七彩光的透明三角玻璃','kaca segi tiga lutsinar untuk menyebar cahaya'],['Glass prism','三棱镜','Prisma kaca']],
  [['a solar eclipse happens when the Moon lies','日食发生时月球位于','gerhana matahari berlaku apabila Bulan berada'],['Between the Sun and Earth','太阳与地球之间','Di antara Matahari dan Bumi']],
  [['a lunar eclipse happens when Earth lies','月食发生时地球位于','gerhana bulan berlaku apabila Bumi berada'],['Between the Sun and Moon','太阳与月球之间','Di antara Matahari dan Bulan']],
  [['Earth’s axial tilt (23.5°) mainly causes','地球 23.5° 地轴倾角主要导致','kecondongan paksi Bumi (23.5°) menyebabkan'],['The seasons','四季更替','Musim']],
  [['the Moon’s gravitational pull on oceans causes','月球引力对地球海洋造成','tarikan graviti Bulan ke atas lautan menyebabkan'],['Ocean tides','海洋潮汐','Pasang surut laut']],
  [['the upward push of water on a floating ship','水对漂浮船只产生的向上托力','daya tolak air ke atas kapal yang terapung'],['Buoyant force (upthrust)','浮力','Daya apungan']],
  [['sound cannot travel through','声音无法在什么介质中传播','bunyi tidak dapat merambat melalui'],['A vacuum (outer space)','真空（外太空）','Vakum (angkasa lepas)']],
  [['high-pitched sounds have a higher','高音调声音具有更高的','bunyi bernada tinggi mempunyai'],['Frequency','频率','Frekuensi']],
  [['loud sounds have a larger wave','响亮的声音具有更大的','bunyi kuat mempunyai gelombang ber'],['Amplitude','振幅','Amplitud']],
  [['a reflected sound heard after shouting in a valley','在山谷呐喊后听到的反射声音','bunyi terpantul yang didengar di lembah'],['Echo','回声','Gema']],
  [['microorganism used to make bread dough rise','用来让面包面团发酵膨松的微生物','mikroorganisma untuk menaikkan doh roti'],['Yeast','酵母菌','Yis']],
  [['microorganism used to turn milk into yogurt','用来把牛奶发酵成酸奶的微生物','mikroorganisma untuk menukar susu menjadi yogurt'],['Beneficial bacteria','有益乳酸菌','Bakteria berfaedah']],
  [['interaction where both organisms benefit (bee & flower)','双方互惠互利的共生关系（如蜜蜂与花）','interaksi kedua-dua organisma mendapat manfaat'],['Mutualism','互利共生','Mutualisme']],
  [['interaction where one benefits and the host is harmed','一方受益而宿主受损的关系','interaksi satu pihak untung dan perumah rugi'],['Parasitism','寄生关系','Parasitisme']],
  [['interaction where one benefits and the other is unaffected','一方受益而另一方不受影响的关系','interaksi satu pihak untung dan satu lagi tidak terjejas'],['Commensalism','偏利共生','Komensalisme']],
  [['rainwater made acidic by sulfur and nitrogen oxides','被硫氧化物和氮氧化物酸化的雨水','air hujan berasid akibat oksida sulfur dan nitrogen'],['Acid rain','酸雨','Hujan asid']],
  [['gas whose excess traps heat causing global warming','过量排放会加剧全球变暖的温室气体','gas berlebihan memerangkap haba penyebab pemanasan global'],['Carbon dioxide (greenhouse gas)','二氧化碳（温室气体）','Karbon dioksida (gas rumah hijau)']],
  [['atmospheric layer that shields us from UV rays','阻挡太阳有害紫外线的大气层','lapisan atmosfera melindungi daripada sinaran UV'],['Ozone layer','臭氧层','Lapisan ozon']],
  [['rock formed from cooled volcanic magma or lava','由冷却的岩浆或熔岩形成的岩石','batuan terbentuk daripada magma atau lava menyejuk'],['Igneous rock','火成岩','Batuan igneus']],
  [['rock formed from compressed layers of sand and mud','由泥沙层层压实形成的岩石','batuan terbentuk daripada lapisan pasir dan lumpur termampat'],['Sedimentary rock','沉积岩','Batuan enapan']],
  [['rock changed by intense heat and pressure underground','在地下高温高压下变质形成的岩石','batuan berubah akibat haba dan tekanan tinggi'],['Metamorphic rock','变质岩','Batuan metamorf']],
  [['the outermost solid layer of Earth','地球最外层的固体薄壳','lapisan pepejal paling luar Bumi'],['Earth’s crust','地壳','Kerak Bumi']],
  [['the hottest innermost metallic region of Earth','地球最中心最炽热的金属核心','bahagian logam paling panas di pusat Bumi'],['Inner core','内核','Teras dalam']],
  [['circuit where bulbs share one single loop','灯泡串联在单一路径上的电路','litar dengan mentol pada satu laluan tunggal'],['Series circuit','串联电路','Litar siri']],
  [['circuit where bulbs have separate branches','灯泡分别位于独立支路上的电路','litar dengan mentol pada cabang berasingan'],['Parallel circuit','并联电路','Litar selari']],
  [['safety device that melts if current is too high','电流过大时会熔断的电路保护元件','peranti keselamatan yang melebur jika arus terlalu tinggi'],['Fuse','保险丝','Fius']],
  [['energy source that cannot be replaced quickly once used','用完后短期内无法再生的能源','sumber tenaga yang tidak boleh diganti dengan cepat'],['Fossil fuels (coal, oil, gas)','化石燃料（煤、石油、天然气）','Bahan api fosil (arang batu, petroleum, gas)']],
  [['the SI unit of mass','质量的国际标准单位 (SI)','unit SI bagi jisim'],['Kilogram (kg)','千克 (kg)','Kilogram (kg)']],
  [['the SI unit of length','长度的国际标准单位 (SI)','unit SI bagi panjang'],['Metre (m)','米 (m)','Meter (m)']],
  [['the SI unit of time','时间的国际标准单位 (SI)','unit SI bagi masa'],['Second (s)','秒 (s)','Saat (s)']],
  [['the SI unit of electric current','电流的国际标准单位 (SI)','unit SI bagi arus elektrik'],['Ampere (A)','安培 (A)','Ampere (A)']],
  [['the SI unit of energy and work','能量与功的国际标准单位 (SI)','unit SI bagi tenaga dan kerja'],['Joule (J)','焦耳 (J)','Joule (J)']],
  [['a mixture where a solid dissolves completely in a liquid','固体完全溶解于液体形成的均一混合物','campuran pepejal larut sepenuhnya dalam cecair'],['Solution','溶液','Larutan']],
  [['the substance that dissolves in a solvent','溶解在溶剂中的物质','bahan yang larut di dalam pelarut'],['Solute','溶质','Zat terlarut']],
  [['the liquid that dissolves a solute','用来溶解溶质的液体','cecair yang melarutkan zat terlarut'],['Solvent','溶剂','Pelarut']],
  [['the process of plants losing water vapour via leaves','植物通过叶片散失水蒸气的过程','proses tumbuhan kehilangan wap air melalui daun'],['Transpiration','蒸腾作用','Transpirasi']],
  [['the largest organ of the human body','人体面积最大的器官','organ terbesar pada tubuh manusia'],['Skin','皮肤','Kulit']],
  [['the main organ that produces bile for fat digestion','分泌胆汁帮助消化脂肪的器官','organ utama menghasilkan hempedu untuk cerna lemak'],['Liver','肝脏','Hati']],
  [['the organ where most digested nutrients enter the blood','吸收大部分消化营养物质进入血液的器官','organ tempat kebanyakan nutrien diserap ke dalam darah'],['Small intestine','小肠','Usus kecil']],
  [['the part of a flower that produces pollen','花朵中产生花粉的部分','bahagian bunga yang menghasilkan debunga'],['Anther (stamen)','花药（雄蕊）','Anter (stamen)']],
  [['the part of a flower that becomes the fruit after fertilisation','受精后发育成果实的花部结构','bahagian bunga yang menjadi buah selepas persenyawaan'],['Ovary','子房','Ovari']],
  [['a temporary magnet made using electric current and a coil','通电线圈制成的临时磁铁','magnet sementara dihasilkan dengan arus elektrik dan gegelung'],['Electromagnet','电磁铁','Elektromagnet']],
  [['the speed of light in vacuum is approximately','光在真空中的速度大约是','kelajuan cahaya dalam vakum adalah kira-kira'],['300,000 km/s','每秒 30 万公里','300,000 km/s']],
  [['which blood group is known as the universal donor (red cells)?','哪种血型的红细胞被称为“万能供血者”？','kumpulan darah manakah penderma universal?'],['Type O negative','O 型阴性','Jenis O negatif']],
  [['which Malaysian forest biome is one of the oldest on Earth?','马来西亚哪个生态系统是地球上最古老的热带雨林之一？','ekosistem hutan Malaysia manakah antara tertua di Bumi?'],['Taman Negara Rainforest','国家公园热带雨林','Hutan Hujan Taman Negara']],
  [['the process by which cells release energy from glucose','细胞分解葡萄糖释放能量的过程','proses sel membebaskan tenaga daripada glukosa'],['Cellular respiration','细胞呼吸','Respirasi sel']],
  [['a wheel with teeth that meshes to transmit turning force','带齿并相互咬合以传递动力的轮子','roda bergigi yang berpaut untuk memindahkan daya putaran'],['Gear','齿轮','Gear']],
];
const S1012_POOL=S1012_FACTS.map(x=>x[1]);
S1012_FACTS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,S1012_POOL,i);
  add('science','10-12',`In Science, which matches: ${q[0]}?`,`科学知识：哪一项对应“${q[1]}”？`,`Dalam Sains, yang manakah sepadan: ${q[2]}?`,oEn,oZh,oMs,slot,'Use KSSR science principles and terminology.');
});

// Expand Science 13-15 (+94 verified trilingual facts + quantitative items = 100 total)
const S1315_ELEMS=[
  ['H',['Hydrogen','氢','Hidrogen']],['He',['Helium','氦','Helium']],['Li',['Lithium','锂','Litium']],['C',['Carbon','碳','Karbon']],
  ['N',['Nitrogen','氮','Nitrogen']],['O',['Oxygen','氧','Oksigen']],['F',['Fluorine','氟','Fluorin']],['Ne',['Neon','氖','Neon']],
  ['Na',['Sodium','钠','Natrium']],['Mg',['Magnesium','镁','Magnesium']],['Al',['Aluminium','铝','Aluminium']],['Si',['Silicon','硅','Silikon']],
  ['P',['Phosphorus','磷','Fosforus']],['S',['Sulfur','硫','Sulfur']],['Cl',['Chlorine','氯','Klorin']],['Ar',['Argon','氩','Argon']],
  ['K',['Potassium','钾','Kalium']],['Ca',['Calcium','钙','Kalsium']],['Fe',['Iron','铁','Ferum (Besi)']],['Cu',['Copper','铜','Kuprum']],
  ['Zn',['Zinc','锌','Zink']],['Ag',['Silver','银','Argentum (Perak)']],['Sn',['Tin','锡','Stanum (Timah)']],['I',['Iodine','碘','Iodin']],
  ['Au',['Gold','金','Aurum (Emas)']],['Hg',['Mercury','汞（水银）','Merkuri']],['Pb',['Lead','铅','Plumbum']],['U',['Uranium','铀','Uranium']],
];
const S1315_EL_POOL=S1315_ELEMS.map(x=>x[1]);
S1315_ELEMS.forEach(([sym,name],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(name,S1315_EL_POOL,i);
  add('science','13-15',`Which chemical element has the symbol “${sym}”?`,`化学符号 “${sym}” 代表哪种元素？`,`Unsur kimia manakah bersimbol “${sym}”?`,oEn,oZh,oMs,slot,'Recall the Periodic Table of Elements.');
});
// 36 quantitative KSSM physics/chemistry calculations (unique values!)
for(let i=0;i<12;i++){
  const m=2+i,a=3+(i%5);const f=m*a;
  const opts=buildNumericOptions(f,'13-15',300+i,BALANCED_SLOT[i%4]).map(v=>`${v} N`);
  add('science','13-15',`Using F = ma, find the net force on a ${m} kg object accelerating at ${a} m/s².`,`由 F = ma，质量 ${m} kg 物体以 ${a} m/s² 加速所需合力？`,`Guna F = ma, cari daya bersih objek ${m} kg memecut ${a} m/s².`,opts,opts,opts,BALANCED_SLOT[i%4],'Force = mass × acceleration.');
}
for(let i=0;i<12;i++){
  const I=2+(i%6),R=3+i;const V=I*R;
  const opts=buildNumericOptions(V,'13-15',400+i,BALANCED_SLOT[(i+1)%4]).map(v=>`${v} V`);
  add('science','13-15',`Using Ohm’s Law (V = IR), find voltage when current is ${I} A and resistance is ${R} Ω.`,`由欧姆定律 V = IR，电流 ${I} A、电阻 ${R} Ω 时电压是多少？`,`Guna Hukum Ohm (V = IR), cari voltan bagi arus ${I} A dan rintangan ${R} Ω.`,opts,opts,opts,BALANCED_SLOT[(i+1)%4],'Multiply current (I) by resistance (R).');
}
for(let i=0;i<12;i++){
  const d=2+(i%7),vol=4+i;const mass=d*vol;
  const opts=buildNumericOptions(d,'13-15',500+i,BALANCED_SLOT[(i+2)%4]).map(v=>`${v} g/cm³`);
  add('science','13-15',`An object has mass ${mass} g and volume ${vol} cm³. Calculate its density (ρ = m/V).`,`物体质量 ${mass} g，体积 ${vol} cm³，求密度 (ρ = m/V)。`,`Objek berjisim ${mass} g dan isi padu ${vol} cm³. Kira ketumpatan (ρ = m/V).`,opts,opts,opts,BALANCED_SLOT[(i+2)%4],'Density equals mass divided by volume.');
}
const S1315_CONCEPTS=[
  [['SI unit of electrical resistance','电阻的 SI 单位','unit SI bagi rintangan elektrik'],['Ohm (Ω)','欧姆 (Ω)','Ohm (Ω)']],
  [['SI unit of power','功率的 SI 单位','unit SI bagi kuasa'],['Watt (W)','瓦特 (W)','Watt (W)']],
  [['SI unit of pressure','压强的 SI 单位','unit SI bagi tekanan'],['Pascal (Pa)','帕斯卡 (Pa)','Pascal (Pa)']],
  [['SI unit of frequency','频率的 SI 单位','unit SI bagi frekuensi'],['Hertz (Hz)','赫兹 (Hz)','Hertz (Hz)']],
  [['SI unit of electric charge','电荷量的 SI 单位','unit SI bagi cas elektrik'],['Coulomb (C)','库仑 (C)','Coulomb (C)']],
  [['bonding where atoms share electrons','原子共用电子形成的化学键','ikatan atom berkongsi elektron'],['Covalent bond','共价键','Ikatan kovalen']],
  [['bonding where electrons transfer between metal & non-metal','金属与非金属转移电子形成的键','ikatan pemindahan elektron logam & bukan logam'],['Ionic bond','离子键','Ikatan ion']],
  [['cell division producing two identical body cells','产生两个相同体细胞的细胞分裂','pembahagian sel menghasilkan dua sel badan seiras'],['Mitosis','有丝分裂','Mitosis']],
  [['cell division producing gametes with half the chromosomes','产生染色体减半配子的细胞分裂','pembahagian sel menghasilkan gamet separuh kromosom'],['Meiosis','减数分裂','Meiosis']],
  [['enzyme in saliva that breaks starch into maltose','唾液中将淀粉分解为麦芽糖的酶','enzim air liur mengurai kanji kepada maltosa'],['Amylase','淀粉酶','Amilase']],
  [['enzyme in the stomach that digests proteins','胃中消化蛋白质的酶','enzim dalam perut yang mencerna protein'],['Pepsin (protease)','胃蛋白酶','Pepsin (protease)']],
  [['enzyme that breaks down lipids (fats) into fatty acids','将脂肪分解为脂肪酸的酶','enzim mengurai lemak kepada asid lemak'],['Lipase','脂肪酶','Lipase']],
  [['chemical reaction that releases heat to surroundings','向周围释放热量的化学反应','tindak balas kimia membebaskan haba ke sekeliling'],['Exothermic reaction','放热反应','Tindak balas eksotermik']],
  [['chemical reaction that absorbs heat from surroundings','从周围吸收热量的化学反应','tindak balas kimia menyerap haba dari sekeliling'],['Endothermic reaction','吸热反应','Tindak balas endotermik']],
  [['movement of water across a semi-permeable membrane','水分子穿过半透膜的扩散过程','pergerakan air merentasi membran separa telap'],['Osmosis','渗透作用','Osmosis']],
  [['net movement of particles from high to low concentration','粒子从高浓度向低浓度的净移动','pergerakan bersih zarah dari kepekatan tinggi ke rendah'],['Diffusion','扩散作用','Resapan']],
  [['molecule carrying genetic instructions in cells','细胞中携带遗传指令的分子','molekul membawa maklumat genetik dalam sel'],['DNA','脱氧核糖核酸 (DNA)','DNA']],
  [['organelle responsible for protein synthesis','细胞中合成蛋白质的细胞器','organel yang mensintesis protein'],['Ribosome','核糖体','Ribosom']],
  [['hormone that lowers blood glucose levels','降低血糖水平的激素','hormon yang menurunkan aras glukosa darah'],['Insulin','胰岛素','Insulin']],
  [['hormone released during fight-or-flight stress','紧张应急时分泌的激素','hormon dirembeskan semasa cemas'],['Adrenaline','肾上腺素','Adrenalina']],
  [['test confirming hydrogen gas presence','检验氢气存在的实验现象','ujian mengesahkan kehadiran gas hidrogen'],['Squeaky pop with a lighted splint','点燃木条发出爆鸣声','Bunyi “pop” dengan kayu uji menyala']],
  [['test confirming oxygen gas presence','检验氧气存在的实验现象','ujian mengesahkan kehadiran gas oksigen'],['Relights a glowing splint','使带火星木条复燃','Menyalakan semula kayu uji berbara']],
  [['test confirming carbon dioxide gas','检验二氧化碳的方法','ujian mengesahkan gas karbon dioksida'],['Turns limewater cloudy/milky','使澄清石灰水变浑浊','Mengeruhkan air kapur']],
  [['force per unit area (P = F/A)','单位面积上的压力 (P = F/A)','daya per unit luas (P = F/A)'],['Pressure','压强','Tekanan']],
  [['rate of change of velocity','速度随时间的变化率','kadar perubahan halaju'],['Acceleration','加速度','Pecutan']],
  [['tendency of an object to resist change in motion','物体保持原有运动状态的性质','kecenderungan objek menentang perubahan gerakan'],['Inertia','惯性','Inersia']],
  [['pH value range of strong acids','强酸的 pH 值范围','julat nilai pH asid kuat'],['pH 1 to 3','pH 1 至 3','pH 1 hingga 3']],
  [['pH value range of strong alkalis','强碱的 pH 值范围','julat nilai pH alkali kuat'],['pH 12 to 14','pH 12 至 14','pH 12 hingga 14']],
  [['atoms of the same element with different neutron counts','同元素但中子数不同的原子','atom unsur sama dengan bilangan neutron berbeza'],['Isotopes','同位素','Isotop']],
  [['device that increases or decreases AC voltage','升高或降低交流电压的装置','peranti menaikkan atau menurunkan voltan AU'],['Transformer','变压器','Transformer']],
];
const S1315_C_POOL=S1315_CONCEPTS.map(x=>x[1]);
S1315_CONCEPTS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,S1315_C_POOL,i);
  add('science','13-15',`Which KSSM science term matches: ${q[0]}?`,`中学科学：哪一项对应“${q[1]}”？`,`Istilah sains KSSM manakah sepadan: ${q[2]}?`,oEn,oZh,oMs,slot,'Review core KSSM Physics, Chemistry, and Biology definitions.');
});

// Expand Science 16+ (+94 verified trilingual facts + quantitative SPM STEM = 100 total)
for(let i=0;i<15;i++){
  const m=2+(i%6)*2,v=3+i;const ek=0.5*m*v*v;
  const opts=buildNumericOptions(ek,'16+',600+i,BALANCED_SLOT[i%4]).map(x=>`${x} J`);
  add('science','16+',`Calculate kinetic energy (Ek = ½mv²) of a ${m} kg mass moving at ${v} m/s.`,`求质量 ${m} kg、速度 ${v} m/s 物体的动能 (Ek = ½mv²)。`,`Kira tenaga kinetik (Ek = ½mv²) jisim ${m} kg pada halaju ${v} m/s.`,opts,opts,opts,BALANCED_SLOT[i%4],'Square velocity first, then multiply by 0.5 × mass.');
}
for(let i=0;i<15;i++){
  const f=5+i*2,lam=2+(i%5);const v=f*lam;
  const opts=buildNumericOptions(v,'16+',700+i,BALANCED_SLOT[(i+1)%4]).map(x=>`${x} m/s`);
  add('science','16+',`Using v = fλ, find wave speed for frequency ${f} Hz and wavelength ${lam} m.`,`由波速公式 v = fλ，频率 ${f} Hz、波长 ${lam} m 的波速？`,`Guna v = fλ, cari laju gelombang bagi frekuensi ${f} Hz dan panjang gelombang ${lam} m.`,opts,opts,opts,BALANCED_SLOT[(i+1)%4],'Wave speed = frequency × wavelength.');
}
for(let i=0;i<14;i++){
  const finalM=3+i*2,initM=finalM*8;
  const opts=buildNumericOptions(finalM,'16+',800+i,BALANCED_SLOT[(i+2)%4]).map(x=>`${x} g`);
  add('science','16+',`A ${initM} g radioactive sample undergoes 3 half-lives. How much remains?`,`${initM} g 放射性样品经过 3 个半衰期后剩余多少？`,`Sampel radioaktif ${initM} g melalui 3 separuh hayat. Berapa baki?`,opts,opts,opts,BALANCED_SLOT[(i+2)%4],'Divide by 2³ = 8 after 3 half-lives.');
}
const S16_CONCEPTS=[
  [['functional group of alcohols (–OH)','醇类的官能团 (–OH)','kumpulan berfungsi alkohol (–OH)'],['Hydroxyl group','羟基','Kumpulan hidroksil']],
  [['functional group of carboxylic acids (–COOH)','羧酸的官能团 (–COOH)','kumpulan berfungsi asid karboksilik (–COOH)'],['Carboxyl group','羧基','Kumpulan karboksil']],
  [['hydrocarbons containing only single C–C bonds','只含碳碳单键的烃类','hidrokarbon hanya berikatan tunggal C–C'],['Alkanes (CₙH₂ₙ₊₂)','烷烃 (CₙH₂ₙ₊₂)','Alkana (CₙH₂ₙ₊₂)']],
  [['hydrocarbons containing at least one C=C double bond','含有碳碳双键的不饱和烃','hidrokarbon mengandungi ikatan ganda dua C=C'],['Alkenes (CₙH₂ₙ)','烯烃 (CₙH₂ₙ)','Alkena (CₙH₂ₙ)']],
  [['Avogadro’s constant (particles per mole)','阿伏伽德罗常数（每摩尔粒子数）','pemalar Avogadro (zarah per mol)'],['6.02 × 10²³ mol⁻¹','6.02 × 10²³ mol⁻¹','6.02 × 10²³ mol⁻¹']],
  [['electrode where oxidation always occurs in electrolysis','电解池中发生氧化反应的电极','elektrod tempat pengoksidaan berlaku dalam elektrolisis'],['Anode','阳极','Anod']],
  [['electrode where reduction always occurs in electrolysis','电解池中发生还原反应的电极','elektrod tempat penurunan berlaku dalam elektrolisis'],['Cathode','阴极','Katod']],
  [['gaining electrons in a redox reaction','氧化还原反应中得到电子的过程','penerimaan elektron dalam tindak balas redoks'],['Reduction','还原反应','Penurunan']],
  [['Group 18 unreactive elements in the Periodic Table','元素周期表第 18 族惰性气体','unsur tidak reaktif Kumpulan 18 Jadual Berkala'],['Noble gases','稀有气体（惰性气体）','Gas adi']],
  [['Group 17 reactive non-metals (F, Cl, Br, I)','元素周期表第 17 族活泼非金属','bukan logam reaktif Kumpulan 17 (F, Cl, Br, I)'],['Halogens','卤素','Halogen']],
  [['Group 1 soft reactive metals (Li, Na, K)','元素周期表第 1 族活泼金属','logam reaktif lembut Kumpulan 1 (Li, Na, K)'],['Alkali metals','碱金属','Logam alkali']],
  [['process separating crude oil by boiling points','按沸点分离原油的方法','proses mengasingkan petroleum mengikut takat didih'],['Fractional distillation','分馏','Penyulingan berperingkat']],
  [['reaction of an alcohol and carboxylic acid to form sweet-smelling compounds','醇与羧酸反应生成酯的过程','tindak balas alkohol dan asid karboksilik membentuk ester'],['Esterification','酯化反应','Pengesteran']],
  [['linking many small monomers into a long chain','将许多单体连接成长链的过程','menggabungkan banyak monomer menjadi rantai panjang'],['Polymerisation','聚合反应','Pempolimeran']],
  [['energy required to raise 1 kg of a substance by 1°C','使 1 kg 物质温度升高 1°C 所需热量','tenaga untuk menaikkan suhu 1 kg bahan sebanyak 1°C'],['Specific heat capacity','比热容','Muatan haba tentu']],
  [['heat absorbed during phase change at constant temperature','物态变化恒温过程中吸收的热量','haba diserap semasa perubahan fasa pada suhu tetap'],['Latent heat','潜热','Haba pendam']],
  [['law stating P₁V₁ = P₂V₂ at constant temperature','恒温下 P₁V₁ = P₂V₂ 的气体定律','hukum menyatakan P₁V₁ = P₂V₂ pada suhu tetap'],['Boyle’s law','波义耳定律','Hukum Boyle']],
  [['law stating V₁/T₁ = V₂/T₂ at constant pressure','恒压下 V₁/T₁ = V₂/T₂ 的气体定律','hukum menyatakan V₁/T₁ = V₂/T₂ pada tekanan tetap'],['Charles’s law','查理定律','Hukum Charles']],
  [['product of mass and velocity (p = mv)','质量与速度的乘积 (p = mv)','hasil darab jisim dan halaju (p = mv)'],['Momentum','动量','Momentum']],
  [['change in momentum equal to F × t','等于力乘以时间的动量变化量','perubahan momentum sama dengan F × t'],['Impulse','冲量','Impuls']],
  [['bending of waves around an obstacle or slit','波绕过障碍物或狭缝传播的现象','pembengkokan gelombang melalui celah atau halangan'],['Diffraction','衍射','Belauan']],
  [['complete reflection of light inside a denser medium above critical angle','光在光密介质中大于临界角时完全反射','pantulan penuh cahaya dalam medium lebih tumpat melebihi sudut genting'],['Total internal reflection','全内反射','Pantulan dalam penuh']],
  [['law giving n = sin(i) / sin(r)','描述折射率 n = sin(i) / sin(r) 的定律','hukum memberikan n = sin(i) / sin(r)'],['Snell’s law','斯涅尔折射定律','Hukum Snell']],
  [['induced EMF opposes the change producing it','感应电动势总是阻碍产生它的磁通变化','d.g.e. teraruh menentang perubahan yang menghasilkannya'],['Lenz’s law','楞次定律','Hukum Lenz']],
  [['emission of electrons when light hits a metal surface','光照金属表面激发出电子的现象','pancaran elektron apabila cahaya mengena permukaan logam'],['Photoelectric effect','光电效应','Kesan fotoelektrik']],
  [['splitting a heavy atomic nucleus into lighter nuclei','重原子核分裂成较轻核的过程','pembelahan nukleus berat kepada nukleus lebih ringan'],['Nuclear fission','核裂变','Pembelahan nukleus']],
  [['combining light nuclei (like hydrogen in stars)','轻原子核聚合成较重核的过程','penggabungan nukleus ringan seperti di bintang'],['Nuclear fusion','核聚变','Pelakuran nukleus']],
  [['semiconductor component allowing current in one direction only','只允许电流单向通过的半导体元件','komponen semikonduktor membenarkan arus sehala sahaja'],['Diode','二极管','Diod']],
  [['base pairing with guanine in DNA','DNA 中与鸟嘌呤 (G) 配对的碱基','bes yang berpasangan dengan guanina dalam DNA'],['Cytosine','胞嘧啶 (C)','Sitosina']],
  [['RNA base that replaces thymine','RNA 中取代胸腺嘧啶的碱基','bes RNA yang menggantikan timina'],['Uracil','尿嘧啶 (U)','Urasil']],
  [['copying DNA into messenger RNA','以 DNA 为模板合成 mRNA 的过程','penyalinan DNA kepada mRNA'],['Transcription','转录','Transkripsi']],
  [['synthesizing a polypeptide from mRNA at a ribosome','在核糖体上依据 mRNA 合成多肽的过程','sintesis polipeptida daripada mRNA di ribosom'],['Translation','翻译','Translasi']],
  [['functional filtering unit inside the kidney','肾脏内执行过滤功能的基本单位','unit penapisan berfungsi di dalam ginjal'],['Nephron','肾单位','Nefron']],
  [['junction gap between two neurons','两个神经元之间的信号传递间隙','celah sambungan antara dua neuron'],['Synapse','突触','Sinaps']],
  [['maintaining a stable internal body environment','维持人体内环境相对稳定的机制','pengekalan persekitaran dalaman badan yang stabil'],['Homeostasis','稳态','Homeostasis']],
  [['hormone that raises blood glucose by converting glycogen','将糖原转化为葡萄糖以升高血糖的激素','hormon menaikkan glukosa darah daripada glikogen'],['Glucagon','胰高血糖素','Glukagon']],
  [['hormone regulating water reabsorption in kidneys','调节肾脏水分重吸收的激素','hormon mengawal penyerapan semula air di ginjal'],['ADH (antidiuretic hormone)','抗利尿激素 (ADH)','ADH (hormon antidiuresis)']],
  [['plant hormone promoting stem elongation toward light','促进植物茎向光弯曲伸长的植物激素','hormon tumbuhan menggalakkan pemanjangan batang ke arah cahaya'],['Auxin','生长素','Auksin']],
  [['plant gas hormone that speeds up fruit ripening','催熟果实的气体植物激素','hormon gas tumbuhan mempercepatkan pemasakan buah'],['Ethylene (ethene)','乙烯','Etilena (etena)']],
  [['protein made by white blood cells to neutralize pathogens','白细胞产生用于中和病原体的蛋白质','protein dihasilkan sel darah putih untuk meneutralkan patogen'],['Antibody','抗体','Antibodi']],
  [['inherited genetic makeup of an organism (e.g. Tt)','生物体的遗传基因组成（如 Tt）','susunan genetik diwarisi organisma (cth. Tt)'],['Genotype','基因型','Genotip']],
  [['observable physical traits of an organism','生物体可观察到的外在性状表现','ciri fizikal yang boleh diperhatikan pada organisma'],['Phenotype','表现型','Fenotip']],
  [['expected phenotypic ratio in a monohybrid Tt × Tt cross','单因子杂交 Tt × Tt 后代的表现型比例','nisbah fenotip kacukan monohibrid Tt × Tt'],['3 : 1','3 : 1','3 : 1']],
  [['energy lost between trophic levels leaves roughly what % transferred up?','生态食物链相邻营养级间大约只有百分之多少的能量传递？','kira-kira berapa % tenaga dipindahkan ke aras trof seterusnya?'],['About 10%','约 10%','Kira-kira 10%']],
  [['excess fertilizer runoff causing algal blooms in lakes','化肥流失导致湖泊藻类暴发与缺氧的现象','larian baja berlebihan menyebabkan ledakan alga di tasik'],['Eutrophication','水体富营养化','Eutrofikasi']],
  [['stage of mitosis when chromosomes align at the cell equator','有丝分裂中染色体排列在细胞赤道板的时期','peringkat mitosis kromosom berbaris di satah khatulistiwa'],['Metaphase','中期','Metafasa']],
  [['enzyme model where substrate fits the active site specifically','底物与酶活性中心专一结合的模型','model enzim substrat padan khusus dengan tapak aktif'],['Lock-and-key hypothesis','锁钥假说','Hipotesis mangga dan kunci']],
  [['unit of electrical energy used on home electricity bills','家庭电费单使用的电能单位','unit tenaga elektrik pada bil elektrik rumah'],['Kilowatt-hour (kWh)','千瓦时（度，kWh）','Kilowatt-jam (kWh)']],
  [['pH formula relating acidity to hydrogen ion concentration','酸性 pH 与氢离子浓度的关系式','rumus pH menghubungkan keasidan dengan kepekatan ion hidrogen'],['pH = −log₁₀[H⁺]','pH = −log₁₀[H⁺]','pH = −log₁₀[H⁺]']],
  [['catalyst used in the Haber process for making ammonia','哈伯法合成氨所用的催化剂','mangkin digunakan dalam proses Haber menghasilkan ammonia'],['Iron (Fe)','铁催化剂 (Fe)','Ferum / Besi (Fe)']],
];
const S16_POOL=S16_CONCEPTS.map(x=>x[1]);
S16_CONCEPTS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,S16_POOL,i);
  add('science','16+',`SPM Science: ${q[0]}?`,`SPM 科学：${q[1]}？`,`Sains SPM: ${q[2]}?`,oEn,oZh,oMs,slot,'Apply SPM Chemistry, Physics, and Biology fundamentals.');
});

// --- 3. GENERAL KNOWLEDGE (100+ UNIQUE VERIFIED TRILINGUAL QUESTIONS PER AGE BAND) ---
const GK_BASE={
'5-6':[
  ['Which day comes after Monday?','星期一之后是哪一天？','Hari apakah selepas Isnin?','Friday|Tuesday|Sunday|Saturday','星期五|星期二|星期日|星期六','Jumaat|Selasa|Ahad|Sabtu',1],
  ['Which vehicle travels on railway tracks?','哪种交通工具在铁轨上行驶？','Kenderaan manakah bergerak di atas landasan?','Train|Boat|Aeroplane|Bicycle','火车|船|飞机|自行车','Kereta api|Bot|Kapal terbang|Basikal',0],
  ['Which place is for borrowing books?','在哪里可以借书？','Di manakah boleh meminjam buku?','Market|Kitchen|Airport|Library','市场|厨房|机场|图书馆','Pasar|Dapur|Lapangan terbang|Perpustakaan',3],
  ['What colour do traffic lights commonly show to mean stop?','交通灯通常用什么颜色表示停止？','Warna lampu isyarat yang bermaksud berhenti?','Green|Blue|Red|Yellow','绿|蓝|红|黄','Hijau|Biru|Merah|Kuning',2],
  ['Which object helps you stay dry in rain?','下雨时哪种物品帮助你保持干爽？','Objek manakah membantu anda kekal kering ketika hujan?','Notebook|Umbrella|Pencil|Spoon','笔记本|雨伞|铅笔|汤匙','Buku nota|Payung|Pensel|Sudu',1],
  ['Which meal usually happens in the morning?','通常在早上吃哪一餐？','Makanan manakah biasanya dimakan pada waktu pagi?','Breakfast|Dinner|Supper|Midnight snack','早餐|晚餐|宵夜|午夜点心','Sarapan|Makan malam|Makan lewat malam|Snek tengah malam',0],
],
'7-9':[
  ['What is the capital city of Malaysia?','马来西亚的首都是什么？','Apakah ibu negara Malaysia?','George Town|Ipoh|Kuala Lumpur|Johor Bahru','乔治市|怡保|吉隆坡|新山','George Town|Ipoh|Kuala Lumpur|Johor Bahru',2],
  ['Which ocean is the largest on Earth?','地球上最大的海洋是？','Lautan manakah terbesar di Bumi?','Pacific|Indian|Arctic|Atlantic','太平洋|印度洋|北冰洋|大西洋','Pasifik|Hindi|Artik|Atlantik',0],
  ['Which country is famous for the Eiffel Tower?','埃菲尔铁塔位于哪个国家？','Negara manakah terkenal dengan Menara Eiffel?','Italy|Spain|Germany|France','意大利|西班牙|德国|法国','Itali|Sepanyol|Jerman|Perancis',3],
  ['How many continents are there in the commonly taught seven-continent model?','常见的七大洲划分法有多少个洲？','Berapa benua dalam model tujuh benua yang lazim diajar?','Five|Seven|Six|Eight','五|七|六|八','Lima|Tujuh|Enam|Lapan',1],
  ['Which direction is opposite north?','北方的相反方向是？','Arah manakah bertentangan dengan utara?','East|West|South|Northeast','东|西|南|东北','Timur|Barat|Selatan|Timur laut',2],
  ['Which country has the city of Tokyo?','东京位于哪个国家？','Tokyo terletak di negara mana?','Japan|Thailand|South Korea|China','日本|泰国|韩国|中国','Jepun|Thailand|Korea Selatan|China',0],
],
'10-12':[
  ['Which line divides Earth into Northern and Southern Hemispheres?','哪条线把地球分为南北半球？','Garisan manakah membahagikan Bumi kepada hemisfera utara dan selatan?','Prime Meridian|Tropic of Cancer|Arctic Circle|Equator','本初子午线|北回归线|北极圈|赤道','Meridian Pangkal|Garisan Sartan|Bulatan Artik|Khatulistiwa',3],
  ['What does UNESCO stand for?','UNESCO是哪一个组织的英文缩写？','Apakah kepanjangan UNESCO?','United Nations Economic Security Council|United Nations Educational, Scientific and Cultural Organization|Universal National Education Council|Union of New Education Societies','联合国经济安全理事会|联合国教育、科学及文化组织|世界国家教育委员会|新教育学会联盟','Majlis Keselamatan Ekonomi PBB|Pertubuhan Pendidikan, Sains dan Kebudayaan PBB|Majlis Pendidikan Kebangsaan Sejagat|Kesatuan Persatuan Pendidikan Baharu',1],
  ['Which is a primary source for studying a historical event?','研究历史事件时哪项属于第一手资料？','Yang manakah sumber primer untuk mengkaji peristiwa sejarah?','Recent textbook summary|A modern blog retelling|A diary written during the event|An encyclopedia article','现代课本总结|现代博客复述|事件当时写的日记|百科文章','Ringkasan buku teks baharu|Penceritaan blog moden|Diari ketika peristiwa berlaku|Artikel ensiklopedia',2],
  ['Which country shares the island of Borneo with Malaysia and Brunei?','哪个国家与马来西亚和文莱共享婆罗洲岛？','Negara manakah berkongsi pulau Borneo dengan Malaysia dan Brunei?','Indonesia|Philippines|Thailand|Vietnam','印度尼西亚|菲律宾|泰国|越南','Indonesia|Filipina|Thailand|Vietnam',0],
  ['Which device converts sunlight directly into electricity?','哪个设备把阳光直接转换为电能？','Alat manakah menukar cahaya matahari terus kepada elektrik?','Wind turbine|Hydroelectric dam|Diesel generator|Solar photovoltaic panel','风力涡轮机|水力发电坝|柴油发电机|太阳能光伏板','Turbin angin|Empangan hidroelektrik|Penjana diesel|Panel fotovolta suria',3],
  ['Which is the largest desert by area on Earth?','按面积计算，地球上最大的沙漠是？','Gurun manakah terbesar mengikut keluasan di Bumi?','Sahara|Antarctic Desert|Gobi|Arabian Desert','撒哈拉沙漠|南极沙漠|戈壁沙漠|阿拉伯沙漠','Sahara|Gurun Antartika|Gobi|Gurun Arab',1],
],
'13-15':[
  ['What is a strong password practice?','哪种密码习惯较安全？','Yang manakah amalan kata laluan kukuh?','Use a unique long passphrase|Reuse one short password|Share passwords with friends|Write passwords publicly','使用独特且较长的密码短语|重复使用一个短密码|分享密码给朋友|公开写出密码','Gunakan frasa laluan panjang dan unik|Guna semula kata laluan pendek|Kongsi kata laluan|Tulis kata laluan secara terbuka',0],
  ['Which statement about correlation is correct?','哪一项关于相关性是正确的？','Pernyataan yang betul tentang korelasi?','It always proves causation|It requires two identical variables|It measures only averages|It does not by itself prove causation','一定能证明因果|要求两变量相同|只测平均值|本身不足以证明因果','Sentiasa bukti sebab-akibat|Perlu pemboleh ubah sama|Hanya ukur purata|Tidak sendiri membuktikan sebab-akibat',3],
  ['Which event began in 1789?','哪项历史事件始于1789年？','Peristiwa sejarah manakah bermula pada 1789?','World War I|French Revolution|Cold War|Renaissance','第一次世界大战|法国大革命|冷战|文艺复兴','Perang Dunia I|Revolusi Perancis|Perang Dingin|Renaissance',1],
  ['Which country straddles Europe and Asia?','哪个国家横跨欧洲和亚洲？','Negara manakah terletak di Eropah dan Asia?','Portugal|Iceland|Türkiye|Ireland','葡萄牙|冰岛|土耳其|爱尔兰','Portugal|Iceland|Türkiye|Ireland',2],
  ['When checking a viral claim, what is a good first step?','查证网络流言时，好的第一步是什么？','Apakah langkah awal yang baik menyemak dakwaan tular?','Check original sources and dates|Share it immediately|Trust the headline only|Ignore all evidence','核对原始来源和日期|立即转发|只看标题|忽略证据','Semak sumber asal dan tarikh|Terus kongsi|Percayakan tajuk sahaja|Abaikan bukti',0],
  ['What is an opportunity cost?','什么是机会成本？','Apakah kos lepas?','Total money in a bank|A government tax|The cost of every option together|The value of the next-best alternative forgone','银行全部存款|政府税收|所有选项的总成本|放弃的次佳选择的价值','Jumlah simpanan bank|Cukai kerajaan|Kos semua pilihan|Nilai alternatif terbaik seterusnya yang dilepaskan',3],
],
'16+':[
  ['Which sample is more likely to be representative of a population?','哪种样本更有可能代表总体？','Sampel manakah lebih mewakili populasi?','Only volunteers from one club|A well-designed random sample|Only the first ten replies|Only one age group','同一俱乐部的自愿者|设计良好的随机样本|最早十位回复者|只有一个年龄组','Sukarelawan sebuah kelab|Sampel rawak dirancang baik|Sepuluh respons pertama|Satu kumpulan umur',1],
  ['Which concept explains a rising general price level over time?','什么概念表示总体物价持续上涨？','Konsep manakah menerangkan kenaikan aras harga umum dari semasa ke semasa?','Deflation|Barter|Inflation|Depreciation of every asset','通缩|以物易物|通胀|所有资产贬值','Deflasi|Barter|Inflasi|Susut nilai setiap aset',2],
  ['Which organisation primarily sets international civil aviation standards?','哪个组织主要制定国际民航标准？','Organisasi manakah terutamanya menetapkan piawaian penerbangan awam antarabangsa?','ICAO|WHO|WTO|IMF','国际民航组织|世界卫生组织|世界贸易组织|国际货币基金组织','ICAO|WHO|WTO|IMF',0],
  ['A sound deductive argument must be...','一个健全的演绎论证必须符合什么条件？','Hujah deduktif yang kukuh mestilah...','Popular and persuasive|Short and emotional|Based only on a conclusion|Valid with true premises','受欢迎且有说服力|简短而情绪化|只有结论|推理有效且前提真实','Popular dan memujuk|Pendek dan emosi|Berdasarkan kesimpulan sahaja|Sah dengan premis benar',3],
  ['What is the median of the dataset 2, 5, 9, 14, 21?','数据2、5、9、14、21的中位数是什么？','Apakah median data 2, 5, 9, 14, 21?','5|9|10|14','5|9|10|14','5|9|10|14',1],
  ['Which practice best mitigates confirmation bias in research?','研究时哪种做法最能减少确认偏误？','Amalan manakah paling baik mengurangkan bias pengesahan dalam kajian?','Ignore contrary results|Only publish agreement|Actively test competing explanations|Choose evidence after deciding','忽略反例|只发布支持结果|主动检验竞争解释|先决定再挑证据','Abaikan keputusan bertentangan|Terbit hanya persetujuan|Uji penjelasan alternatif|Pilih bukti selepas putuskan',2],
],
};
for(const [age,rows] of Object.entries(GK_BASE))for(const [en,zh,ms,o1,o2,o3,c] of rows)add('general',age,en,zh,ms,o1,o2,o3,c,'Use the context and compare the choices carefully.');

// Expand GK 5-6 (+94 verified trilingual facts = 100 total)
const GK56_PAIRS=[
  [['comes after Tuesday','星期二之后是哪一天','selepas Selasa'],['Wednesday','星期三','Rabu']],
  [['comes after Wednesday','星期三之后是哪一天','selepas Rabu'],['Thursday','星期四','Khamis']],
  [['comes after Thursday','星期四之后是哪一天','selepas Khamis'],['Friday','星期五','Jumaat']],
  [['comes after Friday','星期五之后是哪一天','selepas Jumaat'],['Saturday','星期六','Sabtu']],
  [['comes after Saturday','星期六之后是哪一天','selepas Sabtu'],['Sunday','星期日','Ahad']],
  [['comes after Sunday','星期日之后是哪一天','selepas Ahad'],['Monday','星期一','Isnin']],
  [['the first month of the year','一年的第一个月','bulan pertama setahun'],['January','一月','Januari']],
  [['the month after January','一月之后的月份','bulan selepas Januari'],['February','二月','Februari']],
  [['the month after February','二月之后的月份','bulan selepas Februari'],['March','三月','Mac']],
  [['the month after March','三月之后的月份','bulan selepas Mac'],['April','四月','April']],
  [['the month after April','四月之后的月份','bulan selepas April'],['May','五月','Mei']],
  [['the month after May','五月之后的月份','bulan selepas Mei'],['June','六月','Jun']],
  [['the month after June','六月之后的月份','bulan selepas Jun'],['July','七月','Julai']],
  [['the month of Malaysia’s Merdeka Day','马来西亚国庆日所在的月份','bulan Hari Kebangsaan Malaysia'],['August','八月','Ogos']],
  [['the month of Malaysia Day (16 Sep)','马来西亚日（9月16日）的月份','bulan Hari Malaysia (16 Sep)'],['September','九月','September']],
  [['the month after September','九月之后的月份','bulan selepas September'],['October','十月','Oktober']],
  [['the month after October','十月之后的月份','bulan selepas Oktober'],['November','十一月','November']],
  [['the last month of the year','一年的最后一个月','bulan terakhir setahun'],['December','十二月','Disember']],
  [['treats sick people at a hospital','在医院治病救人','merawat pesakit di hospital'],['Doctor','医生','Doktor']],
  [['puts out fires safely','扑灭火灾守护安全','memadamkan kebakaran'],['Firefighter','消防员','Ahli bomba']],
  [['teaches students in a classroom','在教室教导学生','mengajar murid di bilik darjah'],['Teacher','老师','Guru']],
  [['flies an aeroplane in the sky','在天空驾驶飞机','memandu kapal terbang di langit'],['Pilot','飞行员','Juruterbang']],
  [['delivers letters and parcels','派送信件和包裹','menghantar surat dan bungkusan'],['Postman','邮递员','Posmen']],
  [['bakes fresh bread and cakes','烘烤新鲜面包和蛋糕','membakar roti dan kek'],['Baker','面包师','Pembuat roti']],
  [['grows vegetables and rice','种植蔬菜和稻米','menanam sayur dan padi'],['Farmer','农夫','Petani']],
  [['catches fish at sea','在海上捕鱼','menangkap ikan di laut'],['Fisherman','渔夫','Nelayan']],
  [['helps keep our teeth healthy','帮助保护牙齿健康','membantu menjaga kesihatan gigi'],['Dentist','牙医','Doktor gigi']],
  [['directs traffic and keeps streets safe','指挥交通和维护治安','mengawal lalu lintas dan keselamatan'],['Police officer','警察','Pegawai polis']],
  [['builds sturdy houses and bridges','建造坚固的房屋和桥梁','membina rumah dan jambatan'],['Builder / Engineer','建筑师/工程师','Jurutera / Pembina']],
  [['cares for sick animals','照顾生病的小动物','merawat haiwan sakit'],['Veterinarian (Vet)','兽医','Doktor haiwan']],
  [['cooks tasty meals in a restaurant','在餐厅烹饪美味佳肴','memasak hidangan lazat di restoran'],['Chef','厨师','Cef']],
  [['keeps library books organized','整理图书馆书籍','menyusun buku di perpustakaan'],['Librarian','图书管理员','Pustakawan']],
  [['sails across the sea on water','在水面上航行的交通工具','belayar di atas air laut'],['Ship / Boat','轮船/小船','Kapal / Bot']],
  [['flies high above the clouds','在云层之上高飞的交通工具','terbang tinggi di atas awan'],['Aeroplane','飞机','Kapal terbang']],
  [['has two wheels and pedals','有两个轮子和脚踏板','mempunyai dua roda dan pedal'],['Bicycle','自行车','Basikal']],
  [['carries patients quickly to hospital','快速送病人去医院的车','membawa pesakit cepat ke hospital'],['Ambulance','救护车','Ambulans']],
  [['carries many schoolchildren together','接送许多学生上学的车','membawa ramai murid ke sekolah'],['School bus','校车','Bas sekolah']],
  [['hovers with spinning blades on top','顶部有旋转桨叶可悬停','terbang dengan bilah berputar di atas'],['Helicopter','直升机','Helikopter']],
  [['takes astronauts into outer space','把宇航员送入太空','membawa angkasawan ke angkasa lepas'],['Rocket','火箭','Roket']],
  [['traffic light colour meaning GO','交通灯中表示“通行”的颜色','warna lampu isyarat bermaksud JALAN'],['Green','绿色','Hijau']],
  [['traffic light colour meaning SLOW DOWN','交通灯中表示“减速准备停”的颜色','warna lampu isyarat bermaksud PERLAHAN'],['Yellow / Amber','黄色','Kuning']],
  [['safe black-and-white stripes for crossing a road','过马路时安全的黑白斑马线','garisan belang hitam putih selamat melintas'],['Zebra crossing','斑马线','Lintasan belang']],
  [['protective gear worn on your head when cycling','骑自行车时戴在头上的护具','alat pelindung dipakai di kepala ketika berbasikal'],['Helmet','安全头盔','Topi keledar']],
  [['safety strap fastened inside a car','坐汽车时必须系好的安全带','tali keselamatan dipakai di dalam kereta'],['Seatbelt','安全带','Tali pinggang keledar']],
  [['the spiky Malaysian “King of Fruits”','马来西亚带刺的“水果之王”','“Raja Buah” Malaysia berduri'],['Durian','榴莲','Durian']],
  [['the hairy red Malaysian tropical fruit','红皮带软毛的马来西亚热带水果','buah tropika merah berbulu halus'],['Rambutan','红毛丹','Rambutan']],
  [['the purple “Queen of Fruits”','紫色外皮的“水果之后”','“Ratu Buah” berwarna ungu'],['Mangosteen','山竹','Manggis']],
  [['Malaysia’s bright red national flower','马来西亚鲜红的国花','bunga kebangsaan Malaysia berwarna merah'],['Hibiscus (Bunga Raya)','大红花（木槿花）','Bunga Raya']],
  [['a popular Malaysian coconut rice breakfast','马来西亚著名椰浆饭早餐','sarapan nasi santan terkenal Malaysia'],['Nasi Lemak','椰浆饭','Nasi Lemak']],
  [['the meal eaten around midday','中午时分吃的正餐','hidangan dimakan pada waktu tengah hari'],['Lunch','午餐','Makan tengah hari']],
  [['the meal eaten in the evening','傍晚时分吃的正餐','hidangan dimakan pada waktu malam'],['Dinner','晚餐','Makan malam']],
  [['number of days in one week','一个星期有几天','bilangan hari dalam seminggu'],['7 days','7 天','7 hari']],
  [['number of months in one year','一年有几个月','bilangan bulan dalam setahun'],['12 months','12 个月','12 bulan']],
  [['shape with 3 straight sides','有 3 条直边的图形','bentuk dengan 3 sisi lurus'],['Triangle','三角形','Segi tiga']],
  [['shape with 4 equal sides','有 4 条相等直边的图形','bentuk dengan 4 sisi sama panjang'],['Square','正方形','Segi empat sama']],
  [['round shape with no corners','没有尖角的圆形','bentuk bulat tanpa bucu'],['Circle','圆形','Bulatan']],
  [['shape with 5 sides','有 5 条边的图形','bentuk dengan 5 sisi'],['Pentagon','五边形','Pentagon']],
  [['shape with 6 sides (like a honeycomb)','像蜂巢一样有 6 条边的图形','bentuk 6 sisi seperti sarang lebah'],['Hexagon','六边形','Heksagon']],
  [['colour made by mixing red and yellow','红色和黄色混合变成的颜色','warna hasil campuran merah dan kuning'],['Orange','橙色','Jingga']],
  [['colour made by mixing blue and yellow','蓝色和黄色混合变成的颜色','warna hasil campuran biru dan kuning'],['Green','绿色','Hijau']],
  [['colour made by mixing red and blue','红色和蓝色混合变成的颜色','warna hasil campuran merah dan biru'],['Purple','紫色','Ungu']],
  [['colour made by mixing red and white','红色和白色混合变成的颜色','warna hasil campuran merah dan putih'],['Pink','粉红色','Merah jambu']],
  [['tool used to brush your teeth clean','用来刷干净牙齿的用品','alat untuk memberus gigi'],['Toothbrush','牙刷','Berus gigi']],
  [['used with water to wash away germs from hands','配合清水洗手去除细菌的用品','digunakan bersama air untuk mencuci tangan'],['Soap','肥皂/洗手液','Sabun']],
  [['polite word said when receiving a gift','收到礼物时应该说的礼貌用语','perkataan sopan apabila menerima hadiah'],['Thank you (Terima kasih)','谢谢','Terima kasih']],
  [['polite word said when asking for help','请求帮助时应该说的礼貌用语','perkataan sopan apabila meminta tolong'],['Please (Tolong)','请','Tolong']],
  [['polite word said when you make a mistake','做错事时应该说的礼貌用语','perkataan sopan apabila tersilap'],['Sorry (Maaf)','对不起','Maaf']],
  [['musical instrument with black and white keys','有黑白琴键的乐器','alat muzik dengan kekunci hitam putih'],['Piano','钢琴','Piano']],
  [['musical instrument struck with sticks','用鼓槌敲击发声的乐器','alat muzik dipukul dengan kayu'],['Drum','鼓','Gendang']],
  [['musical instrument with strings strummed by hand','用手拨动琴弦的乐器','alat muzik bertali yang dipetik'],['Guitar','吉他','Gitar']],
  [['place where aeroplanes take off and land','飞机起飞和降落的地方','tempat kapal terbang berlepas dan mendarat'],['Airport','机场','Lapangan terbang']],
  [['place where trains stop for passengers','火车停靠让乘客上下车的地方','tempat kereta api berhenti untuk penumpang'],['Train station','火车站','Stesen kereta api']],
  [['place where you see paintings and ancient treasures','参观画作和古代珍宝的地方','tempat melihat lukisan dan khazanah purba'],['Museum','博物馆','Muzium']],
  [['place where many animals are cared for and shown','照顾和展示各种动物的地方','tempat pelbagai haiwan dijaga dan dipamerkan'],['Zoo','动物园','Zoo']],
  [['place where fresh fruits and fish are sold','售卖新鲜水果和鱼类的地方','tempat menjual buah dan ikan segar'],['Market (Pasar)','菜市场/巴刹','Pasar']],
  [['Malaysia’s money currency','马来西亚使用的货币','mata wang Malaysia'],['Ringgit Malaysia (RM)','马来西亚令吉 (RM)','Ringgit Malaysia (RM)']],
  [['sport where players kick a ball into a goal','用脚把球踢进球门的运动','sukan menendang bola ke dalam gol'],['Football (Soccer)','足球','Bola sepak']],
  [['popular Malaysian racket sport using a shuttlecock','马来西亚很受欢迎的羽毛球运动','sukan raket popular menggunakan bulu tangkis'],['Badminton','羽毛球','Badminton']],
  [['sport played by swimming laps in a pool','在泳池里来回游泳的运动','sukan berenang di dalam kolam'],['Swimming','游泳','Renang']],
  [['number of colours in a classic rainbow','经典彩虹有几种颜色','bilangan warna dalam pelangi klasik'],['7 colours','7 种颜色','7 warna']],
  [['time of day when the Sun rises','太阳升起的时段','waktu Matahari terbit'],['Morning (Dawn)','早晨（黎明）','Pagi (Subuh)']],
  [['time of day when the Sun sets','太阳落山的时段','waktu Matahari terbenam'],['Evening (Dusk)','傍晚（黄昏）','Petang (Senja)']],
  [['tool that tells the current hour and minute','用来查看当前几点几分的工具','alat menunjukkan jam dan minit semasa'],['Clock / Watch','时钟/手表','Jam']],
  [['tool used to draw straight lines','用来画直线的文具','alat untuk melukis garis lurus'],['Ruler','直尺','Pembaris']],
  [['tool used to cut paper carefully','用来小心剪纸的工具','alat untuk menggunting kertas'],['Scissors','剪刀','Gunting']],
  [['tool used to remove pencil marks','用来擦掉铅笔字迹的文具','alat untuk memadam tulisan pensel'],['Eraser','橡皮擦','Pemadam']],
  [['where we throw empty wrappers to keep parks clean','保持公园整洁，包装袋应丢进','tempat membuang sampah agar taman bersih'],['Rubbish bin (Recycling bin)','垃圾桶/回收箱','Tong sampah']],
  [['number of fingers on both human hands combined','人类双手一共有几根手指','jumlah jari pada kedua-dua belah tangan'],['10 fingers','10 根手指','10 jari']],
  [['the big star we see shining in daytime','白天在天空闪耀的大恒星','bintang besar bersinar waktu siang'],['The Sun','太阳','Matahari']],
  [['traditional Malay kite flown in Kelantan','吉兰丹著名的马来西亚传统风筝','layang-layang tradisional terkenal Kelantan'],['Wau Bulan','月亮风筝 (Wau Bulan)','Wau Bulan']],
  [['the towering twin landmark buildings in Kuala Lumpur','吉隆坡高耸入云的双子地标建筑','bangunan berkembar ikonik di Kuala Lumpur'],['Petronas Twin Towers','国油双峰塔','Menara Berkembar Petronas']],
  [['the famous tall striped animal with a long neck','长着长脖子和斑纹的高大动物','haiwan tinggi berleher panjang'],['Giraffe','长颈鹿','Zirafah']],
  [['the striped wild cat symbol of Malaysia','象征马来西亚的条纹野生大猫','kucing liar berbelang simbol Malaysia'],['Malayan Tiger','马来亚虎','Harimau Malaya']],
  [['the gentle giant mammal with a long trunk','长着长鼻子的温和大型哺乳动物','mamalia besar berbelalai panjang'],['Elephant','大象','Gajah']],
];
const GK56_POOL=GK56_PAIRS.map(x=>x[1]);
GK56_PAIRS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,GK56_POOL,i);
  add('general','5-6',`Which answer matches: ${q[0]}?`,`选出正确答案：${q[1]}？`,`Jawapan manakah betul: ${q[2]}?`,oEn,oZh,oMs,slot,'Think about everyday life and places around you.');
});

// Expand GK 7-9 (+94 verified trilingual facts = 100 total)
const GK79_PAIRS=[
  [['state capital of Selangor','雪兰莪州首府','ibu negeri Selangor'],['Shah Alam','莎阿南','Shah Alam']],
  [['state capital of Perak','霹雳州首府','ibu negeri Perak'],['Ipoh','怡保','Ipoh']],
  [['state capital of Penang (Pulau Pinang)','槟城州首府','ibu negeri Pulau Pinang'],['George Town','乔治市','George Town']],
  [['state capital of Johor','柔佛州首府','ibu negeri Johor'],['Johor Bahru','新山','Johor Bahru']],
  [['state capital of Sarawak','砂拉越州首府','ibu negeri Sarawak'],['Kuching','古晋','Kuching']],
  [['state capital of Sabah','沙巴州首府','ibu negeri Sabah'],['Kota Kinabalu','亚庇','Kota Kinabalu']],
  [['state capital of Kedah','吉打州首府','ibu negeri Kedah'],['Alor Setar','亚罗士打','Alor Setar']],
  [['state capital of Kelantan','吉兰丹州首府','ibu negeri Kelantan'],['Kota Bharu','哥打峇鲁','Kota Bharu']],
  [['state capital of Terengganu','登嘉楼州首府','ibu negeri Terengganu'],['Kuala Terengganu','瓜拉登嘉楼','Kuala Terengganu']],
  [['state capital of Pahang','彭亨州首府','ibu negeri Pahang'],['Kuantan','关丹','Kuantan']],
  [['state capital of Negeri Sembilan','森美兰州首府','ibu negeri Negeri Sembilan'],['Seremban','芙蓉','Seremban']],
  [['state capital of Perlis','玻璃市首府','ibu negeri Perlis'],['Kangar','加央','Kangar']],
  [['administrative capital of Malaysia','马来西亚联邦行政中心','pusat pentadbiran persekutuan Malaysia'],['Putrajaya','布城','Putrajaya']],
  [['the highest mountain in Malaysia','马来西亚最高峰','gunung tertinggi di Malaysia'],['Mount Kinabalu','京那巴鲁山（神山）','Gunung Kinabalu']],
  [['the longest river in Malaysia','马来西亚最长的河流','sungai terpanjang di Malaysia'],['Rajang River (Sarawak)','拉让江（砂拉越）','Sungai Rajang (Sarawak)']],
  [['the name of Malaysia’s national flag','马来西亚国旗的名称','nama bendera kebangsaan Malaysia'],['Jalur Gemilang','辉煌条纹 (Jalur Gemilang)','Jalur Gemilang']],
  [['the name of Malaysia’s national anthem','马来西亚国歌的名称','nama lagu kebangsaan Malaysia'],['Negaraku','《我的祖国》(Negaraku)','Negaraku']],
  [['the number of stripes on Jalur Gemilang','马来西亚国旗上的红白条纹数量','bilangan jalur pada Jalur Gemilang'],['14 stripes','14 条','14 jalur']],
  [['the date Malaysia celebrates Merdeka Day','马来西亚独立日（国庆日）的日期','tarikh Hari Kebangsaan Malaysia'],['31 August','8 月 31 日','31 Ogos']],
  [['the date Malaysia celebrates Malaysia Day','马来西亚日的日期','tarikh sambutan Hari Malaysia'],['16 September','9 月 16 日','16 September']],
  [['capital city of Singapore','新加坡首都','ibu negara Singapura'],['Singapore','新加坡','Singapura']],
  [['capital city of Thailand','泰国首都','ibu negara Thailand'],['Bangkok','曼谷','Bangkok']],
  [['capital city of Indonesia','印度尼西亚首都','ibu negara Indonesia'],['Jakarta','雅加达','Jakarta']],
  [['capital city of Vietnam','越南首都','ibu negara Vietnam'],['Hanoi','河内','Hanoi']],
  [['capital city of the Philippines','菲律宾首都','ibu negara Filipina'],['Manila','马尼拉','Manila']],
  [['capital city of Brunei','文莱首都','ibu negara Brunei'],['Bandar Seri Begawan','斯里巴加湾市','Bandar Seri Begawan']],
  [['capital city of South Korea','韩国首都','ibu negara Korea Selatan'],['Seoul','首尔','Seoul']],
  [['capital city of China','中国首都','ibu negara China'],['Beijing','北京','Beijing']],
  [['capital city of India','印度首都','ibu negara India'],['New Delhi','新德里','New Delhi']],
  [['capital city of Australia','澳大利亚首都','ibu negara Australia'],['Canberra','堪培拉','Canberra']],
  [['capital city of the United Kingdom','英国首都','ibu negara United Kingdom'],['London','伦敦','London']],
  [['capital city of France','法国首都','ibu negara Perancis'],['Paris','巴黎','Paris']],
  [['capital city of Italy','意大利首都','ibu negara Itali'],['Rome','罗马','Rom']],
  [['capital city of Germany','德国首都','ibu negara Jerman'],['Berlin','柏林','Berlin']],
  [['capital city of Egypt','埃及首都','ibu negara Mesir'],['Cairo','开罗','Kaherah']],
  [['capital city of the United States','美国首都','ibu negara Amerika Syarikat'],['Washington, D.C.','华盛顿特区','Washington, D.C.']],
  [['capital city of Canada','加拿大首都','ibu negara Kanada'],['Ottawa','渥太华','Ottawa']],
  [['capital city of Brazil','巴西首都','ibu negara Brazil'],['Brasília','巴西利亚','Brasília']],
  [['capital city of New Zealand','新西兰首都','ibu negara New Zealand'],['Wellington','惠灵顿','Wellington']],
  [['capital city of Spain','西班牙首都','ibu negara Sepanyol'],['Madrid','马德里','Madrid']],
  [['the continent Malaysia is located in','马来西亚所在的大洲','benua letaknya Malaysia'],['Asia','亚洲','Asia']],
  [['the largest continent on Earth','地球上面积最大的大洲','benua terbesar di Bumi'],['Asia','亚洲','Asia']],
  [['the smallest continent on Earth','地球上面积最小的大洲','benua terkecil di Bumi'],['Australia (Oceania)','大洋洲（澳大利亚）','Australia (Oceania)']],
  [['the icy southernmost continent','地球最南端的冰雪大陆','benua berais paling selatan'],['Antarctica','南极洲','Antartika']],
  [['the direction where the Sun rises','太阳升起的方向','arah Matahari terbit'],['East','东方','Timur']],
  [['the direction where the Sun sets','太阳落下的方向','arah Matahari terbenam'],['West','西方','Barat']],
  [['the ocean between Malaysia and India','马来西亚与印度之间的海洋','lautan antara Malaysia dan India'],['Indian Ocean','印度洋','Lautan Hindi']],
  [['the sea separating Peninsular Malaysia and Borneo','分隔马来半岛与婆罗洲的海域','laut memisahkan Semenanjung dan Borneo'],['South China Sea','南中国海','Laut China Selatan']],
  [['the famous strait along Melaka’s west coast','马六甲西海岸著名的海峡','selat terkenal di pantai barat Melaka'],['Strait of Malacca','马六甲海峡','Selat Melaka']],
  [['country famous for the Great Wall','以万里长城闻名的国家','negara terkenal dengan Tembok Besar'],['China','中国','China']],
  [['country famous for the Pyramids of Giza','以吉萨金字塔闻名的国家','negara terkenal dengan Piramid Giza'],['Egypt','埃及','Mesir']],
  [['country famous for the Taj Mahal','以泰姬陵闻名的国家','negara terkenal dengan Taj Mahal'],['India','印度','India']],
  [['country famous for kangaroos and koalas','以袋鼠和考拉闻名的国家','negara terkenal dengan kanggaru dan koala'],['Australia','澳大利亚','Australia']],
  [['country famous for Mount Fuji','以富士山闻名的国家','negara terkenal dengan Gunung Fuji'],['Japan','日本','Jepun']],
  [['country famous for the Leaning Tower of Pisa','以比萨斜塔闻名的国家','negara terkenal dengan Menara Condong Pisa'],['Italy','意大利','Itali']],
  [['country famous for the Statue of Liberty','以自由女神像闻名的国家','negara terkenal dengan Patung Liberty'],['United States','美国','Amerika Syarikat']],
  [['country famous for Machu Picchu','以马丘比丘古城闻名的国家','negara terkenal dengan Machu Picchu'],['Peru','秘鲁','Peru']],
  [['country famous for Angkor Wat','以吴哥窟闻名的国家','negara terkenal dengan Angkor Wat'],['Cambodia','柬埔寨','Kemboja']],
  [['country famous for the Colosseum','以罗马斗兽场闻名的国家','negara terkenal dengan Colosseum'],['Italy','意大利','Itali']],
  [['the highest mountain above sea level on Earth','地球海拔最高的山峰','gunung tertinggi di atas aras laut di Bumi'],['Mount Everest','珠穆朗玛峰','Gunung Everest']],
  [['famous Malay festival after Ramadan','斋戒月结束后的马来传统佳节','perayaan utama selepas bulan Ramadan'],['Hari Raya Aidilfitri','开斋节','Hari Raya Aidilfitri']],
  [['Festival of Lights celebrated by Hindus','兴都教徒庆祝的光明节','Pesta Cahaya yang disambut penganut Hindu'],['Deepavali','屠妖节','Deepavali']],
  [['Harvest Festival celebrated in Sabah','沙巴庆祝的丰收节','Pesta Menuai yang disambut di Sabah'],['Pesta Kaamatan','丰收节 (Kaamatan)','Pesta Kaamatan']],
  [['Harvest Festival celebrated in Sarawak','砂拉越庆祝的丰收节','Pesta Menuai yang disambut di Sarawak'],['Hari Gawai','达雅丰收节 (Gawai)','Hari Gawai']],
  [['traditional Malaysian wax-resist dyed fabric','马来西亚传统蜡染花布','kain corak lilin tradisional Malaysia'],['Batik','巴迪布 (Batik)','Batik']],
  [['traditional Malaysian wooden pit-and-marble game','马来西亚传统木盘播棋游戏','permainan tradisional papan berlubang dan guli'],['Congkak','马来播棋 (Congkak)','Congkak']],
  [['traditional spinning top game in Malaysia','马来西亚传统陀螺游戏','permainan tradisional berputar di Malaysia'],['Gasing','马来陀螺 (Gasing)','Gasing']],
  [['the largest flower in the world found in Sabah & Sarawak','生长在沙巴和砂拉越的世界最大花朵','bunga terbesar di dunia di Sabah & Sarawak'],['Rafflesia','莱佛士花（大王花）','Rafflesia']],
  [['the iconic limestone caves temple north of KL','吉隆坡北部著名的石灰岩洞穴圣地','gua batu kapur ikonik di utara Kuala Lumpur'],['Batu Caves','黑风洞','Batu Caves']],
  [['the historic fort gate in Melaka','马六甲著名的历史古堡城门','pintu kota bersejarah di Melaka'],['A Famosa','圣地亚哥古城门 (A Famosa)','A Famosa']],
  [['how many states are in Malaysia?','马来西亚一共有多少个州？','berapa buah negeri di Malaysia?'],['13 states (plus 3 Federal Territories)','13 个州（加 3 个联邦直辖区）','13 negeri (dan 3 Wilayah Persekutuan)']],
  [['number of minutes in one hour','一小时有多少分钟','bilangan minit dalam satu jam'],['60 minutes','60 分钟','60 minit']],
  [['number of hours in one day','一天有多少小时','bilangan jam dalam sehari'],['24 hours','24 小时','24 jam']],
  [['number of days in a leap year','闰年一共有多少天','bilangan hari dalam tahun lompat'],['366 days','366 天','366 hari']],
  [['how often a leap year occurs','闰年通常每隔几年出现一次','berapa tahun sekali tahun lompat berlaku'],['Every 4 years','每 4 年','Setiap 4 tahun']],
  [['the Olympic Games are held every','夏季奥运会每隔几年举办一次','Sukan Olimpik diadakan setiap'],['4 years','4 年','4 tahun']],
  [['number of rings on the Olympic flag','奥运五环旗上有几个圆环','bilangan gelung pada bendera Olimpik'],['5 rings','5 个环','5 gelung']],
  [['the colour of the top-left ring on the Olympic flag','奥运五环左上角圆环的颜色','warna gelung kiri atas bendera Olimpik'],['Blue','蓝色','Biru']],
  [['the first human to walk on the Moon (1969)','1969 年首位登上月球的人类','manusia pertama berjalan di Bulan (1969)'],['Neil Armstrong','尼尔·阿姆斯特朗','Neil Armstrong']],
  [['Malaysia’s first astronaut (Angkasawan, 2007)','马来西亚首位宇航员（2007）','angkasawan pertama Malaysia (2007)'],['Dr. Sheikh Muszaphar Shukor','锡慕查化医生','Dr. Sheikh Muszaphar Shukor']],
  [['Malaysia’s first Prime Minister (Bapa Kemerdekaan)','马来西亚第一任首相（独立之父）','Perdana Menteri pertama Malaysia'],['Tunku Abdul Rahman','东姑阿都拉曼','Tunku Abdul Rahman']],
  [['the world’s largest tropical rainforest','世界上面积最大的热带雨林','hutan hujan tropika terbesar di dunia'],['Amazon Rainforest','亚马逊雨林','Hutan Hujan Amazon']],
  [['the longest river in Africa','非洲最长的河流','sungai terpanjang di Afrika'],['Nile River','尼罗河','Sungai Nil']],
  [['the largest hot desert in Africa','非洲最大的热带沙漠','gurun panas terbesar di Afrika'],['Sahara Desert','撒哈拉沙漠','Gurun Sahara']],
  [['the world’s smallest country by area','世界上国土面积最小的国家','negara terkecil di dunia mengikut keluasan'],['Vatican City','梵蒂冈城','Kota Vatican']],
  [['the world’s largest country by land area','世界上陆地面积最大的国家','negara terbesar di dunia mengikut keluasan daratan'],['Russia','俄罗斯','Rusia']],
  [['the sport played at Wimbledon','温布尔登锦标赛的运动项目','sukan yang dipertandingkan di Wimbledon'],['Tennis','网球','Tenis']],
  [['the board game with 64 black and white squares','拥有 64 个黑白格子的棋类游戏','permainan papan 64 petak hitam putih'],['Chess','国际象棋','Catur']],
  [['the traditional Japanese art of paper folding','日本传统折纸艺术','seni lipatan kertas tradisional Jepun'],['Origami','折纸 (Origami)','Origami']],
  [['the three primary colours of light (RGB)','光的三原色 (RGB)','tiga warna primer cahaya (RGB)'],['Red, Green, Blue','红、绿、蓝','Merah, Hijau, Biru']],
  [['the language spoken most widely in Brazil','巴西最广泛使用的官方语言','bahasa rasmi utama di Brazil'],['Portuguese','葡萄牙语','Bahasa Portugis']],
  [['the continent where Kenya and Nigeria are located','肯尼亚和尼日利亚所在的大洲','benua tempat terletaknya Kenya dan Nigeria'],['Africa','非洲','Afrika']],
  [['the currency used in Japan','日本使用的货币','mata wang yang digunakan di Jepun'],['Japanese Yen (¥)','日元 (¥)','Yen Jepun (¥)']],
  [['the currency used in the United Kingdom','英国使用的货币','mata wang United Kingdom'],['Pound Sterling (£)','英镑 (£)','Paun Sterling (£)']],
];
const GK79_POOL=GK79_PAIRS.map(x=>x[1]);
GK79_PAIRS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,GK79_POOL,i);
  add('general','7-9',`General Knowledge: What is the ${q[0]}?`,`常识问答：${q[1]}是什么？`,`Pengetahuan Am: Apakah ${q[2]}?`,oEn,oZh,oMs,slot,'Use your Malaysia and World geography & culture knowledge.');
});

// Expand GK 10-12 (+94 verified trilingual facts = 100 total)
const GK1012_PAIRS=[
  [['currency of Thailand','泰国货币','mata wang Thailand'],['Thai Baht (THB)','泰铢 (THB)','Baht Thailand (THB)']],
  [['currency of Indonesia','印度尼西亚货币','mata wang Indonesia'],['Indonesian Rupiah (IDR)','印尼盾 (IDR)','Rupiah Indonesia (IDR)']],
  [['currency of Singapore','新加坡货币','mata wang Singapura'],['Singapore Dollar (SGD)','新加坡元 (SGD)','Dolar Singapura (SGD)']],
  [['currency of Vietnam','越南货币','mata wang Vietnam'],['Vietnamese Dong (VND)','越南盾 (VND)','Dong Vietnam (VND)']],
  [['currency of the Philippines','菲律宾货币','mata wang Filipina'],['Philippine Peso (PHP)','菲律宾比索 (PHP)','Peso Filipina (PHP)']],
  [['currency of South Korea','韩国货币','mata wang Korea Selatan'],['South Korean Won (KRW)','韩元 (KRW)','Won Korea Selatan (KRW)']],
  [['currency of China','中国货币','mata wang China'],['Renminbi / Yuan (CNY)','人民币/元 (CNY)','Renminbi / Yuan (CNY)']],
  [['currency of India','印度货币','mata wang India'],['Indian Rupee (INR)','印度卢比 (INR)','Rupee India (INR)']],
  [['currency of the Eurozone (France, Germany, Italy)','欧元区（法、德、意等国）通用货币','mata wang Zon Euro'],['Euro (€)','欧元 (€)','Euro (€)']],
  [['currency of Switzerland','瑞士货币','mata wang Switzerland'],['Swiss Franc (CHF)','瑞士法郎 (CHF)','Franc Switzerland (CHF)']],
  [['currency of Australia','澳大利亚货币','mata wang Australia'],['Australian Dollar (AUD)','澳元 (AUD)','Dolar Australia (AUD)']],
  [['currency of Saudi Arabia','沙特阿拉伯货币','mata wang Arab Saudi'],['Saudi Riyal (SAR)','沙特里亚尔 (SAR)','Riyal Arab Saudi (SAR)']],
  [['inventor credited with the first practical telephone (1876)','1876 年发明实用电话的发明家','pencipta telefon praktikal pertama (1876)'],['Alexander Graham Bell','亚历山大·格雷厄姆·贝尔','Alexander Graham Bell']],
  [['scientist who discovered penicillin (1928)','1928 年发现青霉素的科学家','saintis yang menemui penisilin (1928)'],['Alexander Fleming','亚历山大·弗莱明','Alexander Fleming']],
  [['inventor of the World Wide Web (1989)','1989 年发明万维网 (WWW) 的科学家','pencipta Jaringan Sejagat / WWW (1989)'],['Tim Berners-Lee','蒂姆·伯纳斯-李','Tim Berners-Lee']],
  [['brothers who achieved the first powered airplane flight (1903)','1903 年首次实现动力飞行的兄弟','adik-beradik penerbang pesawat berkuasa pertama (1903)'],['The Wright Brothers','莱特兄弟','Adik-beradik Wright']],
  [['inventor of the movable-type printing press in Europe','在欧洲发明活字印刷机的发明家','pencipta mesin cetak huruf bergerak di Eropah'],['Johannes Gutenberg','约翰内斯·古腾堡','Johannes Gutenberg']],
  [['pioneering physicist who won Nobel Prizes in Physics & Chemistry','同时获得诺贝尔物理学奖和化学奖的科学家','ahli sains pemenang Hadiah Nobel Fizik & Kimia'],['Marie Curie','居里夫人','Marie Curie']],
  [['scientist who formulated laws of motion and universal gravitation','提出运动定律与万有引力定律的科学家','saintis merumuskan hukum gerakan dan graviti'],['Isaac Newton','艾萨克·牛顿','Isaac Newton']],
  [['physicist who developed the theory of relativity','提出相对论的物理学家','ahli fizik pencetus teori kerelatifan'],['Albert Einstein','阿尔伯特·爱因斯坦','Albert Einstein']],
  [['scientist known for improving the steam engine','改良蒸汽机推动工业革命的发明家','pencipta yang menambah baik enjin wap'],['James Watt','詹姆斯·瓦特','James Watt']],
  [['pioneer of alternating current (AC) electrical systems','交流电 (AC) 电力系统的先驱发明家','perintis sistem elektrik arus ulang-alik (AU)'],['Nikola Tesla','尼古拉·特斯拉','Nikola Tesla']],
  [['astronomer who championed telescope observations of Jupiter’s moons','用望远镜观测木星卫星的天文学家','ahli astronomi yang memerhati bulan Musytari dengan teleskop'],['Galileo Galilei','伽利略','Galileo Galilei']],
  [['mathematician credited with the first computer algorithm','被誉为首位计算机算法编写者的数学家','ahli matematik pencipta algoritma komputer pertama'],['Ada Lovelace','艾达·洛芙莱斯','Ada Lovelace']],
  [['Malaysian UNESCO World Heritage Site of giant caves in Sarawak','砂拉越著名的联合国教科文组织洞穴世界遗产','Tapak Warisan Dunia UNESCO gua gergasi di Sarawak'],['Gunung Mulu National Park','姆鲁山国家公园','Taman Negara Gunung Mulu']],
  [['Malaysian UNESCO World Heritage archaeological valley in Perak','霹雳州联合国教科文组织考古世界遗产谷','Tapak Warisan Dunia arkeologi di Perak'],['Lenggong Valley','玲珑谷','Lembah Lenggong']],
  [['two historic Malaysian straits cities jointly named UNESCO Heritage','联合入选世界文化遗产的马来西亚两座海峡古城','dua bandar selat bersejarah Tapak Warisan UNESCO'],['Melaka and George Town','马六甲与乔治市','Melaka dan George Town']],
  [['Malaysia’s first UNESCO World Heritage Site (2000) in Sabah','沙巴于 2000 年入选马来西亚首个世界自然遗产','Tapak Warisan Dunia UNESCO pertama Malaysia di Sabah'],['Kinabalu Park','京那巴鲁公园','Taman Kinabalu']],
  [['regional association of Southeast Asian nations founded in 1967','1967 年成立的东南亚区域合作组织','pertubuhan negara Asia Tenggara ditubuhkan 1967'],['ASEAN','东盟 (ASEAN)','ASEAN']],
  [['global UN agency focused on world public health','专注全球公共卫生的联合国机构','agensi PBB menumpukan kesihatan awam sedunia'],['WHO (World Health Organization)','世界卫生组织 (WHO)','WHO (Pertubuhan Kesihatan Sedunia)']],
  [['UN agency protecting children’s rights and education','保护儿童权益与教育的联合国机构','agensi PBB melindungi hak dan pendidikan kanak-kanak'],['UNICEF','联合国儿童基金会 (UNICEF)','UNICEF']],
  [['zero-degree line of longitude running through Greenwich','穿过格林威治的零度经线','garisan longitud 0 darjah melalui Greenwich'],['Prime Meridian','本初子午线','Meridian Pangkal']],
  [['imagery lines measuring north-south distance from the Equator','衡量距离赤道南北位置的纬线','garisan mengukur jarak utara-selatan dari Khatulistiwa'],['Lines of latitude','纬线','Garisan latitud']],
  [['imaginary lines measuring east-west position from Greenwich','衡量距离本初子午线东西位置的经线','garisan mengukur kedudukan timur-barat dari Greenwich'],['Lines of longitude','经线','Garisan longitud']],
  [['Malaysia’s standard time zone relative to UTC','马来西亚标准时间相对于 UTC 的时差','zon waktu piawai Malaysia berbanding UTC'],['UTC+8','UTC+8（东八区）','UTC+8']],
  [['the longest mountain range on land (South America)','南美洲世界最长的陆地山脉','banjaran gunung daratan terpanjang (Amerika Selatan)'],['Andes Mountains','安第斯山脉','Banjaran Andes']],
  [['the mountain range containing Mount Everest','珠穆朗玛峰所在的山脉','banjaran gunung tempat terletaknya Gunung Everest'],['Himalayas','喜马拉雅山脉','Banjaran Himalaya']],
  [['the backbone mountain range of Peninsular Malaysia','纵贯马来半岛的主干山脉','banjaran tulang belakang Semenanjung Malaysia'],['Titiwangsa Range','蒂蒂旺沙山脉','Banjaran Titiwangsa']],
  [['the deepest known point in Earth’s oceans','地球海洋已知最深的海沟位置','titik terdalam diketahui di lautan Bumi'],['Mariana Trench','马里亚纳海沟','Jurang Mariana']],
  [['the largest island in the world (non-continental)','世界上面积最大的岛屿（非大陆）','pulau terbesar di dunia (bukan benua)'],['Greenland','格陵兰岛','Greenland']],
  [['the third-largest island in the world, home to Sabah & Sarawak','世界第三大岛（沙巴与砂拉越所在）','pulau ketiga terbesar di dunia (Sabah & Sarawak)'],['Borneo','婆罗洲岛','Borneo']],
  [['canal connecting the Mediterranean Sea and Red Sea','连接地中海与红海的运河','terusan menghubungkan Laut Mediterranean dan Laut Merah'],['Suez Canal','苏伊士运河','Terusan Suez']],
  [['canal connecting the Atlantic and Pacific Oceans','连接大西洋与太平洋的运河','terusan menghubungkan Lautan Atlantik dan Pasifik'],['Panama Canal','巴拿马运河','Terusan Panama']],
  [['the year the Federation of Malaya gained independence','马来亚联合邦独立的年份','tahun kemerdekaan Persekutuan Tanah Melayu'],['1957','1957 年','1957']],
  [['the year Malaysia was formed (Malaya, Sabah, Sarawak)','马来西亚成立的年份','tahun pembentukan Malaysia'],['1963','1963 年','1963']],
  [['the five national principles of Malaysia introduced in 1970','1970 年颁布的马来西亚五大国家原则','lima prinsip kebangsaan Malaysia diperkenalkan 1970'],['Rukun Negara','国家原则 (Rukun Negara)','Rukun Negara']],
  [['the founder of the Melaka Sultanate around 1400','约 1400 年建立马六甲王朝的开国君主','pengasas Kesultanan Melayu Melaka sekitar 1400'],['Parameswara','拜里米苏拉','Parameswara']],
  [['the iconic river valley where Kuala Lumpur grew at a confluence','吉隆坡在两河交汇处兴起的两条河','pertemuan dua sungai tempat asal Kuala Lumpur'],['Klang and Gombak Rivers','巴生河与鹅唛河','Sungai Klang dan Sungai Gombak']],
  [['a country completely surrounded by land with no sea coast','没有海岸线的内陆国家','negara dikelilingi daratan tanpa pantai laut'],['Landlocked country','内陆国','Negara daratan (tanpa laut)']],
  [['a narrow strip of water joining two larger seas','连接两片大海域的狭窄水道','laluan air sempit menghubungkan dua laut besar'],['Strait','海峡','Selat']],
  [['a chain or group of islands (like Indonesia or Philippines)','由许多岛屿组成的群岛','gugusan atau rangkaian pulau'],['Archipelago','群岛','Kepulauan']],
  [['a piece of land surrounded by water on three sides','三面环水、一面连陆的地形','tanah dikelilingi air pada tiga sisi'],['Peninsula','半岛','Semenanjung']],
  [['the study of maps and map-making','地图绘制与研究学科','ilmu pembuatan dan kajian peta'],['Cartography','制图学','Kartografi']],
  [['the study of earthquakes','专门研究地震的学科','kajian tentang gempa bumi'],['Seismology','地震学','Seismologi']],
  [['the study of weather and the atmosphere','研究天气与大气的学科','kajian tentang cuaca dan atmosfera'],['Meteorology','气象学','Meteorologi']],
  [['the study of ancient human history through artifacts','通过文物遗迹研究古代历史的学科','kajian sejarah manusia silam melalui artifak'],['Archaeology','考古学','Arkeologi']],
  [['the study of stars, planets, and the universe','研究恒星、行星与宇宙的学科','kajian bintang, planet dan alam semesta'],['Astronomy','天文学','Astronomi']],
  [['the study of plants','专门研究植物的学科','kajian tentang tumbuhan'],['Botany','植物学','Botani']],
  [['the study of animals','专门研究动物的学科','kajian tentang haiwan'],['Zoology','动物学','Zoologi']],
  [['largest coral reef system in the world (off Australia)','澳大利亚外海世界最大的珊瑚礁群','sistem terumbu karang terbesar di dunia'],['Great Barrier Reef','大堡礁','Terumbu Karang Besar']],
  [['the largest lake in Malaysia (Terengganu)','马来西亚最大的人造湖（登嘉楼）','tasik buatan terbesar di Malaysia (Terengganu)'],['Lake Kenyir (Tasik Kenyir)','肯逸湖','Tasik Kenyir']],
  [['the famous tea-growing highland area in Pahang','彭亨著名的茶叶种植高原','kawasan tanah tinggi penanaman teh di Pahang'],['Cameron Highlands','金马仑高原','Tanah Tinggi Cameron']],
  [['the main international airport serving Kuala Lumpur','服务吉隆坡的主要国际机场','lapangan terbang antarabangsa utama Kuala Lumpur'],['KLIA (Sepang)','吉隆坡国际机场 (KLIA)','KLIA (Sepang)']],
  [['Malaysia’s iconic cable-stayed bridge linking Penang Island (2nd bridge)','连接槟岛的苏丹阿都哈林跨海大桥','jambatan kedua menghubungkan Pulau Pinang'],['Sultan Abdul Halim Muadzam Shah Bridge','苏丹阿都哈林大桥（槟城二桥）','Jambatan Sultan Abdul Halim Muadzam Shah']],
  [['the official national language of Malaysia','马来西亚的官方国语','bahasa kebangsaan rasmi Malaysia'],['Bahasa Melayu','马来语','Bahasa Melayu']],
  [['the system where citizens elect representatives to govern','公民通过选举代表执政的制度','sistem rakyat memilih wakil untuk mentadbir'],['Democracy','民主制度','Demokrasi']],
  [['Malaysia’s supreme law of the land','马来西亚的最高法律','undang-undang tertinggi negara Malaysia'],['Federal Constitution','联邦宪法','Perlembagaan Persekutuan']],
  [['Malaysia’s parliamentary system is headed constitutionally by','马来西亚君主立宪制的国家元首','ketua negara berperlembagaan Malaysia'],['Yang di-Pertuan Agong','最高元首','Yang di-Pertuan Agong']],
  [['the world’s largest freshwater lake by surface area','世界表面积最大的淡水湖','tasik air tawar terbesar mengikut keluasan permukaan'],['Lake Superior','苏必利尔湖','Tasik Superior']],
  [['the world’s largest saltwater lake (inland sea)','世界面积最大的内陆咸水湖','tasik air masin terbesar di dunia'],['Caspian Sea','里海','Laut Kaspia']],
  [['the coldest ocean around the North Pole','环绕北极的最寒冷大洋','lautan paling sejuk di sekitar Kutub Utara'],['Arctic Ocean','北冰洋','Lautan Artik']],
  [['the ancient trade route linking China to the Mediterranean','连接古代中国与地中海的贸易通道','laluan perdagangan purba menghubungkan China ke Mediterranean'],['Silk Road','丝绸之路','Laluan Sutera']],
  [['the ancient writing system of Egypt using picture symbols','古埃及使用图画符号的文字','sistem tulisan purba Mesir berasaskan simbol gambar'],['Hieroglyphics','象形文字','Hieroglif']],
  [['the famous Renaissance painter of the Mona Lisa','创作《蒙娜丽莎》的文艺复兴大师','pelukis terkenal Mona Lisa zaman Renaissance'],['Leonardo da Vinci','列奥纳多·达·芬奇','Leonardo da Vinci']],
  [['the playwright who wrote Romeo and Juliet and Hamlet','创作《罗密欧与朱丽叶》和《哈姆雷特》的剧作家','penulis drama Romeo and Juliet dan Hamlet'],['William Shakespeare','威廉·莎士比亚','William Shakespeare']],
  [['the classical composer who wrote the Ninth Symphony while deaf','失聪后仍创作《第九交响曲》的作曲家','komposer klasik menulis Simfoni Kesembilan walaupun pekak'],['Ludwig van Beethoven','路德维希·范·贝多芬','Ludwig van Beethoven']],
  [['the binary number system used by computers uses only digits','计算机二进制系统只使用哪两个数字','sistem nombor perduaan komputer hanya guna digit'],['0 and 1','0 和 1','0 dan 1']],
  [['one kilobyte in decimal (SI) equals how many bytes?','十进制标准下 1 千字节 (KB) 等于多少字节？','satu kilobait dalam perpuluhan (SI) bersamaan berapa bait?'],['1,000 bytes','1,000 字节','1,000 bait']],
  [['the “brain” chip of a computer that executes instructions','执行指令的计算机“大脑”芯片','cip “otak” komputer yang melaksanakan arahan'],['CPU (Central Processing Unit)','中央处理器 (CPU)','CPU (Unit Pemprosesan Pusat)']],
  [['the short-term fast memory cleared when a computer shuts down','电脑关机后清空的快速临时内存','memori pantas sementara yang padam apabila komputer dimatikan'],['RAM (Random Access Memory)','随机存取存储器 (RAM)','RAM (Memori Capaian Rawak)']],
  [['what does “URL” stand for on the internet?','互联网上的 “URL” 代表什么？','apakah kepanjangan “URL” di internet?'],['Uniform Resource Locator','统一资源定位符','Pencari Sumber Seragam']],
  [['what does “HTTP” stand for in web addresses?','网址中的 “HTTP” 代表什么？','apakah kepanjangan “HTTP” dalam alamat web?'],['Hypertext Transfer Protocol','超文本传输协议','Protokol Pemindahan Hiperteks']],
  [['what does the “S” in “HTTPS” stand for?','“HTTPS” 中的 “S” 代表什么？','apakah maksud “S” dalam “HTTPS”?'],['Secure (encrypted connection)','安全（加密连接）','Selamat (sambungan disulitkan)']],
  [['which country is known as the Land of the Rising Sun?','哪个国家被称为“日出之国”？','negara manakah digelar Negara Matahari Terbit?'],['Japan','日本','Jepun']],
  [['which country has the maple leaf on its national flag?','哪个国家的国旗上有一片枫叶？','negara manakah mempunyai daun mapel pada benderanya?'],['Canada','加拿大','Kanada']],
  [['which Asian country has a dragon on its national flag?','哪个亚洲国家的国旗上绘有一条龙？','negara Asia manakah mempunyai naga pada benderanya?'],['Bhutan','不丹','Bhutan']],
  [['which country is home to the Serengeti wildlife plains?','塞伦盖蒂野生动物大草原位于哪个国家？','negara manakah terletaknya dataran hidupan liar Serengeti?'],['Tanzania','坦桑尼亚','Tanzania']],
  [['which river flows through London?','流经英国伦敦的著名河流是？','sungai manakah mengalir melalui London?'],['River Thames','泰晤士河','Sungai Thames']],
  [['which river flows through Paris?','流经法国巴黎的著名河流是？','sungai manakah mengalir melalui Paris?'],['River Seine','塞纳河','Sungai Seine']],
  [['which mountain range separates Europe and Asia in Russia?','在俄罗斯境内划分欧洲与亚洲的山脉是？','banjaran gunung manakah memisahkan Eropah dan Asia di Rusia?'],['Ural Mountains','乌拉尔山脉','Banjaran Ural']],
  [['the planet-wide system of satellites used for navigation','用于全球定位导航的卫星系统','sistem satelit sedunia untuk navigasi'],['GPS (Global Positioning System)','全球定位系统 (GPS)','GPS (Sistem Penentududukan Global)']],
  [['what is the main purpose of a compass rose on a map?','地图上方向标（指南针玫瑰）的主要用途是？','apakah tujuan utama arah mata angin pada peta?'],['Shows cardinal directions (N, S, E, W)','标示东、南、西、北方位','Menunjukkan arah mata angin (U, S, T, B)']],
  [['what is the map key / legend used for?','地图上的图例 (Legend) 用来做什么？','apakah kegunaan petunjuk (legend) pada peta?'],['Explains the meaning of map symbols','解释地图上各种符号的含义','Menerangkan makna simbol pada peta']],
  [['energy harnessed from Earth’s underground heat','利用地球地下热能发电的能源','tenaga diperoleh daripada haba bawah tanah Bumi'],['Geothermal energy','地热能','Tenaga geoterma']],
];
const GK1012_POOL=GK1012_PAIRS.map(x=>x[1]);
GK1012_PAIRS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,GK1012_POOL,i);
  add('general','10-12',`Knowledge Check: ${q[0]}?`,`知识挑战：${q[1]}？`,`Semakan Ilmu: ${q[2]}?`,oEn,oZh,oMs,slot,'Use geography, history, civics, and STEM knowledge.');
});

// Expand GK 13-15 (+94 verified trilingual facts = 100 total)
const GK1315_PAIRS=[
  [['year Portuguese forces captured Melaka','葡萄牙攻占马六甲的年份','tahun Portugis menawan Melaka'],['1511','1511 年','1511']],
  [['year Dutch forces took Melaka from the Portuguese','荷兰从葡萄牙手中夺取马六甲的年份','tahun Belanda menawan Melaka daripada Portugis'],['1641','1641 年','1641']],
  [['treaty dividing British and Dutch spheres in the Malay world (1824)','1824 年划分英荷马来群岛势力范围的条约','perjanjian membahagikan pengaruh British dan Belanda (1824)'],['Anglo-Dutch Treaty of 1824','1824 年英荷条约','Perjanjian Inggeris-Belanda 1824']],
  [['three settlements forming the Straits Settlements (1826)','1826 年组成海峡殖民地的三地','tiga negeri membentuk Negeri-Negeri Selat (1826)'],['Penang, Melaka, and Singapore','槟城、马六甲与新加坡','Pulau Pinang, Melaka dan Singapura']],
  [['four states forming the Federated Malay States (1896)','1896 年组成马来联邦的四个州','empat negeri membentuk Negeri-Negeri Melayu Bersekutu (1896)'],['Perak, Selangor, Negeri Sembilan, Pahang','霹雳、雪兰莪、森美兰、彭亨','Perak, Selangor, Negeri Sembilan, Pahang']],
  [['the famous 1874 treaty introducing the British Resident system in Perak','1874 年在霹雳引入英国参政司制度的条约','perjanjian 1874 memperkenalkan sistem Residen di Perak'],['Pangkor Treaty (1874)','邦咯条约 (1874)','Perjanjian Pangkor (1874)']],
  [['the year World War I began','第一次世界大战爆发的年份','tahun Perang Dunia Pertama bermula'],['1914','1914 年','1914']],
  [['the year World War II ended','第二次世界大战结束的年份','tahun Perang Dunia Kedua tamat'],['1945','1945 年','1945']],
  [['the year the United Nations (UN) was founded','联合国 (UN) 成立的年份','tahun Pertubuhan Bangsa-Bangsa Bersatu ditubuhkan'],['1945','1945 年','1945']],
  [['the year the Berlin Wall fell','柏林墙倒塌的年份','tahun Tembok Berlin runtuh'],['1989','1989 年','1989']],
  [['the 1215 English charter limiting royal power','1215 年限制英国王权的著名宪章','piagam Inggeris 1215 yang mengehadkan kuasa raja'],['Magna Carta','《大宪章》(Magna Carta)','Magna Carta']],
  [['European cultural rebirth from the 14th to 17th century','14 至 17 世纪欧洲文化艺术复兴运动','kebangkitan budaya dan seni Eropah abad ke-14–17'],['The Renaissance','文艺复兴','Zaman Renaissance']],
  [['shift from hand tools to factory machines beginning in 18th-century Britain','18 世纪始于英国的手工向机器大生产转型','peralihan daripada alatan tangan kepada mesin kilang'],['Industrial Revolution','工业革命','Revolusi Perindustrian']],
  [['deceptive email/message trying to steal passwords or banking details','试图骗取密码或银行资料的欺诈邮件/信息','emel atau mesej palsu untuk mencuri kata laluan'],['Phishing','网络钓鱼 (Phishing)','Pancingan data (Phishing)']],
  [['extra login check using a password plus a phone code','密码加手机验证码的双重登录保护','semakan log masuk kata laluan ditambah kod telefon'],['Two-Factor Authentication (2FA)','双重身份验证 (2FA)','Pengesahan Dua Faktor (2FA)']],
  [['malicious software that locks files and demands payment','加密锁死文件并勒索赎金的恶意软件','perisian hasad yang mengunci fail dan meminta tebusan'],['Ransomware','勒索软件','Perisian tebusan (Ransomware)']],
  [['scrambling data into unreadable code to protect privacy','将数据加密成不可读代码以保护隐私的技术','menukar data kepada kod tidak terbaca untuk privasi'],['Encryption','加密技术','Penyulitan (Encryption)']],
  [['copying another author’s work and presenting it as your own','抄袭他人作品冒充自己原创的行为','menyalin karya orang lain dan mengaku milik sendiri'],['Plagiarism','抄袭/剽窃','Plagiarisme']],
  [['AI-manipulated video or audio making someone appear to say something fake','AI 合成的逼真换脸或伪造音视频','video atau audio dimanipulasi AI kelihatan palsu'],['Deepfake','深度伪造 (Deepfake)','Deepfake']],
  [['the trail of data you leave behind when using the internet','上网时留下的所有个人数据痕迹','jejak data yang ditinggalkan ketika melayari internet'],['Digital footprint','数字足迹','Jejak digital']],
  [['openly checking claims against independent reputable sources','对照独立可靠来源交叉核验信息的习惯','menyemak dakwaan merentasi sumber bebas yang sahih'],['Fact-checking (triangulation)','事实核查与交叉验证','Semakan fakta']],
  [['headline written purely to provoke clicks rather than inform accurately','为博取点击而夸张失实的标题','tajuk sensasi semata-mata untuk menarik klik'],['Clickbait','标题党 (Clickbait)','Umpan klik (Clickbait)']],
  [['network security barrier filtering unauthorized traffic','过滤未经授权网络流量的安全屏障','penghalang keselamatan menapis trafik rangkaian tidak sah'],['Firewall','防火墙','Tembok api (Firewall)']],
  [['capital city of Turkey (Türkiye)','土耳其首都','ibu negara Turki (Türkiye)'],['Ankara','安卡拉','Ankara']],
  [['capital city of Switzerland','瑞士首都','ibu negara Switzerland'],['Bern','伯尔尼','Bern']],
  [['capital city of South Africa (executive capital)','南非行政首都','ibu negara pentadbiran Afrika Selatan'],['Pretoria','比勒陀利亚','Pretoria']],
  [['capital city of Kenya','肯尼亚首都','ibu negara Kenya'],['Nairobi','内罗毕','Nairobi']],
  [['capital city of Argentina','阿根廷首都','ibu negara Argentina'],['Buenos Aires','布宜诺斯艾利斯','Buenos Aires']],
  [['capital city of Mexico','墨西哥首都','ibu negara Mexico'],['Mexico City','墨西哥城','Bandar Mexico']],
  [['capital city of Sweden','瑞典首都','ibu negara Sweden'],['Stockholm','斯德哥尔摩','Stockholm']],
  [['capital city of Norway','挪威首都','ibu negara Norway'],['Oslo','奥斯陆','Oslo']],
  [['capital city of Greece','希腊首都','ibu negara Greece'],['Athens','雅典','Athens']],
  [['capital city of Poland','波兰首都','ibu negara Poland'],['Warsaw','华沙','Warsaw']],
  [['capital city of Austria','奥地利首都','ibu negara Austria'],['Vienna','维也纳','Vienna']],
  [['capital city of Portugal','葡萄牙首都','ibu negara Portugal'],['Lisbon','里斯本','Lisbon']],
  [['capital city of Netherlands','荷兰首都','ibu negara Belanda'],['Amsterdam','阿姆斯特丹','Amsterdam']],
  [['capital city of Belgium (EU headquarters)','比利时首都（欧盟总部所在地）','ibu negara Belgium (ibu pejabat EU)'],['Brussels','布鲁塞尔','Brussels']],
  [['capital city of Myanmar','缅甸首都','ibu negara Myanmar'],['Naypyidaw','内比都','Naypyidaw']],
  [['capital city of Laos','老挝首都','ibu negara Laos'],['Vientiane','万象','Vientiane']],
  [['capital city of Cambodia','柬埔寨首都','ibu negara Kemboja'],['Phnom Penh','金边','Phnom Penh']],
  [['capital city of Sri Lanka (commercial capital)','斯里兰卡商业首都','ibu kota komersial Sri Lanka'],['Colombo','科伦坡','Colombo']],
  [['capital city of Nepal','尼泊尔首都','ibu negara Nepal'],['Kathmandu','加德满都','Kathmandu']],
  [['capital city of Pakistan','巴基斯坦首都','ibu negara Pakistan'],['Islamabad','伊斯兰堡','Islamabad']],
  [['capital city of Bangladesh','孟加拉国首都','ibu negara Bangladesh'],['Dhaka','达卡','Dhaka']],
  [['capital city of Saudi Arabia','沙特阿拉伯首都','ibu negara Arab Saudi'],['Riyadh','利雅得','Riyadh']],
  [['capital city of United Arab Emirates','阿联酋首都','ibu negara Emiriah Arab Bersatu'],['Abu Dhabi','阿布扎比','Abu Dhabi']],
  [['capital city of Qatar','卡塔尔首都','ibu negara Qatar'],['Doha','多哈','Doha']],
  [['capital city of Morocco','摩洛哥首都','ibu negara Maghribi'],['Rabat','拉巴特','Rabat']],
  [['capital city of Nigeria','尼日利亚首都','ibu negara Nigeria'],['Abuja','阿布贾','Abuja']],
  [['capital city of Chile','智利首都','ibu negara Chile'],['Santiago','圣地亚哥','Santiago']],
  [['horseshoe-shaped volcanic and earthquake belt around the Pacific','环太平洋马蹄形火山与地震带','lingkaran gunung berapi dan gempa bumi di Pasifik'],['Pacific Ring of Fire','环太平洋火山地震带','Lingkaran Api Pasifik']],
  [['giant ocean wave triggered by an underwater earthquake','海底地震引发的巨型海浪','ombak lautan gergasi akibat gempa bumi dasar laut'],['Tsunami','海啸','Tsunami']],
  [['seasonal wind system bringing heavy rain to Malaysia (Nov–Mar)','11 月至 3 月给马来西亚带来强降雨的季风','angin bermusim membawa hujan lebat ke Malaysia (Nov–Mac)'],['Northeast Monsoon','东北季风','Monsun Timur Laut']],
  [['large slow-moving river of compacted ice on mountains','山谷中缓慢移动的巨大冰川','sungai ais mampat bergerak perlahan di gunung'],['Glacier','冰川','Glasier']],
  [['boundary where two tectonic plates collide to build mountains','两个构造板块碰撞隆起形成山脉的边界','sempadan dua plat tektonik bertembung membentuk gunung'],['Convergent boundary','汇聚板块边界','Sempadan pertembungan']],
  [['triangular wetland formed where a river deposits silt at the sea','河流在入海口泥沙淤积形成的三角洲','tanah lembap segi tiga di muara sungai akibat mendapan'],['River delta','河口三角洲','Delta sungai']],
  [['three branches of government in a constitutional democracy','宪政民主中的三权分立机构','tiga badan pemerintahan dalam demokrasi berperlembagaan'],['Legislative, Executive, Judiciary','立法、行政、司法','Perundangan, Eksekutif, Kehakiman']],
  [['Malaysia’s elected lower house of Parliament','马来西亚民选的国会下议院','dewan rakyat yang dipilih di Parlimen Malaysia'],['Dewan Rakyat','国会下议院 (Dewan Rakyat)','Dewan Rakyat']],
  [['Malaysia’s appointed upper house (Senate) of Parliament','马来西亚国会上议院','dewan negara (senat) Parlimen Malaysia'],['Dewan Negara','国会上议院 (Dewan Negara)','Dewan Negara']],
  [['official central bank of Malaysia','马来西亚中央银行','bank pusat rasmi Malaysia'],['Bank Negara Malaysia (BNM)','马来西亚国家银行 (BNM)','Bank Negara Malaysia (BNM)']],
  [['the ASEAN headquarters city','东盟秘书处总部所在城市','bandar ibu pejabat sekretariat ASEAN'],['Jakarta','雅加达','Jakarta']],
  [['the 17 global goals set by the UN for 2030','联合国制定的 2030 年 17 项全球目标','17 matlamat global PBB menjelang 2030'],['Sustainable Development Goals (SDGs)','可持续发展目标 (SDGs)','Matlamat Pembangunan Mampan (SDG)']],
  [['the 2015 international climate agreement limiting warming','2015 年限制全球变暖的国际气候协定','perjanjian iklim antarabangsa 2015 mengehadkan pemanasan'],['Paris Agreement','《巴黎协定》','Perjanjian Paris']],
  [['measure of total greenhouse gases produced by an activity','衡量活动产生温室气体总量的指标','ukuran jumlah gas rumah hijau dihasilkan sesuatu aktiviti'],['Carbon footprint','碳足迹','Jejak karbon']],
  [['meeting present needs without compromising future generations','满足当代需求且不损害后代利益的发展模式','memenuhi keperluan masa kini tanpa menjejaskan generasi depan'],['Sustainable development','可持续发展','Pembangunan mampan']],
  [['amount earned before taxes or deductions','扣税和扣除前的总收入','jumlah pendapatan sebelum cukai atau potongan'],['Gross income','总收入（税前收入）','Pendapatan kasar']],
  [['amount remaining after taxes and deductions','扣税和扣除后的实际到手收入','jumlah tinggal selepas cukai dan potongan'],['Net income','净收入（税后收入）','Pendapatan bersih']],
  [['a plan tracking expected income and expenses','规划预期收入与支出的预算表','pelan menjejak pendapatan dan perbelanjaan dijangka'],['Budget','预算','Belanjawan']],
  [['interest earned on both principal and previously earned interest','本金与累计利息一起计息的方式','faedah diperoleh atas prinsipal dan faedah terdahulu'],['Compound interest','复利','Faedah kompaun']],
  [['spreading investments across different assets to reduce risk','将投资分散到不同资产以降低风险','mengagihkan pelaburan merentasi pelbagai aset untuk kurangkan risiko'],['Diversification','多元化分散投资','Pempelbagaian']],
  [['buying goods from foreign countries into your country','从外国购入商品进入本国','membeli barangan dari negara asing ke dalam negara'],['Import','进口','Import']],
  [['selling domestically produced goods to foreign countries','把本国生产的商品销往外国','menjual barangan keluaran tempatan ke negara asing'],['Export','出口','Eksport']],
  [['tax levied on imported goods at borders','对跨境进口商品征收的税','cukai dikenakan ke atas barangan import di sempadan'],['Tariff','关税','Tarif']],
  [['exchange of goods directly without using money','不使用货币直接以物换物的交易','pertukaran barangan secara terus tanpa wang'],['Barter system','以物易物制度','Sistem barter']],
  [['market controlled by a single seller with no close substitute','由单一卖家垄断、无相近替代品的市场','pasaran dikuasai satu penjual tunggal tanpa pengganti'],['Monopoly','垄断','Monopoli']],
  [['percentage of labour force actively seeking work but jobless','劳动力中正在求职但尚未就业的比率','peratusan tenaga buruh aktif mencari kerja tetapi tiada kerja'],['Unemployment rate','失业率','Kadar pengangguran']],
  [['value of all final goods and services produced in a country in a year','一国一年内生产的全部最终商品与服务总值','nilai semua barang dan perkhidmatan akhir setahun dalam negara'],['GDP (Gross Domestic Product)','国内生产总值 (GDP)','KDNK (Keluaran Dalam Negara Kasar)']],
  [['ancient Greek city-state considered the birthplace of democracy','被视为西方民主发源地的古希腊城邦','negara kota Yunani purba tempat lahir demokrasi'],['Athens','雅典','Athens']],
  [['ancient Mesopotamian river valley (“Fertile Crescent”)','古代美索不达米亚两河流域的两条河','dua sungai utama tamadun Mesopotamia purba'],['Tigris and Euphrates','底格里斯河与幼发拉底河','Sungai Tigris dan Euphrates']],
  [['ancient civilization that built Machu Picchu in the Andes','在安第斯山脉建造马丘比丘的古代文明','tamadun purba yang membina Machu Picchu di Andes'],['Inca Empire','印加帝国','Empayar Inca']],
  [['early Indian civilization known for Mohenjo-daro and Harappa','以摩亨佐-达罗和哈拉帕闻名的古代文明','tamadun purba terkenal dengan Mohenjo-daro dan Harappa'],['Indus Valley Civilization','印度河谷文明','Tamadun Lembah Indus']],
  [['invention of paper around 105 CE is credited to','公元 105 年左右改进造纸术的发明家','penciptaan kertas sekitar 105 M dikaitkan dengan'],['Cai Lun (Han Dynasty China)','蔡伦（中国东汉）','Cai Lun (Dinasti Han China)']],
  [['14th-century Moroccan scholar famous for travelling 117,000 km','14 世纪游历超 11 万公里的摩洛哥旅行家','pengembara Maghribi abad ke-14 sejauh 117,000 km'],['Ibn Battuta','伊本·白图泰','Ibnu Battuta']],
  [['15th-century Ming admiral who led treasure voyages visiting Melaka','15 世纪率船队七下西洋并到访马六甲的明朝航海家','laksamana Dinasti Ming abad ke-15 yang melawat Melaka'],['Admiral Zheng He','郑和','Laksamana Cheng Ho']],
  [['9th-century scholar whose book gave algebra its name','9 世纪著作赋予“代数 (Algebra)”名称的学者','sarjana abad ke-9 yang bukunya memberi nama algebra'],['Al-Khwarizmi','花拉子米','Al-Khwarizmi']],
  [['the most widely spoken first language in the world','世界上母语使用人数最多的语言','bahasa ibunda paling ramai penutur di dunia'],['Mandarin Chinese','汉语普通话','Bahasa Cina Mandarin']],
  [['official headquarters city of the United Nations','联合国总部所在城市','bandar ibu pejabat Pertubuhan Bangsa-Bangsa Bersatu'],['New York City','纽约市','Bandar Raya New York']],
  [['international court of the UN located in The Hague','位于海牙的联合国主要司法机关','mahkamah utama PBB di The Hague'],['International Court of Justice (ICJ)','国际法院 (ICJ)','Mahkamah Keadilan Antarabangsa (ICJ)']],
  [['number of permanent members on the UN Security Council','联合国安理会常任理事国数量','bilangan ahli tetap Majlis Keselamatan PBB'],['5 permanent members','5 个常任理事国','5 ahli tetap']],
  [['continent with the highest number of sovereign countries (54)','拥有最多主权国家（54 个）的大洲','benua mempunyai bilangan negara berdaulat terbanyak (54)'],['Africa','非洲','Afrika']],
  [['the only continent with no permanent sovereign countries','唯一没有永久主权国家的大洲','satu-satunya benua tanpa negara berdaulat tetap'],['Antarctica','南极洲','Antartika']],
  [['sea route shortcut connecting Malaysia’s west coast to Europe','连接马来西亚西海岸通往欧洲贸易的核心水道','laluan laut utama menghubungkan pantai barat Malaysia ke Eropah'],['Strait of Malacca & Suez Canal','马六甲海峡与苏伊士运河','Selat Melaka & Terusan Suez']],
  [['a graphic chart comparing parts of a whole as slices','以扇形比例展示各部分占整体份额的图表','carta membandingkan bahagian daripada keseluruhan'],['Pie chart','饼图','Carta pai']],
  [['the middle value when numerical data is sorted in order','数据按大小排列后处于正中间的数值','nilai tengah apabila data disusun mengikut tertib'],['Median','中位数','Median']],
];
const GK1315_POOL=GK1315_PAIRS.map(x=>x[1]);
GK1315_PAIRS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,GK1315_POOL,i);
  add('general','13-15',`KSSM General Knowledge: ${q[0]}?`,`中学综合常识：${q[1]}？`,`Pengetahuan Am KSSM: ${q[2]}?`,oEn,oZh,oMs,slot,'Combine history, geography, digital literacy, and civic reasoning.');
});

// Expand GK 16+ (+94 verified trilingual facts & statistics/economics/global = 100 total)
const GK16_PAIRS=[
  [['sustained decrease in the general price level of goods','商品和服务总体价格水平持续下降','penurunan berterusan aras harga umum barang'],['Deflation','通货紧缩','Deflasi']],
  [['high inflation combined with stagnant economic growth','高通胀与经济停滞并存的现象','inflasi tinggi bersama pertumbuhan ekonomi lembap'],['Stagflation','滞胀','Stagflasi']],
  [['two consecutive quarters of declining real GDP','实际 GDP 连续两个季度负增长','dua suku berturut-turut kemerosotan KDNK benar'],['Recession','经济衰退','Kemelesetan ekonomi']],
  [['central bank management of interest rates and money supply','中央银行通过利率和货币供应调控经济的政策','pengurusan kadar faedah dan bekalan wang oleh bank pusat'],['Monetary policy','货币政策','Dasar monetari']],
  [['government use of taxation and public spending to steer the economy','政府通过税收和财政支出调控经济的政策','penggunaan cukai dan perbelanjaan kerajaan untuk mengemudi ekonomi'],['Fiscal policy','财政政策','Dasar fiskal']],
  [['ability to produce a good at a lower opportunity cost than others','以比对手更低机会成本生产某种商品的能力','keupayaan menghasilkan barang pada kos lepas lebih rendah'],['Comparative advantage','比较优势','Faedah berbanding']],
  [['cost or benefit affecting an uninvolved third party (like pollution)','影响未参与交易第三方（如污染）的成本或收益','kos atau faedah menjejaskan pihak ketiga tidak terlibat'],['Externality','外部性','Eksternaliti']],
  [['statistical measure of how spread out values are around the mean','衡量数据围绕均值离散程度的统计量','ukuran statistik taburan nilai di sekitar min'],['Standard deviation','标准差','Sisihan piawai']],
  [['the most frequently occurring value in a dataset','数据集中出现次数最多的数值','nilai paling kerap muncul dalam set data'],['Mode','众数','Mod']],
  [['group in an experiment that receives no treatment for baseline comparison','实验中不接受干预、用于基准对照的组别','kumpulan eksperimen tanpa rawatan sebagai perbandingan asas'],['Control group','对照组','Kumpulan kawalan']],
  [['experiment where neither participants nor researchers know who got the placebo','受试者和研究者都不知分组情况的实验设计','eksperimen peserta dan penyelidik tidak tahu kumpulan plasebo'],['Double-blind trial','双盲试验','Ujian buta berganda']],
  [['inactive look-alike treatment used to test psychological effects','用于检验心理效应的无药效对照物','rawatan tidak aktif untuk menguji kesan psikologi'],['Placebo','安慰剂','Plasebo']],
  [['error of drawing broad conclusions from too small a sample','仅凭极小样本就下宽泛结论的谬误','kesilapan membuat kesimpulan luas daripada sampel terlalu kecil'],['Hasty generalisation','以偏概全（草率概括）','Generalisasi terburu-buru']],
  [['tendency to focus only on surviving successes while ignoring failures','只看成功幸存样本而忽略失败样本的偏差','kecenderungan hanya melihat yang berjaya dan mengabaikan kegagalan'],['Survivorship bias','幸存者偏差','Bias kelangsungan hidup']],
  [['cognitive bias relying too heavily on the first piece of information heard','过度依赖最先获得的信息作为参考基准的偏差','bias terlalu bergantung pada maklumat pertama diterima'],['Anchoring bias','锚定效应','Bias penambatan']],
  [['continuing a failing project solely because of past non-recoverable costs','仅因已投入无法收回的成本而继续错误项目的心理','meneruskan projek gagal semata-mata kerana kos lepas tidak dapat dituntut'],['Sunk cost fallacy','沉没成本谬误','Falasi kos hangus']],
  [['principle favouring the simplest explanation that fits all evidence','在同样解释所有证据时优先选择最简单假设的原则','prinsip memilih penjelasan paling ringkas yang menepati semua bukti'],['Occam’s razor','奥卡姆剃刀原则','Pisau cukur Occam']],
  [['global organization regulating international trade rules (Geneva)','总部设在日内瓦、制定国际贸易规则的组织','pertubuhan global mengawal peraturan perdagangan antarabangsa'],['WTO (World Trade Organization)','世界贸易组织 (WTO)','WTO (Pertubuhan Perdagangan Dunia)']],
  [['international body providing emergency macroeconomic stability loans','提供国际收支稳定与宏观经济贷款的国际机构','badan antarabangsa menyediakan pinjaman kestabilan makroekonomi'],['IMF (International Monetary Fund)','国际货币基金组织 (IMF)','IMF (Tabung Kewangan Antarabangsa)']],
  [['global institution funding long-term development projects in developing nations','资助发展中国家长期减贫与基建项目的机构','institusi global membiayai projek pembangunan jangka panjang'],['World Bank','世界银行','Bank Dunia']],
  [['international treaties setting humanitarian rules in armed conflict','规范武装冲突中人道主义保护的国际公约','perjanjian antarabangsa menetapkan peraturan kemanusiaan konflik'],['Geneva Conventions','《日内瓦公约》','Konvensyen Geneva']],
  [['1948 UN milestone document proclaiming basic rights for all humans','1948 年联合国颁布的全人类基本权利宣言','dokumen penting PBB 1948 mengisytiharkan hak asasi manusia'],['Universal Declaration of Human Rights','《世界人权宣言》','Deklarasi Hak Asasi Manusia Sejagat']],
  [['1987 treaty successfully phasing out ozone-depleting CFCs','1987 年成功淘汰破坏臭氧层氟利昂的国际协定','perjanjian 1987 berjaya menghentikan CFC pemusnah ozon'],['Montreal Protocol','《蒙特利尔议定书》','Protokol Montreal']],
  [['1982 international law governing ocean territories and EEZs','1982 年规范海洋领海与专属经济区的国际法','undang-undang antarabangsa 1982 mengenai zon laut dan ZEE'],['UNCLOS (Law of the Sea)','《联合国海洋法公约》(UNCLOS)','UNCLOS (Undang-Undang Laut)']],
  [['exclusive sea zone extending 200 nautical miles from a coastal state','沿海国自领海基线向外延伸 200 海里的海域','zon laut eksklusif sejauh 200 batu nautika dari pantai'],['Exclusive Economic Zone (EEZ)','专属经济区 (EEZ)','Zon Ekonomi Eksklusif (ZEE)']],
  [['evaluating a scientific paper by independent experts before publication','论文发表前由独立同行专家评审的制度','penilaian kertas saintifik oleh pakar bebas sebelum diterbitkan'],['Peer review','同行评审','Semakan rakan sebaya']],
  [['ability of an independent team to repeat an experiment and get consistent results','独立团队重复实验并得到一致结果的能力','keupayaan pasukan bebas mengulang eksperimen dengan hasil konsisten'],['Reproducibility','可重复性','Kebolehulangan']],
  [['philosopher Karl Popper’s criterion that scientific claims must be testable and disprovable','卡尔·波普尔提出科学命题必须可检验且可被证伪的标准','kriteria Karl Popper bahawa dakwaan sains mesti boleh disangkal'],['Falsifiability','可证伪性','Kebolehpalsuan']],
  [['index measuring income inequality from 0 (perfect equality) to 1','衡量收入不平等程度（0 到 1）的指数','indeks mengukur ketidaksamaan pendapatan dari 0 hingga 1'],['Gini coefficient','基尼系数','Pekali Gini']],
  [['UN composite index combining life expectancy, education, and income','综合预期寿命、教育与人均收入的联合国发展指数','indeks PBB menggabungkan jangka hayat, pendidikan dan pendapatan'],['Human Development Index (HDI)','人类发展指数 (HDI)','Indeks Pembangunan Manusia (HDI)']],
  [['measure of a basket of consumer goods prices used to track inflation','衡量一篮子消费品价格以追踪通胀的指标','ukuran harga bakul barangan pengguna bagi menjejak inflasi'],['Consumer Price Index (CPI)','消费者物价指数 (CPI)','Indeks Harga Pengguna (IHP)']],
  [['interest rate set by Bank Negara Malaysia to steer monetary policy','马来西亚国家银行调控货币政策的基准利率','kadar faedah ditetapkan Bank Negara Malaysia bagi dasar monetari'],['Overnight Policy Rate (OPR)','隔夜政策利率 (OPR)','Kadar Dasar Semalaman (OPR)']],
  [['ratio measuring a company’s share price relative to earnings per share','衡量股价与每股收益之比的估值指标','nisbah harga saham berbanding pendapatan sesaham'],['P/E ratio (Price-to-Earnings)','市盈率 (P/E)','Nisbah Harga-Pendapatan (P/E)']],
  [['legal protection granting exclusive rights to a new technical invention','授予新技术发明专有权的法律保护','perlindungan undang-undang hak eksklusif bagi ciptaan teknikal baharu'],['Patent','专利权','Paten']],
  [['legal protection for original creative works like books, music, and code','保护书籍、音乐和代码等原创作品的法律权利','perlindungan undang-undang bagi karya kreatif asal'],['Copyright','著作权/版权','Hak cipta']],
  [['distinctive sign, logo, or name identifying a brand’s goods','识别品牌商品来源的标志、徽标或名称','tanda, logo atau nama khas yang mengenal pasti jenama'],['Trademark','商标','Tanda dagangan']],
  [['software whose source code is publicly inspectable and shareable under a licence','源代码公开并按许可共享协作的软件','perisian yang kod sumbernya terbuka untuk disemak dan dikongsi'],['Open-source software','开源软件','Perisian sumber terbuka']],
  [['distributed append-only ledger secured by cryptographic hashes','通过密码学哈希保障安全的分布式账本','lejar teragih yang dilindungi pencincangan kriptografi'],['Blockchain','区块链','Rantaian blok (Blockchain)']],
  [['branch of AI where models learn patterns from data rather than explicit rules','模型从数据中自动学习规律而非手工写死规则的 AI 分支','cabang AI model mempelajari corak daripada data'],['Machine learning','机器学习','Pembelajaran mesin']],
  [['when an AI model generates confident-sounding but factually false output','AI 模型生成听似自信但与事实不符的内容','apabila model AI menjana maklumat palsu dengan yakin'],['AI hallucination','AI 幻觉','Halusinasi AI']],
  [['when an ML model memorizes training data too closely and fails on new data','机器学习模型过度记忆训练数据导致泛化失败','apabila model ML menghafal data latihan dan gagal pada data baharu'],['Overfitting','过拟合','Terlebih padan (Overfitting)']],
  [['algorithm complexity O(log n) is typical of searching a sorted array via','在有序数组中实现 O(log n) 时间复杂度查找的算法','algoritma carian tatasusunan tersusun berkerumitan O(log n)'],['Binary search','二分查找','Carian perduaan']],
  [['data structure operating strictly on First-In, First-Out (FIFO)','严格遵循先进先出 (FIFO) 原则的数据结构','struktur data mengikut prinsip Masuk Dahulu, Keluar Dahulu (FIFO)'],['Queue','队列','Baris gilir (Queue)']],
  [['data structure operating strictly on Last-In, First-Out (LIFO)','严格遵循后进先出 (LIFO) 原则的数据结构','struktur data mengikut prinsip Masuk Akhir, Keluar Dahulu (LIFO)'],['Stack','栈','Tindanan (Stack)']],
  [['encryption using one public key to encrypt and a matched private key to decrypt','使用公钥加密、配对私钥解密的加密体制','penyulitan menggunakan kunci awam dan kunci peribadi sepadan'],['Asymmetric (public-key) cryptography','非对称（公钥）密码学','Kriptografi asimetri']],
  [['computing paradigm using qubits capable of superposition','利用量子比特叠加态进行计算的新范式','paradigma pengkomputeran menggunakan kubit superposisi'],['Quantum computing','量子计算','Pengkomputeran kuantum']],
  [['environmental framework aiming to eliminate waste by keeping materials in continuous reuse','通过循环再利用消除废弃物的经济模式','rangka kerja ekonomi meminimumkan sisa melalui kitaran semula berterusan'],['Circular economy','循环经济','Ekonomi kitaran']],
  [['achieving balance between greenhouse gas emissions and removals','温室气体排放量与吸收清除量达到平衡的状态','keseimbangan antara pelepasan dan penyingkiran gas rumah hijau'],['Net-zero emissions','净零排放','Pelepasan sifar bersih']],
  [['energy transition metric measuring carbon emitted per unit of GDP','衡量每单位 GDP 产生碳排放量的指标','ukuran pelepasan karbon bagi setiap unit KDNK'],['Carbon intensity','碳排放强度','Keamatan karbon']],
  [['ethical framework judging actions by maximizing overall well-being','以最大化整体福祉来评判行为的伦理学派','rangka etika menilai tindakan berdasarkan kebaikan terbesar ramai'],['Utilitarianism','功利主义','Utilitarianisme']],
  [['ethical framework focusing on universal moral duties and rules (Kant)','康德提出的强调普遍道德义务与原则的伦理学','rangka etika menekankan kewajipan moral sejagat (Kant)'],['Deontology','义务论','Deontologi']],
  [['constitutional principle that every person and leader is accountable to the law','任何人及领导者均须遵守法律的宪政原则','prinsip setiap individu dan pemimpin tertakluk kepada undang-undang'],['Rule of law','法治原则','Kedaulatan undang-undang']],
  [['dividing power between federal and state governments (as in Malaysia)','像马来西亚一样在联邦与州政府间划分权力的体制','pembahagian kuasa antara kerajaan persekutuan dan negeri'],['Federalism','联邦制','Federalisme']],
  [['legal principle that an accused person is innocent until proven guilty','被告在被依法证明有罪之前均推定无罪的法律原则','prinsip tertuduh dianggap tidak bersalah sehingga dibuktikan bersalah'],['Presumption of innocence','无罪推定原则','Pranggapan tidak bersalah']],
  [['diplomatic zone of peace declared by ASEAN in 1971 (Kuala Lumpur)','1971 年东盟在吉隆坡宣布的和平自由中立区宣言','deklarasi zon aman, bebas dan berkecuali ASEAN 1971'],['ZOPFAN','东南亚和平自由中立区宣言 (ZOPFAN)','ZOPFAN']],
  [['1955 conference of 29 Asian & African nations inspiring the Non-Aligned Movement','1955 年 29 个亚非国家召开并启发不结盟运动的会议','persidangan 1955 melibatkan 29 negara Asia & Afrika'],['Bandung Conference','万隆会议','Persidangan Bandung']],
  [['1944 conference that created the IMF and World Bank','1944 年创立国际货币基金组织与世界银行的会议','persidangan 1944 yang menubuhkan IMF dan Bank Dunia'],['Bretton Woods Conference','布雷顿森林会议','Persidangan Bretton Woods']],
  [['global standard code identifying airports (e.g. KUL for KLIA)','识别全球机场的三字母国际标准代码（如 KUL）','kod tiga huruf antarabangsa mengenal pasti lapangan terbang'],['IATA airport code','国际航协机场代码 (IATA)','Kod lapangan terbang IATA']],
  [['international standard for date formatting (YYYY-MM-DD)','国际通用标准日期格式 (YYYY-MM-DD)','piawaian antarabangsa format tarikh (YYYY-MM-DD)'],['ISO 8601','ISO 8601 标准','ISO 8601']],
  [['world’s largest particle physics laboratory operating the LHC (Geneva)','位于日内瓦、运行大型强子对撞机 (LHC) 的实验室','makmal fizik zarah terbesar dunia mengendalikan LHC'],['CERN','欧洲核子研究中心 (CERN)','CERN']],
  [['infrared space telescope launched in 2021 studying the early universe','2021 年发射、观测早期宇宙的红外太空望远镜','teleskop angkasa inframerah dilancarkan 2021'],['James Webb Space Telescope (JWST)','詹姆斯·韦伯太空望远镜 (JWST)','Teleskop Angkasa James Webb (JWST)']],
  [['CRISPR-Cas9 is a breakthrough biotechnology tool used for','CRISPR-Cas9 是用于什么领域的突破性生物技术？','CRISPR-Cas9 ialah teknologi biologi canggih untuk'],['Precise gene editing','精准基因编辑','Penyuntingan gen tepat']],
  [['mRNA vaccines work primarily by teaching cells to make','mRNA 疫苗主要通过指导细胞合成什么来建立免疫？','vaksin mRNA berfungsi dengan mengajar sel menghasilkan'],['A harmless viral spike protein to trigger immunity','无害病毒刺突蛋白以激发免疫反应','Protein pepaku virus tidak berbahaya bagi mencetus imuniti']],
  [['the scientific term for the study of human population size and trends','研究人口规模、结构与变化趋势的学科','ilmu mengkaji saiz, struktur dan trend populasi manusia'],['Demography','人口学','Demografi']],
  [['phenomenon of skilled professionals emigrating abroad for opportunities','高技能专业人才大量外流移居海外的现象','penghijrahan golongan profesional mahir ke luar negara'],['Brain drain','人才外流','Penghijrahan cendekiawan (Brain drain)']],
  [['percentage of a population living in cities rather than rural areas','居住在城市而非农村的人口比例上升趋势','peratusan penduduk tinggal di bandar berbanding luar bandar'],['Urbanisation','城市化','Pembandaran']],
  [['economic situation where market outcomes fail to allocate resources efficiently','市场机制无法有效配置资源的情况','keadaan pasaran gagal mengagihkan sumber secara cekap'],['Market failure','市场失灵','Kegagalan pasaran']],
  [['non-excludable and non-rivalrous good (like street lighting or national defence)','非排他且非竞争性的物品（如路灯、国防）','barang tidak boleh dikecualikan dan tiada saingan (cth. lampu jalan)'],['Public good','公共物品','Barang awam']],
  [['overuse of a shared unprotected resource leading to depletion','共享且无约束的资源被过度开发导致枯竭','penggunaan berlebihan sumber kongsi sehingga pupus'],['Tragedy of the commons','公地悲剧','Tragedi milik bersama']],
  [['measure of how responsive quantity demanded is to a price change','衡量需求量对价格变动敏感程度的指标','ukuran kepekaan kuantiti diminta terhadap perubahan harga'],['Price elasticity of demand','需求价格弹性','Keanjalan harga permintaan']],
  [['sum of a country’s exports minus its imports of goods','一国商品出口总额减去进口总额的差值','jumlah eksport barang negara ditolak import barang'],['Balance of trade','贸易差额','Imbangan perdagangan']],
  [['company’s total assets minus total liabilities','企业总资产减去总负债后的净值','jumlah aset syarikat ditolak jumlah liabiliti'],['Shareholders’ equity (net worth)','股东权益（净资产）','Ekuiti pemegang saham']],
  [['financial statement showing revenue, expenses, and net profit over a period','反映一段时期收入、费用与净利润的财务报表','penyata kewangan menunjukkan hasil, belanja dan untung bersih'],['Income statement','损益表（利润表）','Penyata pendapatan']],
  [['financial statement showing assets, liabilities, and equity at a point in time','反映某一时点资产、负债与权益状况的财务报表','penyata menunjukkan aset, liabiliti dan ekuiti pada satu tarikh'],['Balance sheet','资产负债表','Kunci kira-kira']],
  [['the value of a dataset’s mean for [4, 8, 12, 16, 20]','数据 [4, 8, 12, 16, 20] 的算术平均数是','nilai min bagi data [4, 8, 12, 16, 20]'],['12','12','12']],
  [['the range (max − min) of dataset [7, 15, 22, 31, 45]','数据 [7, 15, 22, 31, 45] 的极差（最大值减最小值）','julat (maks − min) bagi data [7, 15, 22, 31, 45]'],['38','38','38']],
  [['probability of rolling an even number on a fair six-sided die','投掷均匀六面骰子得到偶数的概率','kebarangkalian mendapat nombor genap pada dadu adil 6 sisi'],['1/2 (50%)','1/2 (50%)','1/2 (50%)']],
  [['probability of flipping two heads in a row on a fair coin','连续两次抛均匀硬币都正面朝上的概率','kebarangkalian mendapat dua kepala berturut-turut pada syiling adil'],['1/4 (25%)','1/4 (25%)','1/4 (25%)']],
  [['correlation coefficient r = −0.95 indicates what relationship?','相关系数 r = −0.95 表示怎样的关系？','pekali korelasi r = −0.95 menunjukkan hubungan apa?'],['Strong negative linear correlation','强负线性相关','Korelasi linear negatif kuat']],
  [['correlation coefficient r = 0 indicates what linear relationship?','相关系数 r = 0 表示怎样的线性关系？','pekali korelasi r = 0 menunjukkan hubungan linear apa?'],['No linear correlation','无线性相关','Tiada korelasi linear']],
  [['hypothesis stating there is no significant effect or difference','假设不存在显著效应或差异的原假设','hipotesis menyatakan tiada kesan atau perbezaan ketara'],['Null hypothesis (H₀)','零假设 (H₀)','Hipotesis nol (H₀)']],
  [['threshold p < 0.05 in statistics conventionally signals','统计学中 p < 0.05 通常表示','ambang p < 0.05 dalam statistik lazimnya menandakan'],['Statistical significance (reject H₀)','具有统计显著性（拒绝 H₀）','Signifikan secara statistik (tolak H₀)']],
  [['type of sampling dividing a population into subgroups before sampling proportionally','先将总体分层再按比例抽样的方法','persampelan membahagikan populasi kepada subkumpulan sebelum mengambil sampel'],['Stratified sampling','分层抽样','Persampelan berstrata']],
  [['study following the same cohort of people over many years','对同一群体进行多年跟踪观察的研究','kajian menjejak kumpulan sama selama bertahun-tahun'],['Longitudinal study','纵向追踪研究','Kajian membujur (longitudinal)']],
  [['logical reasoning moving from general premises to a guaranteed conclusion','从一般前提出发推出必然结论的逻辑推理','penaakulan daripada premis umum kepada kesimpulan pasti'],['Deductive reasoning','演绎推理','Penaakulan deduktif']],
  [['logical reasoning generalizing a pattern from specific observations','从具体观察事实归纳出一般规律的推理','penaakulan membuat kesimpulan umum daripada pemerhatian khusus'],['Inductive reasoning','归纳推理','Penaakulan induktif']],
  [['the three classical pillars of persuasion identified by Aristotle','亚里士多德提出的说服力三大支柱','tiga tunggak pujukan klasik oleh Aristotle'],['Ethos, Pathos, Logos','信誉、情感、逻辑 (Ethos, Pathos, Logos)','Ethos, Pathos, Logos']],
  [['philosophical thought experiment questioning fairness from behind a “veil of ignorance”','以“无知之幕”探讨社会公平的哲学思想实验','eksperimen pemikiran keadilan di sebalik “tabir kejahilan”'],['John Rawls’s Theory of Justice','约翰·罗尔斯《正义论》','Teori Keadilan John Rawls']],
  [['ancient Chinese philosophical classic emphasizing harmony with nature (Dao)','强调顺应自然之道的中国古代哲学经典','klasik falsafah Cina purba menekankan keharmonian dengan alam'],['Dao De Jing (Laozi)','《道德经》（老子）','Dao De Jing (Laozi)']],
  [['famous Southeast Asian Malay epic chronicle of the Melaka Sultanate','记载马六甲王朝历史的著名马来古典史书','karya agung sejarah Kesultanan Melayu Melaka'],['Sejarah Melayu (Sulalatus Salatin)','《马来纪年》','Sejarah Melayu (Sulalatus Salatin)']],
  [['Malaysia’s national digital economy & STEM innovation agency','推动马来西亚数字经济发展的国家级机构','agensi kebangsaan memacu ekonomi digital Malaysia'],['MDEC (Malaysia Digital Economy Corporation)','马来西亚数字经济机构 (MDEC)','MDEC (Perbadanan Ekonomi Digital Malaysia)']],
  [['global standard for open educational resources licensed for sharing and remixing','允许合法共享与改编的开放内容许可体系','lesen piawai global bagi perkongsian karya terbuka'],['Creative Commons (CC)','知识共享许可协议 (Creative Commons)','Creative Commons (CC)']],
  [['cybersecurity framework verifying every request regardless of network location','不论内外网均对每次访问严格校验的安全架构','rangka keselamatan siber mengesahkan setiap permintaan tanpa kepercayaan lalai'],['Zero Trust Architecture','零信任安全架构','Seni Bina Sifar Kepercayaan (Zero Trust)']],
  [['protocol securing web traffic via TLS certificates and asymmetric handshakes','通过 TLS 证书和非对称握手保障网页通信安全的协议','protokol melindungi trafik web melalui sijil TLS'],['HTTPS / TLS','HTTPS / TLS','HTTPS / TLS']],
];
const GK16_POOL=GK16_PAIRS.map(x=>x[1]);
GK16_PAIRS.forEach(([q,a],i)=>{
  const {oEn,oZh,oMs,slot}=makeTriChoices(a,GK16_POOL,i);
  add('general','16+',`SPM / Pre-U GK: ${q[0]}?`,`高中/大学先修常识：${q[1]}？`,`Pengetahuan Am SPM / Pra-U: ${q[2]}?`,oEn,oZh,oMs,slot,'Use economics, statistics, global affairs, and critical thinking.');
});

function makeQuestion({age='10-12',subject='math',level=1,slot=0,attempt=0,lang='en'}){
  if(!AGE.includes(age)||!SUBJECTS.includes(subject)||!Number.isInteger(level)||level<1||level>100)throw Error('Invalid question settings');
  if(subject==='math'){
    const bank=questionMath(age,level,attempt,slot);
    return{
      id:`${age}-${subject}-${level}-${slot}-${attempt}`,
      subject,age,
      prompt:local(bank.stem,lang),
      options:bank.options.map(x=>local(x,lang)),
      correct:bank.correct,
      hint:local(bank.hint,lang),
      explanation:local(bank.explanation,lang),
    };
  }
  const pool=BANK[subject][age];
  // 1-to-1 bijection across all 100 levels (attempt=0 visits pool[0..99] with ZERO repeats; retries step by coprime 37)
  const poolIdx=((level-1)+attempt*37)%pool.length;
  const entry=pool[poolIdx];
  // Deterministically balance option slot across A/B/C/D while preserving exact option semantics across all 3 languages
  const targetSlot=BALANCED_SLOT[(level-1+attempt+SUBJECTS.indexOf(subject))%4];
  const sh=rnd((level*1013+slot*3137+attempt*761+AGE.indexOf(age)*6113+SUBJECTS.indexOf(subject)*2111)>>>0);
  const wrongIndices=[0,1,2,3].filter(idx=>idx!==entry.correct);
  for(let i=wrongIndices.length-1;i>0;i--){const j=Math.floor(sh()*(i+1));[wrongIndices[i],wrongIndices[j]]=[wrongIndices[j],wrongIndices[i]]}
  const order=[];let wi=0;
  for(let s=0;s<4;s++)order.push(s===targetSlot?entry.correct:wrongIndices[wi++]);

  return{
    id:`${age}-${subject}-${level}-${slot}-${attempt}`,
    subject,age,
    prompt:local(entry.stem,lang),
    options:order.map(k=>local(entry.options[k],lang)),
    correct:targetSlot,
    hint:local(entry.hint,lang),
    explanation:entry.explanation?local(entry.explanation,lang):local([
      `The correct answer is ${local(entry.options[entry.correct],'en')}.`,
      `正确答案是：${local(entry.options[entry.correct],'zh')}。`,
      `Jawapan yang betul ialah ${local(entry.options[entry.correct],'ms')}.`,
    ],lang),
  };
}

root.LearnCurriculum={AGE,SUBJECTS,SUBJECT_LABELS,local,makeQuestion,banks:BANK};
if(typeof module!=='undefined')module.exports=root.LearnCurriculum;
})(typeof window==='undefined'?globalThis:window);
