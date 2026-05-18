const startBtn = document.getElementById("startBtn");
const intro = document.getElementById("intro");
const terminal = document.getElementById("terminal");
const output = document.getElementById("output");

const text = `

SNOWFEET TERMINAL v1.0
----------------------------------------

Vážený týme Snowfeet*,
jmenuji se Kryštof Samuel Vraspír a rád bych se touto formou ucházel 
o pozici Marketing Managera vašeho atraktivního produktu.

Marketing, branding a grafický design jsou oblastí, 
ve které se dlouhodobě profesně pohybuji, a která je zároveň 
i mým koníčkem. Prošel jsem firmami v B2B i B2C segmentu, mám zkušenosti 
s digitálním i offline mkt. prostředím, rebrandingem, budováním nových 
značek i přípravou kampaní od prvotního nápadu až po finální realizaci.

Umím propojit kreativitu, strategické uvažování i práci s daty. 
Mám zkušenosti s tvorbou kreativ, redesignem značek i produktů, 
průzkumy trhu a hlubšími výzkumy, výkonnostním marketingem, online 
i offline formáty a dobře rozumím také fungování marketingových agentur, 
se kterými dokážu efektivně spolupracovat. Díky zkušenostem z obchodu vím, 
jak důležité je propojení marketingu, PR, obchodu i dalších oddělení, 
aby značka rostla smysluplně a s reálným dopadem.

Výhodou je pro mne také schopnost tvorby multimediálního obsahu, 
ať už to jsou videa, statické vektory/rastry či 2D a 3D vizualizace. 
Rád sleduji aktuální trendy a moderní nástroje v oblasti mkt. komunikací 
a snažím se o jejich implementaci do pracovních postupů, a to samozřejmě 
včetně pokročilé umělé inteligence. Týmová spolupráce je pro mě zásadní, 
stejně jako schopnost převzít odpovědnost a pracovat samostatně.

Značky mě baví tvořit, rozvíjet a posouvat. Snowfeet* mne velice zaujal 
díky mé vášni ke sportovním aktivitám a originálním produktům. Věřím tedy, 
že jsem správný kandidát na tuto vypsanou pozici a rád bych byl součástí 
dalšího růstu značky. 

Děkuji za Váš čas a těším se na možnost osobního setkání.

S pozdravem
Kryštof Samuel Vraspír
+420 739 118 878

`;

let i = 0;

function typeWriter() {

  if (i < text.length) {
    output.innerHTML += text.charAt(i);
    i++;

    let speed = 18;

    if (text.charAt(i) === ".") {
      speed = 50;
    }

    setTimeout(typeWriter, speed);
  }
}

function startExperience() {
  intro.style.display = "none";
  terminal.classList.remove("hidden");

  typeWriter();
}

startBtn.addEventListener("click", startExperience);

document.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    startExperience();
  }
});



const canvas = document.getElementById("snow");
const ctx = canvas.getContext("2d");

canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

const snowflakes = [];

for (let i = 0; i < 120; i++) {
  snowflakes.push({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    size: Math.random() * 4 + 1,
    speed: Math.random() * 1 + 0.3
  });
}

function drawSnow() {

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = "white";
  ctx.font = "18px monospace";

  snowflakes.forEach((flake) => {

    ctx.fillText("*", flake.x, flake.y);

    flake.y += flake.speed;

    if (flake.y > canvas.height) {
      flake.y = -10;
      flake.x = Math.random() * canvas.width;
    }

  });

  requestAnimationFrame(drawSnow);
}

drawSnow();

window.addEventListener("resize", () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});