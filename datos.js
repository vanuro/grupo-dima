// Todo lo que cambia en la página está aquí.
const DIMA = {
  nombre: "Dilcia Maldonado",
  telefono: "3343-2786",
  whatsapp: "50433432786",   // código de país + número; vacío = no se muestra
  instagram: "grupodimahn"
};
// Cuando una propiedad se venda o rente, agregue: estado: "Vendida" o estado: "Rentada"
// Para agregar una propiedad, copie un bloque { ... }, y cambie sus datos.
const F = (id, fotos) => fotos.map(([archivo, texto]) => [`fotos/${id}-${archivo}.jpg`, texto]);
const PROPIEDADES = [
  {
    id: "tres-rosas", nombre: "Tres Rosas", tipo: "Casa", operacion: "Venta",
    lugar: "Valle de Ángeles, F.M.", precio: "L. 6,500,000", antes: "L. 7,000,000",
    resumen: "3 habitaciones con baño y apartamento independiente",
    datos: [["Habitaciones","3, con baño"],["Niveles","2"],["Interior","Sala y comedor/cocina"],["Servicio","Cuarto de servicio"],["Además","Apartamento independiente"],["Acceso","Por doble calle"],["Exterior","Jardín y kiosko"]],
    fotos: F("tres-rosas", [["fachada","Fachada y jardín"],["jardin","Jardín con fuente"],["casa","Casa de dos niveles"],["patio","Patio trasero"],["sala","Sala"],["sala-2","Sala con techo alto"],["kiosko","Kiosko con cocina"],["frente","Vista desde la entrada"]])
  },
  {
    id: "lote-tres-rosas", nombre: "Lote Tres Rosas", tipo: "Terreno", operacion: "Venta",
    lugar: "Zona Tres Rosas, Valle de Ángeles", precio: "Consultar precio",
    resumen: "1,500 v² entre pinos, con servicios públicos",
    datos: [["Área","1,500 v²"],["Frente","26 m"],["Fondo","36 m"],["Agua","Municipal"],["Servicios","Servicios públicos"]],
    fotos: F("lote-tres-rosas", [["frente","Frente del lote"],["pinos","Pinos dentro del lote"],["calle","Calle junto al lote"]])
  },
  {
    id: "lomas-de-santa-lucia", nombre: "Lomas de Santa Lucía", tipo: "Terreno", operacion: "Venta",
    lugar: "Km 6, salida a Valle de Ángeles", precio: "L. 2,650,000",
    resumen: "Terreno en residencial, con vista a la montaña",
    datos: [["Tipo","Terreno en residencial"],["Ubicación","Km 6, salida a Valle de Ángeles"],["Vista","Montaña"]],
    fotos: F("lomas-santa-lucia", [["vista","Vista a la montaña"],["frente","Frente del terreno"],["camino","Calle entre pinos y buganvilias"],["acceso","Calle de acceso"]])
  },
  {
    id: "monte-real", nombre: "Monte Real", tipo: "Terreno", operacion: "Venta",
    lugar: "Calle hacia Mateo, F.M.", precio: "Consultar precio",
    resumen: "Terreno a pie de calle",
    datos: [["Tipo","Terreno"],["Ubicación","Calle hacia Mateo, Francisco Morazán"],["Acceso","A pie de calle"]],
    fotos: F("monte-real", [["vista","Vista general"],["muro","Muro y montaña al fondo"],["arboles","Árboles en el terreno"],["costado","Costado junto a la calle"],["calle","Frente desde la calle"]])
  },
  {
    id: "torre-marie", nombre: "Torre Marie", tipo: "Apartamento", operacion: "Renta",
    lugar: "Residencial Monte Verde, Tegucigalpa", precio: "L. 28,500", periodo: "al mes",
    resumen: "3 habitaciones y 2 baños, totalmente amueblado",
    datos: [["Área","86 m²"],["Habitaciones","3, con clóset"],["Baños","2 completos"],["Parqueo","2 techados"],["Interior","Sala, comedor y cocina"],["Muebles","Totalmente amueblado"],["Clima","Aire acondicionado"],["Además","Lavandería y bodega"],["Seguridad","Circuito cerrado"]],
    fotos: F("torre-marie", [["habitacion","Habitación con clóset"],["cocina","Cocina equipada"],["estudio","Habitación o estudio"],["bano","Baño completo"],["vista","Vista de Tegucigalpa"]])
  },
  {
    id: "apartamento-renta", nombre: "Apartamento con piscina", tipo: "Apartamento", operacion: "Renta",
    lugar: "", precio: "$800", periodo: "al mes, con mantenimiento",
    resumen: "2 habitaciones y 2 baños completos",
    datos: [["Habitaciones","2"],["Baños","2 completos"],["Interior","Sala, cocina/comedor y balcón pequeño"],["Parqueo","2 estacionamientos"],["Áreas sociales","Piscina, terraza, cocina y salón de eventos"],["Mascotas","Pequeña"]],
    fotos: []
  },
  {
    id: "valle-verde", nombre: "Valle Verde", tipo: "Casa", operacion: "Renta", estado: "Rentada",
    lugar: "Valle de Ángeles", precio: "L. 24,000", periodo: "al mes",
    resumen: "5 habitaciones, cada una con su baño",
    datos: [["Habitaciones","5, cada una con baño"],["Niveles","2"],["Terreno","1,200 v²"],["Parqueo","4 vehículos"],["Agua","Caliente y cisterna"],["Mascotas","Bienvenidas"],["Contrato","Mínimo 1 año"],["Exterior","Kiosko, fogata y terraza"]],
    fotos: F("valle-verde", [["fachada","Fachada y patio de piedra"],["kiosko","Kiosko con mesas y hamacas"],["terraza","Terraza con vista al bosque"],["sala","Sala y comedor"],["cocina","Cocina"],["sala-familiar","Sala familiar"],["habitacion-1","Habitación con ventana al bosque"],["habitacion-2","Habitación"],["habitacion-3","Habitación con dos camas"],["fogata","Área de fogata"],["kiosko-jardin","Kiosko frente al jardín"]])
  }
];

// División de seguros: [nombre, detalle]
const SEGUROS = [
  ["Vida", "Con opción de gastos de escolaridad"],
  ["Gastos médicos", "Para ti y tu familia"],
  ["Accidentes personales", ""],
  ["Auto", ""],
  ["Hogar", "Con asistencia para mascotas en emergencia"],
  ["Viaje", ""]
];
