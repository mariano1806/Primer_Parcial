class Configuracion {
    private static instancia: Configuracion;
    private constructor() {}

    public static obtenerInstancia(): Configuracion {
        if (!Configuracion.instancia) {
            Configuracion.instancia = new Configuracion();
        }
        return Configuracion.instancia;
    }
    private mapa: Map<string, string> = new Map();
    public set(key: string, value: string): void {
        this.mapa.set(key, value);
    }
    public get(key: string): void | string {
        return this.mapa.get(key);
    }
}

const conf1 = Configuracion.obtenerInstancia();
const conf2 = Configuracion.obtenerInstancia();
conf1.set("modo", "produccion");
console.log(conf2.get("modo"));

