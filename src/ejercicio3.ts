const soporte = new Soporte();
const equipo = new Equipo("Notebook HP", "Portatil", "Disponible"); 
equipo.agregarObservador(soporte);
equipo.cambiarEstado("En reparacion");