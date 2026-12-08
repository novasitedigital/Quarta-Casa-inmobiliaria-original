// Catálogo de propiedades de Quarta Casa.
// Etapa 2: los datos viven aquí. En la etapa 3 se cargan desde el panel de administración
// con esta misma estructura, así que la página no cambia.
//
// op: 'Venta' | 'Renta'      tipo: 'Departamento' | 'Casa' | 'Local comercial' | ...
// precio: número en MXN (null = "Precio a consultar")      fotos: cantidad de fotos en img/<id>/
window.PROPIEDADES = [
  {
    id: 'ampliacion-napoles', op: 'Venta', tipo: 'Departamento',
    titulo: 'Departamento con vestidores en Ampliación Nápoles',
    colonia: 'Ampliación Nápoles', municipio: 'Benito Juárez', estado: 'Ciudad de México',
    precio: 9300000, rec: 3, banos: 3.5, est: 2, m2: 154, piso: '3.º', mantenimiento: 3500,
    descripcion: 'Departamento amplio y luminoso en tercer piso. Las tres recámaras tienen vestidor y baño propio, y cuenta con medio baño para visitas, cocina integral y cuarto de lavado. Edificio con elevador, vigilancia las 24 horas, gimnasio y roof garden.',
    amenidades: ['Elevador', 'Vigilancia 24 h', 'Gimnasio', 'Roof garden', 'Sala de espera para visitas', '2 cajones techados', 'Cocina integral', 'Cuarto de lavado'],
    fotos: 8
  },
  {
    id: 'limas-5', op: 'Venta', tipo: 'Departamento',
    titulo: 'Departamento con terraza · Limas 5',
    colonia: 'Del Valle', municipio: 'Benito Juárez', estado: 'Ciudad de México',
    precio: 6200000, rec: 3, banos: 2, est: 2, m2: 110, piso: '3.º',
    descripcion: 'Departamento en tercer piso con elevador y vistas exteriores. Estancia con ventanales de piso a techo que abren a la terraza, tres recámaras, dos baños completos y dos lugares de estacionamiento.',
    amenidades: ['Elevador', 'Terraza', 'Vista exterior', '2 estacionamientos'],
    fotos: 7
  },
  {
    id: 'del-valle-sur', op: 'Venta', tipo: 'Departamento',
    titulo: 'Departamento con balcón en Del Valle Sur',
    colonia: 'Del Valle Sur', municipio: 'Benito Juárez', estado: 'Ciudad de México',
    referencia: 'Sánchez Azcona esquina Félix Cuevas',
    precio: 3980000, rec: 2, banos: 1, est: 1, m2: 77.62, mantenimiento: 1500,
    descripcion: 'Departamento con balcón y vista a la ciudad. Cocina remodelada, cuarto de lavado, dos recámaras y un baño. Edificio con dos elevadores y vigilancia las 24 horas, a pasos de Félix Cuevas.',
    amenidades: ['Balcón', 'Cocina remodelada', 'Cuarto de lavado', '2 elevadores', 'Vigilancia 24 h', '1 estacionamiento'],
    fotos: 7
  },
  {
    id: 'tlahuac', op: 'Venta', tipo: 'Casa',
    titulo: 'Casa de 8 recámaras en Tláhuac',
    colonia: 'La Estación', municipio: 'Tláhuac', estado: 'Ciudad de México',
    precio: 3100000, rec: 8, banos: 3.5, est: 3, m2: 220, terreno: 140,
    descripcion: 'Casa de 220 m² de construcción sobre un terreno de 140 m², con ocho recámaras, tres baños y medio, patio central y azotea techada. Ideal para familia grande o para rentar por cuartos.',
    amenidades: ['Patio central', 'Azotea techada', 'Cisterna de 8,000 L', '2 tanques estacionarios', '3 estacionamientos'],
    fotos: 9
  },
  {
    id: 'monteblanco-qro', op: 'Venta', tipo: 'Casa',
    titulo: 'Casa en condominio Monteblanco',
    colonia: 'Condominio Monteblanco', municipio: 'Querétaro', estado: 'Querétaro',
    precio: null, rec: 3, banos: 2.5, est: 2, m2: 142, mantenimiento: 850,
    descripcion: 'Casa de dos plantas en condominio con acceso controlado. Planta baja con sala, comedor, cocina integral abierta y medio baño; planta alta con tres recámaras con clóset, estudio y dos baños.',
    amenidades: ['Acceso controlado', 'Área de juegos', 'Cisterna', 'Cocina integral', '2 estacionamientos'],
    fotos: 8
  },
  {
    id: 'local-neza', op: 'Renta', tipo: 'Local comercial',
    titulo: 'Edificio comercial en esquina · Valle de Bravo 68',
    colonia: 'Maravillas', municipio: 'Nezahualcóyotl', estado: 'Estado de México',
    precio: 55000, m2: 410, terreno: 280.5, banos: 5,
    descripcion: 'Se renta el edificio completo: inmueble comercial en esquina con 410 m² de construcción. Salones amplios con ventanales, dos oficinas privadas, baños para damas y caballeros, bodega y cisterna.',
    amenidades: ['2 oficinas', 'Baños de damas (2) y caballeros (3 + mingitorio)', 'Bodega', 'Cisterna', 'Esquina'],
    fotos: 8
  }
];
