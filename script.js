document.addEventListener("DOMContentLoaded",()=>{
const $=s=>document.querySelector(s);
const screens=[...document.querySelectorAll(".screen")];
const bgMusic=$("#bgMusic"); let currentPhoto=0, videoIndex=0, typingToken=0;
function showScreen(id){screens.forEach(s=>s.classList.toggle("active",s.id===id));window.scrollTo(0,0);if(id!=="videoScreen")$("#loveVideo").pause()}
function playMusic(){bgMusic.play().catch(()=>{})}
$("#welcomeMessage").textContent=CONFIG.messages.welcome;
bgMusic.volume=.7;$("#volumeControl").value=".7";
$("#startBtn").onclick=()=>{playMusic();showScreen("envelope")};
$("#envelopeBox").onclick=async()=>{const e=$("#envelopeBox .envelope");if(e.classList.contains("is-open"))return;e.classList.add("is-open");await new Promise(r=>setTimeout(r,850));showScreen("passwordScreen");$("#passwordInput").focus()};
function unlock(){const value=$("#passwordInput").value.trim();if(value===CONFIG.password){$("#passwordError").textContent="";$("#passwordInput").value="";showScreen("timelineScreen")}else{$("#passwordError").textContent="Wrong password ❤️";$("#passwordInput").focus()}}
$("#passwordBtn").onclick=unlock;$("#passwordInput").onkeydown=e=>{if(e.key==="Enter")unlock()};

const timeline=$("#timeline");
CONFIG.timeline.forEach(item=>{const c=document.createElement("article");c.className="timelineCard";c.innerHTML=`<h3>${item.date}</h3><p>${item.event}</p>`;timeline.append(c)});
$("#timelineNext").onclick=()=>showScreen("galleryScreen");

const gallery=$("#gallery"),dots=$("#galleryDots");
CONFIG.gallery.forEach((src,i)=>{const card=document.createElement("div");card.className="gallery-card"+(i===0?" active":"");const img=document.createElement("img");img.src=src;img.alt=`Memory ${i+1}`;const cap=document.createElement("div");cap.className="gallery-caption";cap.textContent=CONFIG.captions[i]||"";card.append(img,cap);gallery.append(card);const d=document.createElement("button");d.className="gallery-dot"+(i===0?" active":"");d.onclick=()=>setPhoto(i);dots.append(d)});
const cards=[...gallery.querySelectorAll(".gallery-card")], dotEls=[...dots.querySelectorAll(".gallery-dot")];
function setPhoto(i){currentPhoto=(i+CONFIG.gallery.length)%CONFIG.gallery.length;cards.forEach((c,n)=>c.classList.toggle("active",n===currentPhoto));dotEls.forEach((d,n)=>d.classList.toggle("active",n===currentPhoto))}
$("#galleryPrev").onclick=()=>setPhoto(currentPhoto-1);$("#galleryNext").onclick=()=>setPhoto(currentPhoto+1);$("#galleryNextSection").onclick=()=>{videoIndex=0;loadVideo();showScreen("videoScreen")};

const video=$("#loveVideo");
function loadVideo(){video.src=CONFIG.videos[videoIndex];video.load();$("#videoCaption").textContent=CONFIG.videoCaptions[videoIndex]||"";$("#videoCount").textContent=`${videoIndex+1} / ${CONFIG.videos.length}`}
$("#videoPrev").onclick=()=>{videoIndex=(videoIndex-1+CONFIG.videos.length)%CONFIG.videos.length;loadVideo()};
$("#videoNextBtn").onclick=()=>{videoIndex=(videoIndex+1)%CONFIG.videos.length;loadVideo()};
$("#videoNext").onclick=()=>{showScreen("letterScreen");typeWriter()};

async function typeWriter(){const token=++typingToken;const target=$("#typewriter"),cursor=$(".cursor");target.innerHTML="";cursor.style.opacity="1";$("#letterNext").classList.add("hidden");for(const line of CONFIG.messages.romanticLetter){if(token!==typingToken)return;const div=document.createElement("div");div.className="letter-line";target.append(div);for(const ch of line){if(token!==typingToken)return;div.textContent+=ch;await new Promise(r=>setTimeout(r,14))}await new Promise(r=>setTimeout(r,220))}cursor.style.opacity="0";$("#letterNext").classList.remove("hidden")}
$("#letterNext").onclick=()=>showScreen("finalScreen");
$("#replayBtn").onclick=()=>{$("#envelopeBox .envelope").classList.remove("is-open");$("#passwordError").textContent="";$("#passwordInput").value="";video.pause();video.currentTime=0;setPhoto(0);showScreen("landing")};

$("#playMusic").onclick=playMusic;$("#pauseMusic").onclick=()=>bgMusic.pause();$("#muteMusic").onclick=()=>{bgMusic.muted=!bgMusic.muted;$("#muteMusic").textContent=bgMusic.muted?"🔇":"🔊"};$("#volumeControl").oninput=e=>bgMusic.volume=Number(e.target.value);
function heart(){const h=document.createElement("span");h.className="heart-particle";h.textContent=Math.random()>.5?"❤":"♡";h.style.left=Math.random()*100+"%";h.style.fontSize=12+Math.random()*18+"px";h.style.animationDuration=8+Math.random()*8+"s";h.style.setProperty("--drift",(-80+Math.random()*160)+"px");$("#floatingHearts").append(h);setTimeout(()=>h.remove(),17000)}
for(let i=0;i<10;i++)setTimeout(heart,i*400);setInterval(heart,1250);
});