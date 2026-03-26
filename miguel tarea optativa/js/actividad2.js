/**
 * PROGRAMACIÓN ORIENTADA A OBJETOS (POO)
 * Definimos una plantilla (Clase) para los consultores.
 */

class Consultor {
    constructor(nombre, especialidad) {
        this.nombre = nombre;
        this.especialidad = especialidad;
        this.fechaAlta = new Date().toLocaleDateString();
    }

    // Método para generar el HTML del objeto
    generarHTML() {
        return `
            <div class="card" style="border-left: 5px solid #3498db;">
                <h4>${this.nombre.toUpperCase()}</h4>
                <p><strong>Especialidad:</strong> ${this.especialidad}</p>
                <small>Registrado el: ${this.fechaAlta}</small>
            </div>
        `;
    }
}

// Lógica de control
const listadoHTML = document.getElementById('listaConsultores');

function crearConsultor() {
    const nombre = document.getElementById('nombreC').value;
    const especialidad = document.getElementById('especialidadC').value;

    if (nombre === "" || especialidad === "") {
        alert("Por favor, rellena todos los campos");
        return;
    }

    // Instanciación del objeto
    const nuevoConsultor = new Consultor(nombre, especialidad);

    // Uso de un método del objeto para actualizar la interfaz dinámica
    listadoHTML.innerHTML += nuevoConsultor.generarHTML();

    // Limpiar campos
    document.getElementById('nombreC').value = "";
    document.getElementById('especialidadC').value = "";
}