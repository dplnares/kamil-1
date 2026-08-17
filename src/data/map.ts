export type MapLocationType = 'destination' | 'restaurant' | 'hotel' | 'magazine';

export interface MapLocation {
	id: string;
	name: string;
	description: string;
	type: MapLocationType;
	lat: number;
	lng: number;
	image: string;
	rating?: number;
	meta?: string;
	href: string;
	linkLabel: string;
}

export const mapCenter = {
	lat: -16.409,
	lng: -71.5375,
	zoom: 13,
};

export const mapLocations: MapLocation[] = [
	// Destinos turísticos
	{
		id: 'yanahuara',
		name: 'Mirador de Yanahuara',
		description: 'El encuadre más icónico de Arequipa con arcos de sillar y vista al Misti.',
		type: 'destination',
		lat: -16.3918,
		lng: -71.5456,
		image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400&h=300&fit=crop',
		rating: 4.9,
		meta: 'Mirador · Gratis',
		href: '/articulo/miradores-arequipa',
		linkLabel: 'Leer artículo',
	},
	{
		id: 'santa-catalina',
		name: 'Monasterio de Santa Catalina',
		description: 'Ciudad dentro de la ciudad. Patrimonio UNESCO y joya colonial.',
		type: 'destination',
		lat: -16.3952,
		lng: -71.5368,
		image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=300&fit=crop',
		rating: 4.9,
		meta: 'Patrimonio UNESCO',
		href: '/articulo/miradores-arequipa',
		linkLabel: 'Leer artículo',
	},
	{
		id: 'sillar',
		name: 'Ruta del Sillar',
		description: 'Canteras volcánicas donde nació la arquitectura de la Ciudad Blanca.',
		type: 'destination',
		lat: -16.558,
		lng: -71.482,
		image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=300&fit=crop',
		rating: 4.8,
		meta: 'Tour · 4 horas',
		href: '/articulo/miradores-arequipa',
		linkLabel: 'Leer artículo',
	},
	{
		id: 'misti',
		name: 'Volcán Misti',
		description: 'El guardián de Arequipa. Expediciones guiadas desde la base.',
		type: 'destination',
		lat: -16.294,
		lng: -71.409,
		image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop',
		rating: 4.9,
		meta: 'Aventura · 2 días',
		href: '/articulo/miradores-arequipa',
		linkLabel: 'Leer artículo',
	},
	{
		id: 'colca',
		name: 'Cañón del Colca',
		description: 'El cañón más profundo del mundo y hogar del cóndor andino.',
		type: 'destination',
		lat: -15.6093,
		lng: -71.8925,
		image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop',
		rating: 4.9,
		meta: 'Chivay · 4h desde AQP',
		href: '/articulo/colca-experiencias',
		linkLabel: 'Leer artículo',
	},
	{
		id: 'museo-juanita',
		name: 'Museo Santuarios Andinos',
		description: 'La momia Juanita y el legado de los ritos incas en el altiplano.',
		type: 'destination',
		lat: -16.3985,
		lng: -71.532,
		image: 'https://images.unsplash.com/photo-1569163139394-de446e577f29?w=400&h=300&fit=crop',
		rating: 4.7,
		meta: 'Cultura · Historia',
		href: '/articulo/colca-experiencias',
		linkLabel: 'Leer artículo',
	},

	// Restaurantes
	{
		id: 'zigzag',
		name: 'Zig Zag Restaurant',
		description: 'Alta cocina arequipeña con alpaca, rocoto y quinua.',
		type: 'restaurant',
		lat: -16.3972,
		lng: -71.5361,
		image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
		rating: 4.9,
		meta: 'Alta cocina · Calle Zela 210',
		href: '/articulo/nueva-ola-gastronomica',
		linkLabel: 'Ver perfil',
	},
	{
		id: 'palomino',
		name: 'La Nueva Palomino',
		description: 'La picantería más emblemática de Yanahuara desde 1958.',
		type: 'restaurant',
		lat: -16.3935,
		lng: -71.548,
		image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
		rating: 4.8,
		meta: 'Picantería tradicional',
		href: '#negocios',
		linkLabel: 'Ver negocio',
	},
	{
		id: 'chicha',
		name: 'Chicha por Gastón Acurio',
		description: 'Cocina de autor en el barrio bohemio de San Lázaro.',
		type: 'restaurant',
		lat: -16.401,
		lng: -71.529,
		image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop',
		rating: 4.7,
		meta: 'Cocina de autor',
		href: '/articulo/nueva-ola-gastronomica',
		linkLabel: 'Leer artículo',
	},

	// Hoteles
	{
		id: 'cirqa',
		name: 'Cirqa Relais & Châteaux',
		description: 'Boutique hotel de 5 estrellas con rooftop y vista a los volcanes.',
		type: 'hotel',
		lat: -16.398,
		lng: -71.5352,
		image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop',
		rating: 4.9,
		meta: '5 estrellas · Centro Histórico',
		href: '#negocios',
		linkLabel: 'Ver negocio',
	},
	{
		id: 'libertador',
		name: 'Hotel Libertador',
		description: 'Lujo colonial frente a la Plaza de Armas.',
		type: 'hotel',
		lat: -16.3988,
		lng: -71.5369,
		image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop',
		rating: 4.8,
		meta: 'Colonial · Plaza de Armas',
		href: '#negocios',
		linkLabel: 'Ver negocio',
	},
	{
		id: 'casa-andina',
		name: 'Casa Andina Premium',
		description: 'Confort y vistas a los volcanes en Selva Alegre.',
		type: 'hotel',
		lat: -16.4205,
		lng: -71.518,
		image: 'https://images.unsplash.com/photo-1618773928123-c223b93f766b?w=400&h=300&fit=crop',
		rating: 4.6,
		meta: 'Vista volcanes',
		href: '#negocios',
		linkLabel: 'Ver negocio',
	},

	// Revistas destacadas
	{
		id: 'mag-arequipa-guia',
		name: 'Arequipa Guía — Ed. 48',
		description: 'La edición definitiva para explorar la Ciudad Blanca.',
		type: 'magazine',
		lat: -16.409,
		lng: -71.5375,
		image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400&h=300&fit=crop',
		meta: 'Nº 48 · Marzo 2026',
		href: '/articulo/miradores-arequipa',
		linkLabel: 'Leer revista',
	},
	{
		id: 'mag-sabores',
		name: 'Sabores del Altiplano',
		description: 'De la picantería tradicional a la alta cocina de autor.',
		type: 'magazine',
		lat: -16.396,
		lng: -71.534,
		image: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop',
		meta: 'Nº 12 · Febrero 2026',
		href: '/articulo/nueva-ola-gastronomica',
		linkLabel: 'Leer revista',
	},
	{
		id: 'mag-colca',
		name: 'Colca Expedición',
		description: 'Cóndores, trekking y experiencias en el valle profundo.',
		type: 'magazine',
		lat: -15.638,
		lng: -71.605,
		image: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400&h=300&fit=crop',
		meta: 'Nº 31 · Enero 2026',
		href: '/articulo/colca-experiencias',
		linkLabel: 'Leer revista',
	},
];

export const mapFilters = [
	{ id: 'all', label: 'Todos', icon: 'layers' },
	{ id: 'destination', label: 'Destinos', icon: 'compass' },
	{ id: 'restaurant', label: 'Restaurantes', icon: 'utensils' },
	{ id: 'hotel', label: 'Hoteles', icon: 'bed' },
	{ id: 'magazine', label: 'Revistas', icon: 'book' },
] as const;

export const mapTypeColors: Record<MapLocationType, string> = {
	destination: '#1565c0',
	restaurant: '#e53935',
	hotel: '#7b1fa2',
	magazine: '#f57c00',
};

export const mapTypeLabels: Record<MapLocationType, string> = {
	destination: 'Destino turístico',
	restaurant: 'Restaurante',
	hotel: 'Hotel',
	magazine: 'Revista destacada',
};
