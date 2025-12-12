

class Egreso extends Dato {

    static contadorEgresos= 0;

    constructor(descripcion,valor){
    super(descripcion,valor);

    this._id = ++Egreso.contadorEgresos; // Preincremento de la variable estática
    }

    get id() {
        return this._id;
    }

}