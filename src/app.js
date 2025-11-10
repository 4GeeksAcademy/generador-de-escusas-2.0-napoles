window.onload = function () {
 
  let who = ['Donald Trump', 'el loco del barrio', 'Pedro Sánchez', 'el Chavo del Ocho'];
  let action = ['detuvo', 'extraditó', 'subió los impuestos', 'aplicó amnistía'];
  let what = ['la ley', 'el referéndum', 'la constitución'];
  let when = ['durante las elecciones', 'en plena campaña', 'cuando nadie lo veía', 'mientras hacía caca', 'cuando le dispararon'];

  function createRandom(max) {
    return Math.floor(Math.random() * max);
  }

  function generateExcuse() {
    let randomWho = createRandom(who.length);
    let randomAction = createRandom(action.length);
    let randomWhat = createRandom(what.length);
    let randomWhen = createRandom(when.length);

    let excuse = `${who[randomWho]} ${action[randomAction]} ${what[randomWhat]} ${when[randomWhen]}`;
    document.getElementById("excuse").innerText = excuse;
    console.log(excuse);
  }

  document.getElementById("generate").addEventListener("click", generateExcuse);
  };