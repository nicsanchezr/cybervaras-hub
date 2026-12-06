/* CyberVaras v2 — efectos solo en la portada; respetan prefers-reduced-motion */
(function () {
  var reduce = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  var typing = document.getElementById("typing-text");
  if (typing) {
    var text = "root@cybervaras:~$ ./init_system.sh_";
    if (reduce) { typing.textContent = text; }
    else {
      var i = 0;
      (function tick() { if (i < text.length) { typing.textContent += text.charAt(i++); setTimeout(tick, 90); } })();
    }
  }

  var canvas = document.getElementById("matrix-canvas");
  if (canvas && !reduce) {
    var ctx = canvas.getContext("2d");
    var alphabet = "アァカサタナハマヤャラワガザダバパイィキシチニヒミリウゥクスツヌフムユュルエェケセテネヘメレオォコソトノホモヨョロABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    var size = 16, drops = [], timer = null;
    function resize() {
      canvas.width = canvas.offsetWidth; canvas.height = canvas.offsetHeight;
      drops = []; for (var x = 0; x < canvas.width / size; x++) drops[x] = 1;
    }
    function draw() {
      ctx.fillStyle = "rgba(0,0,0,0.05)"; ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = "#0F0"; ctx.font = size + "px monospace";
      for (var i = 0; i < drops.length; i++) {
        ctx.fillText(alphabet.charAt(Math.floor(Math.random() * alphabet.length)), i * size, drops[i] * size);
        if (drops[i] * size > canvas.height && Math.random() > 0.975) drops[i] = 0;
        drops[i]++;
      }
    }
    function start() { if (!timer) timer = setInterval(draw, 40); }
    function stop() { clearInterval(timer); timer = null; }
    resize(); start();
    window.addEventListener("resize", resize);
    document.addEventListener("visibilitychange", function () { document.hidden ? stop() : start(); });
  }

  /* correo de contacto ofuscado (evita scrapers simples). Cambia estos dos valores si lo necesitas. */
  var mail = document.getElementById("mail-link");
  if (mail) {
    var addr = mail.getAttribute("data-u") + "@" + mail.getAttribute("data-d");
    mail.href = "mailto:" + addr + "?subject=" + encodeURIComponent(mail.getAttribute("data-s") || "");
    mail.textContent = addr;
  }
})();
