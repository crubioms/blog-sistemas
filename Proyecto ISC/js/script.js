document.addEventListener("DOMContentLoaded", () => {

    const modo = document.getElementById("modoOscuro");

    // Cargar tema guardado
    const temaGuardado = localStorage.getItem("tema");

    if (temaGuardado === "oscuro") {
        document.body.classList.add("dark");

        if (modo) {
            modo.textContent = "☀️";
        }
    }

    // Cambiar tema
    if (modo) {

        modo.addEventListener("click", () => {

            document.body.classList.toggle("dark");

           if (document.body.classList.contains("dark")) {

            localStorage.setItem("tema", "oscuro");
            modo.textContent = "☀️";

        } else {

            localStorage.setItem("tema", "claro");
            modo.textContent = "🌙";

        }

        });

    }

});