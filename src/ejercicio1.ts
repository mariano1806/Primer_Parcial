class InventarioViejo {
    equipos: string[] = [];
    agregarEquipo(nombre: string, tipo: string, estado: string) {
        this.equipos.push(`Nombre: ${nombre}, Tipo: ${tipo}, Estado: ${estado}`);
    }
    listarEquipos() {
        return this.equipos;
    }
}

class Adaptadorinventario {
    inventario: InventarioViejo = new InventarioViejo();
    constructor(inventario: InventarioViejo) {
        this.inventario = inventario;
    }
    agregarEquipo(nombre: string, tipo: string, estado: string) {
        this.inventario.agregarEquipo(nombre, tipo, estado);
    }
    listarEquipos() {
        return this.inventario.listarEquipos();
    }
}

const inventarioViejo = new InventarioViejo();
const adaptador = new Adaptadorinventario(inventarioViejo);
adaptador.agregarEquipo("Router Cisco","Red","Disponible")
console.log(adaptador.listarEquipos());