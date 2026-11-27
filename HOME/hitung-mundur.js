/* Hitungan mundur bersama — animasi & bunyi SAMA dengan hitungan 3-2-1 di halaman pertama.
   Pakai: hitungMundur(5, () => { location.href = "..."; });  */
function hitungMundur(dari, selesai, label) {
  if (document.getElementById("cdn")) return;           // cegah dobel
  const box = document.createElement("div");
  box.className = "cdn"; box.id = "cdn"; box.setAttribute("aria-live", "assertive");
  box.innerHTML = '<p class="cdl"></p><div class="cdw"><i class="rg"></i><b></b></div>';
  box.querySelector(".cdl").textContent = label || "A Surprise Just for You";
  document.body.appendChild(box);
  const num = box.querySelector("b"), rg = box.querySelector(".rg");

  let ac; try { ac = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) {}
  const tone = (f, d, type, v) => {
    if (!ac) return;
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.value = f;
    g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0001, t + d);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + d);
  };
  const restart = (el, cls) => { el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls); };

  let n = dari;
  (function step() {
    if (n > 0) {
      num.textContent = n; restart(num, "pop"); restart(rg, "go");
      tone(n === 1 ? 988 : 740, .4, "triangle", .13); tone(n === 1 ? 1976 : 1480, .25, "sine", .04);
      n--; setTimeout(step, 1000);
    } else if (selesai) selesai();
  })();
}
