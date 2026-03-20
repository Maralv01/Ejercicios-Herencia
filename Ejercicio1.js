class Empleado{
    constructor(nombre,cargo,salario){
        this.nombre = nombre;
        this.cargo = cargo;
        this.salario= salario;
        this.activo= true;
    }
    presentarse(){
        return "Hola me llamo " + this.nombre + " mi cargo es " + this.cargo; 
    }

    calcularSalarioAnual(){

        return this.salario * 12;
    }
   
  desactivar(){
        this.activo=false;
        return "desactivo" + this.activo;
    }

    info(){
        return this.nombre + this.cargo + this.salario + (this.activo ? "activo" : "desactivado");
    }

}

let empleado1 = new Empleado("Luselly", " Desarrollador Software", 2100000)
let empleado2 = new Empleado("Marlon", " Analista de datos", 2300000)
let empleado3 = new Empleado("Lucas", " Ingeniero de sistemas", 500000)


console.log(empleado1.presentarse());
console.log(empleado1.calcularSalarioAnual());
console.log(empleado1.info());

console.log(empleado2.presentarse());
console.log(empleado2.calcularSalarioAnual());
console.log(empleado2.info());

console.log(empleado3.presentarse());
console.log(empleado3.calcularSalarioAnual());
console.log(empleado3.info());
console.log(empleado3.desactivar());







    


