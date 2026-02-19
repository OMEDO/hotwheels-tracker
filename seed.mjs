const API = 'http://localhost:3000/api/hotwheels';

const items = [
  {
    nombre: 'Camaro SS',
    serie: 'Muscle Mania',
    anio: 2023,
    color: 'Rojo llamas',
    precio: 25.50,
    estado: 'TENGO',
    notas: 'Edicion especial aniversario con estampado de llamas en el capo',
  },
  {
    nombre: 'Dodge Charger R/T',
    serie: 'Fast & Furious',
    anio: 2022,
    color: 'Negro mate',
    precio: 32.00,
    estado: 'TENGO',
    notas: 'Replica del Charger de Vin Diesel en la pelicula original',
  },
  {
    nombre: 'Bone Shaker',
    serie: 'Hot Wheels Originals',
    anio: 2024,
    color: 'Verde oxido',
    precio: 18.75,
    estado: 'TENGO',
    notas: 'Clasico de la linea original, primera edicion 2024',
  },
  {
    nombre: 'Ford GT40 Mk. I',
    serie: 'Racing Circuit',
    anio: 2024,
    color: 'Naranja Gulf',
    precio: 38.50,
    estado: 'TENGO',
    notas: 'Livery Le Mans 1966, una joya de la coleccion',
  },
  {
    nombre: 'Lamborghini Huracan',
    serie: 'Exotic Envy',
    anio: 2023,
    color: 'Verde lima metalico',
    precio: 29.90,
    estado: 'TENGO',
  },
  {
    nombre: 'Tesla Roadster',
    serie: 'Dream Garage',
    anio: 2023,
    color: 'Azul electrico',
    precio: 22.00,
    estado: 'BUSCANDO',
    notas: 'La vi en MercadoLibre pero estaba muy cara',
  },
  {
    nombre: 'Porsche 911 GT3',
    serie: 'Car Culture',
    anio: 2022,
    color: 'Plata racing',
    precio: 45.00,
    estado: 'BUSCANDO',
    notas: 'Edicion premium Car Culture, muy dificil de conseguir',
  },
  {
    nombre: 'DeLorean DMC-12',
    serie: 'Back to the Future',
    anio: 2021,
    color: 'Plateado metalico',
    precio: 55.00,
    estado: 'VENDIDO',
    notas: 'La vendi porque tenia dos iguales. Ojala no haberla vendido',
  },
];

for (const item of items) {
  const res = await fetch(API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(item),
  });
  const data = await res.json();
  if (data.id) {
    console.log(`✓ ${data.nombre} (id=${data.id}, ${data.estado})`);
  } else {
    console.error(`✗ Error:`, data);
  }
}
console.log('\nListo!');
