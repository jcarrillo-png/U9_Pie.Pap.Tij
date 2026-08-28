let victoriasUsuario = 0;
let victoriasMaquina = 0;

while (victoriasUsuario < 3 && victoriasMaquina < 3) {

  let jugadaInput = prompt("Elige: Piedra, Papel o Tijera");

  if (jugadaInput === null) {
    alert("Torneo cancelado.");
    break;
  }

  let jugada = jugadaInput.trim().toLowerCase();

  if (jugada !== "piedra" && jugada !== "papel" && jugada !== "tijera") {
    alert('Entrada inválida. Ingresá "Piedra", "Papel" o "Tijera".');
    continue; 
  }

  let azar = Math.random();
  let jugadaMaquina = "";
  if (azar < 0.33) {
    jugadaMaquina = "piedra";
  } else if (azar < 0.66) {
    jugadaMaquina = "papel";
  } else {
    jugadaMaquina = "tijera";
  }

  console.log(`La máquina eligió: ${jugadaMaquina}`);

  let resultadoRonda = "";

  if (jugada === jugadaMaquina) {
    resultadoRonda = "Empate en esta ronda";
  } else {
    let usuarioGana =
      (jugada === "piedra" && jugadaMaquina === "tijera") ||
      (jugada === "papel" && jugadaMaquina === "piedra") ||
      (jugada === "tijera" && jugadaMaquina === "papel");

    usuarioGana ? victoriasUsuario++ : victoriasMaquina++;
    resultadoRonda = usuarioGana ? "Ganaste la ronda" : "Ganó la máquina esta ronda";
  }

  alert(`Vos: ${jugada}\nMáquina: ${jugadaMaquina}\n\n${resultadoRonda}\n\nMarcador -> Vos: ${victoriasUsuario} | Máquina: ${victoriasMaquina}`);
}

let mensajeFinal = victoriasUsuario === 3
  ? `🎉 ¡Ganaste el torneo ${victoriasUsuario} a ${victoriasMaquina}!`
  : `😢 Ganó la máquina el torneo ${victoriasMaquina} a ${victoriasUsuario}.`;

alert(mensajeFinal);