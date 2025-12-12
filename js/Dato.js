class Dato {

    constructor(descripcion, valor) {
        this._descripcion = descripcion;
        this._valor = valor;
    }

    // Getter para descripcion
    get descripcion() {
        return this._descripcion;
    }

    // Setter para descripcion
    set descripcion(descripcion) {
        this._descripcion = descripcion;
    }

    // Getter para valor
    get valor() {
        return this._valor;
    }

    // Setter para valor
    set valor(valor) {
        this._valor = valor;
    }
}


// ejemplo
//const dato1 = new Dato("Renta", 5000);

//console.log(dato1.descripcion); // "Renta"
//console.log(dato1.valor);       // 5000

//dato1.descripcion = "Luz";
//dato1.valor = 800;

//console.log(dato1.descripcion); // "Luz"
//console.log(dato1.valor);       // 800

