import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  ExternalLink,
  Info,
  MapPin,
  RotateCcw,
  Search,
  SlidersHorizontal,
} from 'lucide-react'
import './EncuentraReciclaje.css'

const FUENTE_VISOR =
  'https://visorgeo.ambientebogota.gov.co/posconsumo/minimo/'
const FUENTE_ECOPUNTOS = 'https://www.uaesp.gov.co/ecopuntos'
const FUENTE_BOLSA =
  'https://bogota.gov.co/mi-ciudad/habitat/asi-puedes-separar-residuos-segun-el-color-de-las-bolsas-en-bogota'
const FUENTE_RESOLUCION =
  'https://www.minambiente.gov.co/wp-content/uploads/2021/08/resolucion-2184-de-2019.pdf'
const FUENTE_ECOLECTA =
  'https://www.ambientebogota.gov.co/es/web/sda/ecolecta1'
const FUENTE_PUNTO_AZUL = 'https://puntoazul.com.co/puntos-azules/'
const FUENTE_MEDICAMENTOS =
  'https://www.ambientebogota.gov.co/es/historial-de-noticias/-/asset_publisher/VqEYxdh9mhVF/content/residuos-de-medicamentos-y-sus-empaques-deben-ser-dispuestos-de-manera-especial'

const RESIDUO_A_CATEGORIA = {
  'Pilas o acumuladores': 'pilas',
  'Baterias de Plomo Acido': 'pilas',
  'Medicamentos Uso Humano': 'medicamentos',
  'Medicamentos Uso Veterinario': 'medicamentos',
  'Aceite Vegetal Usado': 'aceite',
  'Computadores y Periféricos': 'electronicos',
  'Ecolecta (RAEE)': 'electronicos',
  'Electrodomésticos (Línea Blanca)': 'electronicos',
  'Bombillas y Luminarias': 'electronicos',
  'CD-DVD y empaques CD-DVD': 'electronicos',
  Llantas: 'llantas',
  'Puntos RedModa Circular': 'textiles',
  'Envases y Empaques': 'envases',
}

const ETIQUETAS_CATEGORIA = {
  papel: 'Papel y cartón',
  plastico: 'Plásticos',
  vidrio: 'Vidrio',
  metal: 'Metales',
  electronicos: 'Residuos electrónicos',
  pilas: 'Pilas y baterías',
  medicamentos: 'Medicamentos vencidos',
  aceite: 'Aceite de cocina usado',
  textiles: 'Textiles',
  llantas: 'Llantas',
  voluminosos: 'Escombros y voluminosos',
  envases: 'Envases y empaques',
}

const ETIQUETAS_RESIDUO = {
  'Pilas o acumuladores': 'Pilas o acumuladores',
  'Baterias de Plomo Acido': 'Baterías de plomo ácido',
  'Medicamentos Uso Humano': 'Medicamentos de uso humano',
  'Medicamentos Uso Veterinario': 'Medicamentos de uso veterinario',
  'Aceite Vegetal Usado': 'Aceite vegetal usado',
  'Computadores y Periféricos': 'Computadores y periféricos',
  'Ecolecta (RAEE)': 'Aparatos eléctricos y electrónicos (Ecolecta)',
  'Electrodomésticos (Línea Blanca)': 'Electrodomésticos (línea blanca)',
  'Bombillas y Luminarias': 'Bombillas y luminarias',
  'CD-DVD y empaques CD-DVD': 'CD, DVD y sus empaques',
  Llantas: 'Llantas usadas',
  'Puntos RedModa Circular': 'Textiles (RedModa Circular)',
  'Envases y Empaques': 'Envases y empaques',
  'Papel y cartón': 'Papel y cartón',
  Plásticos: 'Plásticos',
  Vidrio: 'Vidrio',
  Metales: 'Metales',
  'Escombros (RCD) y voluminosos': 'Escombros (RCD) y voluminosos',
}

const CATEGORIAS = [
  'papel',
  'plastico',
  'vidrio',
  'metal',
  'electronicos',
  'pilas',
  'medicamentos',
  'aceite',
  'textiles',
  'llantas',
  'voluminosos',
]

const COLOR_CATEGORIA = {
  papel: '#4f6b5f',
  plastico: '#4f6b5f',
  vidrio: '#4f6b5f',
  metal: '#4f6b5f',
  electronicos: '#8f432c',
  pilas: '#a8791f',
  medicamentos: '#5f776d',
  aceite: '#23483c',
  textiles: '#ad5a3f',
  llantas: '#6b4f3a',
  voluminosos: '#d98268',
}

