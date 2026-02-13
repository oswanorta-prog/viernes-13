document.addEventListener("DOMContentLoaded", function () {

  const startBtn = document.getElementById("startBtn");
  const poemContainer = document.getElementById("poem");

  const text = `Apenas van unos días desde que apareciste,
pero te juro que no puedo sacar de mi mente tus ojos
(parecen piedras preciosas, brillan increíble),
ese pelo espectacular y... bueno,
esos labios que tientan a cualquiera.
Eres una morenita demasiado fascinante.

A veces me pongo a pensar en el momento en que nos vimos
y lo tengo claro:
si la vida me diera la oportunidad de escoger a alguien
para cruzármela otra vez y que me diga
que le quite el número jajajaja,
te lo aseguro que te escogería a ti
1 millón de veces.

Lindo viernes,
ojalá nos veamos pronto. ❤️`;

  startBtn.addEventListener("click", function () {

    startBtn.style.display = "none";
    poemContainer.classList.remove("hidden");
    poemContainer.classList.add("show");

    typeWriter(text, poemContainer, 35);

  });

  function typeWriter(text, element, speed) {
    let i = 0;
    element.innerHTML = "";

    function typing() {
      if (i < text.length) {

        if (text.charAt(i) === "\n") {
          element.innerHTML += "<br>";
        } else {
          element.innerHTML += text.charAt(i);
        }

        i++;
        setTimeout(typing, speed);
      }
    }

    typing();
  }

});