
db = db.getSiblingDB("biblioteca");

db.createCollection("libros");

db.libros.insertMany([
  {
    titulo: "Don Quijote de la Mancha",
    autor: "Miguel de Cervantes",
    anio: 1605
  },
  {
    titulo: "Cien años de soledad",
    autor: "Gabriel García Márquez",
    anio: 1967
  },
  {
    titulo: "El principito",
    autor: "Antoine de Saint-Exupéry",
    anio: 1943
  }
]);

print("Libros iniciales registrados correctamente");
