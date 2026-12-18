(function(){
  // Change name, from, msg and photos here
  var DEFAULTS = {
    name: "Ather",
    from: "Noor Anum",
    msg: "Finally, it's my pasandida mard's birthday! Happy Birthday meri jaan.\nThe whole sky is lighting up with fireworks right now, but honestly, it's nothing compared to the way you light up my entire soul.\nYou are my soulmate, my ultimate peace and the love of my life.\nNovember 12th will always be my favorite day, because the universe blessed me with you.\nMy biggest, most heartfelt dua for you today is that your life remains as beautiful and radiant as your heart. May Allah bless us with a lifetime of togetherness, protect our love from every evil eye and grant you endless health, success and pure joy.\nThank you for holding my hand, for being my safe haven and for loving me so deeply. You have my whole heart today, tomorrow, and for all the forevers to come.\nAllah tumhein hamesha khush rakhe, har dua qabool kare aur tumhari zindagi mohabbat aur sukoon se bhar de. Tum meri duniya ka sabse pyara hissa ho.\nHappy Birthday, my handsome king, my entire world.",
    photos: ["images/photo1.jpg", "images/photo2.jpg", "images/photo3.jpg", "images/photo4.jpg", "images/photo5.jpg"]
  };
  var KEY = "small-surprise-ather-v2";
  var cfg = load();
  var app = document.getElementById("app");
  function $(s){ return document.querySelector(s); }

  function load(){
    try{
      var raw = localStorage.getItem(KEY);
      if(raw){ var o = JSON.parse(raw); return Object.assign({}, DEFAULTS, o); }
    }catch(e){}
    return Object.assign({}, DEFAULTS);
  }
  function save(){ try{ localStorage.setItem(KEY, JSON.stringify(cfg)); }catch(e){} }

  /* ---------- audio ---------- */
  var ac = null, master = null, soundOn = false, loopTimer = null;
  var TUNE = [[392,.75],[392,.25],[440,1],[392,1],[523,1],[494,2],
              [392,.75],[392,.25],[440,1],[392,1],[587,1],[523,2],
              [392,.75],[392,.25],[784,1],[659,1],[523,1],[494,1],[440,1],
              [698,.75],[698,.25],[659,1],[523,1],[587,1],[523,2]];
  function ensureAC(){
    try{
      if(!ac){
        var C = window.AudioContext || window.webkitAudioContext;
        if(!C) return false;
        ac = new C(); master = ac.createGain(); master.gain.value = .9; master.connect(ac.destination);
      }
      if(ac.state === "suspended") ac.resume();
      return true;
    }catch(e){ return false; }
  }
  function tone(freq, t, dur){
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = "sine"; o.frequency.value = freq;
    g.gain.setValueAtTime(0, t);
    g.gain.linearRampToValueAtTime(.085, t + .02);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(master); o.start(t); o.stop(t + dur + .05);
    var o2 = ac.createOscillator(), g2 = ac.createGain();
    o2.type = "sine"; o2.frequency.value = freq * 2;
    g2.gain.setValueAtTime(0, t); g2.gain.linearRampToValueAtTime(.02, t + .02); g2.gain.exponentialRampToValueAtTime(.0001, t + dur * .6);
    o2.connect(g2); g2.connect(master); o2.start(t); o2.stop(t + dur);
  }
  function playTune(){
    if(!soundOn || !ensureAC()) return;
    var t = ac.currentTime + .05, beat = .5;
    TUNE.forEach(function(n){ tone(n[0], t, Math.max(n[1]*beat*1.5, .4)); t += n[1]*beat; });
  }
  function setSound(on){
    soundOn = on;
    $("#snd").classList.toggle("muted", !on);
    clearInterval(loopTimer);
    if(on){ ensureAC(); playTune(); loopTimer = setInterval(playTune, 14500); }
  }
  function noise(dur, type, f0, f1, vol){
    if(!soundOn || !ensureAC()) return;
    var n = Math.floor(ac.sampleRate * dur), buf = ac.createBuffer(1, n, ac.sampleRate), d = buf.getChannelData(0);
    for(var i=0;i<n;i++) d[i] = (Math.random()*2-1) * Math.pow(1 - i/n, 2);
    var src = ac.createBufferSource(); src.buffer = buf;
    var f = ac.createBiquadFilter(); f.type = type; f.frequency.setValueAtTime(f0, ac.currentTime);
    f.frequency.exponentialRampToValueAtTime(f1, ac.currentTime + dur);
    var g = ac.createGain(); g.gain.value = vol;
    src.connect(f); f.connect(g); g.connect(master); src.start();
  }
  function sfxPop(){ noise(.14, "bandpass", 1800, 500, .5); }
  function sfxBlow(){ noise(.9, "lowpass", 2200, 300, .35); }
  $("#snd").addEventListener("click", function(){ setSound(!soundOn); });

  /* ---------- confetti ---------- */
  var confettiRaf = 0;
  function confetti(){
    var c = $("#confetti"), r = app.getBoundingClientRect(), dpr = Math.min(window.devicePixelRatio || 1, 2);
    c.width = r.width * dpr; c.height = r.height * dpr;
    var ctx = c.getContext("2d"); ctx.scale(dpr, dpr);
    var cols = ["#e9b04b","#d8645a","#f3c4b6","#fff3e0","#c98b5a","#8fae8b"], ps = [];
    for(var i=0;i<130;i++) ps.push({x:Math.random()*r.width, y:-20-Math.random()*r.height*.5, vx:(Math.random()-.5)*2, vy:2+Math.random()*3.5,
      w:5+Math.random()*6, h:8+Math.random()*7, a:Math.random()*6, va:(Math.random()-.5)*.25, c:cols[i%cols.length]});
    var start = performance.now();
    cancelAnimationFrame(confettiRaf);
    (function frame(now){
      var t = now - start;
      ctx.clearRect(0, 0, r.width, r.height);
      ps.forEach(function(p){
        p.x += p.vx; p.y += p.vy; p.a += p.va; p.vy += .015;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c;
        ctx.globalAlpha = Math.max(0, 1 - Math.max(0, t - 2600) / 900);
        ctx.fillRect(-p.w/2, -p.h/2, p.w, p.h); ctx.restore();
      });
      if(t < 3500) confettiRaf = requestAnimationFrame(frame); else ctx.clearRect(0, 0, r.width, r.height);
    })(start);
  }

  /* ---------- scene control ---------- */
  var cur = "start";
  function go(id){
    if(id === "photo" && !cfg.photos.length) id = "moments";
    cur = id;
    document.querySelectorAll(".stage").forEach(function(s){ s.classList.toggle("active", s.id === "s-" + id); });
    if(id === "balloons") setupBalloons();
    if(id === "cake") setupCake();
    if(id === "photo") setupPhoto();
    if(id === "moments") setupMoments();
    if(id === "envelope") setupEnvelope();
    if(id === "love") setupLove();
  }

  /* ---------- balloons ---------- */
  var BCOL = ["#d8645a","#e9b04b","#ef8f7a","#e6a3a0","#c98b5a"];
  var BPOS = [[14,20],[60,12],[38,40],[10,52],[63,50]];
  function balloonSVG(c){
    return '<svg viewBox="0 0 64 110" width="64" height="110" aria-hidden="true"><path d="M32 2C14 2 4 18 4 34c0 20 16 36 28 40 12-4 28-20 28-40C60 18 50 2 32 2z" fill="'+c+'"/><path d="M26 74l6 8 6-8z" fill="'+c+'"/><path d="M32 82c-6 10 6 16 0 26" stroke="rgba(124,58,40,.4)" fill="none" stroke-width="1.4"/><ellipse cx="20" cy="26" rx="6" ry="11" fill="#fff" opacity=".35" transform="rotate(20 20 26)"/></svg>';
  }
  var left = 0;
  function setupBalloons(){
    var L = $("#balloonLayer"); L.innerHTML = ""; left = BPOS.length;
    BPOS.forEach(function(p, i){
      var b = document.createElement("button");
      b.type = "button"; b.className = "balloon"; b.setAttribute("aria-label", "Pop balloon");
      b.style.left = p[0] + "%"; b.style.top = p[1] + "%"; b.style.animationDelay = (-i*.7) + "s";
      b.innerHTML = balloonSVG(BCOL[i % BCOL.length]);
      b.addEventListener("click", function(){ pop(b, BCOL[i % BCOL.length]); });
      L.appendChild(b);
    });
  }
  function pop(b, color){
    if(b.dataset.done) return; b.dataset.done = "1";
    var L = $("#balloonLayer"), lr = L.getBoundingClientRect(), br = b.getBoundingClientRect();
    var cx = br.left - lr.left + 32, cy = br.top - lr.top + 36;
    sfxPop();
    for(var i=0;i<12;i++){
      var s = document.createElement("span"); s.className = "bit"; s.style.background = i%3 ? color : "#fff3e0";
      s.style.left = cx + "px"; s.style.top = cy + "px"; L.appendChild(s);
      var a = (Math.PI*2*i)/12 + Math.random()*.4, d = 36 + Math.random()*40;
      var an = s.animate([{transform:"translate(0,0) scale(1)",opacity:1},{transform:"translate("+Math.cos(a)*d+"px,"+(Math.sin(a)*d+18)+"px) scale(.2)",opacity:0}], {duration:650, easing:"ease-out"});
      an.onfinish = (function(el){ return function(){ el.remove(); }; })(s);
    }
    b.remove();
    left--;
    if(left === 0) setTimeout(function(){ if(cur === "balloons") go("cake"); }, 900);
  }

  /* ---------- cake ---------- */
  var blown = false;
  function setupCake(){
    blown = false; $("#cakeHint").textContent = "tap to blow the candles";
    var g = $("#candles"), xs = [68, 89, 110, 131, 152], html = "";
    xs.forEach(function(x, i){
      var col = i % 2 ? "#f4b3b7" : "#fff3e0";
      html += '<rect x="'+(x-3)+'" y="70" width="6" height="28" rx="2" fill="'+col+'"/><rect x="'+(x-3)+'" y="78" width="6" height="3" fill="#e9b04b" opacity=".7"/>' +
        '<g class="flame" id="fl'+i+'"><ellipse cx="'+x+'" cy="60" rx="5" ry="9" fill="#f6b73c"/><ellipse cx="'+x+'" cy="63" rx="2.4" ry="5" fill="#fff0c4"/></g>' +
        '<circle class="wisp" id="wp'+i+'" cx="'+x+'" cy="56" r="5" fill="#b59a8c"/>';
    });
    g.innerHTML = html;
  }
  $("#cakeBtn").addEventListener("click", function(){
    if(blown) return; blown = true;
    $("#cakeHint").textContent = "make a wish";
    sfxBlow();
    for(var i=0;i<5;i++){ (function(i){ setTimeout(function(){
      var f = $("#fl"+i), w = $("#wp"+i); if(f) f.classList.add("out"); if(w) w.classList.add("go");
    }, 200 + i*170); })(i); }
    setTimeout(confetti, 1100);
    setTimeout(function(){ if(cur === "cake") go("photo"); }, 3400);
  });

  /* ---------- photo reveal ---------- */
  var pIdx = 0;
  function setupPhoto(){ pIdx = 0; showPhoto(); }
  function showPhoto(){
    var h = $("#revealHolder"); h.innerHTML = "";
    var f = document.createElement("div"); f.className = "frame";
    var im = document.createElement("img"); im.alt = "A memory together"; im.src = cfg.photos[pIdx];
    f.appendChild(im); h.appendChild(f);
  }
  $("#reveal").addEventListener("click", function(){
    pIdx++;
    if(pIdx >= cfg.photos.length) go("moments"); else showPhoto();
  });

  /* ---------- polaroids ---------- */
  var CAPS = ["my favorite", "my king", "my jaan", "my world", "my sukoon"];
  var order = [], cards = [];
  function setupMoments(){
    var st = $("#stack"); st.innerHTML = ""; cards = [];
    var n = cfg.photos.length ? Math.min(cfg.photos.length, 5) : 3;
    for(var i=0;i<n;i++){
      var c = document.createElement("div"); c.className = "pol";
      var inner = '<div class="img">';
      if(cfg.photos[i]) inner += '<img alt="Memory '+(i+1)+'" src="'+cfg.photos[i]+'">';
      else inner += '<svg width="46" height="46" viewBox="0 0 24 24" fill="#fff3e6" opacity=".85"><path d="M12 21s-7.5-4.6-9.6-9.2C.8 8 3 4.5 6.5 4.5c2 0 3.7 1.1 5.5 3.2 1.8-2.1 3.5-3.2 5.5-3.2 3.5 0 5.7 3.5 4.1 7.3C19.5 16.4 12 21 12 21z"/></svg>';
      inner += '</div><div class="cap">'+CAPS[i % CAPS.length]+'</div>';
      c.innerHTML = inner;
      c.addEventListener("click", (function(card){ return function(){ if(card === order[0]) flick(); }; })(c));
      st.appendChild(c); cards.push(c);
    }
    order = cards.slice(); layout();
  }
  var ROT = ["rotate(-3deg)", "rotate(6deg) translate(10px,6px)", "rotate(-9deg) translate(-10px,10px)"];
  function layout(){
    order.forEach(function(c, i){
      c.style.zIndex = String(order.length - i);
      c.style.transform = ROT[Math.min(i, 2)];
      c.style.opacity = i > 2 ? "0" : "1";
    });
  }
  var flicking = false;
  function flick(){
    if(flicking) return; flicking = true;
    var top = order[0];
    top.style.transform = "translateX(130%) rotate(22deg)";
    setTimeout(function(){
      top.style.transition = "none";
      order.push(order.shift()); layout();
      void top.offsetWidth; top.style.transition = ""; flicking = false;
    }, 380);
  }
  $("#momentsNext").addEventListener("click", function(){ go("envelope"); });

  /* ---------- envelope + letter ---------- */
  function setupEnvelope(){
    var env = $("#env");
    env.className = "env"; env.style.pointerEvents = "";
    $("#letter").classList.remove("show");
    $("#s-envelope").classList.remove("done");
    $("#envHint").style.opacity = 1;
    $("#letterTo").textContent = cfg.name;
    $("#letterFrom").textContent = "From, " + cfg.from;
    var body = $("#letterBody"); body.innerHTML = "";
    cfg.msg.split(/\n+/).forEach(function(line){
      var p = document.createElement("p"); p.textContent = line; body.appendChild(p);
    });
    opened = false;
  }
  var opened = false;
  $("#env").addEventListener("click", function(){
    if(opened) return; opened = true;
    var env = $("#env"); $("#envHint").style.opacity = 0;
    env.classList.add("open");
    setTimeout(function(){ env.classList.add("peek"); }, 550);
    setTimeout(function(){
      env.classList.add("gone");
      var L = $("#letter"); L.classList.add("show");
      document.querySelectorAll("#letter p").forEach(function(p, i){ p.style.animationDelay = (.5 + i*.5) + "s"; });
      confetti();
      var total = (.5 + document.querySelectorAll("#letter p").length*.5) * 1000;
      setTimeout(function(){ $("#s-envelope").classList.add("done"); }, Math.min(total, 3600));
    }, 1250);
  });
  $("#replay").addEventListener("click", function(){ go("balloons"); });
  $("#more").addEventListener("click", function(){ go("love"); });
  $("#loveReplay").addEventListener("click", function(){ go("balloons"); });
  function setupLove(){
    var pre = $("#heartsPre"); pre.innerHTML = "";
    var seq = [0,1,2,3,4,5,6,5,4,3,2,1], n = 0;
    for(var c=0;c<3;c++) seq.forEach(function(k){
      var sp = document.createElement("span");
      sp.textContent = new Array(k*3+1).join(" ") + "\u2764\uFE0F I Love You \uD83D\uDC96";
      sp.style.animationDelay = (n++ * .12) + "s"; pre.appendChild(sp);
    });
    var rest = document.querySelectorAll("#s-love .ascii pre");
    rest.forEach(function(p){ p.style.opacity = 0; p.style.animation = "line .8s ease forwards"; p.style.animationDelay = (n*.12 + .3) + "s"; });
    $("#s-love").scrollTop = 0;
    setTimeout(confetti, 300);
  }

  /* ---------- start ---------- */
  function applyText(){ $("#forName").textContent = "For " + cfg.name; $("#cakeTitle").textContent = "Happy Birthday, " + cfg.name; }
  $("#openBtn").addEventListener("click", function(){ setSound(true); go("balloons"); });

  /* ---------- owner edit sheet (#edit) ---------- */
  function syncGear(){ $("#gear").hidden = location.hash !== "#edit"; if(location.hash !== "#edit") $("#sheet").hidden = true; }
  window.addEventListener("hashchange", syncGear); syncGear();
  $("#gear").addEventListener("click", function(){
    $("#f-name").value = cfg.name; $("#f-from").value = cfg.from; $("#f-msg").value = cfg.msg; $("#sheet").hidden = false;
  });
  $("#f-close").addEventListener("click", function(){ $("#sheet").hidden = true; });
  $("#f-clear").addEventListener("click", function(){ cfg.photos = []; $("#f-photos").value = ""; save(); });
  function shrink(file){
    return new Promise(function(res){
      var fr = new FileReader();
      fr.onload = function(){
        var im = new Image();
        im.onload = function(){
          var m = 900, k = Math.min(1, m / Math.max(im.width, im.height)), c = document.createElement("canvas");
          c.width = Math.round(im.width * k); c.height = Math.round(im.height * k);
          c.getContext("2d").drawImage(im, 0, 0, c.width, c.height);
          res(c.toDataURL("image/jpeg", .82));
        };
        im.onerror = function(){ res(null); };
        im.src = fr.result;
      };
      fr.onerror = function(){ res(null); };
      fr.readAsDataURL(file);
    });
  }
  $("#f-save").addEventListener("click", function(){
    cfg.name = $("#f-name").value.trim() || DEFAULTS.name;
    cfg.from = $("#f-from").value.trim() || DEFAULTS.from;
    cfg.msg = $("#f-msg").value.trim() || DEFAULTS.msg;
    var files = Array.prototype.slice.call($("#f-photos").files || [], 0, 5);
    Promise.all(files.map(shrink)).then(function(list){
      list = list.filter(Boolean);
      if(list.length) cfg.photos = list;
      save(); applyText(); $("#sheet").hidden = true; go("start");
    });
  });

  applyText();
})();