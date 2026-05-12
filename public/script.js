const socket = io();

const startButton = document.getElementById("startButton");

const pantallaInicio = document.getElementById("pantallaInicio");

const pantallaLobby = document.getElementById("pantallaLobby");

const adminButton = document.getElementById("adminButton");

const jugadorButton = document.getElementById("jugadorButton");

const adminLogin = document.getElementById("adminLogin");

const entrarAdmin = document.getElementById("entrarAdmin");

const adminCode = document.getElementById("adminCode");

const adminPanel = document.getElementById("adminPanel");

const crearSala = document.getElementById("crearSala");

const pantallaJugador = document.getElementById("pantallaJugador");

const unirseSala = document.getElementById("unirseSala");

const nombreJugador = document.getElementById("nombreJugador");

const codigoJugador = document.getElementById("codigoJugador");

const equipoJugador = document.getElementById("equipoJugador");

const pantallaBoton = document.getElementById("pantallaBoton");

const botonRojo = document.getElementById("botonRojo");

const sonidoBoton = document.getElementById("sonidoBoton");

const flashRojo = document.getElementById("flashRojo");

const listaRanking = document.getElementById("listaRanking");

const salaAdmin = document.getElementById("salaAdmin");

const codigoSalaGrande = document.getElementById("codigoSalaGrande");

const empezarJuego = document.getElementById("empezarJuego");

const adminLista1 = document.getElementById("adminLista1");

const adminLista2 = document.getElementById("adminLista2");

const adminLista3 = document.getElementById("adminLista3");

const adminLista4 = document.getElementById("adminLista4");

const siguientePregunta = document.getElementById("siguientePregunta");

const punto1 = document.getElementById("punto1");

const punto2 = document.getElementById("punto2");

const punto3 = document.getElementById("punto3");

const punto4 = document.getElementById("punto4");

let miNombre = "";

startButton.addEventListener("click", () => {

    pantallaInicio.style.display = "none";

    pantallaLobby.style.display = "flex";

});

adminButton.addEventListener("click", () => {

    adminLogin.style.display = "flex";

});

jugadorButton.addEventListener("click", () => {

    pantallaLobby.style.display = "none";

    pantallaJugador.style.display = "flex";

});

entrarAdmin.addEventListener("click", () => {

    if (adminCode.value === "licenciado123") {
        
        adminLogin.style.display = "none";

        pantallaLobby.style.display = "none";

        adminPanel.style.display = "flex";

    } else {

        alert("Código incorrecto ❌");

    }

});

crearSala.addEventListener("click", () => {

    const codigo = Math.floor(Math.random() * 9000) + 1000;

    codigoSalaGrande.textContent = `Sala: ${codigo}`;

    adminPanel.style.display = "none";

    salaAdmin.style.display = "block";

});

unirseSala.addEventListener("click", () => {

    const nombre = nombreJugador.value;

    miNombre = nombre;

    const codigo = codigoJugador.value;

    const equipo = equipoJugador.value;

    if (nombre === "" || codigo === "" || equipo === "") {

        alert("Completa todos los campos");

        return;

    }

    pantallaJugador.style.display = "none";

    pantallaBoton.style.display = "flex";

    socket.emit("nuevoJugador", {
        nombre,
        equipo
    });

    localStorage.setItem("equipoJugador", equipo);

});

botonRojo.addEventListener("click", () => {

    sonidoBoton.pause();

sonidoBoton.currentTime = 0;

sonidoBoton.play().catch(() => {});

    flashRojo.style.opacity = "0.35";

    setTimeout(() => {

        flashRojo.style.opacity = "0";

    }, 120);

    const equipo = equipoJugador.value || localStorage.getItem("equipoJugador");

    socket.emit("presionarBoton", {
        nombre: miNombre,
        equipo: equipo
    });

});

socket.on("actualizarRanking", (ranking) => {

    listaRanking.innerHTML = "";

    ranking.forEach((nombre) => {

        const jugador = document.createElement("li");

        jugador.textContent = nombre;

        listaRanking.appendChild(jugador);

    });

});

socket.on("actualizarEquipos", (equipos) => {

    adminLista1.innerHTML = "";

    adminLista2.innerHTML = "";

    adminLista3.innerHTML = "";

    adminLista4.innerHTML = "";

    equipos["1"].forEach((jugador) => {

        const li = document.createElement("li");

        li.textContent = jugador;

        adminLista1.appendChild(li);

    });

    equipos["2"].forEach((jugador) => {

        const li = document.createElement("li");

        li.textContent = jugador;

        adminLista2.appendChild(li);

    });

    equipos["3"].forEach((jugador) => {

        const li = document.createElement("li");

        li.textContent = jugador;

        adminLista3.appendChild(li);

    });

    equipos["4"].forEach((jugador) => {

        const li = document.createElement("li");

        li.textContent = jugador;

        adminLista4.appendChild(li);

    });

});

empezarJuego.addEventListener("click", () => {

    socket.emit("reiniciarJuego");

    window.open("/pregunta.html", "_blank");

});
siguientePregunta.addEventListener("click", () => {

    socket.emit("siguientePregunta");

});

punto1.addEventListener("click", () => {

    socket.emit("sumarPunto", "1");

});

punto2.addEventListener("click", () => {

    socket.emit("sumarPunto", "2");

});

punto3.addEventListener("click", () => {

    socket.emit("sumarPunto", "3");

});

punto4.addEventListener("click", () => {

    socket.emit("sumarPunto", "4");

});