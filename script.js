
const PROGRAMS=[
{id:1,title:"Forge Strength 12-Week",cat:"Strength",level:"Intermediate",weeks:12,price:79,old:149,rating:4.9,reviews:2314,icon:"🏋️",grad:"linear-gradient(135deg,#365314,#84cc16)",trainer:"Marcus Reid",desc:"Progressive barbell training to build raw strength and muscle with weekly coach check-ins.",cal:520},
{id:2,title:"Lean in 8: Fat-Loss System",cat:"Weight Loss",level:"Beginner",weeks:8,price:59,old:119,rating:4.8,reviews:3102,icon:"🔥",grad:"linear-gradient(135deg,#7c2d12,#f97316)",trainer:"Sofia Alvarez",desc:"Sustainable fat loss with strength circuits, daily steps targets and a simple nutrition framework.",cal:460},
{id:3,title:"Morning Mobility Flow",cat:"Yoga & Mobility",level:"Beginner",weeks:6,price:39,old:79,rating:4.9,reviews:1876,icon:"🧘",grad:"linear-gradient(135deg,#134e4a,#2dd4bf)",trainer:"Priya Nair",desc:"15-minute daily flows to unlock hips, spine and shoulders and move pain-free all day.",cal:140},
{id:4,title:"HIIT Inferno",cat:"Cardio",level:"Advanced",weeks:6,price:49,old:99,rating:4.7,reviews:1544,icon:"⚡",grad:"linear-gradient(135deg,#831843,#f43f5e)",trainer:"Jamal Carter",desc:"Short, intense interval sessions that torch calories and build elite conditioning.",cal:610},
{id:5,title:"Muscle Builder Pro",cat:"Strength",level:"Advanced",weeks:16,price:99,old:199,rating:4.9,reviews:1988,icon:"💪",grad:"linear-gradient(135deg,#1e3a8a,#38bdf8)",trainer:"Marcus Reid",desc:"Hypertrophy splits, volume tracking and meal timing for serious size gains.",cal:540},
{id:6,title:"Run Your First 10K",cat:"Cardio",level:"Beginner",weeks:10,price:45,old:89,rating:4.8,reviews:1240,icon:"🏃",grad:"linear-gradient(135deg,#713f12,#facc15)",trainer:"Elena Petrova",desc:"Walk-run progressions, strength for runners and race-day pacing to your first 10K finish.",cal:430},
{id:7,title:"Core & Posture Reset",cat:"Yoga & Mobility",level:"Intermediate",weeks:8,price:55,old:109,rating:4.8,reviews:967,icon:"🎯",grad:"linear-gradient(135deg,#4c1d95,#a78bfa)",trainer:"Priya Nair",desc:"Deep core strength and posture correction for desk workers and back-pain relief.",cal:210},
{id:8,title:"Home Bodyweight Basics",cat:"Weight Loss",level:"Beginner",weeks:8,price:35,old:69,rating:4.7,reviews:2765,icon:"🏠",grad:"linear-gradient(135deg,#14532d,#4ade80)",trainer:"Sofia Alvarez",desc:"No equipment needed: full-body bodyweight workouts you can do anywhere in 30 minutes.",cal:380},
{id:9,title:"Athletic Performance Lab",cat:"Sports",level:"Advanced",weeks:12,price:119,old:239,rating:4.9,reviews:743,icon:"🏆",grad:"linear-gradient(135deg,#111827,#f97316)",trainer:"Jamal Carter",desc:"Speed, power and agility training used by competitive athletes, adapted to your sport.",cal:650},
{id:10,title:"Prenatal Gentle Fitness",cat:"Yoga & Mobility",level:"Beginner",weeks:12,price:65,old:129,rating:5.0,reviews:612,icon:"🤰",grad:"linear-gradient(135deg,#9d174d,#f9a8d4)",trainer:"Elena Petrova",desc:"Safe, trimester-by-trimester movement, breathing and pelvic-floor work with expert guidance.",cal:180},
{id:11,title:"Kettlebell Conditioning",cat:"Strength",level:"Intermediate",weeks:8,price:69,old:139,rating:4.8,reviews:889,icon:"🔔",grad:"linear-gradient(135deg,#374151,#9ca3af)",trainer:"Marcus Reid",desc:"Swings, cleans and carries: one kettlebell, total-body power and conditioning.",cal:560},
{id:12,title:"Dance Fit Party",cat:"Cardio",level:"Beginner",weeks:6,price:29,old:59,rating:4.6,reviews:1431,icon:"💃",grad:"linear-gradient(135deg,#86198f,#e879f9)",trainer:"Sofia Alvarez",desc:"Fun, music-driven cardio dance sessions that never feel like a workout.",cal:400}];
const TRAINERS=[
{name:"Marcus Reid",role:"Head Strength Coach",exp:"14 yrs",spec:"Powerlifting · Muscle gain",rating:4.9,icon:"🏋️",grad:"linear-gradient(135deg,#365314,#84cc16)"},
{name:"Sofia Alvarez",role:"Fat-Loss Specialist",exp:"9 yrs",spec:"Nutrition · HIIT",rating:4.8,icon:"🔥",grad:"linear-gradient(135deg,#7c2d12,#f97316)"},
{name:"Priya Nair",role:"Yoga & Mobility Coach",exp:"11 yrs",spec:"Mobility · Breathwork",rating:5.0,icon:"🧘",grad:"linear-gradient(135deg,#134e4a,#2dd4bf)"},
{name:"Jamal Carter",role:"Athletic Performance",exp:"10 yrs",spec:"Speed · Conditioning",rating:4.9,icon:"⚡",grad:"linear-gradient(135deg,#831843,#f43f5e)"},
{name:"Elena Petrova",role:"Running Coach",exp:"8 yrs",spec:"Endurance · Prenatal",rating:4.9,icon:"🏃",grad:"linear-gradient(135deg,#713f12,#facc15)"},
{name:"Kenji Watanabe",role:"Calisthenics Coach",exp:"7 yrs",spec:"Bodyweight · Skills",rating:4.8,icon:"🤸",grad:"linear-gradient(135deg,#1e3a8a,#38bdf8)"}];
const CLASSES=[
{time:"06:00",name:"Sunrise Strength",trainer:"Marcus Reid",room:"Studio A",spots:4,level:"All levels"},
{time:"07:30",name:"HIIT Inferno",trainer:"Jamal Carter",room:"Studio B",spots:2,level:"Advanced"},
{time:"09:00",name:"Morning Mobility Flow",trainer:"Priya Nair",room:"Studio C",spots:9,level:"Beginner"},
{time:"12:15",name:"Lunch Express Core",trainer:"Sofia Alvarez",room:"Studio A",spots:6,level:"Intermediate"},
{time:"17:30",name:"Kettlebell Conditioning",trainer:"Marcus Reid",room:"Studio B",spots:0,level:"Intermediate"},
{time:"19:00",name:"Dance Fit Party",trainer:"Sofia Alvarez",room:"Studio C",spots:12,level:"Beginner"},
{time:"20:30",name:"Evening Yoga & Breathwork",trainer:"Priya Nair",room:"Studio C",spots:7,level:"All levels"}];
function toast(m){let t=document.getElementById("toast");if(!t){t=document.createElement("div");t.id="toast";document.body.appendChild(t)}t.textContent=m;t.classList.add("show");clearTimeout(t._h);t._h=setTimeout(()=>t.classList.remove("show"),3200)}
function store(k,v){try{localStorage.setItem("ff_"+k,JSON.stringify(v))}catch(e){}}
function read(k,d){try{const v=localStorage.getItem("ff_"+k);return v?JSON.parse(v):d}catch(e){return d}}
document.addEventListener("DOMContentLoaded",()=>{
 if(read("theme","dark")==="light")document.body.classList.add("light");
 const tb=document.getElementById("themeBtn");if(tb)tb.onclick=()=>{document.body.classList.toggle("light");store("theme",document.body.classList.contains("light")?"light":"dark");toast("Theme updated")};
 const bg=document.getElementById("burger");if(bg)bg.onclick=()=>document.getElementById("navLinks").classList.toggle("open");
 const yr=document.getElementById("yr");if(yr)yr.textContent=new Date().getFullYear();
 document.querySelectorAll("[data-toast]").forEach(b=>b.onclick=e=>{e.preventDefault();toast(b.dataset.toast)});
});
function pcard(p){const saved=read("saved",[]).includes(p.id);
 return `<article class="pcard"><div class="thumb" style="background:${p.grad}"><span class="tag">${p.cat}</span>${p.icon}</div>
 <div class="pbody"><div class="row sp"><span class="meta">⭐ ${p.rating} (${p.reviews.toLocaleString()})</span><span class="meta">${p.level} · ${p.weeks} weeks</span></div>
 <h3>${p.title}</h3><p class="meta">${p.desc}</p><p class="meta">Coach: <b>${p.trainer}</b> · ~${p.cal} kcal/session</p>
 <div class="row sp mt" style="margin-top:auto"><span class="price">$${p.price} <s>$${p.old}</s></span>
 <span class="row"><button class="chip" onclick="toggleSave(${p.id},this)">${saved?"♥ Saved":"♡ Save"}</button>
 <a class="btn small" href="program.html?id=${p.id}">View</a></span></div></div></article>`}
function toggleSave(id,btn){let s=read("saved",[]);if(s.includes(id)){s=s.filter(x=>x!==id);btn.textContent="♡ Save";toast("Removed from saved programs")}else{s.push(id);btn.textContent="♥ Saved";toast("Saved to your dashboard ♥")}store("saved",s)}
function validEmail(e){return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e)}