const PUNTOS_SDA = [
  { id: 20, nombre: 'ALKOSTO VENECIA', direccion: 'Dg 45 c Sur 51 90', localidad: 'Kennedy', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.596065, lng: -74.13902, residuos: ['Bombillas y Luminarias'], fecha: '2025-07-31' },
  { id: 18, nombre: 'ALKOSTO CALLE 170', direccion: 'KR 69 170 15', localidad: 'Suba', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.759291, lng: -74.063352, residuos: ['Bombillas y Luminarias', 'Pilas o acumuladores'], fecha: '2025-07-31' },
  { id: 762, nombre: 'Lito S.A.S', direccion: 'CL 12B 36 81', localidad: 'Puente Aranda', horario: 'L-V: 6:30 am a 3:30 pm', telefono: 'No registra', lat: 4.618219, lng: -74.098089, residuos: ['Electrodomésticos (Línea Blanca)'], fecha: '2021-06-24' },
  { id: 2726, nombre: 'Alkosto', direccion: 'Carrera 69 # 170 -15', localidad: 'Suba', horario: '9am a 4pm', telefono: '', lat: 4.759455398, lng: -74.06408797, residuos: ['Llantas'], fecha: '2026-08-04' },
  { id: 2738, nombre: 'Alkosto', direccion: 'Avenida Boyacá # 15 - 98', localidad: 'Kennedy', horario: '9am a 4pm', telefono: '', lat: 4.64659455, lng: -74.129206, residuos: ['Llantas'], fecha: '2026-08-04' },
  { id: 17, nombre: 'ALKOSTO AV. 68', direccion: 'AC 72 72 43', localidad: 'Engativa', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.687533, lng: -74.095546, residuos: ['Bombillas y Luminarias', 'Pilas o acumuladores'], fecha: '2025-07-31' },
  { id: 1714, nombre: 'AULA AMBIENTAL MIRADOR JUAN REY', direccion: 'KR 11C ESTE 72 01 SUR', localidad: 'Usme', horario: 'Punto fijo L V 8 am 5 pm', telefono: '', lat: 4.52002, lng: -74.09505, residuos: ['Ecolecta (RAEE)'], fecha: '2025-04-29' },
  { id: 36, nombre: 'ALTEA FARMACEUTICA S.A', direccion: 'CL 10 65 28', localidad: 'Puente Aranda', horario: '9:00am - 6:00pm', telefono: 'No registra', lat: 4.631045, lng: -74.117997, residuos: ['Computadores y Periféricos'], fecha: '2020-10-30' },
  { id: 64, nombre: 'AULA AMBIENTAL SORATAMA', direccion: 'KR 2 E 166A 07', localidad: 'Usaquen', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.741699, lng: -74.015477, residuos: ['Ecolecta (RAEE)'], fecha: '2020-10-30' },
  { id: 1506, nombre: 'Caja de Retiro de las Fuerzas Militares - Edificio Torre Norte', direccion: 'KR 10 # 27 - 51', localidad: 'Santa Fe', horario: 'Punto fijo L V 8 am 5 pm', telefono: '', lat: 4.6142, lng: -74.0703, residuos: ['Aceite Vegetal Usado', 'Bombillas y Luminarias', 'Ecolecta (RAEE)', 'Pilas o acumuladores'], fecha: '2022-07-29' },
  { id: 1509, nombre: 'Barrio La Esmeralda', direccion: 'CL 45 # 54 - 91', localidad: 'Teusaquillo', horario: 'Punto fijo L V 8 am 5 pm', telefono: '', lat: 4.6479, lng: -74.0915, residuos: ['Ecolecta (RAEE)'], fecha: '2022-08-03' },
  { id: 350, nombre: 'CST La 72', direccion: 'AC 72 25 28', localidad: 'Barrios Unidos', horario: 'Punto fijo L V 8 am 4:30 pm S 8 am 4 pm', telefono: '3175005370', lat: 4.663667, lng: -74.067787, residuos: ['Baterias de Plomo Acido'], fecha: '2020-10-30' },
  { id: 349, nombre: 'CST AKT LA 1RA BOGOTÁ', direccion: 'CL 22 S 28 70', localidad: 'Antonio Nariño', horario: 'Punto fijo L V 8 am 4:30 pm S 8 am 4 pm', telefono: '3164826889', lat: 4.590715, lng: -74.109826, residuos: ['Baterias de Plomo Acido'], fecha: '2020-10-30' },
  { id: 360, nombre: 'DIDACOL (HI ) AMÉRICAS', direccion: 'AV Américas 39A 11', localidad: 'Puente Aranda', horario: 'Punto fijo L V 8 am 5 pm', telefono: '2681058 Ext.14109', lat: 4.62676, lng: -74.09484, residuos: ['Baterias de Plomo Acido'], fecha: '2020-10-30' },
  { id: 511, nombre: 'ÉXITO CHAPINERO', direccion: 'CL 52 13 70', localidad: 'Chapinero', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.639362, lng: -74.065936, residuos: ['Envases y Empaques', 'Medicamentos Uso Humano', 'Pilas o acumuladores'], fecha: '2021-02-09' },
  { id: 1140, nombre: 'CARULLA SMART MARKET', direccion: 'KR 11 91 16', localidad: 'Chapinero', horario: 'L-D: 8am - 8pm', telefono: 'No registra', lat: 4.672872, lng: -74.048254, residuos: ['Envases y Empaques'], fecha: '2021-02-09' },
  { id: 1627, nombre: 'Ana Milena Guevara Moreno', direccion: 'KR 35 50 40 Sur', localidad: 'Tunjuelito', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.586450973, lng: -74.135793788, residuos: ['Puntos RedModa Circular'], fecha: '2022-08-11' },
  { id: 2714, nombre: 'Energiteca 25 Paloquemao', direccion: 'Carrera 30 # 15 - 82', localidad: 'Los Martires', horario: '9am a 4pm', telefono: '', lat: 4.615580108, lng: -74.09029435, residuos: ['Llantas'], fecha: '2026-08-04' },
  { id: 2713, nombre: 'Energiteca 20 Teusaquillo', direccion: 'Avenida Calle 28 # 19 B - 11', localidad: 'Teusaquillo', horario: '9am a 4pm', telefono: '', lat: 4.620363018, lng: -74.0750644, residuos: ['Llantas'], fecha: '2026-08-04' },
  { id: 1661, nombre: 'Adriana Castro González', direccion: 'CL 148 7B 65', localidad: 'Usaquen', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.724383862, lng: -74.028160704, residuos: ['Puntos RedModa Circular'], fecha: '2022-08-11' },
  { id: 1617, nombre: 'Adrian tapias', direccion: 'KR 79B 35B 38 Sur', localidad: 'Kennedy', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.627585678, lng: -74.154831402, residuos: ['Puntos RedModa Circular'], fecha: '2022-08-11' },
  { id: 1618, nombre: 'Adriana Patricia Moreno Prieto', direccion: 'KR 82A 6B 74', localidad: 'Kennedy', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.640442009, lng: -74.152630503, residuos: ['Puntos RedModa Circular'], fecha: '2022-08-11' },
  { id: 35, nombre: 'ALTAVISTA CENTRO COMERCIAL', direccion: 'KR 6 65D 58 S', localidad: 'Usme', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.532581, lng: -74.11174, residuos: ['Bombillas y Luminarias', 'Computadores y Periféricos', 'Medicamentos Uso Humano', 'Pilas o acumuladores'], fecha: '2022-07-15' },
  { id: 7, nombre: 'ALCALDÍA LOCAL DE BOSA', direccion: 'KR 80I 61 05 S', localidad: 'Bosa', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.610498, lng: -74.184766, residuos: ['Medicamentos Uso Humano'], fecha: '2020-10-30' },
  { id: 4, nombre: 'AEROPUERTO EL DORADO', direccion: 'CL 22F 103 09', localidad: 'Fontibon', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.678374, lng: -74.141568, residuos: ['Medicamentos Uso Humano'], fecha: '2020-10-30' },
  { id: 11, nombre: 'ALCALDÍA LOCAL DE PUENTE ARANDA', direccion: 'KR 31D 4 43', localidad: 'Puente Aranda', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.605985, lng: -74.102905, residuos: ['Medicamentos Uso Humano'], fecha: '2020-10-30' },
  { id: 27, nombre: 'ALMACENES LA 14 SA', direccion: 'AC 19 28 80', localidad: 'Los Martires', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.61718, lng: -74.086589, residuos: ['Medicamentos Uso Humano', 'Pilas o acumuladores'], fecha: '2020-10-30' },
  { id: 13, nombre: 'ALCALDÍA LOCAL DE SAN CRISTOBAL', direccion: 'CL 22 S 1 40 E', localidad: 'San Cristobal', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.569551, lng: -74.08661, residuos: ['Aceite Vegetal Usado', 'Ecolecta (RAEE)', 'Medicamentos Uso Humano', 'Pilas o acumuladores'], fecha: '2020-10-30' },
  { id: 9, nombre: 'ALCALDÍA LOCAL DE KENNEDY', direccion: 'TV 78K 41A 04 S', localidad: 'Kennedy', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.619522, lng: -74.157445, residuos: ['Medicamentos Uso Humano', 'Pilas o acumuladores'], fecha: '2020-10-30' },
  { id: 3, nombre: 'ADMINISTRACION PRIME TOWER SAS', direccion: 'CL 100 19 05', localidad: 'Chapinero', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.685686, lng: -74.052378, residuos: ['Pilas o acumuladores'], fecha: '2020-10-30' },
  { id: 2, nombre: 'ADMICENTROS S.A.S', direccion: 'AK 72 12D 60', localidad: 'Fontibon', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.648027, lng: -74.127501, residuos: ['Pilas o acumuladores'], fecha: '2026-08-04' },
  { id: 1154, nombre: 'AEI ARQUITECTURA E INTERIORES', direccion: 'KR 14 98 51 Piso 2', localidad: 'Chapinero', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No Registra', lat: 4.683174, lng: -74.047745, residuos: ['Pilas o acumuladores'], fecha: '2021-07-13' },
  { id: 8, nombre: 'ALCALDÍA LOCAL DE FONTIBÓN', direccion: 'CL 18 99 38', localidad: 'Fontibon', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.67354, lng: -74.144253, residuos: ['Aceite Vegetal Usado', 'Medicamentos Uso Humano', 'Pilas o acumuladores'], fecha: '2020-10-30' },
  { id: 6, nombre: 'AGRUPACION DE LOTES CONNECTA ECOSISTEMA DE NEGOCIOS PH', direccion: 'CL 26 92 32', localidad: 'Engativa', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.682633, lng: -74.121418, residuos: ['Pilas o acumuladores'], fecha: '2020-10-30' },
  { id: 2049, nombre: 'CAJA DE RETIRO DE LAS FUERZAS MILITARES - CREMIL', direccion: 'KR 10 27 00 PISO 2', localidad: 'Santa Fe', horario: '9am a 4pm', telefono: '', lat: 4.614121665, lng: -74.069803, residuos: ['Aceite Vegetal Usado'], fecha: '2026-08-04' },
  { id: 2056, nombre: 'ALCALDIA LOCAL DE SANTA FE', direccion: 'CL 21 5 74', localidad: 'Santa Fe', horario: '9am a 4pm', telefono: '', lat: 4.606510997, lng: -74.07011616, residuos: ['Aceite Vegetal Usado'], fecha: '2026-08-04' },
  { id: 136, nombre: 'CAJA DE RETIRO DE LAS FUERZAS MILITARES - CREMIL', direccion: 'KR 10 27 05 S', localidad: 'Rafael Uribe Uribe', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.572135, lng: -74.098282, residuos: ['Aceite Vegetal Usado', 'Ecolecta (RAEE)'], fecha: '2020-10-30' },
  { id: 15, nombre: 'ALCALDÍA LOCAL DE SUBA', direccion: 'CL 146CBIS 90 57', localidad: 'Suba', horario: 'Punto fijo L V 8 am 5 pm', telefono: 'No registra', lat: 4.740668, lng: -74.084068, residuos: ['Computadores y Periféricos'], fecha: '2020-10-30' },
  { id: 1670, nombre: 'AEROVIAS DEL CONTINENTE AMERICANO - AVIANCA', direccion: 'AC 26 # 106 - 74', localidad: 'Fontibon', horario: 'Punto fijo L V 8 am 5 pm', telefono: '', lat: 4.683499, lng: -74.1424, residuos: ['Computadores y Periféricos'], fecha: '2022-08-16' },
  { id: 12, nombre: 'ALCALDÍA LOCAL DE RAFAEL URIBE URIBE', direccion: 'CL 32 S 23 62', localidad: 'Rafael Uribe Uribe', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.581235, lng: -74.114967, residuos: ['Aceite Vegetal Usado', 'Ecolecta (RAEE)'], fecha: '2020-10-30' },
  { id: 5, nombre: 'AGROCAMPO', direccion: 'CL 73 20 01', localidad: 'Barrios Unidos', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.660846, lng: -74.061807, residuos: ['Medicamentos Uso Veterinario'], fecha: '2020-10-30' },
  { id: 1, nombre: 'ACUAVARES CLÍNICA VETERINARIA', direccion: 'KR 92 147C 02', localidad: 'Suba', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.743257, lng: -74.084513, residuos: ['Medicamentos Uso Veterinario'], fecha: '2022-01-04' },
  { id: 37, nombre: 'ALURA ANIMAL HEALTH', direccion: 'AK 129 22B 57', localidad: 'Fontibon', horario: 'Punto Fijo L - V: 8:00 am - 5:00 pm', telefono: 'No registra', lat: 4.695534, lng: -74.158355, residuos: ['Medicamentos Uso Veterinario'], fecha: '2020-10-30' },
  { id: 2071, nombre: 'ALCALDIA LOCAL DE RAFAEL URIBE URIBE', direccion: 'CL 32 23 62 SUR', localidad: 'Rafael Uribe Uribe', horario: '9am a 4pm', telefono: '', lat: 4.581234975, lng: -74.11496651, residuos: ['Aceite Vegetal Usado'], fecha: '2026-08-04' },
  { id: 2073, nombre: 'ALCALDIA BARRIOS UNIDOS', direccion: 'CL 74A 63 7', localidad: 'Barrios Unidos', horario: '9am a 4pm', telefono: '', lat: 4.675920008, lng: -74.08071415, residuos: ['Aceite Vegetal Usado'], fecha: '2026-08-04' },
]

const ECOPUNTOS_UAESP = [
  { id: 'eco-1', nombre: 'Parque San Antonio de Padua', direccion: 'Calle 4 Sur # 15 - 12', localidad: 'Antonio Nariño', fecha: 'Viernes 4 de diciembre de 2026', horario: '08:00 a. m. a 11:00 a. m. O hasta llenar la capacidad del Ecopunto' },
  { id: 'eco-2', nombre: 'Policarpa', direccion: 'Calle 4 sur & carrera 10', localidad: 'Antonio Nariño', fecha: 'Lunes 30 de noviembre de 2026', horario: '03:00 p. m. a 06:00 p. m. O hasta llenar la capacidad del Ecopunto' },
  { id: 'eco-3', nombre: 'Parque Muequeta', direccion: 'Calle 63D & Carrera 19', localidad: 'Barrios Unidos', fecha: 'Sábado 5 de diciembre de 2026', horario: '08:00 a. m. a 11:00 a. m. O hasta llenar la capacidad del Ecopunto' },
  { id: 'eco-4', nombre: 'Parque Engativá Pueblo', direccion: 'Carrera 122 A # 64 - 55', localidad: 'Engativá', fecha: 'Lunes 30 de noviembre de 2026', horario: '08:00 a. m. a 11:00 a. m. O hasta llenar la capacidad del Ecopunto' },
  { id: 'eco-5', nombre: 'Parque El Girasol', direccion: 'Calle 2F # 41 B - 52', localidad: 'Puente Aranda', fecha: 'Lunes 30 de noviembre de 2026', horario: '08:00 a. m. a 11:00 a. m. O hasta llenar la capacidad del Ecopunto' },
  { id: 'eco-6', nombre: 'Parque Santa Isabel', direccion: 'Carrera 29 # 1G - 63', localidad: 'Los Mártires', fecha: 'Viernes 4 de diciembre de 2026', horario: '03:00 p. m. a 06:00 p. m. O hasta llenar la capacidad del Ecopunto' },
  { id: 'eco-7', nombre: 'Parque Montebello', direccion: 'Calle 26 Sur # 1 A - 2', localidad: 'San Cristóbal', fecha: 'Viernes 4 de diciembre de 2026', horario: '08:00 a. m. a 11:00 a. m. O hasta llenar la capacidad del Ecopunto' },
  { id: 'eco-8', nombre: 'Parque el Verbenal', direccion: 'Calle 187 & Carrera 18a Bis', localidad: 'Usaquén', fecha: 'Lunes 30 de noviembre de 2026', horario: '03:00 p. m. a 06:00 p. m. O hasta llenar la capacidad del Ecopunto' },
  { id: 'eco-9', nombre: 'Parque San Juan Bautista', direccion: 'Carrea 1D # 73D Sur', localidad: 'Usme', fecha: 'Martes 1 de diciembre de 2026', horario: '08:00 a. m. a 11:00 a. m. O hasta llenar la capacidad del Ecopunto' },
]

const urlMapa = (direccion) =>
  direccion
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
        `${direccion}, Bogotá D.C.`,
      )}`
    : null

const categoriasDe = (residuos) =>
  [...new Set(residuos.map((residuo) => RESIDUO_A_CATEGORIA[residuo]).filter(Boolean))]

const PUNTOS = [
  {
    id: 'servicio-bolsa-blanca',
    nombre: 'Separación en casa + bolsa blanca',
    direccion: '',
    localidad: 'Toda Bogotá',
    horario: 'Según la ruta de recolección de tu localidad',
    telefono: '',
    residuos: ['Papel y cartón', 'Plásticos', 'Vidrio', 'Metales'],
    categorias: ['papel', 'plastico', 'vidrio', 'metal'],
    tipo: 'Servicio de recolección',
    origen: 'servicio',
    nota: 'No es un punto fijo: los materiales aprovechables se separan en casa y se entregan al prestador del servicio de aseo en bolsa blanca. Consulta días y horarios de tu localidad en la UAESP.',
    fuente: { etiqueta: 'UAESP · Resolución 2184 de 2019', url: FUENTE_BOLSA },
    mapaUrl: null,
  },
  ...PUNTOS_SDA.map((punto) => ({
    ...punto,
    tipo: 'Punto fijo',
    origen: 'visor',
    categorias: categoriasDe(punto.residuos),
    nota: '',
    fuente: { etiqueta: 'Visor Geográfico Ambiental · SDA', url: FUENTE_VISOR },
    mapaUrl: urlMapa(punto.direccion),
  })),
  ...ECOPUNTOS_UAESP.map((punto) => ({
    ...punto,
    residuos: ['Escombros (RCD) y voluminosos'],
    categorias: ['voluminosos'],
    tipo: 'Jornada temporal',
    origen: 'ecopunto',
    telefono: '',
    nota: 'Ecopunto móvil de la semana publicada por la UAESP. La fuente indica dirección y horario, pero no coordenadas, por lo que no aparece en el mapa de puntos.',
    fuente: { etiqueta: 'UAESP · Ecopuntos de esta semana', url: FUENTE_ECOPUNTOS },
    mapaUrl: urlMapa(punto.direccion),
  })),
]

const normalizar = (valor) =>
  String(valor ?? '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()

function EncuentraReciclaje() {
  const [busqueda, setBusqueda] = useState('')
  const [localidad, setLocalidad] = useState('todas')
  const [categorias, setCategorias] = useState([])
  const [puntoActivo, setPuntoActivo] = useState(null)

  const localidades = useMemo(
    () =>
      [...new Set(PUNTOS.map((punto) => punto.localidad).filter((nombre) => nombre !== 'Toda Bogotá'))]
        .sort((a, b) => normalizar(a).localeCompare(normalizar(b))),
    [],
  )

  const resultados = useMemo(() => {
    const consulta = normalizar(busqueda.trim())

    return PUNTOS.filter((punto) => {
      const coincideTexto =
        !consulta ||
        [
          punto.nombre,
          punto.localidad,
          punto.direccion,
          punto.horario,
          punto.nota,
          ...punto.residuos.map((residuo) => ETIQUETAS_RESIDUO[residuo] ?? residuo),
          ...punto.categorias.map((categoria) => ETIQUETAS_CATEGORIA[categoria] ?? categoria),
        ].some((valor) => normalizar(valor).includes(consulta))

      const coincideLocalidad =
        localidad === 'todas' ||
        punto.localidad === 'Toda Bogotá' ||
        punto.localidad === localidad

      const coincideCategoria =
        categorias.length === 0 ||
        categorias.some((categoria) => punto.categorias.includes(categoria))

      return coincideTexto && coincideLocalidad && coincideCategoria
    })
  }, [busqueda, localidad, categorias])

  const puntosEnMapa = resultados.filter(
    (punto) => Number.isFinite(punto.lat) && Number.isFinite(punto.lng),
  )

  const hayFiltros = busqueda.trim() !== '' || localidad !== 'todas' || categorias.length > 0

  const limpiarFiltros = () => {
    setBusqueda('')
    setLocalidad('todas')
    setCategorias([])
    setPuntoActivo(null)
  }

  const alternarCategoria = (categoria) => {
    setCategorias((anteriores) =>
      anteriores.includes(categoria)
        ? anteriores.filter((item) => item !== categoria)
        : [...anteriores, categoria],
    )
  }

  const coordenadaX = (lng) => ((lng + 74.2) / 0.2) * 100
  const coordenadaY = (lat) => ((4.82 - lat) / 0.34) * 62

  return (
    <section
      id="encuentra-donde-reciclar"
      className="seccion encuentra"
      aria-labelledby="titulo-encuentra"
    >
      <div className="seccion__contenido">
        <header className="encuentra__cabecera">
          <span className="encuentra__etiqueta">Herramienta ciudadana</span>
          <h2 id="titulo-encuentra" className="encuentra__titulo">
            Lo que separas merece llegar al lugar correcto.
          </h2>
          <p className="encuentra__intro">
            Separar los residuos es el primer paso. Llevarlos al punto adecuado permite
            aprovecharlos o gestionarlos de manera responsable. Aquí encontrarás opciones
            verificadas en Bogotá, con lo que cada punto recibe y lo que conviene confirmar
            antes de salir.
          </p>
          <p className="encuentra__frase">
            Explora las alternativas cercanas y elige la que responda a lo que tienes en casa.
          </p>
        </header>

        <section className="encuentra__buscador" aria-labelledby="titulo-buscador">
          <div className="encuentra__buscador-cabecera">
            <div>
              <h3 id="titulo-buscador">Encuentra un punto</h3>
              <p>Busca por nombre, localidad, dirección o tipo de residuo.</p>
            </div>
            <button
              type="button"
              className="encuentra__limpiar"
              onClick={limpiarFiltros}
              disabled={!hayFiltros}
            >
              <RotateCcw size={16} aria-hidden="true" />
              Limpiar filtros
            </button>
          </div>

          <div className="encuentra__controles">
            <div className="encuentra__control">
              <label htmlFor="busqueda-puntos">Buscar</label>
              <div className="encuentra__campo">
                <Search size={18} aria-hidden="true" />
                <input
                  id="busqueda-puntos"
                  type="search"
                  value={busqueda}
                  onChange={(evento) => setBusqueda(evento.target.value)}
                  placeholder="Ej.: pilas, Suba, Éxito…"
                  autoComplete="off"
                />
              </div>
            </div>

            <div className="encuentra__control">
              <label htmlFor="localidad-puntos">Localidad</label>
              <div className="encuentra__campo">
                <MapPin size={18} aria-hidden="true" />
                <select
                  id="localidad-puntos"
                  value={localidad}
                  onChange={(evento) => setLocalidad(evento.target.value)}
                >
                  <option value="todas">Todas las localidades</option>
                  {localidades.map((nombre) => (
                    <option key={nombre} value={nombre}>
                      {nombre}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          <fieldset className="encuentra__filtros">
            <legend>
              <SlidersHorizontal size={16} aria-hidden="true" />
              Tipo de residuo que recibe
            </legend>
            <div className="encuentra__chips">
              {CATEGORIAS.map((categoria) => {
                const activo = categorias.includes(categoria)
                return (
                  <button
                    key={categoria}
                    type="button"
                    className="encuentra__chip"
                    aria-pressed={activo}
                    onClick={() => alternarCategoria(categoria)}
                  >
                    {activo && <Check size={14} aria-hidden="true" />}
                    {ETIQUETAS_CATEGORIA[categoria]}
                  </button>
                )
              })}
            </div>
            <p className="encuentra__ayuda">
              Si seleccionas varias categorías, verás puntos que reciben cualquiera de ellas.
            </p>
          </fieldset>

          <p className="encuentra__contador" role="status" aria-live="polite">
            {resultados.length === 1
              ? '1 registro encontrado'
              : `${resultados.length} registros encontrados`}
            {hayFiltros && ' con los filtros actuales'}
          </p>
        </section>

        <div className="encuentra__explorar">
          <section className="encuentra__mapa" aria-labelledby="titulo-mapa">
            <div className="encuentra__mapa-cabecera">
              <h3 id="titulo-mapa">Dónde caen los puntos</h3>
              <p>
                Cada marca usa la coordenada publicada por la SDA. No es un mapa de límites
                administrativos.
              </p>
            </div>

            {puntosEnMapa.length > 0 ? (
              <svg
                className="encuentra__svg"
                viewBox="0 0 100 62"
                role="group"
                aria-labelledby="mapa-titulo mapa-desc"
              >
                <title id="mapa-titulo">Mapa de puntos posconsumo verificados</title>
                <desc id="mapa-desc">
                  Puntos con dirección y coordenadas publicadas por el Visor Geográfico
                  Ambiental. Selecciona una marca para ver su nombre y localidad.
                </desc>
                <rect x="0" y="0" width="100" height="62" rx="3" className="encuentra__mapa-fondo" />
                {[20, 40, 60, 80].map((x) => (
                  <line key={`v-${x}`} x1={x} y1="0" x2={x} y2="62" className="encuentra__rejilla" />
                ))}
                {[15, 30, 45].map((y) => (
                  <line key={`h-${y}`} x1="0" y1={y} x2="100" y2={y} className="encuentra__rejilla" />
                ))}
                {puntosEnMapa.map((punto) => {
                  const activo = puntoActivo?.id === punto.id
                  const categoria = punto.categorias[0] ?? 'voluminosos'
                  return (
                    <g
                      key={punto.id}
                      className={`encuentra__pin${activo ? ' encuentra__pin--activo' : ''}`}
                      tabIndex={0}
                      role="button"
                      aria-label={`${punto.nombre}, ${punto.localidad}. Ver detalle`}
                      onClick={() => setPuntoActivo(punto)}
                      onKeyDown={(evento) => {
                        if (evento.key === 'Enter' || evento.key === ' ') {
                          evento.preventDefault()
                          setPuntoActivo(punto)
                        }
                      }}
                    >
                      <circle
                        cx={coordenadaX(punto.lng)}
                        cy={coordenadaY(punto.lat)}
                        r={activo ? 3.1 : 2.1}
                        fill={COLOR_CATEGORIA[categoria]}
                        stroke="#f7f4ec"
                        strokeWidth="0.55"
                      />
                      <circle
                        cx={coordenadaX(punto.lng)}
                        cy={coordenadaY(punto.lat)}
                        r="4.6"
                        fill="transparent"
                      />
                    </g>
                  )
                })}
              </svg>
            ) : (
              <p className="encuentra__mapa-vacio">
                No hay puntos con coordenadas para esta combinación de filtros.
              </p>
            )}

            <p className="encuentra__mapa-nota">
              Los Ecopuntos temporales y el servicio de bolsa blanca no se muestran como marcas:
              la UAESP publica sus direcciones, pero no coordenadas en esa fuente.
            </p>

            {puntoActivo && (
              <div className="encuentra__mapa-detalle" role="status">
                <strong>{puntoActivo.nombre}</strong>
                <span>{puntoActivo.localidad}</span>
                <span>
                  {puntoActivo.residuos
                    .map((residuo) => ETIQUETAS_RESIDUO[residuo] ?? residuo)
                    .join(' · ')}
                </span>
              </div>
            )}
          </section>

          <section className="encuentra__directorio" aria-labelledby="titulo-directorio">
            <div className="encuentra__directorio-cabecera">
              <h3 id="titulo-directorio">Directorio de puntos</h3>
              <p>
                Los datos corresponden a los registros publicados por cada fuente oficial.
                Confirma disponibilidad antes de desplazarte.
              </p>
            </div>

            {resultados.length > 0 ? (
              <div className="encuentra__tarjetas">
                {resultados.map((punto) => (
                  <article
                    key={punto.id}
                    className={`encuentra__tarjeta${
                      puntoActivo?.id === punto.id ? ' encuentra__tarjeta--activa' : ''
                    }`}
                  >
                    <div className="encuentra__tarjeta-cabecera">
                      <span
                        className={`encuentra__tipo ${
                          punto.tipo === 'Jornada temporal'
                            ? 'encuentra__tipo--temporal'
                            : punto.tipo === 'Servicio de recolección'
                              ? 'encuentra__tipo--servicio'
                              : ''
                        }`}
                      >
                        {punto.tipo}
                      </span>
                      {punto.fecha && punto.origen === 'ecopunto' && (
                        <span className="encuentra__fecha">{punto.fecha}</span>
                      )}
                    </div>

                    <h4>{punto.nombre}</h4>

                    <dl className="encuentra__datos">
                      <div>
                        <dt>Ubicación</dt>
                        <dd>
                          {punto.direccion ? (
                            <>
                              <MapPin size={14} aria-hidden="true" />
                              <span>
                                {punto.direccion} · {punto.localidad}
                              </span>
                            </>
                          ) : (
                            <span>Sin dirección única · {punto.localidad}</span>
                          )}
                        </dd>
                      </div>
                      <div>
                        <dt>Recibe</dt>
                        <dd>
                          <ul className="encuentra__residuos">
                            {punto.residuos.map((residuo) => (
                              <li key={residuo}>
                                {ETIQUETAS_RESIDUO[residuo] ?? residuo}
                              </li>
                            ))}
                          </ul>
                        </dd>
                      </div>
                      <div>
                        <dt>Horario</dt>
                        <dd>{punto.horario || 'Consulta disponibilidad antes de acudir'}</dd>
                      </div>
                      {punto.telefono && !/^no registra$/i.test(punto.telefono.trim()) && (
                        <div>
                          <dt>Teléfono registrado</dt>
                          <dd>{punto.telefono}</dd>
                        </div>
                      )}
                      {punto.origen === 'visor' && punto.fecha && (
                        <div>
                          <dt>Registro SDA</dt>
                          <dd>{punto.fecha}</dd>
                        </div>
                      )}
                    </dl>

                    {punto.nota && <p className="encuentra__nota">{punto.nota}</p>}

                    <div className="encuentra__enlaces">
                      {punto.mapaUrl && (
                        <a href={punto.mapaUrl} target="_blank" rel="noopener noreferrer">
                          Ver en el mapa
                          <ExternalLink size={14} aria-hidden="true" />
                        </a>
                      )}
                      <a href={punto.fuente.url} target="_blank" rel="noopener noreferrer">
                        Fuente: {punto.fuente.etiqueta}
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            ) : (
              <div className="encuentra__vacio" role="status">
                <Info size={28} aria-hidden="true" />
                <h4>No encontramos puntos con esos filtros</h4>
                <p>
                  Prueba con otro material, elimina una localidad o limpia la búsqueda para
                  volver a ver todos los registros.
                </p>
                <button type="button" onClick={limpiarFiltros}>
                  Limpiar filtros
                </button>
              </div>
            )}
          </section>
        </div>

        <section className="encuentra__recomendaciones" aria-labelledby="titulo-recomendaciones">
          <div>
            <span className="encuentra__etiqueta">Antes de ir</span>
            <h3 id="titulo-recomendaciones">Una revisión rápida evita un viaje innecesario.</h3>
            <p>
              Las condiciones de entrega pueden variar según el programa, el gestor o el punto.
              Si un dato no aparece en la ficha, consúltalo con la fuente oficial.
            </p>
          </div>
          <ol>
            <li>
              <Check size={16} aria-hidden="true" />
              Confirma qué materiales recibe realmente el punto.
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              Entrega los residuos limpios y secos cuando corresponda.
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              Separa cada material por categoría antes de llevarlo.
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              No mezcles residuos especiales con los reciclables ordinarios.
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              Verifica horarios, capacidad y disponibilidad antes de desplazarte.
            </li>
          </ol>
        </section>

        <section className="encuentra__cta" aria-labelledby="titulo-cta">
          <div>
            <span>Ya sabes dónde ir</span>
            <h3 id="titulo-cta">Ahora refuerza qué separar y cómo hacerlo.</h3>
          </div>
          <Link to="/aprende-a-reciclar" className="encuentra__cta-enlace">
            Ir a Aprende a reciclar
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </section>

        <section className="encuentra__fuentes" aria-labelledby="titulo-fuentes">
          <h3 id="titulo-fuentes">Fuentes oficiales consultadas</h3>
          <ul>
            <li>
              <a href={FUENTE_VISOR} target="_blank" rel="noopener noreferrer">
                Secretaría Distrital de Ambiente · Visor Geográfico Ambiental, módulo Puntos
                Posconsumo
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={FUENTE_ECOPUNTOS} target="_blank" rel="noopener noreferrer">
                UAESP · Ecopuntos y Ecorutas de la semana del 30 de noviembre al 5 de
                diciembre de 2026
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={FUENTE_BOLSA} target="_blank" rel="noopener noreferrer">
                Alcaldía Mayor de Bogotá · Separación de residuos según el color de las
                bolsas
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={FUENTE_RESOLUCION} target="_blank" rel="noopener noreferrer">
                Ministerio de Ambiente y Desarrollo Sostenible · Resolución 2184 de 2019
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={FUENTE_ECOLECTA} target="_blank" rel="noopener noreferrer">
                Secretaría Distrital de Ambiente · Ecolecta
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={FUENTE_MEDICAMENTOS} target="_blank" rel="noopener noreferrer">
                Secretaría Distrital de Ambiente · Disposición especial de medicamentos y
                sus empaques
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
            <li>
              <a href={FUENTE_PUNTO_AZUL} target="_blank" rel="noopener noreferrer">
                Punto Azul · Programa posconsumo de medicamentos
                <ExternalLink size={13} aria-hidden="true" />
              </a>
            </li>
          </ul>
          <p className="encuentra__fuentes-nota">
            El directorio muestra una selección de {PUNTOS_SDA.length} registros del visor de
            la SDA, {ECOPUNTOS_UAESP.length} Ecopuntos temporales publicados por la UAESP y
            una opción de servicio para materiales aprovechables. La inclusión de un registro
            no garantiza que el punto esté operando el día de la visita.
          </p>
        </section>
      </div>
    </section>
  )
}

export default EncuentraReciclaje
