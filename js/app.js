// Ejemplo de funciones que ya deberían existir:
let ingresos = [
   // new Ingreso("Salario", 9000),
   // new Ingreso("Venta Coche", 1500)
];

let egresos = [
   // new Egreso("Renta", 900),
   // new Egreso("Ropa", 400)
];

//const egresos = [900,400];

//const ingresos = [9000,400];

const totalIngresos = (ingresos) => {
    let totalIngresos=0;

    for (let ingreso of ingresos) {
    totalIngresos += ingreso.valor;
  }
  return totalIngresos;
};

console.log(totalIngresos(ingresos));

const totalEgresos = (egresos) => {
   let totalEgreso = 0;

  for (let egreso of egresos) {
    totalEgreso += egreso.valor;
  }

  return totalEgreso;
};

console.log(totalEgresos(egresos));

// -------------------------------
// Función pedida: cargarCabecero
// -------------------------------
const cargarCabecero = () => {
    // 1. Obtener el presupuesto
    let presupuesto = totalIngresos(ingresos) - totalEgresos(egresos);


    // 2. Obtener porcentaje de egreso
    let porcentajeEgreso = totalEgresos(egresos) / totalIngresos(ingresos);

    document.getElementById("presupuesto").innerHTML = formatoMoneda(presupuesto);
    document.getElementById("porcentaje").innerHTML = formatoPorcentaje(porcentajeEgreso);
    document.getElementById("ingresos").innerHTML = formatoMoneda(totalIngresos(ingresos));
    document.getElementById("egresos").innerHTML = formatoMoneda(totalEgresos(egresos));

    // (Opcional) Mostrar valores en consola
    console.log("Presupuesto:", formatoMoneda (presupuesto));
    console.log("Porcentaje de Egreso:", formatoPorcentaje (porcentajeEgreso));
    console.log("Total Ingresos:",formatoMoneda (totalIngresos(ingresos)));
    console.log("Total Egresos:",formatoMoneda (totalEgresos(egresos)));


};

const formatoMoneda = (valor) => {
    return valor.toLocaleString("es-MX", {
        style: "currency",
        currency: "MXN",
        minimumFractionDigits: 2
    });
};


// Función para formatear porcentaje
const formatoPorcentaje = (valor) => {
    return valor.toLocaleString("es-MX", {
        style: "percent",
        minimumFractionDigits: 2
    });
};


let agregar_valor = () => {
    let gastos = document.getElementById("tipo").value;
    let descripcion = document.getElementById("descripcion").value;
    let value = Number(document.getElementById("valor").value);

    if (gastos === "ingreso") {

        // Guardar como objeto Ingreso
        let nuevoIngreso = new Ingreso(descripcion, value);
        ingresos.push(nuevoIngreso);
        //ingresos.push(new Ingreso(descripcion, value));
        cargarCabecero();

       let elemento = document.createElement("div");
        elemento.innerHTML = `
        <div class="elemento_descripcion">${descripcion}</div>
        <div class="derecha limpiarEstilos">
            <div class="elemento_valor">+${formatoMoneda(value)}</div>
            <div class="elemento_eliminar">
                <button class="elemento_eliminar--btn" onclick="eliminarIngreso(${nuevoIngreso.id})">
                    <ion-icon name="close-circle-outline"></ion-icon>
                </button> 
            </div>   
        </div>`;
        elemento.setAttribute('class','elemento limpiarEstilos');

      document.getElementById("lista-ingresos").appendChild(elemento);

        console.log("Ingreso creado:", nuevoIngreso);
        

    } else {

        // Guardar como objeto Egreso
        let nuevoEgreso = new Egreso(descripcion, value);
        egresos.push(nuevoEgreso);
        //egresos.push(new Egreso(descripcion, value));
        cargarCabecero();

        let elemento = document.createElement("div")
        elemento.innerHTML = `
        <div class="elemento_descripcion">${descripcion}</div>
        <div class="derecha limpiarEstilos">
            <div class="elemento_valor">-${formatoMoneda(value)}</div>
            <div class="elemento_porcentaje">${formatoPorcentaje(value / totalIngresos(ingresos))}</div>
            <div class="elemento_eliminar">
                <button class="elemento_eliminar--btn" onclick="eliminarEgreso(${nuevoEgreso.id})">
                    <ion-icon name="close-circle-outline"></ion-icon>
                </button> 
            </div>   
        </div>`;
        elemento.setAttribute('class','elemento limpiarEstilos');

       document.getElementById("lista-egresos").appendChild(elemento);
    }

};




function eliminarIngreso(id){   
    ingresos = ingresos.filter( ingreso => ingreso.id !== id );  //filter() crea un nuevo arreglo.
    //Ese nuevo arreglo solo incluye los ingresos cuyo id sea diferente al que quieres eliminar.
    recargarListas();    //refresca el HTML para que desaparezca visualmente el ingreso eliminado.
    cargarCabecero();     //Recalcula y vuelve a mostrar: El presupuesto total, Suma de ingresos, Suma de egresos, Porcentajes
    console.log("IDs actuales en arreglo:", ingresos.map(i => i.id));
    console.log("ID a eliminar:", id);
}

function eliminarEgreso(id){
    egresos = egresos.filter( egreso => egreso.id !== id );
    recargarListas();
    cargarCabecero();
}


//borra todo lo que hay en las listas y vuelve a dibujar (pintar) todos los ingresos 
// y egresos desde cero usando el contenido actual de los arreglos ingresos y egresos.

function recargarListas(){
    document.getElementById("lista-ingresos").innerHTML = ""; //Limpia las listas existentes
    document.getElementById("lista-egresos").innerHTML = "";

    ingresos.forEach( ingreso => {  //Recorre cada ingreso que tienes guardado en el arreglo.
        let elemento = document.createElement("div");
        elemento.innerHTML = `
        <div class="elemento_descripcion">${ingreso.descripcion}</div>
        <div class="derecha limpiarEstilos">
            <div class="elemento_valor">+${formatoMoneda(ingreso.valor)}</div>
            <div class="elemento_eliminar">
                <button class="elemento_eliminar--btn" onclick="eliminarIngreso(${ingreso.id})">
                    <ion-icon name="close-circle-outline"></ion-icon>
                </button> 
            </div>   
        </div>`;
        elemento.setAttribute('class','elemento limpiarEstilos');
        document.getElementById("lista-ingresos").appendChild(elemento); //Ya queda visible en la página.

         console.log("Ingreso creado:", elemento);
    });

    egresos.forEach( egreso => {
        let elemento = document.createElement("div");
        elemento.innerHTML = `
        <div class="elemento_descripcion">${egreso.descripcion}</div>
        <div class="derecha limpiarEstilos">
            <div class="elemento_valor">-${formatoMoneda(egreso.valor)}</div>
            <div class="elemento_porcentaje">${formatoPorcentaje(egreso.valor / totalIngresos(ingresos))}</div>
            <div class="elemento_eliminar">
                <button class="elemento_eliminar--btn" onclick="eliminarEgreso(${egreso.id})">
                    <ion-icon name="close-circle-outline"></ion-icon>
                </button> 
            </div>   
        </div>`;
        elemento.setAttribute('class','elemento limpiarEstilos');
        document.getElementById("lista-egresos").appendChild(elemento);
    });
}


cargarCabecero();

console.log("JS cargado correctamente");

