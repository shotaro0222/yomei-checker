"use strict";
const $=s=>document.querySelector(s);
const ICONS={
shoe:'<svg viewBox="0 0 120 120"><path d="M14 78c22-2 34-8 44-22l8-12 12 8c8 6 18 8 28 10v16H14z" fill="#ff6b4a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M14 78h92v10H14z" fill="#f6f1e3" stroke="#14161f" stroke-width="5"/></svg>',
mug:'<svg viewBox="0 0 120 120"><path d="M28 34h56v52a12 12 0 0 1-12 12H40a12 12 0 0 1-12-12z" fill="#57c7e3" stroke="#14161f" stroke-width="5"/><path d="M84 44h8a14 14 0 0 1 0 28h-8" fill="none" stroke="#14161f" stroke-width="5"/><path d="M44 24c0-6 8-6 8-12M62 24c0-6 8-6 8-12" stroke="#c8f169" stroke-width="5" fill="none" stroke-linecap="round"/></svg>',
plant:'<svg viewBox="0 0 120 120"><path d="M60 58C60 34 44 26 28 28c2 18 14 30 32 30zm0 0c0-24 16-32 32-30-2 18-14 30-32 30z" fill="#7fc95e" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M38 62h44l-6 40H44z" fill="#ff6b4a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/></svg>',
can:'<svg viewBox="0 0 120 120"><rect x="38" y="22" width="44" height="78" rx="8" fill="#c9ccd6" stroke="#14161f" stroke-width="5"/><ellipse cx="60" cy="30" rx="16" ry="5" fill="#f6f1e3" stroke="#14161f" stroke-width="4"/><path d="M38 52h44v20H38z" fill="#8b7cf0"/></svg>',
pudding:'<svg viewBox="0 0 120 120"><path d="M34 44h52l-6 46a8 8 0 0 1-8 7H48a8 8 0 0 1-8-7z" fill="#ffd166" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><ellipse cx="60" cy="42" rx="28" ry="8" fill="#b5651d" stroke="#14161f" stroke-width="5"/></svg>',
natto:'<svg viewBox="0 0 120 120"><rect x="24" y="40" width="72" height="48" rx="8" fill="#f6f1e3" stroke="#14161f" stroke-width="5"/><path d="M24 58h72" stroke="#14161f" stroke-width="4"/><circle cx="44" cy="74" r="6" fill="#d9a441"/><circle cx="62" cy="74" r="6" fill="#d9a441"/><circle cx="78" cy="74" r="6" fill="#d9a441"/></svg>',
shirt:'<svg viewBox="0 0 120 120"><path d="M42 26l-24 18 14 14 8-6v46h40V52l8 6 14-14-24-18a18 10 0 0 1-36 0z" fill="#f6f1e3" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><circle cx="60" cy="66" r="11" fill="none" stroke="#ff6b4a" stroke-width="4"/></svg>',
prize:'<svg viewBox="0 0 120 120"><circle cx="60" cy="52" r="30" fill="#ffd166" stroke="#14161f" stroke-width="5"/><path d="M48 78l-8 26 20-10 20 10-8-26" fill="#ff6b4a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M60 36l5 11 12 1-9 8 3 12-11-7-11 7 3-12-9-8 12-1z" fill="#fffdf4"/></svg>',
cup:'<svg viewBox="0 0 120 120"><path d="M30 32h60l-7 62a8 8 0 0 1-8 7H45a8 8 0 0 1-8-7z" fill="#fffdf4" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M34 56h52l-3 24H37z" fill="#8b5a2b"/><path d="M70 30l10-16" stroke="#ff6b4a" stroke-width="6" stroke-linecap="round"/></svg>',
face:'<svg viewBox="0 0 120 120"><circle cx="60" cy="60" r="40" fill="#ffd9b3" stroke="#14161f" stroke-width="5"/><circle cx="46" cy="54" r="4" fill="#14161f"/><circle cx="74" cy="54" r="4" fill="#14161f"/><path d="M46 78c8 6 20 6 28 0" stroke="#14161f" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M28 44c10-16 54-16 64 0" stroke="#14161f" stroke-width="7" fill="none" stroke-linecap="round"/></svg>'};

