class Usuario {
    constructor(nombreCompleto, correo, password, rol, fechaRegistro = new Date().toISOString().substring(0, 10)) {
        this.nombreCompleto = nombreCompleto;
        this.correo = correo; 
        this.password = password;
        this.rol = rol;
        this.fechaRegistro = fechaRegistro;
    }
}