
$(document).ready(function() {
    const app = new App();
    app.init();
});

class CardItem {
    constructor(id, nombre, descripcion, precio, imagen) {
        this.id = id;
        this.nombre = nombre;
        this.descripcion = descripcion;
        this.precio = precio;
        this.imagen = imagen;
    }
    
    generateCard() {
        throw new Error('Debe implementar generateCard()');
    }
}