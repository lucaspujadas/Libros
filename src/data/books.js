const base = import.meta.env.BASE_URL;

const page = (folder, file, title) => ({
  src: `${base}books/${folder}/${file}`,
  alt: title,
});

export const books = [
  {
    id: 'penal-ohm',
    title: 'Electronica para Presidiarios',
    subtitle: 'Manual visual de electricidad basica desde el Penal Ohm',
    theme: 'penal',
    accent: '#f6c84f',
    cover: `${base}books/penal-ohm/00_tapa.png`,
    pages: [
      page('penal-ohm', '00_tapa.png', 'Tapa de Electronica para Presidiarios'),
      page('penal-ohm', '01_portadilla.png', 'Portadilla de Electronica para Presidiarios'),
      page('penal-ohm', '02_advertencia.png', 'Advertencia del Penal Ohm'),
      page('penal-ohm', '03_circuito_cerrado.png', 'Bienvenido al circuito cerrado'),
      page('penal-ohm', '04_voltaje.png', 'Voltaje: la presion del pabellon'),
      page('penal-ohm', '05_corriente.png', 'Corriente: la fuga organizada'),
      page('penal-ohm', '06_resistencia.png', 'Resistencia: el guardia que frena el quilombo'),
      page('penal-ohm', '07_led.png', 'LED: el buchon luminoso'),
      page('penal-ohm', '08_capacitores.png', 'Capacitores: guardar carga bajo el colchon'),
      page('penal-ohm', '09_picana.png', 'La picana que no vamos a construir'),
      page('penal-ohm', '10_cortocircuitos.png', 'Cortocircuitos y otras formas de pedir problemas'),
      page('penal-ohm', '11_prontuario.png', 'Prontuario de los internos electricos'),
      page('penal-ohm', '12_salida.png', 'Salida del Penal Ohm'),
      page('penal-ohm', '13_ley_de_ohm.png', 'Ley de Ohm: el reglamento que nadie negocia'),
      page('penal-ohm', '14_serie.png', 'Serie: todos los guardias en el mismo pasillo'),
      page('penal-ohm', '15_paralelo.png', 'Paralelo: tuneles alternativos del pabellon'),
      page('penal-ohm', '16_potencia.png', 'Potencia: cuando el pabellon se calienta'),
    ],
  },
  {
    id: 'circuitos-corazon',
    title: 'Circuitos del Corazon',
    subtitle: 'Electronica emocional entre stickers, energia y conexiones',
    theme: 'corazon',
    accent: '#ec5fb5',
    cover: `${base}books/circuitos-corazon/01_circuitos_corazon.png`,
    pages: [
      page('circuitos-corazon', '01_circuitos_corazon.png', 'Tapa de Circuitos del Corazon'),
      page('circuitos-corazon', '02_conexion_historia.png', 'Conexion e historia'),
      page('circuitos-corazon', '03_resistencia.png', 'Resistencia'),
      page('circuitos-corazon', '04_dc_ac.png', 'Corriente continua y alterna'),
      page('circuitos-corazon', '05_capacitor.png', 'Capacitor'),
    ],
  },
];
