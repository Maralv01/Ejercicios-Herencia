class Empleado {
    constructor(nombre, cargo, salario) {
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario = salario;
        this.activo = true;
    }

    presentarse() {
        return "Hola me llamo " + this.nombre + " mi cargo es " + this.cargo;
    }

    calcularSalarioAnual() {
        return this.salario * 12;
    }

    desactivar() {
        this.activo = false;
        return "desactivo " + this.activo;
    }

    info() {
        return this.nombre + " " + this.cargo + " " + this.salario + " " + (this.activo ? "activo" : "desactivado");
    }
}

class Lider extends Empleado {
    constructor(nombre, cargo, salario, equipo = []) {
        super(nombre, cargo, salario);
        this.equipo = Array.isArray(equipo) ? equipo : [];
    }

    presentarEquipo() {
        return "mi equipo esta conformado por: " + this.equipo.join(", ");
    }

    agregarMiembro(nombre) {
        this.equipo.push(nombre);
        return nombre + " ha sido agregado al equipo de " + this.nombre;
    }

    info() {
        return super.info() + " personas a cargo: " + this.equipo.length;
    }
}

let empleado1 = new Empleado("Luselly", "Desarrollador Software", 2100000);
let empleado2 = new Empleado("Marlon", "Analista de datos", 2300000);
let empleado3 = new Empleado("Lucas", "Ingeniero de sistemas", 500000);
let empleado4 = new Empleado("Sofia", "Ingeniera desarrollo de software", 5800000);

let lider1 = new Lider("Juan", "Lider de equipo", 6500000, ["Luis", "Camila"]);
let lider2 = new Lider("Milena", "Lider de equipo", 6000000, ["Arley", "Jimena", "Andres"]);

let nomina = [empleado1, empleado2, empleado3, empleado4, lider1, lider2];

let costoMensual = nomina.reduce((total, emp) => total + emp.salario, 0);

console.log(empleado1.presentarse());
console.log(empleado1.info());
console.log(empleado2.info());
console.log(empleado3.info());

console.log("Costo total mensual de nómina: " + costoMensual);
console.log("Costo anual total: " + (costoMensual * 12));

console.log(lider1.agregarMiembro("Dannya"));

[lider1, lider2].forEach(l => {
    console.log(l.info());
    console.log(l.presentarEquipo());
});