const S=(inner)=>'<svg viewBox="0 0 120 120">'+inner+'</svg>';
const R=(x,y,w,h,f,r=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+r+'" fill="'+f+'" stroke="#14161f" stroke-width="5"/>';
const C=(cx,cy,r,f)=>'<circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+f+'" stroke="#14161f" stroke-width="5"/>';
Object.assign(ICONS,{
phone:S(R(38,14,44,92,"#57c7e3",10)+'<path d="M52 96h16" stroke="#14161f" stroke-width="5" stroke-linecap="round"/>'),
cable:S('<path d="M30 90c30 0 30-50 60-50" fill="none" stroke="#14161f" stroke-width="7" stroke-linecap="round"/>'+R(78,26,24,18,"#ffd166",5)+C(30,90,9,"#ff6b4a")),
earbuds:S(C(42,52,18,"#fffdf4")+'<path d="M52 62l14 34" stroke="#14161f" stroke-width="7" stroke-linecap="round"/>'+C(82,52,18,"#fffdf4")+'<path d="M72 62L58 96" stroke="#14161f" stroke-width="7" stroke-linecap="round"/>'),
umbrella:S('<path d="M18 62a42 42 0 0 1 84 0c-10-8-18 4-28-2-8 8-16 8-24 0-10 6-20-6-32 2z" fill="#ff6b4a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M60 22v62a12 12 0 0 0 24 0" fill="none" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
tooth:S('<path d="M42 24h18v54c0 10 16 10 16-2V24" fill="#57c7e3" stroke="#14161f" stroke-width="5"/><path d="M42 24c-8 0-8-12 4-12h22c10 0 8 12-2 12" fill="#fffdf4" stroke="#14161f" stroke-width="5"/>'),
sponge:S(R(22,42,76,44,"#ffd166",12)+C(42,58,5,"#fffdf4")+C(66,70,6,"#fffdf4")+C(84,56,4,"#fffdf4")),
towel:S(R(30,20,60,82,"#57c7e3",8)+'<path d="M30 42h60M30 80h60" stroke="#fffdf4" stroke-width="6"/>'),
pillow:S(R(18,38,84,48,"#fffdf4",20)+'<path d="M34 62h52" stroke="#c8f169" stroke-width="7" stroke-linecap="round"/>'),
chair:S('<path d="M36 18v52h52M36 70v32M88 70v32M36 46h44v24" fill="none" stroke="#14161f" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>'+R(30,62,64,14,"#ff6b4a",6)),
bike:S(C(34,82,20,"none")+C(88,82,20,"none")+'<path d="M34 82l24-34h30l-24 34H34l18-34M52 40h14M84 42l4 40" fill="none" stroke="#14161f" stroke-width="6" stroke-linejoin="round"/>'),
fridge:S(R(34,14,52,94,"#c9ccd6",8)+'<path d="M34 48h52M74 30v10M74 58v14" stroke="#14161f" stroke-width="5" stroke-linecap="round"/>'),
washer:S(R(28,18,64,88,"#fffdf4",10)+C(60,66,24,"#57c7e3")+C(42,34,4,"#14161f")+'<path d="M58 34h22" stroke="#14161f" stroke-width="5" stroke-linecap="round"/>'),
aircon:S(R(16,30,88,42,"#fffdf4",10)+'<path d="M28 58h64M38 84c0 8-8 8-8 16M62 84c0 8-8 8-8 16M86 84c0 8-8 8-8 16" stroke="#57c7e3" stroke-width="6" fill="none" stroke-linecap="round"/>'),
clock:S(C(60,60,42,"#fffdf4")+'<path d="M60 38v24l16 10" fill="none" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
glasses:S(C(38,62,20,"#c8f169")+C(84,62,20,"#c8f169")+'<path d="M58 58c4-4 8-4 12 0M18 54L8 42M102 54l10-12" fill="none" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
wallet:S(R(18,36,84,54,"#8b5a2b",10)+R(66,54,36,20,"#ffd166",8)+C(84,64,4,"#14161f")),
bag:S('<path d="M28 44h64l6 58H22z" fill="#8b7cf0" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M44 44v-8a16 16 0 0 1 32 0v8" fill="none" stroke="#14161f" stroke-width="6"/>'),
book:S('<path d="M60 30c-10-8-24-10-36-6v72c12-4 26-2 36 6 10-8 24-10 36-6V24c-12-4-26-2-36 6zm0 0v72" fill="#fffdf4" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
battery:S(R(22,40,68,42,"#c8f169",8)+R(92,52,10,18,"#14161f",3)+'<path d="M58 48L44 64h12l-6 12 18-18H56z" fill="#14161f"/>'),
bulb:S(C(60,50,30,"#ffd166")+'<path d="M48 78h24M50 90h20M54 102h12" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
pot:S(R(24,48,72,46,"#c9ccd6",10)+'<path d="M18 58H8M102 58h10M38 48c4-12 40-12 44 0" fill="none" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
pan:S(C(48,66,32,"#14161f")+C(48,66,20,"#8b5a2b")+'<path d="M74 48l34-22" stroke="#14161f" stroke-width="10" stroke-linecap="round"/>'),
knife:S('<path d="M24 96C50 60 78 34 104 18c2 30-18 58-52 70z" fill="#c9ccd6" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M24 96l-8 12" stroke="#8b5a2b" stroke-width="12" stroke-linecap="round"/>'),
board:S(R(24,28,72,70,"#e8c07a",12)+C(60,42,6,"#fffdf4")),
vacuum:S(R(24,58,58,38,"#ff6b4a",16)+C(42,98,10,"#14161f")+'<path d="M78 62l22-38M96 20h14" fill="none" stroke="#14161f" stroke-width="7" stroke-linecap="round"/>'),
dryer:S('<path d="M22 34h58l18 14-18 14H46l6 40H34L28 62H22z" fill="#57c7e3" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
coat:S('<path d="M44 20l-22 16 12 14 6-4v56h40V46l6 4 12-14L76 20a16 12 0 0 1-32 0z" fill="#8b7cf0" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M60 34v68" stroke="#14161f" stroke-width="4"/>'),
hat:S('<path d="M34 68a26 26 0 0 1 52 0z" fill="#ffd166" stroke="#14161f" stroke-width="5"/><path d="M14 72h92" stroke="#14161f" stroke-width="9" stroke-linecap="round"/>'),
glove:S('<path d="M42 102V48a8 8 0 0 1 16 0V34a8 8 0 0 1 16 0v14a8 8 0 0 1 14 6l-8 28a24 24 0 0 1-22 20z" fill="#ff6b4a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
socks:S('<path d="M44 16h30v44l18 18a16 16 0 0 1-22 22L44 76z" fill="#57c7e3" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M44 32h30" stroke="#fffdf4" stroke-width="7"/>'),
plush:S(C(38,34,14,"#e8b4c8")+C(82,34,14,"#e8b4c8")+C(60,58,34,"#f2c9d8")+C(48,54,4,"#14161f")+C(72,54,4,"#14161f")+'<ellipse cx="60" cy="70" rx="12" ry="9" fill="#fffdf4" stroke="#14161f" stroke-width="4"/>'),
guitar:S(C(46,76,28,"#e8a04c")+C(46,76,11,"#14161f")+'<path d="M64 58l38-38M92 14l14 14-10 10-14-14z" fill="#8b5a2b" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
keyboard:S(R(14,42,92,44,"#fffdf4",10)+'<path d="M28 58h10M48 58h10M68 58h10M84 58h10M36 74h48" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
mouse:S(R(38,20,44,80,"#fffdf4",22)+'<path d="M60 34v18" stroke="#ff6b4a" stroke-width="6" stroke-linecap="round"/>'),
monitor:S(R(16,26,88,60,"#57c7e3",8)+'<path d="M60 86v14M38 104h44" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
printer:S(R(24,48,72,44,"#fffdf4",8)+R(36,20,48,34,"#c8f169",4)+R(36,78,48,28,"#fffdf4",4)),
fan:S(C(60,54,38,"#c9ccd6")+C(60,54,10,"#14161f")+'<path d="M60 54c-4-20 8-30 18-26 4 12-6 24-18 26zm0 0c20-4 30 8 26 18-12 4-24-6-26-18zm0 0c-16 12-30 6-32-6 10-8 24-4 32 6z" fill="#57c7e3" stroke="#14161f" stroke-width="4"/><path d="M60 92v14M38 108h44" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
heater:S(R(34,24,52,72,"#ff6b4a",10)+'<path d="M60 38c10 14-10 18 0 32 10-14-10-18 0-32z" fill="#ffd166" stroke="#14161f" stroke-width="4"/>'),
futon:S(R(16,52,88,38,"#8b7cf0",14)+R(22,36,42,26,"#fffdf4",12)),
curtain:S('<path d="M18 18h84M26 18v84c14-10 14-74 0-84zm68 0v84c-14-10-14-74 0-84z" fill="#e8b4c8" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
rug:S('<ellipse cx="60" cy="66" rx="46" ry="28" fill="#ff6b4a" stroke="#14161f" stroke-width="5"/><ellipse cx="60" cy="66" rx="28" ry="16" fill="#ffd166" stroke="#14161f" stroke-width="4"/>'),
sofa:S(R(18,52,84,40,"#57c7e3",14)+R(28,30,64,36,"#57c7e3",14)+'<path d="M60 34v54" stroke="#14161f" stroke-width="4"/>'),
table:S(R(14,42,92,14,"#e8c07a",6)+'<path d="M28 56v44M92 56v44" stroke="#14161f" stroke-width="7" stroke-linecap="round"/>'),
shelf:S(R(26,16,68,92,"#e8c07a",6)+'<path d="M26 48h68M26 80h68" stroke="#14161f" stroke-width="5"/>'),
bed:S(R(14,62,92,30,"#8b7cf0",10)+R(18,42,38,26,"#fffdf4",10)+'<path d="M14 92v12M106 92v12" stroke="#14161f" stroke-width="6"/>'),
room:S(R(22,22,76,76,"#fffdf4",6)+'<path d="M22 58l38-24 38 24M48 98V72h24v26" fill="none" stroke="#14161f" stroke-width="6" stroke-linejoin="round"/>'),
laundry:S('<path d="M28 92l14-34 18 12 14-28 18 50z" fill="#57c7e3" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M20 92h80" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
entrance:S(R(36,14,48,94,"#e8c07a",6)+C(74,62,5,"#14161f")),
hair:S('<path d="M26 78c-8-44 18-62 34-62s42 18 34 62c-8-22-16-30-34-30S34 56 26 78z" fill="#14161f"/>'),
hand:S('<path d="M38 104V52a7 7 0 0 1 14 0V36a7 7 0 0 1 14 0v-4a7 7 0 0 1 14 0v20a7 7 0 0 1 12 8l-8 26a26 26 0 0 1-24 18z" fill="#ffd9b3" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
ice:S(C(60,44,28,"#e8b4c8")+'<path d="M40 64h40l-20 44z" fill="#e8c07a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
cake:S(R(24,58,72,40,"#fffdf4",8)+'<path d="M24 72c10 10 18-6 28 2s18-6 28 2 12-2 16-6M60 58V40" fill="none" stroke="#ff6b4a" stroke-width="6"/><circle cx="60" cy="32" r="7" fill="#ffd166" stroke="#14161f" stroke-width="4"/>'),
choco:S(R(28,24,64,76,"#8b5a2b",8)+'<path d="M60 24v76M28 50h64M28 76h64" stroke="#14161f" stroke-width="4"/>'),
onigiri:S('<path d="M60 20l40 68H20z" fill="#fffdf4" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'+R(46,62,28,26,"#14161f",4)),
bento:S(R(18,38,84,56,"#14161f",10)+R(26,46,30,18,"#ffd166",5)+R(62,46,30,18,"#7fc95e",5)+R(26,70,66,16,"#fffdf4",5)),
ramen:S('<path d="M28 36h64l-8 62H36z" fill="#ff6b4a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M34 58h52" stroke="#fffdf4" stroke-width="7"/>'),
bread:S('<path d="M30 46a18 16 0 1 1 12-28h36a18 16 0 1 1 12 28v50H30z" fill="#e8c07a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
bottle:S('<path d="M50 16h20v18l10 14v54a8 8 0 0 1-8 8H48a8 8 0 0 1-8-8V48l10-14z" fill="#57c7e3" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
egg:S(R(20,44,80,48,"#e8c07a",10)+C(42,62,11,"#fffdf4")+C(66,62,11,"#fffdf4")+C(54,80,11,"#fffdf4")),
tofu:S(R(30,38,60,52,"#fffdf4",8)+'<path d="M30 56h60" stroke="#c8f169" stroke-width="6"/>'),
jar:S(R(36,32,48,70,"#ffd166",10)+R(42,18,36,16,"#ff6b4a",5)),
fruit:S(C(60,68,34,"#ff6b4a")+'<path d="M60 36c0-12 10-18 22-16-2 12-10 18-22 16z" fill="#7fc95e" stroke="#14161f" stroke-width="4"/>'),
snack:S('<path d="M34 22h52l6 80H28z" fill="#ffd166" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M34 42h54" stroke="#ff6b4a" stroke-width="8"/>'),
card:S(R(30,18,60,86,"#8b7cf0",8)+'<path d="M60 38l6 14 15 2-11 10 3 15-13-8-13 8 3-15-11-10 15-2z" fill="#ffd166" stroke="#14161f" stroke-width="4" stroke-linejoin="round"/>'),
coin:S(C(60,60,40,"#ffd166")+C(60,60,28,"#ffe08a")),
ring:S(C(60,72,28,"none")+'<path d="M46 34l14-16 14 16-14 12z" fill="#57c7e3" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
lipstick:S(R(46,58,28,46,"#14161f",5)+'<path d="M50 58V34c8-10 20-8 20 4v20z" fill="#ff6b4a" stroke="#14161f" stroke-width="5"/>'),
key:S(C(42,60,24,"#ffd166")+'<path d="M62 60h42M92 60v16M104 60v12" stroke="#14161f" stroke-width="7" stroke-linecap="round"/>'),
box:S('<path d="M22 44l38-20 38 20v48l-38 16-38-16z" fill="#e8c07a" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M22 44l38 18 38-18M60 62v46" fill="none" stroke="#14161f" stroke-width="4"/>'),
letter:S(R(16,34,88,56,"#fffdf4",8)+'<path d="M18 38l42 32 42-32" fill="none" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
photo:S(R(20,26,80,68,"#fffdf4",6)+C(42,48,9,"#ffd166")+'<path d="M24 90l28-28 18 16 12-10 14 22" fill="#7fc95e" stroke="#14161f" stroke-width="4" stroke-linejoin="round"/>'),
board2:S('<path d="M16 78c28-12 60-12 88 0-6 12-82 12-88 0z" fill="#ff6b4a" stroke="#14161f" stroke-width="5"/>'+C(38,96,8,"#14161f")+C(82,96,8,"#14161f")),
camera:S(R(16,36,88,60,"#14161f",12)+C(60,66,22,"#57c7e3")+C(60,66,10,"#fffdf4")+'<path d="M42 36l8-12h20l8 12" fill="#14161f"/>'),
tripod:S('<path d="M60 30v30M60 60L30 104M60 60l30 44M60 60v44" stroke="#14161f" stroke-width="7" stroke-linecap="round"/>'+R(42,14,36,20,"#ff6b4a",6)),
mic:S(R(46,14,28,54,"#c9ccd6",14)+'<path d="M34 54a26 26 0 0 0 52 0M60 82v24M40 108h40" fill="none" stroke="#14161f" stroke-width="6" stroke-linecap="round"/>'),
speaker:S(R(34,22,52,80,"#14161f",10)+C(60,74,18,"#57c7e3")+C(60,40,8,"#ffd166")),
gamepad:S('<path d="M34 44h52a24 24 0 0 1 22 34c-4 10-18 10-26-2H38c-8 12-22 12-26 2a24 24 0 0 1 22-34z" fill="#8b7cf0" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/><path d="M40 60v18M31 69h18" stroke="#fffdf4" stroke-width="6" stroke-linecap="round"/>'+C(82,62,5,"#ffd166")+C(94,74,5,"#ff6b4a")),
console:S(R(24,36,72,52,"#14161f",12)+C(60,62,16,"#57c7e3")),
pen:S('<path d="M78 16l26 26-58 58-28 8 8-28z" fill="#ffd166" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>'),
sticky:S(R(28,28,64,64,"#ffd166",4)+'<path d="M92 72v20H72c8-4 16-10 20-20z" fill="#fff3b0" stroke="#14161f" stroke-width="4"/>'),
calendar:S(R(22,28,76,72,"#fffdf4",8)+'<path d="M22 50h76M40 18v18M80 18v18" stroke="#ff6b4a" stroke-width="7" stroke-linecap="round"/>'),
laptop:S(R(28,26,64,48,"#57c7e3",6)+'<path d="M16 88h88l-8 14H24z" fill="#c9ccd6" stroke="#14161f" stroke-width="5" stroke-linejoin="round"/>')
});

const CATALOG={"shoe": {"name": "靴", "icon": "shoe", "wear": "底", "mount": "歩いている"}, "sneaker": {"name": "スニーカー", "icon": "shoe", "wear": "クッション", "mount": "軽やか"}, "sandal": {"name": "サンダル", "icon": "shoe", "wear": "鼻緒", "mount": "夏を知っている"}, "mug": {"name": "マグカップ", "icon": "mug", "wear": "取っ手", "mount": "早起き"}, "plant": {"name": "観葉植物", "icon": "plant", "wear": "葉っぱ", "mount": "光合成している"}, "shirt": {"name": "Tシャツ", "icon": "shirt", "wear": "首元", "mount": "自由"}, "can": {"name": "空き缶", "icon": "can", "wear": "中身", "mount": "空っぽを認めている"}, "phone": {"name": "スマホ", "icon": "phone", "wear": "バッテリー", "mount": "記憶力がいい"}, "cable": {"name": "充電ケーブル", "icon": "cable", "wear": "根元", "mount": "つながっている"}, "earbuds": {"name": "イヤホン", "icon": "earbuds", "wear": "バッテリー", "mount": "静か"}, "umbrella": {"name": "傘", "icon": "umbrella", "wear": "骨", "mount": "雨に備えている"}, "toothbrush": {"name": "歯ブラシ", "icon": "tooth", "wear": "毛先", "mount": "朝に強い"}, "sponge": {"name": "スポンジ", "icon": "sponge", "wear": "泡立ち", "mount": "吸収が早い"}, "towel": {"name": "タオル", "icon": "towel", "wear": "繊維", "mount": "包容力がある"}, "pillow": {"name": "枕", "icon": "pillow", "wear": "高さ", "mount": "眠りを分かっている"}, "chair": {"name": "椅子", "icon": "chair", "wear": "座面", "mount": "座りが安定している"}, "bike": {"name": "自転車", "icon": "bike", "wear": "タイヤ", "mount": "遠くへ行ける"}, "fridge": {"name": "冷蔵庫", "icon": "fridge", "wear": "パッキン", "mount": "冷静"}, "washer": {"name": "洗濯機", "icon": "washer", "wear": "槽", "mount": "回転が速い"}, "aircon": {"name": "エアコン", "icon": "aircon", "wear": "フィルター", "mount": "空気を読んでいる"}, "clock": {"name": "時計", "icon": "clock", "wear": "電池", "mount": "時間に正確"}, "glasses": {"name": "眼鏡", "icon": "glasses", "wear": "レンズ", "mount": "世の中が見えている"}, "wallet": {"name": "財布", "icon": "wallet", "wear": "小銭入れ", "mount": "貯金がありそう"}, "bag": {"name": "鞄", "icon": "bag", "wear": "持ち手", "mount": "荷物を抱えている"}, "book": {"name": "本", "icon": "book", "wear": "背表紙", "mount": "物知り"}, "battery": {"name": "電池", "icon": "battery", "wear": "残量", "mount": "エネルギーを蓄えている"}, "bulb": {"name": "電球", "icon": "bulb", "wear": "明るさ", "mount": "輝いている"}, "pot": {"name": "鍋", "icon": "pot", "wear": "底", "mount": "温かい"}, "pan": {"name": "フライパン", "icon": "pan", "wear": "コーティング", "mount": "火加減を知っている"}, "knife": {"name": "包丁", "icon": "knife", "wear": "刃", "mount": "切れ味がいい"}, "board": {"name": "まな板", "icon": "board", "wear": "表面", "mount": "傷を受け止めている"}, "vacuum": {"name": "掃除機", "icon": "vacuum", "wear": "吸引力", "mount": "ゴミを見逃さない"}, "dryer": {"name": "ドライヤー", "icon": "dryer", "wear": "風量", "mount": "髪を乾かせる"}, "coat": {"name": "コート", "icon": "coat", "wear": "袖口", "mount": "冬に備えている"}, "hat": {"name": "帽子", "icon": "hat", "wear": "つば", "mount": "日差しに強い"}, "glove": {"name": "手袋", "icon": "glove", "wear": "指先", "mount": "温かい"}, "socks": {"name": "靴下", "icon": "socks", "wear": "かかと", "mount": "足元が固まっている"}, "plush": {"name": "ぬいぐるみ", "icon": "plush", "wear": "綿", "mount": "癒やし力がある"}, "guitar": {"name": "ギター", "icon": "guitar", "wear": "弦", "mount": "音が出る"}, "keyboard": {"name": "キーボード", "icon": "keyboard", "wear": "キー", "mount": "打鍵が速い"}, "mouse": {"name": "マウス", "icon": "mouse", "wear": "クリック", "mount": "反応が速い"}, "monitor": {"name": "モニター", "icon": "monitor", "wear": "画面", "mount": "視野が広い"}, "printer": {"name": "プリンター", "icon": "printer", "wear": "インク", "mount": "形にできる"}, "fan": {"name": "扇風機", "icon": "fan", "wear": "羽根", "mount": "風を起こせる"}, "heater": {"name": "ストーブ", "icon": "heater", "wear": "火力", "mount": "部屋を温められる"}, "futon": {"name": "布団", "icon": "futon", "wear": "綿", "mount": "包み込める"}, "sheet": {"name": "シーツ", "icon": "towel", "wear": "ゴム", "mount": "寝相を受け止めている"}, "curtain": {"name": "カーテン", "icon": "curtain", "wear": "裾", "mount": "光を調整できる"}, "rug": {"name": "ラグ", "icon": "rug", "wear": "毛足", "mount": "床に馴染んでいる"}, "sofa": {"name": "ソファ", "icon": "sofa", "wear": "クッション", "mount": "人をダメにできる"}, "table": {"name": "テーブル", "icon": "table", "wear": "天板", "mount": "支えている"}, "shelf": {"name": "棚", "icon": "shelf", "wear": "段", "mount": "整理できている"}, "desk": {"name": "デスク", "icon": "table", "wear": "天板", "mount": "仕事を支えている"}, "bed": {"name": "ベッド", "icon": "bed", "wear": "マットレス", "mount": "眠りを支えている"}, "room": {"name": "部屋", "icon": "room", "wear": "空気", "mount": "生活感がある"}, "laundry": {"name": "洗濯物の山", "icon": "laundry", "wear": "山頂", "mount": "積み上がっている"}, "entrance": {"name": "玄関", "icon": "entrance", "wear": "靴の並び", "mount": "出入りを分かっている"}, "face": {"name": "自分の顔", "icon": "face", "wear": "表情", "mount": "生活感がある"}, "hair": {"name": "髪", "icon": "hair", "wear": "寝癖", "mount": "自由に跳ねている"}, "hand": {"name": "手", "icon": "hand", "wear": "爪", "mount": "器用"}, "pudding": {"name": "コンビニスイーツ", "icon": "pudding", "wear": "賞味期限", "mount": "甘い"}, "natto": {"name": "納豆パック", "icon": "natto", "wear": "賞味期限", "mount": "粘り強い"}, "cup": {"name": "飲みかけのコップ", "icon": "cup", "wear": "中身", "mount": "言い訳が濃い"}, "ice": {"name": "アイス", "icon": "ice", "wear": "溶け具合", "mount": "冷たい"}, "cake": {"name": "ケーキ", "icon": "cake", "wear": "クリーム", "mount": "祝われている"}, "choco": {"name": "チョコレート", "icon": "choco", "wear": "残り", "mount": "甘い誘惑"}, "onigiri": {"name": "おにぎり", "icon": "onigiri", "wear": "海苔", "mount": "握られている"}, "bento": {"name": "弁当", "icon": "bento", "wear": "おかず", "mount": "栄養がある"}, "ramen": {"name": "カップ麺", "icon": "ramen", "wear": "麺", "mount": "3分待てる"}, "bread": {"name": "食パン", "icon": "bread", "wear": "耳", "mount": "朝に強い"}, "milk": {"name": "牛乳パック", "icon": "bottle", "wear": "残量", "mount": "栄養がある"}, "juice": {"name": "ジュース", "icon": "bottle", "wear": "残量", "mount": "爽やか"}, "beer": {"name": "缶ビール", "icon": "can", "wear": "泡", "mount": "大人"}, "yogurt": {"name": "ヨーグルト", "icon": "pudding", "wear": "賞味期限", "mount": "腸に優しい"}, "egg": {"name": "卵パック", "icon": "egg", "wear": "殻", "mount": "割れていない"}, "tofu": {"name": "豆腐", "icon": "tofu", "wear": "賞味期限", "mount": "柔らかい"}, "kimchi": {"name": "キムチ", "icon": "jar", "wear": "発酵", "mount": "主張が強い"}, "jam": {"name": "ジャム瓶", "icon": "jar", "wear": "残量", "mount": "甘い"}, "honey": {"name": "はちみつ", "icon": "jar", "wear": "残量", "mount": "甘い"}, "sauce": {"name": "調味料", "icon": "bottle", "wear": "残量", "mount": "味を決められる"}, "leftover": {"name": "食べかけのおかず", "icon": "bento", "wear": "残り", "mount": "主権がある"}, "fruit": {"name": "果物", "icon": "fruit", "wear": "熟れ具合", "mount": "自然"}, "snack": {"name": "お菓子の袋", "icon": "snack", "wear": "残り", "mount": "誘惑に強い"}, "gum": {"name": "ガム", "icon": "snack", "wear": "残り", "mount": "噛み続けられる"}, "prize": {"name": "謎の景品", "icon": "prize", "wear": "輝き", "mount": "出所が謎"}, "trophy": {"name": "トロフィー", "icon": "prize", "wear": "輝き", "mount": "勝っている"}, "medal": {"name": "メダル", "icon": "prize", "wear": "リボン", "mount": "表彰されている"}, "figure": {"name": "フィギュア", "icon": "plush", "wear": "塗装", "mount": "造形がいい"}, "card": {"name": "トレカ", "icon": "card", "wear": "角", "mount": "レアそう"}, "coin": {"name": "古銭", "icon": "coin", "wear": "刻印", "mount": "歴史がある"}, "watch": {"name": "腕時計", "icon": "clock", "wear": "ベルト", "mount": "時間に正確"}, "ring": {"name": "指輪", "icon": "ring", "wear": "輝き", "mount": "約束している"}, "necklace": {"name": "ネックレス", "icon": "ring", "wear": "チェーン", "mount": "輝いている"}, "sunglasses": {"name": "サングラス", "icon": "glasses", "wear": "レンズ", "mount": "クール"}, "perfume": {"name": "香水", "icon": "bottle", "wear": "残量", "mount": "いい香り"}, "lipstick": {"name": "口紅", "icon": "lipstick", "wear": "先端", "mount": "色が決まっている"}, "key": {"name": "鍵", "icon": "key", "wear": "歯", "mount": "開けられる"}, "box": {"name": "段ボール箱", "icon": "box", "wear": "角", "mount": "中身を守っている"}, "letter": {"name": "手紙", "icon": "letter", "wear": "封", "mount": "気持ちがこもっている"}, "photo": {"name": "写真", "icon": "photo", "wear": "色あせ", "mount": "思い出がある"}, "ticket": {"name": "チケット", "icon": "card", "wear": "半券", "mount": "入場できる"}, "passport": {"name": "パスポート", "icon": "book", "wear": "スタンプ", "mount": "旅している"}, "umbrella2": {"name": "ビニール傘", "icon": "umbrella", "wear": "骨", "mount": "雨宿りできる"}, "helmet": {"name": "ヘルメット", "icon": "hat", "wear": "内装", "mount": "頭を守っている"}, "skateboard": {"name": "スケボー", "icon": "board2", "wear": "デッキ", "mount": "滑れる"}, "camera": {"name": "カメラ", "icon": "camera", "wear": "レンズ", "mount": "瞬間を切り取れる"}, "lens": {"name": "レンズ", "icon": "camera", "wear": "ガラス", "mount": "よく見える"}, "tripod": {"name": "三脚", "icon": "tripod", "wear": "脚", "mount": "安定している"}, "mic": {"name": "マイク", "icon": "mic", "wear": "風防", "mount": "声が届く"}, "speaker": {"name": "スピーカー", "icon": "speaker", "wear": "振動板", "mount": "音が大きい"}, "tv": {"name": "テレビ", "icon": "monitor", "wear": "画面", "mount": "情報が多い"}, "gamepad": {"name": "ゲームコントローラー", "icon": "gamepad", "wear": "スティック", "mount": "反応が速い"}, "console": {"name": "ゲーム機", "icon": "console", "wear": "ファン", "mount": "遊べる"}, "toy": {"name": "おもちゃ", "icon": "plush", "wear": "電池", "mount": "遊べる"}, "notebook": {"name": "ノート", "icon": "book", "wear": "ページ", "mount": "書かれている"}, "pen": {"name": "ペン", "icon": "pen", "wear": "インク", "mount": "書ける"}, "sticky": {"name": "付箋", "icon": "sticky", "wear": "粘着", "mount": "忘れていない"}, "calendar": {"name": "カレンダー", "icon": "calendar", "wear": "日付", "mount": "予定を分かっている"}, "todo": {"name": "ToDoリスト", "icon": "letter", "wear": "チェック", "mount": "進んでいる"}, "laptop": {"name": "ノートPC", "icon": "laptop", "wear": "バッテリー", "mount": "仕事ができる"}, "tablet": {"name": "タブレット", "icon": "phone", "wear": "画面", "mount": "薄い"}, "charger": {"name": "充電器", "icon": "cable", "wear": "端子", "mount": "エネルギーを渡せる"}, "bottle": {"name": "水筒", "icon": "bottle", "wear": "中身", "mount": "水分補給できる"}, "thermos": {"name": "タンブラー", "icon": "cup", "wear": "保温", "mount": "温かい"}, "snackdesk": {"name": "机のお菓子", "icon": "snack", "wear": "残り", "mount": "誘惑が近い"}, "plantdesk": {"name": "机の植物", "icon": "plant", "wear": "葉っぱ", "mount": "癒やしている"}};
const MODE_OBJECTS={"yomei": ["shoe", "sneaker", "sandal", "mug", "plant", "shirt", "can", "phone", "cable", "earbuds", "umbrella", "toothbrush", "sponge", "towel", "pillow", "chair", "bike", "fridge", "washer", "aircon", "clock", "glasses", "wallet", "bag", "book", "battery", "bulb", "pot", "pan", "knife", "board", "vacuum", "dryer", "coat", "hat", "glove", "socks", "plush", "guitar", "keyboard", "mouse", "monitor", "printer", "fan", "heater", "futon", "sheet", "curtain", "rug", "sofa", "table", "shelf", "desk", "bed", "room", "laundry", "entrance", "camera", "laptop", "console", "gamepad", "speaker", "mic", "tripod", "skateboard", "helmet"], "mount": ["shoe", "sneaker", "sandal", "mug", "plant", "shirt", "can", "phone", "cable", "earbuds", "umbrella", "toothbrush", "sponge", "towel", "pillow", "chair", "bike", "fridge", "washer", "aircon", "clock", "glasses", "wallet", "bag", "book", "battery", "bulb", "pot", "pan", "knife", "board", "vacuum", "dryer", "coat", "hat", "glove", "socks", "plush", "guitar", "keyboard", "mouse", "monitor", "printer", "fan", "heater", "futon", "sheet", "curtain"], "owner": ["pudding", "natto", "cup", "ice", "cake", "choco", "onigiri", "bento", "ramen", "bread", "milk", "juice", "beer", "yogurt", "egg", "tofu", "kimchi", "jam", "honey", "sauce", "leftover", "fruit", "snack", "gum", "mug", "bottle", "thermos", "snackdesk", "fridge", "wallet", "bag", "phone", "earbuds", "key", "box", "letter"], "fake": ["shirt", "prize", "trophy", "medal", "figure", "card", "coin", "watch", "ring", "necklace", "sunglasses", "perfume", "lipstick", "key", "box", "letter", "photo", "ticket", "passport", "umbrella2", "helmet", "skateboard", "camera", "lens", "tripod", "mic", "speaker", "tv", "gamepad", "console", "toy", "mug", "shoe", "bag", "glasses", "guitar", "plush", "book"], "excuse": ["cup", "mug", "notebook", "pen", "sticky", "calendar", "todo", "laptop", "tablet", "phone", "keyboard", "mouse", "monitor", "charger", "bottle", "thermos", "snackdesk", "plantdesk", "desk", "chair", "clock", "earbuds", "book", "bag"], "life": ["face", "hair", "hand", "room", "desk", "bed", "laundry", "entrance", "fridge", "wallet", "sofa", "futon"]};

const MODES={
kakiugoku:{kicker:"カキウゴク",hud:"MAIN MODE / カキウゴク"},
yomei:{kicker:"余命チェッカー",hud:"MODE 01 / 余命"},
mount:{kicker:"マウントAR",hud:"MODE 02 / マウント"},
owner:{kicker:"所有権レジストリ",hud:"MODE 03 / 所有権"},
fake:{kicker:"偽物認定シールAR",hud:"MODE 04 / 偽物認定"},
excuse:{kicker:"言い訳コップAR",hud:"MODE 05 / 言い訳"},
life:{kicker:"生活感フィルター",hud:"MODE 06 / 生活感"}};
MODE_OBJECTS.kakiugoku=["shoe"];
Object.keys(MODES).forEach(k=>{MODES[k].objects=MODE_OBJECTS[k].map(id=>[id,CATALOG[id].name]);});
const SPECIFIC={
"yomei:shoe":["そろそろ買い替え時","底が先に引退届を出しています","まだ走れる顔をしています"],
"yomei:plant":["水と光で延命可能","葉っぱが会議中です","植え替えで寿命が伸びます"],
"mount:mug":["お前より早起き","お前より朝に強い","お前より中身が温かい"],
"owner:pudding":["家族の箸を弾く結界","開封は所有者のみ","冷蔵庫内の自治領"],
"owner:natto":["朝の主権はここにある","賞味期限より所有権が先","勝手に混ぜるな"],
"fake:shirt":["【非公認】100%ただの布","【鑑定済】理由なき愛着","【公式】部屋着として認定"],
"fake:prize":["【非公認】出所不明の輝き","【鑑定済】思い出だけ本物","【公式】棚の主として認定"],
"life:face":["限界社会人フレーム","風呂キャンセル界隈度を計測中","生活感、隠しきれていません"]};
function getLines(m,objId){
 const key=m+":"+objId; if(SPECIFIC[key])return SPECIFIC[key];
 const c=CATALOG[objId];
 if(m==="yomei")return [c.wear+"が限界を訴えています","そろそろ買い替え時、覚悟しろ","手入れ次第で延命可能（たぶん）","まだ現役の顔をしています",c.wear+"に引退の気配","延命は愛着次第、放置は死刑宣告"];
 if(m==="mount")return ["お前より"+c.mount,"お前より格上、反論は認めない","お前より存在感がある","お前より静かに主張している","所有者はお前、格上はこっち"];
 if(m==="owner")return ["家族の箸を弾く結界","開封は所有者のみ、例外なし","勝手に触るな、証拠は残る","ここは自治領、侵入は宣戦布告"];
 if(m==="fake")return ["【非公認】"+c.name+"としての格は不明","【鑑定済】理由なき愛着","【公式】相棒として認定","【鑑定済】思い出だけ本物","【非公認】値段を聞くな"];
 if(m==="excuse")return ["言い訳が育っています",c.name+"が代弁中、本人は不在","言い訳、抽選で更新中","先送りの証拠品","やる気は来週入荷予定"];
 return ["生活感、隠しきれていません","限界の気配を計測中","暮らしの証拠です","映えは諦めました"];
}
const WORDS=["ほぼなし","少なめ","ふつう","多め","限界"];
const AGEWORDS=["新品同様","まだ若い","そこそこ","くたびれ","満身創痍"];
const LOVEWORDS=["ない","うっすら","ある","かなりある","家族同然"];
let camFacingOverride=null;
let mode="kakiugoku",obj="shoe",stream=null,lastResult="",lastJudge=null,shotBlob=null,shotUrl="";
let uiJudged=false,camStarting=false;
function updateMainAction(){
 const b=$("#scanBtn");if(!b)return;
 const hasPhoto=stage.classList.contains("has-photo");
 b.disabled=camStarting;
 if(mode==="kakiugoku"){
  const has=window.Kakiugoku&&Kakiugoku.hasDrawing();
  const born=window.Kakiugoku&&Kakiugoku.born();
  b.classList.toggle("is-waiting",!has);
  b.classList.toggle("is-ready",!!has);
  b.textContent=!has?"線を描いたら誕生！":born?"✨ もう一度誕生！":"✨ キャラ誕生！";
 }else{
  b.classList.remove("is-waiting","is-ready");
  b.textContent=camStarting?"カメラ起動中…":stream?(uiJudged?"もう一度かざす":"かざして判定"):hasPhoto?"もう一度判定する":"カメラを起動して判定";
 }
 const cb=$("#captureBtn");if(cb)cb.disabled=!lastJudge;
}
window.updateMainAction=updateMainAction;
window.__kakiStream=()=>stream;
window.__kakiFacing="environment";
window.__kakiOnBorn=(motif,name,why,f)=>{
 $("#result").hidden=false;
 const verbs={car:"走り出しました",plane:"飛び立ちました",fish:"泳ぎ出しました",bird:"羽ばたき始めました",house:"明かりが灯りました",flower:"花が開きました",rocket:"発射しました"};
 $("#arKicker").textContent="カキウゴク";$("#arMain").textContent=name+"が生まれた！";$("#arSub").textContent=verbs[motif]||"";
 $("#rank").textContent="判定："+name+"誕生";
 $("#resultTitle").textContent="描いた線が"+name+"になって"+(verbs[motif]||"動き出しました");
 $("#resultBody").textContent="判定理由："+((why&&why.join("、"))||"線の雰囲気")+"。線"+f.nStrokes+"本・縦横比"+f.aspect.toFixed(2)+"・閉じ具合"+Math.round(f.closedRatio*100)+"%のマトリクスで決まりました。気に入らなければ「別のキャラに変える」、描き足して再判定もできます。";
 $("#mRemain").style.width=Math.min(98,40+f.nStrokes*12)+"%";$("#mRemainV").textContent="線"+f.nStrokes+"本";
 $("#mMount").style.width=Math.min(98,Math.round(f.aspect*38))+"%";$("#mMountV").textContent="縦横比"+f.aspect.toFixed(2);
 $("#mLove").style.width=Math.round(f.closedRatio*100)+"%";$("#mLoveV").textContent="閉じ"+Math.round(f.closedRatio*100)+"%";
 $("#matrix").innerHTML=["命："+name,"線："+f.nStrokes+"本","縦横比："+f.aspect.toFixed(2),"判定理由："+((why&&why.join("、"))||"線の雰囲気")].map(t=>"<span>"+t+"</span>").join("");
 lastResult="指で描いた線が"+name+"になって動き出した！ カザシテルの新メインモード「カキウゴク」で誕生させました。お前の線は何になる？ #カザシテル #カキウゴク";
 lastJudge={mode:"kakiugoku",objName:name,main:name+"が生まれた！",sub:verbs[motif]||"",rank:"判定："+name+"誕生",title:$("#resultTitle").textContent,kicker:"カキウゴク",detect:""};
 $("#shareX").href="https://twitter.com/intent/tweet?text="+encodeURIComponent(lastResult)+"&url="+encodeURIComponent("https://yomei-checker.pages.dev/");
 $("#toast").textContent=name+"誕生。この瞬間、晒して煽れます。";
 uiJudged=true;updateMainAction();
};
window.__kakiOnClear=()=>{if(mode==="kakiugoku"){if(lastJudge&&lastJudge.mode==="kakiugoku"){lastJudge=null;lastResult="";}updateMainAction();}};
/* 家族セグメント: 複数ユーザーを1セグメントとして同じ判定・同じ所有権を共有 */
let seg=null,segMember="";
try{const _s=JSON.parse(localStorage.getItem("kazashiteru-seg")||"null");if(_s&&_s.code){seg=_s.seg||null;segMember=_s.member||"";}}catch(e){}
function segHash(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return Math.abs(h);}
function segToday(){return new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Tokyo"})).toISOString().slice(0,10);}
function segSliders(){const h=segHash(seg.code+":"+obj);return{use:h%5,age:Math.floor(h/5)%5,love:Math.floor(h/25)%5};}
function segOwnerOf(o){return seg&&seg.owners&&seg.owners[o]?seg.owners[o].owner:null;}
const stage=$("#stage"),label=$("#arLabel");
function clock(){const d=new Date();$("#hudClock").textContent=String(d.getHours()).padStart(2,"0")+":"+String(d.getMinutes()).padStart(2,"0")+" JST";}
setInterval(clock,20000);clock();
function setObjects(){
 const row=$("#objRow");row.innerHTML="";
 const q=($("#objSearch")?$("#objSearch").value.trim():"");
 const list=MODES[mode].objects.filter(([id,name])=>!q||name.includes(q));
 if($("#objCount"))$("#objCount").textContent="全"+MODES[mode].objects.length+"種"+(q?"／"+list.length+"件表示":"");
 if(!list.length){row.innerHTML="<span class=\"hint\">そのモノはまだ登録されていません。別の名前で探してみてください。</span>";}
 list.forEach(([id,name])=>{
  const b=document.createElement("button");b.className="chip"+(id===obj?" active":"");b.textContent=name;b.type="button";
  b.onclick=()=>{obj=id;manualHoldUntil=Date.now()+8000;setDetectHud("手動選択：<b>"+name+"</b>（約8秒後に自動検出へ戻ります）");setObjects();preview();judge({share:false});};
  row.appendChild(b);
 });
 $("#demoObj").innerHTML=ICONS[CATALOG[obj].icon]||ICONS.mug;
 $("#ownerRow").hidden=mode!=="owner";
}
function preview(){
 const m=MODES[mode];
 if(mode==="kakiugoku"){
  $("#result").hidden=false;
 $("#arKicker").textContent=m.kicker;$("#hudMode").textContent=m.hud;
  $("#arMain").textContent="描いた線から、キャラ誕生";$("#arSub").textContent="指で描いて「✨ キャラ誕生！」";
  $("#stamp").classList.remove("on");updateMainAction();return;
 }
 $("#arKicker").textContent=m.kicker;
 $("#hudMode").textContent=m.hud;
 const line=getLines(mode,obj)[0];
 if(mode==="yomei"){ $("#arMain").textContent="推定あと14日"; $("#arSub").textContent=line; }
 else if(mode==="owner"){ const n=segOwnerOf(obj)||localStorage.getItem("hantei-owner")||"未登録"; $("#arMain").textContent="所有権："+n; $("#arSub").textContent=line; }
 else if(mode==="excuse"){ $("#arMain").textContent=excuseByHour(jstHour()); $("#arSub").textContent=line; }
 else { $("#arMain").textContent=line; $("#arSub").textContent="判定ボタンで確定します"; }
 $("#stamp").classList.remove("on");
 const cb=$("#captureBtn");if(cb)cb.disabled=!lastJudge;
}
function jstHour(){return new Date(new Date().toLocaleString("en-US",{timeZone:"Asia/Tokyo"})).getHours()}
function excuseByHour(h){
 if(h<5)return"明日やる（深夜版）"; if(h<9)return"まだ起動中"; if(h<12)return"午前中は様子見";
 if(h<15)return"昼のあとで本気出す"; if(h<18)return"糖分切れ"; if(h<21)return"今日はここまでが限界";
 if(h<23)return"風呂に入ったら考える"; return"明日やる";
}
document.querySelectorAll(".mode").forEach(b=>b.onclick=()=>{
 document.querySelectorAll(".mode").forEach(x=>{x.classList.remove("active");x.setAttribute("aria-selected","false")});
 b.classList.add("active");b.setAttribute("aria-selected","true");
 const prevMode=mode;camFacingOverride=null;
 mode=b.dataset.mode; if(window.__syncSpaceCta)window.__syncSpaceCta();
 const isKaki=mode==="kakiugoku";
 if(!stream)$("#camBtn").textContent=isKaki?"📷 カメラで空間に描く":"📷 カメラ起動";
 stage.classList.toggle("kaki",isKaki);
 $("#kakiPanel").hidden=!isKaki;{const ph=$("#palmHint");if(ph)ph.hidden=!isKaki;}
 $("#tuneControls").hidden=isKaki;
 if(window.Kakiugoku){isKaki?Kakiugoku.activate():Kakiugoku.deactivate();}
 if(isKaki){
  $("#hint").textContent="";
  preview();updateMainAction();return;
 }
 obj=(liveDetect.objId&&CATALOG[liveDetect.objId]&&MODE_OBJECTS[mode].includes(liveDetect.objId))?liveDetect.objId:MODES[mode].objects[0][0];
 setObjects();preview();
 const prevFacing=prevMode==="life"?"user":"environment";
 const nextFacing=mode==="life"?"user":"environment";
 window.__kakiFacing=nextFacing;
 if(stream&&prevFacing!==nextFacing){startCam();}
 else if(stream){startDetectLoop();analyzeCurrent(true);}
 else if(stage.classList.contains("has-photo")){analyzeCurrent(true);}
 else judge({quiet:true,share:false});
 updateMainAction();
});
function outputs(){
 $("#oUse").textContent=WORDS[$("#rUse").value];
 $("#oAge").textContent=AGEWORDS[$("#rAge").value];
 $("#oLove").textContent=LOVEWORDS[$("#rLove").value];
}
let sliderTimer=null;
["rUse","rAge","rLove"].forEach(id=>$("#"+id).addEventListener("input",()=>{outputs();if(lastJudge&&!seg){clearTimeout(sliderTimer);sliderTimer=setTimeout(()=>judge({quiet:true,share:false}),350);}}));outputs();
stage.addEventListener("pointerdown",e=>{
 if(mode==="kakiugoku")return;
 if(e.target.closest&&e.target.closest("button"))return;
 const r=stage.getBoundingClientRect();
 const x=Math.min(88,Math.max(12,(e.clientX-r.left)/r.width*100));
 const y=Math.min(78,Math.max(24,(e.clientY-r.top)/r.height*100));
 label.style.left=x+"%";label.style.top=y+"%";
});
$("#registerBtn").onclick=async()=>{
 const n=$("#ownerName").value.trim()||segMember||"わたし";
 localStorage.setItem("hantei-owner",n);
 if(seg){
  const objName=MODES[mode].objects.find(o=>o[0]===obj)[1];
  try{
   const r=await fetch("/api/segment",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify({action:"claim",code:seg.code,obj:obj,objName:objName,owner:n})});
   const d=await r.json();
   if(d&&d.code){seg=d;segSave();}
   $("#toast").textContent=d.conflict?("所有権は既に「"+d.owner.owner+"」のもの。家族全員の画面で確定済みです。"):("所有権登録完了："+n+"（家族全員に共有されました）");
  }catch(e){$("#toast").textContent="通信に失敗しました。所有権はまだ共有されていません。";}
 }else{
  $("#toast").textContent="初回オーナー登録完了："+n+"（この端末内のみ。家族セグメントに入ると全員に共有されます）";
 }
 preview();judge();uiJudged=true;updateMainAction();
};
function pick(arr,seed){return arr[Math.abs(seed)%arr.length]}
function judge(opts){
 opts=opts||{};
 if(mode==="kakiugoku")return;
 let use=+$("#rUse").value,age=+$("#rAge").value,love=+$("#rLove").value;
 let seed=use*7+age*13+love*29+obj.length*3+new Date().getDate()+(liveDetect.fingerprint?segHash(liveDetect.fingerprint):0);
 if(seg){const ss=segSliders();use=ss.use;age=ss.age;love=ss.love;
  $("#rUse").value=use;$("#rAge").value=age;$("#rLove").value=love;outputs();
  seed=segHash(seg.code+":"+mode+":"+obj+":"+segToday());}
 const remain=Math.max(3,Math.min(98,92-use*11-age*14+love*6+(seed%9)-4));
 const mount=Math.max(5,Math.min(99,38+age*9+love*7-use*3+(seed%13)));
 const lovePct=love*25;
 const m=MODES[mode],line=pick(getLines(mode,obj),seed);
 let main,sub,title,body,rank;
 const objName=(m.objects.find(o=>o[0]===obj)||[obj,CATALOG[obj]?CATALOG[obj].name:obj])[1];
 if(mode==="yomei"){
  const days=Math.max(1,Math.round(remain*remain/38));
  main="推定あと"+days+"日";sub=line;
  rank=days<10?"判定：買い替え時（言い訳無効）":days<40?"判定：延命期間（猶予あり）":"判定：まだ現役（油断するな）";
  title=objName+"の余命は、あと"+days+"日";
  body="使用頻度「"+WORDS[use]+"」×経年「"+AGEWORDS[age]+"」のマトリクスに、愛着「"+LOVEWORDS[love]+"」の補正を掛けました。"+(love>=3?"愛着が強い分だけ、判定局は延命措置を認めます。手入れをすれば日数は伸びます。":age>=3?"くたびれが進んでおり、愛着補正でも追いつきません。次の相棒探しを始めてよい頃です。":"まだ現役の顔をしています。買い替えは、壊れてからで間に合います。");
 }else if(mode==="mount"){
  main=line;sub="偉そう度 "+mount+" / 100";
  rank=mount>80?"判定：格上（完全敗北）":mount>55?"判定：やや格上（ほぼ敗北）":"判定：互角（辛勝ではない）";
  title=objName+"は、あなたより偉そうです。反論は受け付けません";
  body="経年「"+AGEWORDS[age]+"」と愛着「"+LOVEWORDS[love]+"」が、モノの格を押し上げています。"+(mount>80?"もはや所有物ではなく、先輩です。敬意を持って扱ってください。":"反論の余地はありますが、今日のところは負けを認めるのが大人です。");
 }else if(mode==="owner"){
  const n=segOwnerOf(obj)||localStorage.getItem("hantei-owner")||$("#ownerName").value.trim()||"未登録";
  main="所有権："+n;sub=line;
  rank=n==="未登録"?"判定：未登録（無防備）":"判定：結界展開中（侵入禁止）";
  title=n==="未登録"?"まだ誰のものでもありません":objName+"の所有権は"+n+"にあります";
  body=n==="未登録"?"初回オーナー登録が済んでいません。冷蔵庫の平和は、先に名乗った者のものです。名前を入れて登録してください。":(seg?"家族セグメント「"+seg.name+"」で所有権を確認。":"初回オーナー登録を確認。")+line+"。家族・同居人の箸が近づいたら、この画面を見せてください。"+(seg?"所有者は家族全員の画面に同じ名前で出ます。":"効力は気持ちの問題です。");
 }else if(mode==="fake"){
  main=line;sub="鑑定印を押しました";
  rank=love>=3?"判定：愛着は本物":"判定：非公認寄り";
  title=objName+"、鑑定完了";
  body="メーカー確認の結果、公式の証明は出ませんでした。代わりに判定局が「"+line+"」の透かしを発行します。"+(love>=3?"愛着「"+LOVEWORDS[love]+"」は、どんな鑑定書より強い証明です。":"愛着が薄い今が、手放し時かもしれません。");
 }else if(mode==="excuse"){
  const h=jstHour();main=excuseByHour(h);sub=line+"（"+h+"時台）";
  rank="判定：言い訳生育中";
  title="今の言い訳は「"+main+"」";
  body="時間帯で言い訳が育つ仕様により、"+h+"時台の"+objName+"は「"+main+"」と主張しています。"+(use>=3?"使用頻度が高い分、言い訳の濃度も上がっています。":"一口飲むごとに、次の言い訳が抽選されます。")+"数時間後に再判定すると、別の言い訳が出ます。";
 }else{
  const life=Math.max(4,Math.min(99,age*16+use*8-love*4+(seed%11)));
  main="風呂キャンセル界隈度 "+life+"%";sub=line;
  rank=life>70?"判定：限界社会人（確定）":life>40?"判定：生活感あり（隠せてない）":"判定：まだ映える（今のうち）";
  title="今日の生活感、"+life+"%";
  body="顔認識はしていません。自己申告の目盛り（使用頻度＝稼働、経年＝疲労、愛着＝自分への優しさ）から判定しています。"+(life>70?"今日はもう、風呂も仕事も明日の自分に任せてよい日です。":"生活感は、生きている証拠です。隠す必要はありません。");
 }
 if(liveDetect.objId===obj&&liveDetect.label){
  body+=" 画面解析では「"+liveDetect.label+"」"+(liveDetect.score?"（信頼度"+Math.round(liveDetect.score*100)+"%）":"")+"を"+(liveDetect.source==="coco"?"物体検出":"色・明るさ・輪郭の解析")+"で読み取りました。別のモノを映すと、この判定も自動で切り替わります。";
 }
 $("#arKicker").textContent=m.kicker;$("#arMain").textContent=main;$("#arSub").textContent=sub;
 $("#rank").textContent=rank;$("#resultTitle").textContent=title;$("#resultBody").textContent=body;
 $("#mRemain").style.width=remain+"%";$("#mRemainV").textContent=remain+"%";
 $("#mMount").style.width=mount+"%";$("#mMountV").textContent=mount+" / 100";
 $("#mLove").style.width=lovePct+"%";$("#mLoveV").textContent=LOVEWORDS[love];
 $("#matrix").innerHTML=["対象："+objName,(liveDetect.label?"検出："+liveDetect.label:"検出：手動選択"),"使用頻度："+WORDS[use],"経年："+AGEWORDS[age],"愛着："+LOVEWORDS[love],"判定："+main].map(s=>"<span>"+s+"</span>").join("");
 $("#stamp").textContent=mode==="fake"?"鑑定済":mode==="owner"?"所有権":"判定済";
 $("#stamp").classList.add("on");
 const TAUNT={
  yomei:"うちの"+objName+"、「"+main+"」だそうです。買い替えを先送りしてきたツケが来ました。お前のモノは何日持つ？",
  mount:"うちの"+objName+"に「"+main+"」とマウントを取られました（偉そう度"+mount+"/100）。所有者の威厳、ゼロです。勝てるモノ、いる？",
  owner:"宣言します。"+objName+"は「"+main+"」。"+sub+"。冷蔵庫の平和は、先に名乗った者のものです。",
  fake:"鑑定結果："+objName+"は「"+main+"」。公式の証明は出ませんでしたが、愛着だけは本物です。異論は認めます。",
  excuse:"今の言い訳は「"+main+"」。"+objName+"が代弁しています。本人は不在です。数時間後には別の言い訳が育ちます。",
  life:"今日のわたし、「"+main+"」でした。映えは諦めました。限界の証拠、ここに晒します。"};
 lastResult=TAUNT[mode]+" #カザシテル";
 lastJudge={mode:mode,objName:objName,main:main,sub:sub,rank:rank,title:title,kicker:m.kicker,detect:liveDetect.label||""};
 $("#shareX").href="https://twitter.com/intent/tweet?text="+encodeURIComponent(lastResult)+"&url="+encodeURIComponent("https://yomei-checker.pages.dev/");
 const cb=$("#captureBtn");if(cb)cb.disabled=false;
 updateMainAction();
 stage.classList.remove("judged");void stage.offsetWidth;stage.classList.add("judged");
 if(!opts.quiet)$("#toast").textContent=seg?"判定確定。家族全員に同じ結果が表示されます。":"判定確定。この瞬間、晒して煽れます。ラベルはタップで移動。";
 if(seg&&opts.share!==false)segShareResult();
}
$("#scanBtn").onclick=async()=>{
 if(mode==="kakiugoku"){if(window.Kakiugoku)Kakiugoku.blow();return;}
 if(!stream&&!stage.classList.contains("has-photo")){
  await startCam();
  if(!stream){updateMainAction();return;}
 }
 stage.classList.remove("scanning");void stage.offsetWidth;stage.classList.add("scanning");
 const b=$("#scanBtn");b.disabled=true;b.textContent="判定中…";
 manualHoldUntil=0;
 const analyzed=await analyzeCurrent(true);
 if(!analyzed)judge();
 uiJudged=true;b.disabled=false;updateMainAction();
};
$("#againBtn").onclick=()=>{if(mode==="kakiugoku"){if(window.Kakiugoku)Kakiugoku.blow();return;}if(stream||stage.classList.contains("has-photo"))$("#scanBtn").click();else{judge();uiJudged=true;updateMainAction();}};
$("#copyBtn").onclick=async()=>{
 if(!lastResult){$("#toast").textContent="先に判定してください。";return;}
 try{await navigator.clipboard.writeText(lastResult+" https://yomei-checker.pages.dev/");$("#toast").textContent="結果をコピーしました。";}
 catch(e){$("#toast").textContent=lastResult;}
};
/* ピント対策（2026-12-30実機指摘「30〜50cmにするとピントが合わない」）:
   対応端末では連続オートフォーカスを要求する。advanced内は任意条件なので
   非対応端末（固定焦点の前面カメラ等）でも起動失敗にはならない。
   解像度も960×720/60fpsから640×480/30fpsへ下げ、AF・露出処理と
   手検出の負荷を減らしてピントの迷い・ブレを抑える。 */
function cameraVideoConstraints(base){
 return Object.assign({},base,{width:{ideal:640},height:{ideal:480},
  aspectRatio:{ideal:4/3},frameRate:{ideal:30,max:30},
  advanced:[{focusMode:"continuous"}]});
}
async function applyContinuousFocus(track){
 if(!track||!track.applyConstraints)return;
 let caps={};
 try{caps=track.getCapabilities?track.getCapabilities():{};}catch(e){}
 const modes=caps.focusMode;
 if(Array.isArray(modes)&&modes.indexOf("continuous")<0)return;
 try{
  await track.applyConstraints({advanced:[{focusMode:"continuous",pointsOfInterest:[{x:.5,y:.5}]}]});
 }catch(e1){
  try{await track.applyConstraints({advanced:[{focusMode:"continuous"}]});}catch(e2){}
 }
}
async function getStream(){
 const facing=camFacingOverride||(mode==="life"?"user":"environment");
 const tries=[
  {video:cameraVideoConstraints({facingMode:{ideal:facing}}),audio:false},
  {video:cameraVideoConstraints({facingMode:facing}),audio:false},
  {video:true,audio:false}
 ];
 let lastErr=null;
 for(const c of tries){
  try{
   const s=await navigator.mediaDevices.getUserMedia(c);
   await applyContinuousFocus(s.getVideoTracks()[0]);
   return s;
  }
  catch(e){lastErr=e;if(e&&e.name==="NotAllowedError")throw e;}
 }
 throw lastErr;
}
async function startCam(){
 stopCam();
 const btn=$("#camBtn");btn.disabled=true;btn.textContent="カメラ起動中…";camStarting=true;updateMainAction();
 $("#hint").textContent="カメラを起動しています。許可ダイアログが出たら「許可」を押してください。";
 try{
  if(!navigator.mediaDevices||!navigator.mediaDevices.getUserMedia)throw new Error("unsupported");
  stream=await getStream();
  const v=$("#cam");
  v.muted=true;v.setAttribute("playsinline","");v.setAttribute("webkit-playsinline","");
  v.srcObject=stream;
  stage.classList.add("live");stage.classList.remove("has-photo");
  btn.textContent="⏹ カメラ停止";$("#flipBtn").hidden=false;{const sc=$("#spaceCta");if(sc)sc.hidden=true;}
  $("#hint").textContent=mode==="kakiugoku"?"カメラ起動中。手のひらをカメラに向けて、人差し指を伸ばすと描けます。曲げると止まります。映像は送信されません。":"カメラ起動中。映ったモノを端末内で解析し、対象が変わると判定も自動で切り替わります。映像は送信されません。";
  window.__kakiFacing=camFacingOverride||(mode==="life"?"user":"environment");
  if(mode==="kakiugoku"){if(window.Kakiugoku)Kakiugoku.onCameraStart();}
  else{setDetectHud("検出中：<b>対象を探しています…</b>");startDetectLoop();ensureCoco();}
  const p=v.play();
  if(p&&p.catch)p.catch(()=>{$("#hint").textContent="カメラ映像の再生待ちです。画面（判定ステージ）を1回タップしてください。";});
 }catch(e){
  stream=null;stage.classList.remove("live");$("#flipBtn").hidden=true;btn.textContent=mode==="kakiugoku"?"📷 カメラで空間に描く":"📷 カメラ起動";syncSpaceCta();
  const name=e&&e.name?e.name:"";
  $("#hint").textContent=
   name==="NotAllowedError"?"カメラが許可されていません。ブラウザのサイト設定でカメラを「許可」にして、もう一度押してください。アプリ内ブラウザで開いている場合は、Chrome/Safariで開き直すと動きます。":
   name==="NotFoundError"||name==="OverconstrainedError"?"この端末で使えるカメラが見つかりませんでした。写真選択・デモ表示で遊んでください。":
   "カメラを起動できませんでした（"+(name||"unsupported")+"）。Chrome/Safariで開き直すか、写真選択・デモ表示で遊んでください。";
  setDetectHud(name==="NotAllowedError"?"カメラ未許可：サイト設定で許可するか、画面をなぞって描いてください":"カメラ起動不可：画面をなぞって描くか、写真を選んでください");
 }finally{btn.disabled=false;camStarting=false;updateMainAction();}
}
function stopCam(){stopDetectLoop();if(window.Kakiugoku)Kakiugoku.onCameraStop();if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}const v=$("#cam");if(v)v.srcObject=null;stage.classList.remove("live");$("#flipBtn").hidden=true;$("#camBtn").textContent=mode==="kakiugoku"?"📷 カメラで空間に描く":"📷 カメラ起動";syncSpaceCta();
 if(mode!=="kakiugoku"&&!stage.classList.contains("has-photo")){uiJudged=false;setDetectHud("検出待機中：カメラ起動で自動反応します");}
 updateMainAction();}
$("#cam").addEventListener("loadedmetadata",()=>{const v=$("#cam");const p=v.play();if(p&&p.catch)p.catch(()=>{});});
stage.addEventListener("click",()=>{if(stream){const v=$("#cam");if(v.paused){const p=v.play();if(p&&p.catch)p.catch(()=>{});}}});
$("#camBtn").onclick=()=>{stream?stopCam():startCam();};
$("#flipBtn").onclick=()=>{const cur=camFacingOverride||(mode==="life"?"user":"environment");camFacingOverride=cur==="environment"?"user":"environment";window.__kakiFacing=camFacingOverride;if(stream)startCam();};
function syncSpaceCta(){}
window.__syncSpaceCta=syncSpaceCta;
const _scb=$("#spaceCamBtn");if(_scb)_scb.onclick=()=>{if(!stream)startCam();};
const _tdb=$("#touchDrawBtn");if(_tdb)_tdb.onclick=()=>{const sc=$("#spaceCta");if(sc)sc.hidden=true;$("#hint").textContent="画面をなぞって描けます。空間に描くときはカメラボタンから。";};
syncSpaceCta();
let photoUrl="";
$("#fileInput").addEventListener("change",e=>{
 const f=e.target.files[0];if(!f)return;
 stopCam();
 if(photoUrl)URL.revokeObjectURL(photoUrl);
 photoUrl=URL.createObjectURL(f);
 const ph=$("#photo");
 ph.onload=async()=>{if(mode==="kakiugoku"){$("#hint").textContent="写真の上に描けます。なぞるか指で描いて「誕生！」を押してください。画像は送信されません。";updateMainAction();return;}manualHoldUntil=0;await analyzeCurrent(true);uiJudged=true;updateMainAction();ensureCoco();};
 ph.src=photoUrl;
 stage.classList.add("has-photo");updateMainAction();
 if(mode!=="kakiugoku")setDetectHud("検出中：<b>写真を解析しています…</b>");
 $("#hint").textContent=mode==="kakiugoku"?"写真を表示中。この上に描けます。画像は送信されません。":"写真を表示中。端末内で解析して判定を切り替えます。画像は送信されません。";
});

/* ===== ライブ検出: 映ったモノ/画面変化に判定を追従させる =====
   1) TensorFlow.js COCO-SSD（CDNから遅延読み込み、端末内推論）
   2) 使えない/当たらない場合は画面解析フォールバック（色・明度・彩度・輪郭・フレーム差分）
   映像・写真はサーバーへ送信しない。家族セグメント時は検出カテゴリで決定的に判定する。 */
let liveDetect={objId:null,label:"",score:0,source:"",fingerprint:""};
let manualHoldUntil=0,detectTimer=null,detectBusy=false,lastFeatures=null,lastAppliedKey="";
let cocoModel=null,cocoLoading=null,cocoFailed=false,lastCocoAt=0,cocoCandidate="",cocoCandidateCount=0;
const COCO_MAP={
 "person":["face","人"],"cup":["mug","マグカップ"],"bottle":["bottle","ボトル"],"chair":["chair","椅子"],
 "cell phone":["phone","スマホ"],"book":["book","本"],"laptop":["laptop","ノートPC"],"tv":["tv","テレビ"],
 "keyboard":["keyboard","キーボード"],"mouse":["mouse","マウス"],"clock":["clock","時計"],
 "backpack":["bag","リュック"],"handbag":["bag","鞄"],"suitcase":["bag","鞄"],"umbrella":["umbrella","傘"],
 "tie":["shirt","ネクタイ"],"toothbrush":["toothbrush","歯ブラシ"],"bowl":["pot","器"],
 "dining table":["table","テーブル"],"couch":["sofa","ソファ"],"bed":["bed","ベッド"],
 "potted plant":["plant","観葉植物"],"refrigerator":["fridge","冷蔵庫"],"oven":["pot","オーブン"],
 "microwave":["pot","電子レンジ"],"toaster":["pot","トースター"],"sink":["board","シンク"],
 "banana":["fruit","バナナ"],"apple":["fruit","りんご"],"orange":["fruit","オレンジ"],
 "cake":["cake","ケーキ"],"donut":["cake","ドーナツ"],"pizza":["bento","ピザ"],"sandwich":["bread","サンドイッチ"],
 "hot dog":["bento","ホットドッグ"],"carrot":["fruit","にんじん"],"broccoli":["fruit","ブロッコリー"],
 "wine glass":["cup","グラス"],"fork":["knife","フォーク"],"knife":["knife","ナイフ"],"spoon":["knife","スプーン"],
 "sports ball":["toy","ボール"],"teddy bear":["plush","ぬいぐるみ"],"skateboard":["skateboard","スケボー"],
 "bicycle":["bike","自転車"],"remote":["console","リモコン"],"scissors":["knife","はさみ"],
 "hair drier":["dryer","ドライヤー"],"vase":["plant","花瓶"],"frisbee":["toy","フリスビー"],
 "tennis racket":["toy","ラケット"],"baseball bat":["toy","バット"],"skis":["skateboard","スキー"],
 "snowboard":["skateboard","スノーボード"],"surfboard":["skateboard","サーフボード"]};
function setDetectHud(html){const el=$("#detectHud");if(el)el.innerHTML=html;}
function loadScript(src){return new Promise((res,rej)=>{const sc=document.createElement("script");sc.src=src;sc.async=true;sc.onload=res;sc.onerror=rej;document.head.appendChild(sc);});}
async function loadFirst(urls){let err=null;for(const u of urls){try{await loadScript(u);return;}catch(e){err=e;}}throw err;}
async function ensureCoco(){
 if(cocoModel||cocoFailed)return cocoModel;
 if(cocoLoading)return cocoLoading;
 cocoLoading=(async()=>{
  try{
   if(!window.tf)await loadFirst(["https://cdn.jsdelivr.net/npm/@tensorflow/tfjs@4.22.0/dist/tf.min.js","https://unpkg.com/@tensorflow/tfjs@4.22.0/dist/tf.min.js","https://cdnjs.cloudflare.com/ajax/libs/tensorflow/4.22.0/tf.min.js"]);
   if(!window.cocoSsd)await loadFirst(["https://cdn.jsdelivr.net/npm/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js","https://unpkg.com/@tensorflow-models/coco-ssd@2.2.3/dist/coco-ssd.min.js"]);
   cocoModel=await window.cocoSsd.load({base:"lite_mobilenet_v2"});
   return cocoModel;
  }catch(e){cocoFailed=true;return null;}
 })();
 return cocoLoading;
}
const analyzeCanvas=document.createElement("canvas");analyzeCanvas.width=64;analyzeCanvas.height=64;
function extractFeatures(src,sw,sh){
 const ctx=analyzeCanvas.getContext("2d",{willReadFrequently:true});
 const side=Math.min(sw,sh),sx=(sw-side)/2,sy=(sh-side)/2;
 ctx.drawImage(src,sx,sy,side,side,0,0,64,64);
 let data;
 try{data=ctx.getImageData(0,0,64,64).data;}catch(e){return null;}
 let r=0,g=0,b=0,lum=0,sat=0,n=0,green=0,blue=0,red=0,yellow=0,purple=0,pink=0,skin=0,dark=0,bright=0;
 let cr=0,cg=0,cb=0,cn=0,cskin=0;
 const lums=new Float32Array(64*64);
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){
  const i=(y*64+x)*4,R=data[i],G=data[i+1],B=data[i+2];
  const L=0.2126*R+0.7152*G+0.0722*B;lums[y*64+x]=L;
  const mx=Math.max(R,G,B),mn=Math.min(R,G,B),S=mx?((mx-mn)/mx):0;
  r+=R;g+=G;b+=B;lum+=L;sat+=S;n++;
  if(G>R+18&&G>B+10)green++;
  if(B>R+18&&B>G+8)blue++;
  if(R>G+35&&R>B+35)red++;
  if(R>150&&G>120&&B<110)yellow++;
  if(B>90&&R>70&&G<110&&B>=R)purple++;
  if(R>170&&G>110&&G<190&&B>130)pink++;
  const isSkin=R>95&&G>40&&B>20&&R>G&&R>B&&(R-G)>15&&(R-B)>25&&S>0.12&&S<0.75;
  if(isSkin)skin++;
  if(L<45)dark++; if(L>205)bright++;
  if(x>=16&&x<48&&y>=16&&y<48){cr+=R;cg+=G;cb+=B;cn++;if(isSkin)cskin++;}
 }
 r/=n;g/=n;b/=n;lum/=n;sat/=n;
 let varSum=0,edge=0,edgeN=0;
 for(let y=0;y<64;y++)for(let x=0;x<64;x++){
  const L=lums[y*64+x];varSum+=(L-lum)*(L-lum);
  if(x<63){edge+=Math.abs(L-lums[y*64+x+1]);edgeN++;}
  if(y<63){edge+=Math.abs(L-lums[(y+1)*64+x]);edgeN++;}
 }
 const contrast=Math.sqrt(varSum/n),edgeAvg=edge/edgeN;
 // 4x4指紋（明度＋色味）: 画面が変われば種が変わる
 let fp="";
 for(let by=0;by<4;by++)for(let bx=0;bx<4;bx++){
  let sl=0,sr=0,sg=0,sb=0,c=0;
  for(let y=by*16;y<by*16+16;y++)for(let x=bx*16;x<bx*16+16;x++){
   const i=(y*64+x)*4;sl+=lums[y*64+x];sr+=data[i];sg+=data[i+1];sb+=data[i+2];c++;
  }
  const hue=sr>sg&&sr>sb?"r":sg>sb?"g":"b";
  fp+=Math.min(9,Math.floor(sl/c/28))+hue;
 }
 return {r:r,g:g,b:b,lum:lum,sat:sat,contrast:contrast,edge:edgeAvg,
  green:green/n,blue:blue/n,red:red/n,yellow:yellow/n,purple:purple/n,pink:pink/n,
  skin:skin/n,centerSkin:cn?cskin/cn:0,dark:dark/n,bright:bright/n,
  centerR:cn?cr/cn:r,centerG:cn?cg/cn:g,centerB:cn?cb/cn:b,fingerprint:fp};
}
function featureDiff(a,b){
 if(!a||!b)return 999;
 return Math.abs(a.lum-b.lum)/2.2+Math.abs(a.sat-b.sat)*55+Math.abs(a.edge-b.edge)*1.6
  +Math.abs(a.r-b.r)/3+Math.abs(a.g-b.g)/3+Math.abs(a.b-b.b)/3
  +Math.abs(a.green-b.green)*60+Math.abs(a.blue-b.blue)*60+Math.abs(a.red-b.red)*60;
}
function classifyByFeatures(f){
 if(f.centerSkin>0.30&&f.skin>0.16)return["face","人の顔っぽいもの"];
 if(f.green>0.26)return["plant","植物っぽい緑"];
 if(f.lum<48||f.dark>0.62)return["room","暗い部屋・暗所"];
 if(f.lum>202&&f.sat<0.20&&f.edge<7)return["sheet","白い面・布"];
 if(f.sat>0.40&&(f.red+f.green+f.blue+f.yellow)>0.38&&[f.red,f.green,f.blue,f.yellow].filter(v=>v>0.08).length>=3)return["snack","カラフルなモノ"];
 if(f.blue>0.30)return["monitor","青い画面・青いモノ"];
 if(f.red>0.26)return["can","赤いモノ"];
 if(f.pink>0.24)return["cake","ピンクのモノ"];
 if(f.purple>0.24)return["prize","紫のモノ"];
 if(f.yellow>0.28&&f.sat>0.28)return["snack","黄色い袋・お菓子っぽいもの"];
 if(f.sat>0.42&&f.edge>10)return["snack","カラフルなモノ"];
 if(f.edge>17&&f.sat<0.28)return["keyboard","文字・格子っぽいもの"];
 if(f.contrast>62&&f.edge>9)return["book","模様・本っぽいもの"];
 if(f.r>f.g+22&&f.r>f.b+30&&f.lum>70&&f.lum<190)return["box","茶色い箱っぽいもの"];
 if(f.sat<0.13&&f.lum>80&&f.lum<205)return["can","灰色のモノ"];
 if(f.lum>150)return["mug","明るいモノ"];
 return["room","部屋・背景"];
}
function slidersFromFeatures(f){
 const clamp=v=>Math.max(0,Math.min(4,Math.round(v)));
 return {
  use:clamp(f.edge/7),                       // 輪郭が多い=よく使われている
  age:clamp((f.dark*3)+(f.contrast/45)),     // 暗さ・ムラ=くたびれ
  love:clamp(f.sat*6+(f.r>f.b?0.7:0))        // 色鮮やか・暖色=愛着
 };
}
function applyDetection(det,force){
 const now=Date.now();
 if(!force&&now<manualHoldUntil){
  setDetectHud("検出中：<b>"+det.label+"</b>（手動選択を優先中）");
  return false;
 }
 const key=det.objId+":"+(seg?"seg":det.fingerprint||"");
 const changed=obj!==det.objId||liveDetect.label!==det.label;
 const sceneChanged=key!==lastAppliedKey;
 if(!force&&!changed&&!sceneChanged)return false;
 obj=det.objId;
 liveDetect={objId:det.objId,label:det.label,score:det.score||0,source:det.source,fingerprint:seg?"":(det.fingerprint||"")};
 lastAppliedKey=key;
 if(!seg&&det.features){
  const sl=slidersFromFeatures(det.features);
  $("#rUse").value=sl.use;$("#rAge").value=sl.age;$("#rLove").value=sl.love;outputs();
 }
 if(det.bbox){
  const cx=Math.min(86,Math.max(14,(det.bbox[0]+det.bbox[2]/2)*100));
  const cy=Math.min(72,Math.max(26,(det.bbox[1])*100));
  label.style.left=cx+"%";label.style.top=cy+"%";
 }
 setDetectHud("検出中：<b>"+det.label+"</b>"+(det.score?" "+Math.round(det.score*100)+"%":"（画面解析）"));
 setObjects();
 uiJudged=true;
 judge({quiet:true,share:false});
 stage.classList.remove("detect-change");void stage.offsetWidth;stage.classList.add("detect-change");
 return true;
}
async function runCoco(src,sw,sh,features,force){
 const now=Date.now();
 if(!force&&now-lastCocoAt<1600)return false;
 lastCocoAt=now;
 const model=await ensureCoco();
 if(!model)return false;
 let preds=[];
 try{preds=await model.detect(src,6,0.40);}catch(e){return false;}
 if(!preds.length)return false;
 const scored=preds.map(p=>{
  const area=(p.bbox[2]*p.bbox[3])/(sw*sh||1);
  const cx=(p.bbox[0]+p.bbox[2]/2)/sw,cy=(p.bbox[1]+p.bbox[3]/2)/sh;
  const centerBonus=1-Math.min(1,Math.hypot(cx-0.5,cy-0.5));
  let w=p.score*(0.65+Math.min(0.5,area))+centerBonus*0.12;
  if(mode==="life"&&p.class==="person")w+=0.35;
  return {p:p,w:w};
 }).sort((a,b)=>b.w-a.w);
 const top=scored[0].p;
 const mapped=COCO_MAP[top.class];
 if(!mapped)return false;
 // 低信頼は2回連続で確定（チラつき防止）、高信頼は即時
 if(top.score<0.58&&!force){
  if(cocoCandidate===top.class)cocoCandidateCount++;else{cocoCandidate=top.class;cocoCandidateCount=1;}
  if(cocoCandidateCount<2)return false;
 }else{cocoCandidate=top.class;cocoCandidateCount=2;}
 return applyDetection({
  objId:mapped[0],label:mapped[1],score:top.score,source:"coco",
  fingerprint:features?features.fingerprint:"",
  features:features,
  bbox:[top.bbox[0]/sw,top.bbox[1]/sh,top.bbox[2]/sw,top.bbox[3]/sh]
 },force);
}
async function analyzeSource(src,sw,sh,force){
 if(!src||!sw||!sh)return false;
 const features=extractFeatures(src,sw,sh);
 if(!features)return false;
 const diff=featureDiff(features,lastFeatures);
 const first=!lastFeatures;
 lastFeatures=features;
 let applied=false;
 // 画面が十分変わったときだけ再判定（静止時の連打防止）
 if(force||first||diff>14){
  const cls=classifyByFeatures(features);
  applied=applyDetection({objId:cls[0],label:cls[1],score:0,source:"fallback",
   fingerprint:features.fingerprint,features:features},force)||applied;
 }
 // 物体検出が当たれば上書き（当たらなければフォールバック結果が残る）
 const cocoApplied=await runCoco(src,sw,sh,features,force);
 return applied||cocoApplied||!!lastJudge;
}
async function analyzeCurrent(force){
 if(mode==="kakiugoku")return false;
 if(detectBusy&&!force)return false;
 detectBusy=true;
 try{
  if(stream){const v=$("#cam");if(v.videoWidth)return await analyzeSource(v,v.videoWidth,v.videoHeight,force);}
  else if(stage.classList.contains("has-photo")){const ph=$("#photo");if(ph.naturalWidth)return await analyzeSource(ph,ph.naturalWidth,ph.naturalHeight,force);}
  return false;
 }finally{detectBusy=false;}
}
function startDetectLoop(){
 stopDetectLoop();
 lastFeatures=null;lastAppliedKey="";
 setTimeout(()=>analyzeCurrent(true),350);
 detectTimer=setInterval(()=>{if(stream&&!document.hidden)analyzeCurrent(false);},950);
}
function stopDetectLoop(){if(detectTimer){clearInterval(detectTimer);detectTimer=null;}}

const _os=$("#objSearch");if(_os)_os.addEventListener("input",setObjects);
stage.classList.add("kaki");setObjects();preview();updateMainAction();if(window.Kakiugoku)Kakiugoku.activate();

/* ===== 判定の瞬間を画像化してXへ ===== */
function roundRect(ctx,x,y,w,h,r){ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();}
function drawCover(ctx,src,sw,sh,W,H){
 const scale=Math.max(W/sw,H/sh),dw=sw*scale,dh=sh*scale;
 ctx.drawImage(src,(W-dw)/2,(H-dh)/2,dw,dh);
}
function wrapText(ctx,text,maxW){
 const lines=[];let cur="";
 for(const ch of text){if(ctx.measureText(cur+ch).width>maxW&&cur){lines.push(cur);cur=ch;}else cur+=ch;}
 if(cur)lines.push(cur);return lines;
}
async function makeShot(){
 if(mode==="kakiugoku"&&window.Kakiugoku&&Kakiugoku.born()){
  return new Promise(res=>Kakiugoku.makeEvidence(res));
 }
 if(!lastJudge){judge();}
 const W=1200,H=900,cv=document.createElement("canvas");cv.width=W;cv.height=H;
 const ctx=cv.getContext("2d");
 const v=$("#cam"),ph=$("#photo");
 if(stage.classList.contains("live")&&v.videoWidth){drawCover(ctx,v,v.videoWidth,v.videoHeight,W,H);}
 else if(stage.classList.contains("has-photo")&&ph.naturalWidth){drawCover(ctx,ph,ph.naturalWidth,ph.naturalHeight,W,H);}
 else{
  const g=ctx.createRadialGradient(W*.2,H*.1,80,W*.5,H*.5,W*.9);
  g.addColorStop(0,"#2b3350");g.addColorStop(1,"#14161f");ctx.fillStyle=g;ctx.fillRect(0,0,W,H);
  const svg=(ICONS[CATALOG[obj].icon]||ICONS.mug).replace("<svg ",'<svg xmlns="http://www.w3.org/2000/svg" width="520" height="520" ');
  const img=new Image();
  await new Promise(res=>{img.onload=res;img.onerror=res;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg);});
  if(img.width)ctx.drawImage(img,(W-520)/2,(H-520)/2-30,520,520);
 }
 // 四隅コーナー
 ctx.strokeStyle="#c8f169";ctx.lineWidth=8;ctx.lineCap="round";
 const c=34,L=74;
 [[c,c,1,1],[W-c,c,-1,1],[c,H-c,1,-1],[W-c,H-c,-1,-1]].forEach(([x,y,sx,sy])=>{
  ctx.beginPath();ctx.moveTo(x+sx*L,y);ctx.lineTo(x,y);ctx.lineTo(x,y+sy*L);ctx.stroke();});
 // ラベル（画面上の位置を再現）
 const lx=parseFloat(label.style.left)||50,ly=parseFloat(label.style.top)||34;
 const cx=W*lx/100,cy=H*ly/100;
 ctx.textAlign="center";
 ctx.font="900 25px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 const kicker=lastJudge.kicker;
 ctx.font="900 56px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 const mainLines=wrapText(ctx,lastJudge.main,820);
 ctx.font="700 32px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 const subLines=wrapText(ctx,lastJudge.sub,820);
 const boxW=Math.min(920,Math.max(430,
   Math.max(...mainLines.map(t=>{ctx.font="900 56px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";return ctx.measureText(t).width;}),
            ...subLines.map(t=>{ctx.font="700 32px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";return ctx.measureText(t).width;}))+72));
 const boxH=44+mainLines.length*66+subLines.length*42+34;
 const bx=Math.min(W-boxW-24,Math.max(24,cx-boxW/2));
 const by=Math.min(H-boxH-120,Math.max(24,cy-boxH-26));
 ctx.fillStyle="rgba(20,22,31,.45)";roundRect(ctx,bx+9,by+9,boxW,boxH,26);ctx.fill();
 ctx.fillStyle="#fffdf4";roundRect(ctx,bx,by,boxW,boxH,26);ctx.fill();
 ctx.strokeStyle="#14161f";ctx.lineWidth=5;roundRect(ctx,bx,by,boxW,boxH,26);ctx.stroke();
 let ty=by+42;
 ctx.fillStyle="#ff6b4a";ctx.font="900 25px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 ctx.fillText(kicker,bx+boxW/2,ty);ty+=14;
 ctx.fillStyle="#14161f";ctx.font="900 56px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 mainLines.forEach(t=>{ty+=58;ctx.fillText(t,bx+boxW/2,ty);});
 ctx.fillStyle="#5b5e6e";ctx.font="700 32px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 subLines.forEach(t=>{ty+=42;ctx.fillText(t,bx+boxW/2,ty);});
 // ピン
 ctx.strokeStyle="#14161f";ctx.lineWidth=4;
 ctx.beginPath();ctx.moveTo(cx,by+boxH);ctx.lineTo(cx,Math.min(cy,by+boxH+34));ctx.stroke();
 ctx.fillStyle="#ff6b4a";ctx.beginPath();ctx.arc(cx,Math.min(cy,by+boxH+40),11,0,Math.PI*2);ctx.fill();
 ctx.strokeStyle="#14161f";ctx.lineWidth=4;ctx.stroke();
 // 鑑定印
 const stampText=$("#stamp").textContent;
 ctx.save();ctx.translate(W-190,H-196);ctx.rotate(-12*Math.PI/180);
 ctx.font="900 46px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 const swd=ctx.measureText(stampText).width+44;
 ctx.fillStyle="rgba(255,253,244,.88)";roundRect(ctx,-swd/2,-44,swd,72,14);ctx.fill();
 ctx.strokeStyle="#ff6b4a";ctx.lineWidth=6;roundRect(ctx,-swd/2,-44,swd,72,14);ctx.stroke();
 ctx.fillStyle="#ff6b4a";ctx.fillText(stampText,0,10);ctx.restore();
 // 下部バナー
 ctx.fillStyle="#14161f";ctx.fillRect(0,H-92,W,92);
 ctx.textAlign="left";ctx.fillStyle="#c8f169";
 ctx.font="900 40px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 ctx.fillText("カザシテル",36,H-34);
 ctx.fillStyle="#f2eedd";ctx.font="700 27px 'Hiragino Kaku Gothic ProN','Noto Sans JP',sans-serif";
 ctx.fillText(lastJudge.rank,300,H-36);
 ctx.textAlign="right";ctx.fillStyle="#c8f169";ctx.font="800 25px sans-serif";
 ctx.fillText("yomei-checker.pages.dev",W-36,H-36);
 return new Promise(res=>cv.toBlob(res,"image/png"));
}
async function openShot(){
 const fl=$("#flash");fl.classList.remove("on");void fl.offsetWidth;fl.classList.add("on");
 $("#toast").textContent="証拠写真を生成中…";
 shotBlob=await makeShot();
 if(shotUrl)URL.revokeObjectURL(shotUrl);
 shotUrl=URL.createObjectURL(shotBlob);
 $("#shotImg").src=shotUrl;
 $("#shotText").textContent=lastResult;
 $("#shotModal").hidden=false;
 document.body.style.overflow="hidden";
 $("#toast").textContent="証拠写真ができました。晒すかどうかは、あなた次第です。";
}
function closeShot(){$("#shotModal").hidden=true;document.body.style.overflow="";}
function saveShot(){
 if(!shotBlob)return;
 const a=document.createElement("a");a.href=shotUrl;
 a.download="kazashiteru-"+(lastJudge?lastJudge.mode:"shot")+".png";a.click();
}
async function shareShot(){
 if(!shotBlob)await openShot();
 const file=new File([shotBlob],"kazashiteru.png",{type:"image/png"});
 const text=lastResult+" https://yomei-checker.pages.dev/";
 if(navigator.canShare&&navigator.canShare({files:[file]})){
  try{await navigator.share({files:[file],text:text});closeShot();$("#toast").textContent="共有シートを開きました。Xを選んで晒してください。";return;}
  catch(e){if(e&&e.name==="AbortError")return;}
 }
 saveShot();
 window.open("https://twitter.com/intent/tweet?text="+encodeURIComponent(lastResult)+"&url="+encodeURIComponent("https://yomei-checker.pages.dev/"),"_blank","noopener");
 $("#shotHint").textContent="画像を保存してXの投稿画面を開きました。保存した画像（kazashiteru-*.png）を添付して投稿してください。それが証拠写真です。";
}
const _cap=$("#captureBtn");if(_cap)_cap.onclick=openShot;
const _pm=$("#postMomentBtn");if(_pm)_pm.onclick=openShot;
$("#shotShareBtn").onclick=shareShot;
$("#shotSaveBtn").onclick=()=>{saveShot();$("#shotHint").textContent="画像を保存しました。Xの投稿画面で添付すれば、そのまま晒せます。";};
$("#shotCloseBtn").onclick=closeShot;
const _sx=$("#shotCloseX");if(_sx)_sx.onclick=closeShot;
const _rc=$("#resultClose");if(_rc)_rc.onclick=()=>{$("#result").hidden=true;};
$("#shotModal").addEventListener("click",e=>{if(e.target.id==="shotModal")closeShot();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeShot();});

/* ===== 家族セグメント UI / 同期 ===== */
function segSave(){try{localStorage.setItem("kazashiteru-seg",JSON.stringify({code:seg?seg.code:null,seg:seg,member:segMember}));}catch(e){}}
function segToast(t){const el=$("#segToast");if(el)el.textContent=t;}
async function segApi(body){
 const r=await fetch("/api/segment",{method:"POST",headers:{"content-type":"application/json"},body:JSON.stringify(body)});
 const d=await r.json().catch(()=>null);
 if(!r.ok&&!(d&&d.code))throw new Error((d&&d.error)||r.status);
 return d;
}
function segRender(){
 const active=!!seg;
 $("#segJoin").hidden=active;$("#segActive").hidden=!active;
 document.querySelector(".sliders").classList.toggle("locked",active);
 ["rUse","rAge","rLove"].forEach(id=>{$("#"+id).disabled=active;});
 if(active){
  $("#segState").textContent="参加中：「"+seg.name+"」";
  $("#segCodeView").textContent=seg.code;
  $("#segMembers").textContent="メンバー："+seg.members.join("・")+"（あなた："+segMember+"）";
  const owners=Object.values(seg.owners||{});
  $("#segNote").textContent="判定の目盛りはセグメント共通に固定され、全員が同じ結果を見ます。"+
   (owners.length?"登録済みの所有権："+owners.map(o=>o.objName+"＝"+o.owner).join("／"):"所有権はまだ未登録です。所有権モードで先に名乗った人の勝ちです。");
 }else{
  $("#segState").textContent="未参加（ひとり判定）";
 }
}
async function segFetch(){
 if(!seg)return null;
 const r=await fetch("/api/segment?code="+encodeURIComponent(seg.code));
 if(!r.ok)throw new Error(r.status);
 seg=await r.json();segSave();segRender();preview();
 return seg;
}
function segApplyShared(){
 if(!seg||!seg.results)return false;
 const key=mode+":"+obj+":"+segToday();
 const r=seg.results[key];
 if(!r)return false;
 judge(); /* 決定的判定なので家族の結果と一致する */
 if(r.by&&r.by!==segMember)$("#toast").textContent="家族の"+r.by+"さんと同じ判定です：「"+r.main+"」";
 return true;
}
async function segShareResult(){
 if(!seg||!lastJudge)return;
 try{
  const d=await segApi({action:"result",code:seg.code,key:mode+":"+obj+":"+segToday(),
   result:{mode:mode,objName:lastJudge.objName,main:lastJudge.main,sub:lastJudge.sub,rank:lastJudge.rank,title:lastJudge.title,by:segMember}});
  if(d&&d.code){seg=d;segSave();segRender();}
 }catch(e){/* 決定的判定のため共有失敗でも結果は一致する */}
}
async function segCreate(){
 const member=$("#segMember").value.trim()||"わたし";
 const name=$("#segName").value.trim()||"わが家";
 segToast("セグメントを作成中…");
 try{
  seg=await segApi({action:"create",name:name,member:member});segMember=member;segSave();segRender();preview();
  segToast("作成完了。招待コード "+seg.code+" を家族に渡してください。");
  history.replaceState(null,"","?seg="+seg.code);
 }catch(e){segToast("作成に失敗しました。通信を確認してもう一度どうぞ。");}
}
async function segJoin(code){
 const member=$("#segMember").value.trim()||segMember||"家族";
 code=(code||$("#segCode").value||"").trim().toUpperCase();
 if(!code){segToast("招待コードを入れてください。");return;}
 segToast("参加中…");
 try{
  seg=await segApi({action:"join",code:code,member:member});segMember=member;segSave();segRender();
  segToast("「"+seg.name+"」に参加しました。全員が同じ判定を見ます。");
  history.replaceState(null,"","?seg="+seg.code);
  if(!segApplyShared())preview();
 }catch(e){segToast("参加できませんでした。コードを確認してください。");}
}
$("#segCreateBtn").onclick=segCreate;
$("#segJoinBtn").onclick=()=>segJoin();
$("#segLeaveBtn").onclick=()=>{
 seg=null;segSave();segRender();preview();
 history.replaceState(null,"",location.pathname);
 segToast("セグメントを抜けました。ひとり判定に戻ります。");
};
$("#segInviteBtn").onclick=async()=>{
 if(!seg)return;
 const url=location.origin+location.pathname+"?seg="+seg.code;
 const text="カザシテルの家族セグメント「"+seg.name+"」に招待します。招待コード："+seg.code+" 全員が同じ判定・同じ所有権を見られます。";
 if(navigator.share){try{await navigator.share({title:"カザシテル 家族セグメント",text:text,url:url});return;}catch(e){if(e&&e.name==="AbortError")return;}}
 try{await navigator.clipboard.writeText(text+" "+url);segToast("招待リンクをコピーしました。家族に送ってください。");}
 catch(e){segToast(url);}
};
$("#segSyncBtn").onclick=async()=>{
 try{await segFetch();if(segApplyShared())segToast("家族の判定を取り込みました。同じ結果です。");else segToast("最新の状態です。判定すると家族全員に同じ結果が出ます。");}
 catch(e){segToast("取り込みに失敗しました。通信を確認してください。");}
};
/* 起動時: URLの招待コード / 保存済みセグメントを復元 */
(function segInit(){
 const q=new URLSearchParams(location.search).get("seg");
 if(segMember)$("#segMember").value=segMember;
 if(q&&(!seg||seg.code!==q.toUpperCase())){
  $("#segCode").value=q.toUpperCase();
  segToast("招待コード "+q.toUpperCase()+" を受け取りました。名前を入れて「参加する」を押してください。");
  segRender();return;
 }
 segRender();
 if(seg){segFetch().then(()=>{segApplyShared();}).catch(()=>{segToast("セグメント情報を取得できませんでした。判定結果はコードから決まるため家族と一致します。");});}
 setInterval(()=>{if(seg&&!document.hidden)segFetch().catch(()=>{});},30000);
})();
