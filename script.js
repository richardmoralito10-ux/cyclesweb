const datosPersonalidades = {
    constructor: {
        tag: "CREATIVIDAD Y ESTRUCTURA",
        titulo: "El Constructor",
        descripcion: "Representa la creatividad. Permite recolectar materiales del entorno, fabricar objetos esenciales y levantar estructuras defensivas o bases completas para resistir el avance nocturno.",
        habilidades: [
            "Extracción optimizada de piedra, madera y minerales.",
            "Acceso a planos arquitectónicos y fortificaciones.",
            "El martillo adapta su energía para ensamblaje rápido."
        ],
        color: "#38BDF8",
        imagen: "imagenes/martillo1.png",
        estadoMartillo: "MARTILLO: FASE 01"
    },
    guerrero: {
        tag: "VALENTÍA Y COMBATE",
        titulo: "El Guerrero",
        descripcion: "Representa la valentía. Utiliza el combate directo y habilidades especiales para enfrentarse a los Heraldos nocturnos y purificar territorios contaminados por la Corrupción.",
        habilidades: [
            "Golpes pesados y habilidades ofensivas con el martillo.",
            "Resistencia incrementada frente a ataques de Heraldos.",
            "Capacidad de canalizar otras personalidades en el Valle."
        ],
        color: "#EF4444",
        imagen: "imagenes/martillo2.png",
        estadoMartillo: "MARTILLO: FASE 02"
    },
    tecnico: {
        tag: "INTELIGENCIA Y AUTOMATIZACIÓN",
        titulo: "El Técnico",
        descripcion: "Representa la inteligencia. Permite desarrollar maquinaria industrial, granjas automáticas, armas avanzadas y circuitos eléctricos alimentados mediante rayos.",
        habilidades: [
            "Captura y canalización de energía eléctrica por rayos.",
            "Construcción de granjas automáticas y líneas de producción.",
            "Procesamiento de Corrupción para tecnología avanzada."
        ],
        color: "#ebdf79",
        imagen: "imagenes/martillo3.png",
        estadoMartillo: "MARTILLO: FASE 03"
    },
    union: {
        tag: "POST-VOID / SÍNTESIS TOTAL",
        titulo: "Unión Púrpura",
        descripcion: "Tras derrotar a The Void en el Valle de la Corrupción, el martillo adquiere un color púrpura permanente que simboliza la integración definitiva de todas tus capacidades.",
        habilidades: [
            "Acceso simultáneo a construcción, combate y automatización.",
            "Martillo púrpura permanente sin restricción de día.",
            "Exploración y desarrollo libre del mundo sin límite de tiempo."
        ],
        color: "#9D65D0",
        imagen: "imagenes/martillo4.png",
        estadoMartillo: "MARTILLO: PÚRPURA PERMANENTE"
    }
};

const botonesPersona = document.querySelectorAll(".btn-persona");
const personaTag = document.getElementById("personaTag");
const personaTitulo = document.getElementById("personaTitulo");
const personaDesc = document.getElementById("personaDesc");
const personaLista = document.getElementById("personaLista");
const imagenMartillo = document.getElementById("imagenMartillo");
const textoMartillo = document.getElementById("textoMartillo");
const puntoEstado = document.getElementById("puntoEstado");

botonesPersona.forEach(boton => {
    boton.addEventListener("click", () => {
        botonesPersona.forEach(b => b.classList.remove("activo"));
        boton.classList.add("activo");

        const clave = boton.getAttribute("data-persona");
        const info = datosPersonalidades[clave];

        personaTag.textContent = info.tag;
        personaTitulo.textContent = info.titulo;
        personaDesc.textContent = info.descripcion;

        personaLista.innerHTML = "";
        info.habilidades.forEach(item => {
            const li = document.createElement("li");
            li.textContent = item;
            personaLista.appendChild(li);
        });

        document.documentElement.style.setProperty("--acento-activo", info.color);
        imagenMartillo.src = info.imagen;
        imagenMartillo.alt = "Martillo de " + info.titulo;
        textoMartillo.textContent = info.estadoMartillo;
        puntoEstado.style.backgroundColor = info.color;
        puntoEstado.style.boxShadow = `0 0 10px ${info.color}`;
    });
});

const itemsGaleria = document.querySelectorAll(".item-galeria");
const visorModal = document.getElementById("visorModal");
const imagenAmpliada = document.getElementById("imagenAmpliada");
const tituloAmpliado = document.getElementById("tituloAmpliado");
const cerrarModal = document.getElementById("cerrarModal");

itemsGaleria.forEach(item => {
    item.addEventListener("click", () => {
        const img = item.querySelector("img");
        if (img && img.style.display !== "none") {
            imagenAmpliada.src = img.src;
            tituloAmpliado.textContent = item.getAttribute("data-titulo");
            visorModal.classList.add("abierto");
        }
    });
});

cerrarModal.addEventListener("click", () => {
    visorModal.classList.remove("abierto");
});

visorModal.addEventListener("click", evento => {
    if (evento.target === visorModal) {
        visorModal.classList.remove("abierto");
    }
});

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        visorModal.classList.remove("abierto");
    }
});

const btnDescargar = document.getElementById("btnDescargar");
const estadoDescarga = document.getElementById("estadoDescarga");

btnDescargar.addEventListener("click", () => {
    estadoDescarga.textContent = "Iniciando descarga de CYCLES_Instalador.exe...";
});