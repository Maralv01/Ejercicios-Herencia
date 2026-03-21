class Contenido{
    constructor(titulo, genero, año) {
        this.titulo = titulo;
        this.genero = genero;
        this.año = año;
        this.disponible = true;
    }


    
    ficha(){
        return "Titulo: " + this.titulo + " Genero: " + this.genero + " Año: " + this.año;
    }

    retirar(){
        this.disponible = false;
        return this.titulo + " ha sido retirado";
    }

    estado(){
        if (this.disponible == true) {
            return "Disponible";
        } else {
            return "Retirado";
        }
    }
}

class Pelicula extends Contenido {
    constructor(titulo, genero, año, duracion) {
        super(titulo, genero, año);
        this.duracion = duracion;
    }

    duracionFormateada() {
        let horas = Math.floor(this.duracion / 60);
        let minutos = this.duracion % 60;
        return horas + "h " + minutos + "min";
    }

    ficha(){
        return super.ficha() + " Duracion: " + this.duracionFormateada();
    }
}



class Serie extends Contenido {
    constructor(titulo, genero, año, temporadas) {
        super(titulo, genero, año);
        this.temporadas = temporadas;
        this.episodiosPorTemporada = 0;
    }

    registrarEpisodios(cantidad) {
        this.episodiosPorTemporada = cantidad;
    }



    totalEpisodios() {
        return this.temporadas * this.episodiosPorTemporada;

    }

    ficha() {
        return super.ficha() + " Temporadas: " + this.temporadas + " Total Episodios: " + this.totalEpisodios();

    }
}



let pelicula1 = new Pelicula("Oreo", "Accion", 2024, 125);
let pelicula2 = new Pelicula("El bronx", "Drama", 2021, 95);
let pelicula3 = new Pelicula("Melgar", "Fantasia", 2023, 110);




let serie1 = new Serie("El vecino", "Comedia", 2020, 3);
let serie2 = new Serie("Codigo Fantasma", "Suspenso", 2022, 5);
let serie3 = new Serie("Queso", "Animacion", 2025, 2);




serie1.registrarEpisodios(12);
serie2.registrarEpisodios(8);
serie3.registrarEpisodios(20);



let catalogo = [pelicula1, pelicula2, pelicula3, serie1, serie2, serie3];

for (let i = 0; i < catalogo.length; i++) {
    console.log(catalogo[i].ficha());
}





console.log(pelicula1.retirar());
console.log(serie2.retirar());





console.log(pelicula1.estado());
console.log(serie2.estado());




let contadorDisponibles = 0;
for (let i = 0; i < catalogo.length; i++) {
    if (catalogo[i].disponible == true) {
        contadorDisponibles = contadorDisponibles + 1;
    }
}

console.log("Total disponibles: " + contadorDisponibles);
