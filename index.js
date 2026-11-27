
const anotarBtn = document.querySelector("button");
const puntajeJ1 = document.getElementById("puntaje-j1");
const puntajeJ2 = document.getElementById("puntaje-j2");

let scorerActual = 1;

let jugador1 = {
  puntaje: 0,
  puntos: 0,
  match: 0,
  setsGanados: 0,
};

let jugador2 = {
  puntaje: 0,
  puntos: 0,
  match: 0,
  setsGanados: 0,
};

anotarBtn.addEventListener("click", (e) => {
  e.preventDefault();

  let selectPlayer = Number(document.getElementById("select").value);

  // JUGADOR 1
  if (selectPlayer == 1) {
    switch (scorerActual) {

      case 1: {
        jugador1.puntos += 1;
        const s1 = document.getElementById("s1-j1");

        if (jugador1.puntos < 3) {
          jugador1.puntaje += 15;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

        } else if (jugador1.puntos == 3) {
          jugador1.puntaje += 10;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

        } else if (jugador1.puntos >= 4) {
          jugador1.puntaje += 10;
          jugador1.puntos++;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

          if (jugador1.puntos - jugador2.puntos >= 2 &&
              (jugador1.puntaje - jugador2.puntaje) >= 20) {

            jugador1.match++;
            jugador1.puntos = 0;
            jugador1.puntaje = 0;

            jugador2.puntaje = 0;
            jugador2.puntos = 0;

            puntajeJ1.textContent = `${jugador1.puntaje}`;
            puntajeJ2.textContent = `${jugador2.puntaje}`;
            s1.textContent = `${jugador1.match}`;
          }
        }

        if (jugador1.match >= 7) {
          jugador1.setsGanados += 1;
          jugador1.match = 0;
          scorerActual++;
        }

        break;
      }

      case 2: {
        jugador1.puntos += 1;
        const s2 = document.getElementById("s2-j1");

        if (jugador1.puntos < 3) {
          jugador1.puntaje += 15;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

        } else if (jugador1.puntos == 3) {
          jugador1.puntaje += 10;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

        } else if (jugador1.puntos >= 4) {
          jugador1.puntaje += 10;
          jugador1.puntos++;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

          if (jugador1.puntos - jugador2.puntos >= 2 &&
              (jugador1.puntaje - jugador2.puntaje) >= 20) {

            jugador1.match++;
            jugador1.puntos = 0;
            jugador1.puntaje = 0;

            jugador2.puntaje = 0;
            jugador2.puntos = 0;

            puntajeJ1.textContent = `${jugador1.puntaje}`;
            puntajeJ2.textContent = `${jugador2.puntaje}`;
            s2.textContent = `${jugador1.match}`;
          }
        }

        if (jugador1.match >= 7) {
          jugador1.setsGanados += 1;
          jugador1.match = 0;
          scorerActual++;
        }

        break;
      }

      case 3: {
        jugador1.puntos += 1;
        const s3 = document.getElementById("s3-j1");

        if (jugador1.puntos < 3) {
          jugador1.puntaje += 15;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

        } else if (jugador1.puntos == 3) {
          jugador1.puntaje += 10;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

        } else if (jugador1.puntos >= 4) {
          jugador1.puntaje += 10;
          jugador1.puntos++;
          puntajeJ1.textContent = `${jugador1.puntaje}`;

          if (jugador1.puntos - jugador2.puntos >= 2 &&
              (jugador1.puntaje - jugador2.puntaje) >= 20) {

            jugador1.match++;
            jugador1.puntos = 0;
            jugador1.puntaje = 0;

            jugador2.puntaje = 0;
            jugador2.puntos = 0;

            puntajeJ1.textContent = `${jugador1.puntaje}`;
            puntajeJ2.textContent = `${jugador2.puntaje}`;
            s3.textContent = `${jugador1.match}`;
          }
        }

        if (jugador1.match >= 7) {
          jugador1.setsGanados += 1;
          jugador1.match = 0;
          scorerActual++;

          if (jugador1.setsGanados > jugador2.setsGanados) {
            const ganador = document.getElementById("ganador");
            ganador.textContent = `¡Tenemos un ganador! Felicidades Roger`;
          }
        }

        break;
      }

      default:
        break;
    }

  // JUGADOR 2
  } else {
    switch (scorerActual) {

      case 1: {
        jugador2.puntos += 1;
        const s1 = document.getElementById("s1-j2");

        if (jugador2.puntos < 3) {
          jugador2.puntaje += 15;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

        } else if (jugador2.puntos == 3) {
          jugador2.puntaje += 10;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

        } else if (jugador2.puntos >= 4) {
          jugador2.puntaje += 10;
          jugador2.puntos++;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

          if (jugador2.puntos - jugador1.puntos >= 2 &&
              (jugador2.puntaje - jugador1.puntaje) >= 20) {

            jugador2.match++;
            jugador2.puntos = 0;
            jugador2.puntaje = 0;

            jugador1.puntaje = 0;
            jugador1.puntos = 0;

            puntajeJ2.textContent = `${jugador2.puntaje}`;
            puntajeJ1.textContent = `${jugador1.puntaje}`;
            s1.textContent = `${jugador2.match}`;
          }
        }

        if (jugador2.match >= 7) {
          jugador2.setsGanados += 1;
          jugador2.match = 0;
          scorerActual++;
        }

        break;
      }

      case 2: {
        jugador2.puntos += 1;
        const s2 = document.getElementById("s2-j2");

        if (jugador2.puntos < 3) {
          jugador2.puntaje += 15;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

        } else if (jugador2.puntos == 3) {
          jugador2.puntaje += 10;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

        } else if (jugador2.puntos >= 4) {
          jugador2.puntaje += 10;
          jugador2.puntos++;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

          if (jugador2.puntos - jugador1.puntos >= 2 &&
              (jugador2.puntaje - jugador1.puntaje) >= 20) {

            jugador2.match++;
            jugador2.puntos = 0;
            jugador2.puntaje = 0;

            jugador1.puntaje = 0;
            jugador1.puntos = 0;

            puntajeJ2.textContent = `${jugador2.puntaje}`;
            puntajeJ1.textContent = `${jugador1.puntaje}`;
            s2.textContent = `${jugador2.match}`;
          }
        }

        if (jugador2.match >= 7) {
          jugador2.setsGanados += 1;
          jugador2.match = 0;
          scorerActual++;
        }

        break;
      }

      case 3: {
        jugador2.puntos += 1;
        const s3 = document.getElementById("s3-j2");

        if (jugador2.puntos < 3) {
          jugador2.puntaje += 15;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

        } else if (jugador2.puntos == 3) {
          jugador2.puntaje += 10;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

        } else if (jugador2.puntos >= 4) {
          jugador2.puntaje += 10;
          jugador2.puntos++;
          puntajeJ2.textContent = `${jugador2.puntaje}`;

          if (jugador2.puntos - jugador1.puntos >= 2 &&
              (jugador2.puntaje - jugador1.puntaje) >= 20) {

            jugador2.match++;
            jugador2.puntos = 0;
            jugador2.puntaje = 0;

            jugador1.puntaje = 0;
            jugador1.puntos = 0;

            puntajeJ2.textContent = `${jugador2.puntaje}`;
            puntajeJ1.textContent = `${jugador1.puntaje}`;
            s3.textContent = `${jugador2.match}`;
          }
        }

        if (jugador2.match >= 7) {
          jugador2.setsGanados += 1;
          jugador2.match = 0;
          scorerActual++;

          if (jugador2.setsGanados > jugador1.setsGanados) {
            const ganador = document.getElementById("ganador");
            ganador.textContent = `¡Tenemos un ganador! Felicidades Cabal`;
          }
        }

        break;
      }

      default:
        break;
    }
  }
});
