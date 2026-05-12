const express = require("express");

const app = express();

const http = require("http");

const server = http.createServer(app);

const { Server } = require("socket.io");

const io = new Server(server);

app.use(express.static("public"));

let ranking = [];

let jugadores = {};

let equipos = {
    "1": [],
    "2": [],
    "3": [],
    "4": []
};

let puntos = {
    "1": 0,
    "2": 0,
    "3": 0,
    "4": 0
};

let botonBloqueado = false;

io.on("connection", (socket) => {

    console.log("Un usuario se conectó 😈");

    socket.on("nuevoJugador", (data) => {

        jugadores[socket.id] = data;

        actualizarEquipos();

    });

    socket.on("presionarBoton", (data) => {

        if (botonBloqueado) return;

        botonBloqueado = true;

        ranking = [];

        ranking.push(data.nombre);

        io.emit("actualizarRanking", ranking);

        io.emit("flashEquipo", data.equipo);

    });

   socket.on("siguientePregunta", () => {

    botonBloqueado = false;

    ranking = [];

    io.emit("actualizarRanking", ranking);

    io.emit("siguientePregunta");

});

    socket.on("reiniciarJuego", () => {

    puntos = {
        "1": 0,
        "2": 0,
        "3": 0,
        "4": 0
    };

    ranking = [];

    io.emit("actualizarPuntos", puntos);

    io.emit("actualizarRanking", ranking);

});
    socket.on("sumarPunto", (equipo) => {

        puntos[equipo]++;

        io.emit("actualizarPuntos", puntos);

    });

    socket.on("disconnect", () => {

        delete jugadores[socket.id];

        actualizarEquipos();

    });

    function actualizarEquipos() {

        equipos = {
            "1": [],
            "2": [],
            "3": [],
            "4": []
        };

        Object.values(jugadores).forEach((jugador) => {

            equipos[jugador.equipo].push(jugador.nombre);

        });

        io.emit("actualizarEquipos", equipos);

    }

});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {

    console.log("Servidor corriendo");

});