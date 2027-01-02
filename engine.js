/* Noor engine: Whisper log-mel + CTC scoring for the HisnLabs tajweed-v2 model. Works in browser and node. */
(function(root){
const MEL=[[1, [0.02486259]], [1, [0.00199082, 0.02287177]], [2, [0.00398164, 0.02088095]], [3, [0.00597247, 0.01889013]], [4, [0.00796329, 0.01689931]], [5, [0.00995411, 0.01490848]], [6, [0.01194493, 0.01291766]], [7, [0.01393575, 0.01092684]], [8, [0.01592658, 0.00893602]], [9, [0.0179174, 0.0069452]], [10, [0.01990822, 0.00495438]], [11, [0.02189904, 0.00296355]], [12, [0.02388986, 0.00097273]], [13, [0.02588069]], [14, [0.02583533]], [14, [0.00101809, 0.0238445]], [15, [0.00300891, 0.02185368]], [16, [0.00499973, 0.01986286]], [17, [0.00699056, 0.01787204]], [18, [0.00898138, 0.01588122]], [19, [0.0109722, 0.01389039]], [20, [0.01296302, 0.01189957]], [21, [0.01495384, 0.00990875]], [22, [0.01694467, 0.00791793]], [23, [0.01893549, 0.00592711]], [24, [0.02087401, 0.00404043]], [25, [0.02211422, 0.00331861]], [26, [0.02173672, 0.00361097]], [27, [0.0204977, 0.00476219]], [28, [0.01848666, 0.00659262]], [29, [0.01585604, 0.00896277]], [30, [0.01273877, 0.01175133]], [31, [0.00925037, 0.01485314]], [32, [0.00549084, 0.01817747, 0.00281555]], [33, [0.00154637, 0.01632952, 0.00742019]], [35, [0.01118105, 0.01201886]], [36, [0.00606535, 0.01656128, 0.00436088]], [37, [0.0010298, 0.01277054, 0.00970719]], [39, [0.0069864, 0.0148543, 0.00439122]], [40, [0.00141805, 0.01148692, 0.01008974, 0.00040022]], [42, [0.00541111, 0.01473557, 0.00651819]], [44, [0.00827841, 0.01227756, 0.00396781]], [45, [0.00218781, 0.01018448, 0.00998188, 0.00228649]], [47, [0.00386943, 0.01127489, 0.00846622, 0.00133977]], [49, [0.00482029, 0.01167825, 0.00760868, 0.0010091]], [51, [0.00515696, 0.0115079, 0.00730182, 0.00119017]], [53, [0.0049821, 0.0108635, 0.00745119, 0.00179138]], [55, [0.00438592, 0.00983249, 0.00797396, 0.00273259]], [57, [0.00344745, 0.00849135, 0.00879769, 0.00394383]], [59, [0.00223576, 0.00690675, 0.00985924, 0.00536424, 0.00086923]], [61, [0.000811, 0.00513665, 0.0094623, 0.00694108, 0.0027784]], [64, [0.0032312, 0.00723705, 0.00862883, 0.00477391, 0.00091899]], [66, [0.00123364, 0.00494332, 0.00865301, 0.0068185, 0.00324858]], [69, [0.00261644, 0.00605185, 0.00888047, 0.00557448, 0.00226849]], [71, [0.00028637, 0.0034678, 0.00664923, 0.00787146, 0.0048099, 0.00174833]], [74, [0.00092459, 0.00387081, 0.00681703, 0.00728334, 0.00444812, 0.0016129]], [77, [0.00117033, 0.00389873, 0.00662713, 0.00704732, 0.00442171, 0.00179611]], [80, [0.0010893, 0.00361598, 0.00614267, 0.00710294, 0.00467145, 0.00223996]], [83, [0.00073923, 0.00307911, 0.00541899, 0.00739719, 0.00514546, 0.00289374, 0.00064202]], [86, [0.00017069, 0.00233757, 0.00450446, 0.00667135, 0.00579848, 0.00371323, 0.00162798]], [90, [0.00143453, 0.00344122, 0.0054479, 0.00659109, 0.00466001, 0.00272893, 0.00079785]], [93, [0.0004075, 0.00226583, 0.00412416, 0.00598248, 0.00570082, 0.00391251, 0.0021242, 0.00033589]], [97, [0.00100991, 0.00273085, 0.00445178, 0.00617272, 0.00515091, 0.00349481, 0.00183871, 0.00018261]], [101, [0.00129437, 0.00288807, 0.00448178, 0.00607548, 0.00488666, 0.003353, 0.00181934, 0.00028568]], [105, [0.00131314, 0.00278902, 0.00426489, 0.00574077, 0.00485998, 0.00343971, 0.00201943, 0.00059916]], [109, [0.00111217, 0.00247893, 0.00384569, 0.00521246, 0.00502864, 0.00371337, 0.0023981, 0.00108283]], [113, [0.00073175, 0.00199747, 0.00326318, 0.0045289, 0.00535569, 0.00413766, 0.00291963, 0.0017016, 0.00048358]], [117, [0.00020714, 0.00137928, 0.00255141, 0.00372355, 0.00489569, 0.00468089, 0.00355292, 0.00242494, 0.00129697, 0.00016899]], [122, [0.00065453, 0.00174001, 0.00282548, 0.00391096, 0.00499644, 0.00427098, 0.0032264, 0.00218181, 0.00113723, 9.265e-05]], [127, [0.00085463, 0.00185985, 0.00286508, 0.00387031, 0.00487553, 0.00408314, 0.00311578, 0.00214843, 0.00118108, 0.00021372]], [132, [0.00084834, 0.00177925, 0.00271016, 0.00364107, 0.00457197, 0.00407973, 0.00318389, 0.00228806, 0.00139222, 0.00049639]], [137, [0.00067162, 0.0015337, 0.00239579, 0.00325787, 0.00411996, 0.00422773, 0.00339812, 0.00256852, 0.00173891, 0.00090931, 7.97e-05]], [142, [0.00035598, 0.00115433, 0.00195268, 0.00275102, 0.00354937, 0.00434772, 0.00372996, 0.00296169, 0.00219342, 0.00142515, 0.00065688]], [148, [0.00066829, 0.00140762, 0.00214694, 0.00288627, 0.00362559, 0.00415458, 0.00344311, 0.00273164, 0.00202017, 0.0013087, 0.00059723]], [153, [9.927e-05, 0.00078393, 0.00146859, 0.00215326, 0.00283792, 0.00352259, 0.00399152, 0.00333265, 0.00267378, 0.00201491, 0.00135604, 0.00069717, 3.83e-05]], [159, [0.00010181, 0.00073586, 0.0013699, 0.00200395, 0.00263799, 0.00327204, 0.00390609, 0.00336826, 0.0027581, 0.00214794, 0.00153778, 0.00092763, 0.00031747]], [166, [0.00055304, 0.00114021, 0.00172738, 0.00231454, 0.00290171, 0.00348888, 0.00352334, 0.00295829, 0.00239325, 0.0018282, 0.00126315, 0.0006981, 0.00013306]], [172, [0.00026084, 0.0008046, 0.00134836, 0.00189211, 0.00243587, 0.00297963, 0.00352339, 0.00325138, 0.00272811, 0.00220484, 0.00168156, 0.00115829, 0.00063502, 0.00011175]], [179, [0.00038498, 0.00088854, 0.0013921, 0.00189565, 0.00239921, 0.00290277, 0.00340633, 0.00313276, 0.00264818, 0.00216359, 0.00167901, 0.00119442, 0.00070984, 0.00022525]], [186, [0.00036674, 0.00083307, 0.0012994, 0.00176573, 0.00223205, 0.00269838, 0.00316471, 0.00314131, 0.00269255, 0.0022438, 0.00179504, 0.00134628, 0.00089752, 0.00044876]]];
const PH=["ء", "ب", "ت", "ث", "ج", "ح", "خ", "د", "ذ", "ر", "ز", "س", "ش", "ص", "ض", "ط", "ظ", "ع", "غ", "ف", "ق", "ك", "ل", "م", "ن", "ه", "و", "ي", "ا", "ۦ", "ۥ", "َ", "ُ", "ِ", "۪", "ـ", "ٲ", "ڇ", "ں", "۾", "ۜ", "ؙ"];
const NFFT=400,HOP=160,NB=201;
const WIN=new Float32Array(NFFT);for(let i=0;i<NFFT;i++)WIN[i]=0.5-0.5*Math.cos(2*Math.PI*i/NFFT);
const COS=new Float32Array(NB*NFFT),SIN=new Float32Array(NB*NFFT);
for(let k=0;k<NB;k++)for(let n=0;n<NFFT;n++){const a=2*Math.PI*k*n/NFFT;COS[k*NFFT+n]=Math.cos(a);SIN[k*NFFT+n]=Math.sin(a)}
function logMel(x){/* x Float32Array 16k mono -> {data Float32Array [80*F], frames F} */
 const pad=NFFT/2,L=x.length+2*pad,y=new Float32Array(L);
 for(let i=0;i<L;i++){let j=i-pad;if(j<0)j=-j;if(j>=x.length)j=2*(x.length-1)-j;y[i]=x[Math.max(0,Math.min(x.length-1,j))]}
 let F=1+Math.floor((L-NFFT)/HOP)-1;/* drop last frame */
 F=Math.min(3000,Math.floor(F/2)*2);
 const out=new Float32Array(80*F),fr=new Float32Array(NFFT),pw=new Float32Array(NB);let mx=-1e9;
 for(let t=0;t<F;t++){const o=t*HOP;for(let n=0;n<NFFT;n++)fr[n]=y[o+n]*WIN[n];
  for(let k=0;k<NB;k++){let re=0,im=0;const b=k*NFFT;for(let n=0;n<NFFT;n++){re+=fr[n]*COS[b+n];im-=fr[n]*SIN[b+n]}pw[k]=re*re+im*im}
  for(let m=0;m<80;m++){const[s,v]=MEL[m];let acc=0;for(let j=0;j<v.length;j++)acc+=v[j]*pw[s+j];const l=Math.log10(Math.max(acc,1e-10));out[m*F+t]=l;if(l>mx)mx=l}}
 for(let i=0;i<out.length;i++)out[i]=(Math.max(out[i],mx-8)+4)/4;
 return{data:out,frames:F}}
const LEAD=6400;
function prep(x){const y=new Float32Array(x.length+2*LEAD);y.set(x,LEAD);return y}
async function run(ort,sess,x){const m=logMel(prep(x));
 const r=await sess.run({mel:new ort.Tensor('float32',m.data,[1,80,m.frames]),riwaya:new ort.Tensor('int64',BigInt64Array.from([0n]),[1])});
 const o=r.logprobs;const T=o.dims[1],C=o.dims[2];return{lp:o.data,T,C}}
function lse(a,b){if(a===-Infinity)return b;if(b===-Infinity)return a;return a>b?a+Math.log1p(Math.exp(b-a)):b+Math.log1p(Math.exp(a-b))}
/* CTC log-likelihood of a symbol string. A '?' after a symbol makes it optional (it may be skipped), used for word-final vowels when the reader pauses between words. */
/* CTC log-likelihood of a symbol string. A '?' after a symbol makes it optional (it may be skipped), used for word-final vowels when the reader pauses between words.
   Speed (Amr 12-17: long "thinking" on phones): only states within BEAM of the best are carried from frame to frame, and buffers are reused. */
const BEAM=40;let BA=new Float64Array(64),BB=new Float64Array(64);
function ctc(L,seq){const{lp,T,C}=L;const ids=[],opt=[];for(const c of seq){if(c==='?'){if(opt.length)opt[opt.length-1]=true;continue}const i=PH.indexOf(c)+1;if(i<=0)return -Infinity;ids.push(i);opt.push(false)}
 const n=ids.length;if(!n)return -Infinity;const ext=[0];ids.forEach(i=>ext.push(i,0));const S=ext.length;
 if(BA.length<S+1){BA=new Float64Array(S*2);BB=new Float64Array(S*2)}
 let a=BA,b=BB;a.fill(-Infinity,0,S);b.fill(-Infinity,0,S);
 a[0]=lp[ext[0]];a[1]=lp[ext[1]];if(opt[0]&&n>1){a[2]=lp[0];a[3]=lp[ext[3]]}
 let lo=0,hi=Math.min(S-1,3);
 for(let t=1;t<T;t++){const o=t*C;const hiN=Math.min(S-1,hi+4);let m=-Infinity;
  for(let s=lo;s<=hiN;s++){let v=a[s];if(s>0)v=lse(v,a[s-1]);
   if(s%2===1){const j=(s-1)/2;if(s>1&&ext[s]!==ext[s-2])v=lse(v,a[s-2]);if(j>=1&&opt[j-1]){v=lse(v,a[s-3]);if(j>=2&&ids[j-2]!==ids[j])v=lse(v,a[s-4])}}
   else{const j=s/2;if(j>=1&&opt[j-1]&&s>=2){v=lse(v,a[s-2]);if(s>=3)v=lse(v,a[s-3])}}
   v+=lp[o+ext[s]];b[s]=v;if(v>m)m=v}
  for(let s=lo;s<=hi;s++)a[s]=-Infinity;
  if(m===-Infinity)return ctcExact(L,seq);
  const cut=m-BEAM;let nl=lo,nh=hiN;while(b[nl]<cut)b[nl++]=-Infinity;while(b[nh]<cut)b[nh--]=-Infinity;
  const tmp=a;a=b;b=tmp;lo=nl;hi=nh}
 let r=lse(a[S-1],a[S-2]);if(opt[n-1]&&S>=4){r=lse(r,a[S-3]);r=lse(r,a[S-4])}
 /* the end fell outside the beam: the reading is far from this string; give a score below anything kept (cheap, no exact rerun) */
 if(r===-Infinity){let m=-Infinity;for(let s=lo;s<=hi;s++)if(a[s]>m)m=a[s];r=m-BEAM-5*(S-1-hi)}
 return r}
/* exact version, used only when the beam lost the end (a very different reading) */
function ctcExact(L,seq){const{lp,T,C}=L;const ids=[],opt=[];for(const c of seq){if(c==='?'){if(opt.length)opt[opt.length-1]=true;continue}const i=PH.indexOf(c)+1;if(i<=0)return -Infinity;ids.push(i);opt.push(false)}
 const n=ids.length;if(!n)return -Infinity;const ext=[0];ids.forEach(i=>ext.push(i,0));const S=ext.length;
 let a=new Float64Array(S).fill(-Infinity);a[0]=lp[ext[0]];a[1]=lp[ext[1]];if(opt[0]&&n>1){a[2]=lp[0];a[3]=lp[ext[3]]}
 for(let t=1;t<T;t++){const b=new Float64Array(S).fill(-Infinity),o=t*C;
  for(let s=0;s<S;s++){let v=a[s];if(s>0)v=lse(v,a[s-1]);
   if(s%2===1){const j=(s-1)/2;if(s>1&&ext[s]!==ext[s-2])v=lse(v,a[s-2]);if(j>=1&&opt[j-1]){v=lse(v,a[s-3]);if(j>=2&&ids[j-2]!==ids[j])v=lse(v,a[s-4])}}
   else{const j=s/2;if(j>=1&&opt[j-1]&&s>=2){v=lse(v,a[s-2]);if(s>=3)v=lse(v,a[s-3])}}
   b[s]=v+lp[o+ext[s]]}a=b}
 let r=lse(a[S-1],a[S-2]);if(opt[n-1]&&S>=4){r=lse(r,a[S-3]);r=lse(r,a[S-4])}return r}
/* best single path (Viterbi) through the same graph: frame -> token index (-1 = blank) */
function viterbi(L,seq){const{lp,T,C}=L;const ids=[],opt=[];for(const c of seq){if(c==='?'){if(opt.length)opt[opt.length-1]=true;continue}const i=PH.indexOf(c)+1;if(i<=0)return null;ids.push(i);opt.push(false)}
 const n=ids.length;const ext=[0];ids.forEach(i=>ext.push(i,0));const S=ext.length;const bk=new Int16Array(T*S).fill(-1);
 let a=new Float64Array(S).fill(-Infinity);a[0]=lp[ext[0]];a[1]=lp[ext[1]];if(opt[0]&&n>1){a[2]=lp[0];a[3]=lp[ext[3]]}
 for(let t=1;t<T;t++){const b=new Float64Array(S).fill(-Infinity),o=t*C;
  for(let s=0;s<S;s++){const cand=[s];if(s>0)cand.push(s-1);
   if(s%2===1){const j=(s-1)/2;if(s>1&&ext[s]!==ext[s-2])cand.push(s-2);if(j>=1&&opt[j-1]){cand.push(s-3);if(j>=2&&ids[j-2]!==ids[j])cand.push(s-4)}}
   else{const j=s/2;if(j>=1&&opt[j-1]&&s>=2){cand.push(s-2);if(s>=3)cand.push(s-3)}}
   let bv=-Infinity,bi=-1;for(const c of cand)if(c>=0&&a[c]>bv){bv=a[c];bi=c}b[s]=bv+lp[o+ext[s]];bk[t*S+s]=bi}a=b}
 const ends=[S-1,S-2];if(opt[n-1]&&S>=4)ends.push(S-3,S-4);let s0=ends[0];for(const e of ends)if(a[e]>a[s0])s0=e;
 const path=new Int32Array(T);for(let t=T-1;t>=0;t--){path[t]=s0%2===1?(s0-1)/2:-1;if(t>0)s0=bk[t*S+s0]}return path}
function greedy(L){const{lp,T,C}=L;let out='',prev=0;for(let t=0;t<T;t++){let bi=0,bv=-Infinity;for(let c=0;c<C;c++){const v=lp[t*C+c];if(v>bv){bv=v;bi=c}}if(bi!==prev&&bi!==0)out+=PH[bi-1];prev=bi}return out}
const V=['َ','ُ','ِ'];
const SIM={'ب':'تنث','ت':'طثب','ث':'تسف','ج':'حخش','ح':'هخج','خ':'حغ','د':'ضذ','ذ':'زدظ','ر':'زل','ز':'ذرس','س':'صشثز','ش':'سج','ص':'سض','ض':'دص','ط':'تظ','ظ':'ذضز','ع':'ءغ','غ':'خع','ف':'ثق','ق':'كغ','ك':'ق','ل':'ر','م':'ن','ن':'م','ه':'حء','ء':'عه'};
/* letters we forgive because the model (or laptop mics) confuse them: target -> accepted */
/* 12-29: ح heard as ي forgiven (benchmark child). ح/ع and ه/ح are now strict and ص/س left the yellow zone: Amr's deliberate swaps ذُبِعَ، حُدِيَ، سَبَرَ had passed. Later the same day: ق/ك and ظ/ذ left the yellow zone (كُتِلَ، ذُلِمَ passed yellow) and ث/س is no longer forgiven */const FORGIVE={'ث':'فت','ذ':'زد','ح':'ي'};
const LETTER_MARGIN=2,LETTER_OK=2,MISMATCH=6;
/* calibrated on Amr's recordings (12-18): the model often hears a correct ع as ء, ح as ه, غ as خ, ن as م. Other letters get a wider margin;
   the pairs Amr wants strict (س/ش، ق/ك، ص ض ط ظ against س د ت ذ) keep the strict margin */
/* 2027-01-02 (Amr: clear letter mistakes were accepted): the children's model r3 no longer needs the wider margin (4) or the yellow zone (6). On children's recordings judged against a changed letter, passes fell from 100 to 28 of 810, for one or two correct readings lost out of 56 accepted */const LETTER_OK_WIDE=2;
const YEL_MAX=0,YEL_PAIRS=new Set(['طت','ضد','عء','خغ','ثس','ذز','ظز','دت','زس','جش','رل']);
const SYL_EXTRA={'ل':'م','م':'ل','خ':'ق','ح':'ه','ه':'ح','ء':'ه'};const SYL_T={'خق':7,'حه':0,'هح':1};const STRICT={'ر':'ل','ل':'ر','س':'شص','ش':'س','ق':'ك','ك':'ق','ص':'س','ض':'د','ط':'ت','ظ':'ذز','ه':'ح','ح':'ع'};
/* inside a row of words read together, a madd is often a little shorter: only flag it when the model is clearly sure (Amr 12-17: سَمِعَ سَامِعُ سَمَاعُ was never accepted) */
const MADD_MARGIN_S=4;/* 12-29: with the children's model a vowel put on a mid-word sukun letter scores closer to the sukun reading (Amr's «نَلَعَبُ» passed), so the line moved from 0.3 to -1.8, checked on every recording set */const SUK_MARGIN=-1.8;const SUK_FINAL=-1.5;const SUK_LAMQ=6;const ALT_MARGIN=+(typeof process!=='undefined'&&process.env&&process.env.ALTM||2);
const MARK=/[ً-ْٰ]/;
function clusters(w){const o=[];for(const c of w){if(MARK.test(c)&&o.length)o[o.length-1]+=c;else o.push(c)}return o}
const BASE={'أ':'ء','إ':'ء','ؤ':'ء','ئ':'ء','ء':'ء','ة':'ت','ى':'ا','ٱ':''};
/* text -> phonetic units, each tied to (word w, cluster c). fixed units are not varied. */
function unitsOf(text){const U=[];text=text.replace(/ـ([َُِ])ٔ|ـٔ([َُِ])/g,(m,a,b)=>'ء'+(a||b)).replace(/[ٔـ]/g,'')
  /* small waw and small ya (book p31, p35) are a madd like the big letters */
  .replace(/ۥ/g,'و').replace(/ۦ/g,'ي').replace(/ِى/g,'ِي')
  /* an alif after the plural waw is not read (تُوبُواْ، كَانُوا) */
  .replace(/ُوا[ْ۟]?(?=\s|$)/g,'ُو').replace(/وا[ْ۟]/g,'و')
  /* ordinary (imla'i) spelling writes alif wasl as a bare ا (الْقَمَرُ، النَّاسُ، اللَّهُ، وَابْعَثْهُ): treat it as ٱ */
  .replace(/(^|\s)([وفبك][َُِ])?ا(?=[ء-ي]ْ|ل[ء-ي][ًٌٍَُِ]?ّ)/g,'$1$2ٱ');text.trim().split(/\s+/).forEach((word,w)=>{clusters(word.replace(/[^ء-ْٰٱ]/g,'')).forEach((cl,c,A)=>{
  let b=cl[0];const m=cl.slice(1);
  /* solar lam (ٱلشَّمْسُ، النَّاسُ، اللَّهُ): written but never said; the next letter is doubled instead (Amr 12-22) */
  if(b==='ل'&&!/[ًٌٍَُِّْۡ]/.test(m)&&c>0&&(A[c-1][0]==='ٱ'||c===1&&A[0][0]==='ل')&&A[c+1]&&A[c+1].includes('ّ'))return;
  /* alif wasl (ٱ): said as a hamza only when the reading starts with it (ٱلْقَمَرُ = أَلْقَمَرُ); inside a sentence it is skipped, but a child who stops before the word may say it, so it is optional there */
  if(b==='ٱ'){/* after a joined letter (وَٱلْ، فَٱلْ، بِٱلْ) it is never said */if(c>0)return;const cs=clusters(word.replace(/[^ء-ْٰٱ]/g,''));const sv=cs[1]&&cs[1][0]==='ل'?'َ':(cs[2]&&cs[2].includes('ُ')?'ُ':'ِ');U.push({l:'ء',v:sv,w,c,fixed:true,wasl:w>0,wa:true});return}
  if(b==='آ'){U.push({l:'ء',v:'َ',w,c,fixed:false});U.push({l:'ا',v:'',w,c,fixed:true});return}
  /* small alif on ya or waw (ىٰ وٰ) is read as alif only (book p27) */
  if((b==='ى'||b==='و'||b==='ي')&&cl.includes('ٰ')&&!/[َُِ]/.test(m)){U.push({l:'ا',v:'',w,c,fixed:true});return}
  b=b in BASE?BASE[b]:b;if(!b||PH.indexOf(b)<0)return;
  let v='';if(m.includes('َ')||m.includes('ً'))v='َ';else if(m.includes('ُ')||m.includes('ٌ'))v='ُ';else if(m.includes('ِ')||m.includes('ٍ'))v='ِ';
  if(m.includes('ّ'))U.push({l:b,v:'',w,c,fixed:true});
  U.push({l:b,v,w,c,fixed:!v,suk:!v&&/[ْۡ]/.test(m),wb:word.replace(/[^ء-ي]/g,'')});
  if(/[ًٌٍ]/.test(m))U.push({l:'ن',v:'',w,c,fixed:true,tan:true});
  if(m.includes('ٰ'))U.push({l:'ا',v:'',w,c,fixed:true})})});
 /* a long alif/waw/ya with no vowel after a vowelled letter is a madd: keep it as written */
 /* the model writes a natural madd as its long symbol twice (قَاالَ، فِۦۦهَا، يَقُۥۥلُ), so a waw or ya madd must follow its own vowel (ُو، ِي) */
 const MV={'ا':'َ','و':'ُ','ي':'ِ'};
 U.forEach((u,i)=>{if('اوي'.includes(u.l)&&!u.v&&i>0&&U[i-1].v&&U[i-1].w===u.w&&(u.l==='ا'||U[i-1].v===MV[u.l]))u.madd=true});
 /* a silah (هُۥ، هِۦ) at the very end is dropped when the reader stops */
 /* a madd at the end of a word is not read when an alif wasl follows (فِيهَا ٱلْفَسَادَ = فِيهَلْفَسَادَ); a child who stops between the words may still say it */
 U.forEach((u,i)=>{if(u.madd&&U[i+1]&&U[i+1].wasl&&U[i+1].w!==u.w)u.silah=true});
 /* tanween: its nun merges into ي ر م ل و ن of the next word (غَفُورٌ رَّحِيمٌ), and at the stop the nun (and a damma or kasra before it) is not said */
 U.forEach((u,i)=>{if(!u.tan)return;const nx=U[i+1];if(nx&&nx.w!==u.w&&'يرملون'.includes(nx.l))u.nopt=true;if(i===U.length-1){u.nopt=true;if(U[i-1]&&U[i-1].v!=='َ')U[i-1].vopt=true}});
 const nU=U.length;if(nU>1&&U[nU-1].madd&&U[nU-1].l!=='ا'&&U[nU-2].l==='ه')U[nU-1].silah=true; return U}
/* a slow reader stretches vowels (رَ… becomes رَاا); a stretched short vowel is not a mistake. STR = optional lengthening tokens */
const STR={'َ':'ا','ِ':'ۦ','ُ':'ۥ'};const MSYM={'ا':'ا','و':'ۥ','ي':'ۦ'};
/* madd: 2 counts, up to 4 (before a stop) */
const joinU=U=>U.map(x=>{if(x.madd){if(!x.l)return'';const m=MSYM[x.l];return x.silah?m+'?'+m+'?':m+m+m+'?'+m+'?'}if(x.wasl)return x.l+'?'+x.v+'?';if(x.nopt)return x.l+'?';if(x.vopt&&x.v)return x.l+x.v+'?';return x.l+x.v+(x.opt&&x.v?'?':'')+(x.str&&x.v?STR[x.v]+'?'+STR[x.v]+'?':'')}).join('');
function units(w){return unitsOf(w)}
/* the reader stops on the last word (waqf): its final vowel may be dropped, and a final ة is then heard as ه */
function sc(L,s){let v=ctc(L,s);const core=s.replace(/([^?]\?)+$/,'');if(core.endsWith('َ'))v=Math.max(v,ctc(L,core+'ا'));
 const last=core.slice(-1);if(V.includes(last)){const b=core.slice(0,-1);v=Math.max(v,ctc(L,b)-1.5);if(b.endsWith('ت'))v=Math.max(v,ctc(L,b.slice(0,-1)+'ه')-1.5)}return v}
/* 12-23 (Amr): a child may read the start of a long word, stop, then read the whole word from the beginning (كَتَـ… كَتَبَتْ). That is not a letter mistake: when a word of 4 letters or more is refused, try "start + whole word" and report it as a restart */
function judge(L,text,opts){opts=opts||{};const r=judge1(L,text,opts);r.restart=0;if(r.ok||opts.restart===false)return r;const t=text.trim();if(/\s/.test(t))return r;
 const cs=clusters(t.replace(/[^ء-ْٰٱ]/g,''));if(cs.length<4)return r;
 for(let k=1;k<cs.length;k++){const r2=judge1(L,cs.slice(0,k).join('')+' '+t,opts);if(r2.ok){r.restart=k;break}}return r}
function judge1(L,text,opts){opts=opts||{};const U=unitsOf(text);const n=U.length;
 /* in a sentence, the last vowel of each word (except the last word) may be dropped when the reader pauses; it is not judged */
 const lastW=U.length?U[U.length-1].w:0;U.forEach((u,i)=>{if(u.w<lastW&&(i===n-1||U[i+1].w!==u.w)&&u.v){u.opt=true;u.fixed=true}});
 /* stretch: 'all' = any short vowel may be lengthened (unit 1, no madd taught yet); 'end' = only at the end of a word that is followed by another word (pauses); 'none' = strict (madd pairs) */
 const mode=opts.stretch||'end';U.forEach((u,i)=>{if(!u.v||u.madd)return;const wordEnd=i===n-1||U[i+1].w!==u.w;const nextMadd=i<n-1&&U[i+1].madd;if(nextMadd)return;
  if(mode==='all'||(mode==='end'&&wordEnd&&u.w<lastW))u.str=true});
 const target=joinU(U);
 const cache=new Map();const S=s=>{if(!cache.has(s))cache.set(s,sc(L,s));return cache.get(s)};
 const free=U.map((u,i)=>u.fixed?-1:i).filter(i=>i>=0);
 let best=U.map(x=>({...x}));
 if(free.length<=6){let bs=-Infinity,bc=null;const N=Math.pow(3,free.length);for(let k=0;k<N;k++){let q=k;const t=U.map(x=>({...x}));free.forEach(i=>{t[i].v=V[q%3];q=Math.floor(q/3)});const v=S(joinU(t));if(v>bs){bs=v;bc=t}}best=bc}
 else{for(let pass=0;pass<2;pass++)for(const i of free){let bv=-Infinity,bvv=best[i].v;for(const v of V){best[i].v=v;const s=S(joinU(best));if(s>bv){bv=s;bvv=v}}best[i].v=bvv}}
 const heard=best.map(x=>({...x}));
 /* a single syllable (letters lessons, أَ بَ …) has no word around it to help, so the letters Amr found accepted wrongly (12-18: م for ل، ق for خ، ه for ح) are also tried; each pair has its own margin, measured on his recordings (the model leans to ق on a correct خ) */
 const one=U.length===1;
 for(const i of free){let cur=S(joinU(heard));const alts=(SIM[U[i].l]||'')+(one?(SYL_EXTRA[U[i].l]||''):'');for(const r of alts){const t=heard.map(x=>({...x}));t[i].l=r;const v=S(joinU(t));const mg=one?(SYL_T[U[i].l+r]??LETTER_MARGIN):LETTER_MARGIN;if(v>cur+mg){cur=v;heard[i].l=r}}}
 /* 12-21 (Amr: ت and ي swapped, other letters changed, all accepted): in a single word, also try every other letter, not only the similar ones; a clear win means a wrong letter (judged strictly) */
 /* 12-22: not on two-letter words (أَنْ، ذُقْ): there the model mishears letters too often and correct readings were refused */
 if(U[n-1].w===0&&n<=10&&U.filter(u=>!u.madd&&!u.wa&&!u.silah).length>=3){const AL='ءبتثجحخدذرزسشصضطظعغفقكلمنهوي';const am=opts.altM??ALT_MARGIN;for(let i=0;i<n;i++){const u=U[i];if(u.madd||u.wa||u.silah||!AL.includes(u.l)||heard[i].l!==u.l)continue;let cur=S(joinU(heard)),best=null;for(const r of AL){if(r===u.l||(SIM[u.l]||'').includes(r)||(FORGIVE[u.l]||'').includes(r))continue;const t=heard.map(x=>({...x}));t[i].l=r;const v=S(joinU(t));if(v>cur+am){cur=v;best=r}}if(best){heard[i].l=best;heard[i].alt=true}}}
 /* madd: was the long vowel actually lengthened? */ const maddBad=new Set();U.forEach((u,i)=>{if(!u.madd)return;const t=heard.map(x=>({...x}));t[i].l='';const v=S(joinU(t)),cur=S(joinU(heard));if(v>cur+(lastW>0?MADD_MARGIN_S:LETTER_MARGIN))maddBad.add(i)});
 /* sukun (12-20): the commonest child mistake is to give the silent letter a vowel (هَبَ for هَبْ, نَعَبُدُ for نَعْبُدُ); try each vowel on it */
 const sukBad=new Map();const sukD=[];U.forEach((u,i)=>{if(!u.suk)return;/* at the very end the stop rule lets a final vowel drop, so a final sukun is compared without it */const fin=i===n-1;const F=fin?(x=>ctc(L,x)):S;const cur=F(joinU(heard));let mx=-Infinity,mv='';for(const v of V){const t=heard.map(x=>({...x}));t[i].v=v;const s2=F(joinU(t));if(s2>mx){mx=s2;mv=v}}sukD.push(+(mx-cur).toFixed(2)+(fin?'f':''));/* the lam of ٱلْ is often heard with a light vowel before و and ي when read slowly; it gets a wider margin */const lq=u.l==='ل'&&i>0&&U[i-1].wa;if(mx>cur+(fin?(opts.sukF??SUK_FINAL):lq?(opts.sukL??SUK_LAMQ):(opts.sukM??SUK_MARGIN)))sukBad.set(i,mv)});
 /* lunar lam (ٱلْقَمَرُ): the lam must be said; try the word without it */
 const lamBad=new Set();U.forEach((u,i)=>{if(u.l==='ل'&&u.suk&&i>0&&U[i-1].wa&&U[i-1].w===u.w){const cur=S(joinU(heard));const t=heard.map(x=>({...x}));t[i].l='';if(S(joinU(t))>cur+LETTER_MARGIN)lamBad.add(i)}});
 const hs=S(joinU(heard)),ts=S(target);
 /* is this the same word at all? compare with the best the model can explain freely */
 let bp=0;for(let t=0;t<L.T;t++){let m=-Infinity;for(let c=0;c<L.C;c++){const v=L.lp[t*L.C+c];if(v>m)m=v}bp+=m}
 /* the start hamza and the lam of ٱلْ fit almost any audio, so they do not count when judging if it is the same word */
 const easy=U.filter((u,i)=>u.wa||(u.l==='ل'&&i>0&&U[i-1].wa)).length;const gap=(bp-hs)/Math.max(1,n-easy);
 /* letters forgiven in one word only (Amr 12-21: the model hears the ط of ٱلْخُرْطُومِ as ت, even from correct readers) */
 const WORD_FORGIVE={'لخرطوم':{'ط':'ت'},'خرطوم':{'ط':'ت'}};
 const bad=[];U.forEach((u,i)=>{const h=heard[i];const lOk=h.l===u.l||(FORGIVE[u.l]||'').includes(h.l)||((WORD_FORGIVE[u.wb]||{})[u.l]||'').includes(h.l);const vOk=h.v===u.v;if(!lOk||!vOk)bad.push({i,w:u.w,c:u.c,letter:!lOk,vowel:!vOk,want:u,heard:h});else if(lamBad.has(i))bad.push({i,w:u.w,c:u.c,letter:true,vowel:false,want:u,heard:{...h,l:''}});else if(sukBad.has(i))bad.push({i,w:u.w,c:u.c,letter:false,vowel:true,suk:true,want:u,heard:{...h,v:sukBad.get(i)}});else if(maddBad.has(i))bad.push({i,w:u.w,c:u.c,letter:false,vowel:true,madd:true,want:u,heard:h})});
 /* harakat are judged strictly; a letter is only called wrong when the model is very sure */
 const vowelBad=bad.some(x=>x.vowel);
 /* per word: does the heard audio fit this word at all? */
 const diffW=new Set();if(U.length&&U[n-1].w>0){const hh=heard.map(x=>({...x}));{const lu=hh[n-1];if(lu&&lu.v&&!lu.madd){lu.opt=true;if(lu.l==='ت'){const b2=hh.map(x=>({...x}));b2[n-1].l='ه';if(ctc(L,joinU(b2))>ctc(L,joinU(hh)))hh[n-1].l='ه'}}}const hseq=joinU(hh);const path=viterbi(L,hseq);
  if(path){const tokU=[];hh.forEach((u,i)=>{const k=[...joinU([u]).replace(/\?/g,'')].length;for(let j=0;j<k;j++)tokU.push(i)});const nW=U[n-1].w+1;
   for(let w=0;w<nW;w++){let t0=-1,t1=-1;for(let t=0;t<L.T;t++){const k=path[t];if(k>=0&&U[tokU[k]].w===w){if(t0<0)t0=t;t1=t}}if(t0<0){diffW.add(w);continue}
    let ps=0,bs=0;for(let t=t0;t<=t1;t++){const k=path[t];const id=k>=0?PH.indexOf(hseq.replace(/\?/g,'')[k])+1:0;ps+=L.lp[t*L.C+id];let m=-Infinity;for(let c=0;c<L.C;c++){const v=L.lp[t*L.C+c];if(v>m)m=v}bs+=m}
    const nu=U.filter(u=>u.w===w).length;if((bs-ps)/Math.max(1,nu)>MISMATCH)diffW.add(w)}}}
 if(diffW.size&&diffW.size<(U[n-1].w+1)){const badD=U.map((u,i)=>({i,w:u.w,c:u.c,letter:true,vowel:false,want:u,heard:u})).filter(b=>diffW.has(b.w));return{ok:false,bad:badD,heard:joinU(heard),target,margin:hs-ts,gap,different:true,diffWords:[...diffW],greedy:greedy(L)}}
 if(gap>MISMATCH){const all=U.map((u,i)=>({i,w:u.w,c:u.c,letter:true,vowel:false,want:u,heard:u}));return{ok:false,bad:all,heard:'',target,margin:hs-ts,gap,different:true,greedy:greedy(L)}}
 const strictL=bad.some(b=>b.letter&&((STRICT[b.want.l]||'').includes(b.heard.l)||b.heard.alt));
 const letterBad=bad.some(b=>b.letter);
 const ok=!maddBad.size&&!sukBad.size&&!lamBad.size&&(!bad.length||(one?!letterBad&&ts>=hs-2:(ts>=hs-2||(!vowelBad&&ts>=hs-(strictL?LETTER_OK:LETTER_OK_WIDE)))));
 /* 12-22 (Amr): letters the model often mishears in two-letter words; the site accepts such a word after three tries */
 const WEAK={'ه':'حء','ك':'ق','ع':'ء','ف':'ق'};
 const weakL=!ok&&U[n-1].w===0&&U.filter(u=>!u.madd&&!u.wa&&!u.silah).length<=2&&!maddBad.size&&!sukBad.size&&!lamBad.size&&bad.length>0&&bad.every(b=>b.letter&&!b.vowel&&(WEAK[b.want.l]||'').includes(b.heard.l));
 /* 12-25 (Amr, close-letters guide): a reading refused only because a close letter pair (ط/ت، ص/س …) sounded a little like its neighbour, by a small margin, is a "yellow" reading: not an error, the letter is shown in yellow with a tip. YEL_MAX set from the children's recordings; none of Amr's deliberate errors is letter-only */
 const yellow=!ok&&bad.length>0&&hs-ts<=YEL_MAX&&bad.every(b=>b.letter&&YEL_PAIRS.has(b.want.l+(b.heard.l||'')));
 return{ok,weakL,yellow,bad:ok?[]:bad,heard:joinU(heard),target,margin:hs-ts,gap,sukD,greedy:greedy(L)}}
const api={logMel,run,ctc,greedy,judge,units,unitsOf,clusters,PH};
if(typeof module!=='undefined')module.exports=api;else root.Noor=api;
})(this);
