// Manejo del envío del formulario
const form = document.getElementById("register-form");

form.addEventListener("submit", (e) => {
    e.preventDefault(); // Evitar el envío estándar del formulario

    const name = document.getElementById("name").value.trim();
    const course = document.getElementById("course").value.trim();
    const nivel = document.getElementById("nivel").value;
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Validar que todos los campos estén completos
    if (!name || !course || nivel === "choose" || !email || !password) {
        return alert("Please complete all the fields."); // Mensaje de alerta simple
    }

    // Obtener estudiantes existentes desde localStorage
    const estudiantes = JSON.parse(localStorage.getItem("estudiantes")) || [];
    
    // Verificar si el correo ya está registrado
    const existe = estudiantes.some(est => est.email === email);
    if (existe) return alert("This email is already registered."); // Mensaje de alerta simple

    // Crear un nuevo objeto de estudiante
    const nuevoEstudiante = {
        nombre: name,
        curso: course,
        nivel: nivel,
        email: email,
        password: password,
        progreso: {} // Inicializar progreso vacío
    };

    // Agregar el nuevo estudiante a la lista
    estudiantes.push(nuevoEstudiante);
    localStorage.setItem("estudiantes", JSON.stringify(estudiantes)); // Guardar en localStorage
    
    // Redirigir según el nivel seleccionado
    switch (nivel) {
        case "B1":
            window.location.href = "Levels/b1.html"; // Redirigir a la página del nivel B1
            break;
        case "B1+":
            window.location.href = "Levels/b1plus.html"; // Redirigir a la página del nivel B1+
            break;
        case "B2":
            window.location.href = "Levels/b2.html"; // Redirigir a la página del nivel B2
            break;
        default:
            alert("Please select a valid level."); // Mensaje de alerta si no se selecciona un nivel válido
            break;
    }
});