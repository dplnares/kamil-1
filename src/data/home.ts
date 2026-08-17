export const categories = [
	{ id: 'turismo', label: 'Turismo', icon: 'compass' },
	{ id: 'gastronomia', label: 'Gastronomía', icon: 'utensils' },
	{ id: 'eventos', label: 'Eventos', icon: 'calendar' },
	{ id: 'negocios', label: 'Negocios', icon: 'building' },
	{ id: 'curiosidades', label: 'Curiosidades', icon: 'sparkles' },
] as const;

export const discoveryContent = {
	turismo: {
		tagline: 'Rutas, miradores y aventuras en el altiplano',
		accent: '#1565c0',
		featured: {
			title: 'Destinos Imperdibles de Arequipa',
			description: 'Colca, Misti, Yanahuara y los rincones secretos que solo los locales conocen. Tu guía definitiva para explorar la región.',
			cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=600&fit=crop',
			issue: 'Nº 48',
			publishedAt: 'Marzo 2026',
			readTime: '25 min',
			href: '/articulo/miradores-arequipa',
		},
		items: [
			{ id: 't1', title: 'Ruta del Sillar', description: 'Canteras volcánicas y la piedra de la Ciudad Blanca.', cover: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=300&fit=crop', meta: 'Nº 22 · 15 min' },
			{ id: 't2', title: 'Valle del Colca', description: 'Cóndores, trekking y aguas termales.', cover: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400&h=300&fit=crop', meta: 'Nº 18 · 20 min' },
			{ id: 't3', title: '10 Miradores Secretos', description: 'Vistas panorámicas fuera del circuito turístico.', cover: 'https://images.unsplash.com/photo-1526779251927-903a83d489b8?w=400&h=300&fit=crop', meta: 'Artículo · 8 min' },
			{ id: 't4', title: 'Expedición al Misti', description: 'Guía completa para la cumbre del volcán icono.', cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=300&fit=crop', meta: 'Nº 33 · 18 min' },
		],
	},
	gastronomia: {
		tagline: 'Sabores, picanterías y alta cocina arequipeña',
		accent: '#e53935',
		featured: {
			title: 'Gastronomía Arequipeña',
			description: 'Del rocoto relleno a la alta cocina de autor. Una odisea sensorial por los sabores que conquistaron el mundo.',
			cover: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900&h=600&fit=crop',
			issue: 'Nº 24',
			publishedAt: 'Marzo 2026',
			readTime: '20 min',
			href: '/articulo/nueva-ola-gastronomica',
		},
		items: [
			{ id: 'g1', title: 'Guía del Rocoto Relleno', description: 'Historia, recetas y los mejores locales.', cover: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=300&fit=crop', meta: 'Nº 39 · 12 min' },
			{ id: 'g2', title: 'Picanterías de Leyenda', description: 'Las cocinas tradicionales que definen el sabor local.', cover: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop', meta: 'Nº 30 · 15 min' },
			{ id: 'g3', title: 'Nueva Ola Gastronómica', description: 'Chefs que fusionan tradición y vanguardia.', cover: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop', meta: 'Artículo · 12 min' },
			{ id: 'g4', title: 'Sabores del Altiplano', description: 'Alpaca, quinua y productos de altura.', cover: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=400&h=300&fit=crop', meta: 'Nº 12 · 18 min' },
		],
	},
	eventos: {
		tagline: 'Agenda cultural, ferias y celebraciones locales',
		accent: '#7b1fa2',
		featured: {
			title: 'Agenda Arequipa 2026',
			description: 'Aniversario de la ciudad, festivales gastronómicos, ferias artesanales y conciertos al aire libre con vista a los volcanes.',
			cover: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=900&h=600&fit=crop',
			issue: 'Edición Especial',
			publishedAt: 'Marzo 2026',
			readTime: '10 min',
		},
		items: [
			{ id: 'e1', title: 'Aniversario de Arequipa', description: '15 de agosto: programación completa de actividades.', cover: 'https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=400&h=300&fit=crop', meta: '15 Ago · Centro' },
			{ id: 'e2', title: 'Festival Gastronómico', description: 'Degustaciones, showcooking y maridajes locales.', cover: 'https://images.unsplash.com/photo-1551218808-94e220e084d2?w=400&h=300&fit=crop', meta: 'Abr 2026 · Yanahuara' },
			{ id: 'e3', title: 'Feria del Libro AQP', description: 'Autores regionales, talleres y presentaciones.', cover: 'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=300&fit=crop', meta: 'May 2026 · UNSA' },
			{ id: 'e4', title: 'Noche Blanca', description: 'Museos, galerías y música en el centro histórico.', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop', meta: 'Jun 2026 · Nocturno' },
		],
	},
	negocios: {
		tagline: 'Emprendimiento, economía y perfiles de negocio',
		accent: '#4527a0',
		featured: {
			title: 'Emprendedores AQP',
			description: 'Historias de innovación y negocios que están transformando la región. Conoce a quienes construyen el futuro de Arequipa.',
			cover: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=900&h=600&fit=crop',
			issue: 'Nº 07',
			publishedAt: 'Diciembre 2025',
			readTime: '22 min',
		},
		items: [
			{ id: 'n1', title: 'Tech & Startups', description: 'El ecosistema digital que crece en la Ciudad Blanca.', cover: 'https://images.unsplash.com/photo-1498050108023-c524d50d0d0a?w=400&h=300&fit=crop', meta: 'Nº 11 · 14 min' },
			{ id: 'n2', title: 'Inversión Inmobiliaria', description: 'Oportunidades con vista a los volcanes.', cover: 'https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=400&h=300&fit=crop', meta: 'Nº 05 · 16 min' },
			{ id: 'n3', title: 'Perfil: Zig Zag', description: '20 años de alta cocina arequipeña.', cover: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop', meta: 'Perfil · 8 min' },
			{ id: 'n4', title: 'Moda & Artesanía', description: 'Marcas locales que exportan al mundo.', cover: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=300&fit=crop', meta: 'Nº 16 · 12 min' },
		],
	},
	curiosidades: {
		tagline: 'Historias, leyendas y datos que sorprenden',
		accent: '#f57c00',
		featured: {
			title: 'Secretos de la Ciudad Blanca',
			description: 'Leyendas del sillar, túneles coloniales, personajes históricos y curiosidades que hacen única a Arequipa.',
			cover: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=900&h=600&fit=crop',
			issue: 'Nº 15',
			publishedAt: 'Febrero 2026',
			readTime: '16 min',
		},
		items: [
			{ id: 'c1', title: 'Santa Catalina Revelada', description: 'Secretos del monasterio más grande del mundo.', cover: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=300&fit=crop', meta: 'Nº 36 · 10 min' },
			{ id: 'c2', title: 'Juanita, la Doncella de Hielo', description: 'El hallazgo que cambió la arqueología mundial.', cover: 'https://images.unsplash.com/photo-1569163139394-de446e577f29?w=400&h=300&fit=crop', meta: 'Artículo · 14 min' },
			{ id: 'c3', title: 'Arquitectura Sillar', description: 'Por qué Arequipa es la Ciudad Blanca.', cover: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=300&fit=crop', meta: 'Nº 37 · 11 min' },
			{ id: 'c4', title: 'Vida Nocturna Oculta', description: 'Bares con historia y rooftops secretos.', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=300&fit=crop', meta: 'Nº 33 · 9 min' },
		],
	},
} as const;

export const heroMagazines = [
	{
		id: 'ruta-sillar',
		title: 'Ruta del Sillar',
		edition: 'Edición Especial · 2026',
		category: 'Patrimonio & Arquitectura',
		description:
			'Descubre las canteras volcánicas que dieron vida a la Ciudad Blanca. Un viaje cinematográfico por la piedra que define Arequipa.',
		cover: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=600&h=800&fit=crop',
		poster: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=1920&h=1080&fit=crop',
		video: 'https://videos.pexels.com/video-files/4763824/4763824-hd_1920_1080_25fps.mp4',
		accent: '#c4a882',
		stats: [
			{ label: 'Canteras', value: '8+' },
			{ label: 'Siglos', value: '500' },
			{ label: 'Lectura', value: '15 min' },
		],
	},
	{
		id: 'gastronomia-arequipena',
		title: 'Gastronomía Arequipeña',
		edition: 'Edición 24 · Marzo 2026',
		category: 'Sabores del Altiplano',
		description:
			'Del rocoto relleno a la alta cocina de autor. Una odisea sensorial por los sabores que conquistaron el mundo.',
		cover: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=600&h=800&fit=crop',
		poster: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1920&h=1080&fit=crop',
		video: 'https://videos.pexels.com/video-files/4252726/4252726-hd_1920_1080_25fps.mp4',
		accent: '#e53935',
		stats: [
			{ label: 'Recetas', value: '32' },
			{ label: 'Chefs', value: '12' },
			{ label: 'Lectura', value: '20 min' },
		],
	},
	{
		id: 'destinos-imperdibles',
		title: 'Destinos Imperdibles',
		edition: 'Edición 48 · Marzo 2026',
		category: 'Turismo & Aventura',
		description:
			'Colca, Misti, Yanahuara y los rincones secretos que solo los locales conocen. Tu guía definitiva de Arequipa.',
		cover: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=600&h=800&fit=crop',
		poster: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1920&h=1080&fit=crop',
		video: 'https://videos.pexels.com/video-files/1409897/1409897-hd_1920_1080_24fps.mp4',
		accent: '#2e7d32',
		stats: [
			{ label: 'Destinos', value: '18' },
			{ label: 'Rutas', value: '6' },
			{ label: 'Lectura', value: '25 min' },
		],
	},
];

export const rutasMagazines = [
	{ id: 'r1', title: 'Ruta del Sillar', cover: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?w=400&h=560&fit=crop', issue: 'Nº 22', description: 'Las canteras volcánicas que construyeron la Ciudad Blanca.', publishedAt: 'Marzo 2026' },
	{ id: 'r2', title: 'Valle del Colca', cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=560&fit=crop', issue: 'Nº 18', description: 'Cóndores, trekking y el cañón más profundo del mundo.', publishedAt: 'Febrero 2026' },
	{ id: 'r3', title: 'Centro Histórico', cover: 'https://images.unsplash.com/photo-1523906834659-6e24ef2386f9?w=400&h=560&fit=crop', issue: 'Nº 35', description: 'Plaza de Armas, portales y arquitectura colonial sillar.', publishedAt: 'Enero 2026' },
	{ id: 'r4', title: 'Yanahuara & Cayma', cover: 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?w=400&h=560&fit=crop', issue: 'Nº 14', description: 'Miradores, picanterías y barrios con alma arequipeña.', publishedAt: 'Diciembre 2025' },
	{ id: 'r5', title: 'Volcanes & Miradores', cover: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=560&fit=crop', issue: 'Nº 09', description: 'Misti, Chachani y los mejores puntos panorámicos.', publishedAt: 'Noviembre 2025' },
	{ id: 'r6', title: 'Camino Inca Sur', cover: 'https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=400&h=560&fit=crop', issue: 'Nº 27', description: 'Rutas ancestrales y vestigios prehispánicos del altiplano.', publishedAt: 'Octubre 2025' },
	{ id: 'r7', title: 'Salinas y Aguada Blanca', cover: 'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?w=400&h=560&fit=crop', issue: 'Nº 31', description: 'Flamencos, vicuñas y paisajes de altura sobre los 4,000 m.', publishedAt: 'Septiembre 2025' },
	{ id: 'r8', title: 'Mollendo & Costa Sur', cover: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=400&h=560&fit=crop', issue: 'Nº 19', description: 'Playas, ceviche y la ruta costera desde Arequipa.', publishedAt: 'Agosto 2025' },
];

export const variedadesMagazines = [
	{ id: 'v1', title: 'Arte & Cultura', cover: 'https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=400&h=560&fit=crop', issue: 'Nº 41', description: 'Galerías, festivales y el pulso creativo de la ciudad.', publishedAt: 'Marzo 2026' },
	{ id: 'v2', title: 'Moda Local', cover: 'https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=400&h=560&fit=crop', issue: 'Nº 16', description: 'Diseñadores, alpaca y tendencias made in Arequipa.', publishedAt: 'Febrero 2026' },
	{ id: 'v3', title: 'Vida Nocturna', cover: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=400&h=560&fit=crop', issue: 'Nº 33', description: 'Bares, rooftops y la escena nocturna de la Ciudad Blanca.', publishedAt: 'Enero 2026' },
	{ id: 'v4', title: 'Bienestar', cover: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=400&h=560&fit=crop', issue: 'Nº 08', description: 'Spas, yoga y retiros de bienestar en el altiplano.', publishedAt: 'Diciembre 2025' },
	{ id: 'v5', title: 'Familia & Kids', cover: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?w=400&h=560&fit=crop', issue: 'Nº 25', description: 'Planes familiares, parques y actividades para niños.', publishedAt: 'Noviembre 2025' },
	{ id: 'v6', title: 'Tech & Startups', cover: 'https://images.unsplash.com/photo-1498050108023-c524d50d0d0a?w=400&h=560&fit=crop', issue: 'Nº 11', description: 'Ecosistema emprendedor y la nueva economía digital.', publishedAt: 'Octubre 2025' },
	{ id: 'v7', title: 'Música & Festivales', cover: 'https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=400&h=560&fit=crop', issue: 'Nº 29', description: 'Escena musical, festivales y cultura sonora local.', publishedAt: 'Septiembre 2025' },
	{ id: 'v8', title: 'Arquitectura Sillar', cover: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&h=560&fit=crop', issue: 'Nº 37', description: 'Patrimonio volcánico y la estética de la piedra blanca.', publishedAt: 'Agosto 2025' },
];

export const masLeidasMagazines = [
	{ id: 'ml1', title: 'Los 10 Miradores Imperdibles', cover: 'https://images.unsplash.com/photo-1526779251927-903a83d489b8?w=400&h=560&fit=crop', issue: 'Nº 52', description: 'Desde Yanahuara hasta los volcanes: las mejores vistas de Arequipa.', publishedAt: 'Marzo 2026', href: '/articulo/miradores-arequipa' },
	{ id: 'ml2', title: 'Nueva Ola Gastronómica', cover: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=560&fit=crop', issue: 'Nº 47', description: 'Chefs locales fusionan tradición y técnicas de vanguardia.', publishedAt: 'Marzo 2026', href: '/articulo/nueva-ola-gastronomica' },
	{ id: 'ml3', title: 'Colca: Más Allá del Cóndor', cover: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=400&h=560&fit=crop', issue: 'Nº 44', description: 'Aguas termales y trekking fuera del circuito turístico.', publishedAt: 'Febrero 2026', href: '/articulo/colca-experiencias' },
	{ id: 'ml4', title: 'Guía del Rocoto Relleno', cover: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=560&fit=crop', issue: 'Nº 39', description: 'Historia, recetas y los mejores locales para probarlo.', publishedAt: 'Febrero 2026' },
	{ id: 'ml5', title: 'Santa Catalina Revelada', cover: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=560&fit=crop', issue: 'Nº 36', description: 'Secretos del monasterio más grande del mundo.', publishedAt: 'Enero 2026' },
	{ id: 'ml6', title: 'Expedición al Misti', cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=400&h=560&fit=crop', issue: 'Nº 33', description: 'Todo lo que necesitas para conquistar el volcán icono.', publishedAt: 'Enero 2026' },
	{ id: 'ml7', title: 'Picanterías de Leyenda', cover: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=560&fit=crop', issue: 'Nº 30', description: 'Las cocinas tradicionales que definen el sabor local.', publishedAt: 'Diciembre 2025' },
	{ id: 'ml8', title: 'Arequipa en 48 Horas', cover: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400&h=560&fit=crop', issue: 'Nº 28', description: 'Itinerario express para descubrir lo esencial de la ciudad.', publishedAt: 'Noviembre 2025' },
];

export const recomendadasMagazines = [
	{ id: 'rec1', title: 'Arequipa Guía 2026', cover: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=400&h=560&fit=crop', issue: 'Nº 48', description: 'La edición definitiva para explorar la Ciudad Blanca.', publishedAt: 'Marzo 2026' },
	{ id: 'rec2', title: 'Sabores del Altiplano', cover: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=400&h=560&fit=crop', issue: 'Nº 12', description: 'De la picantería tradicional a la alta cocina de autor.', publishedAt: 'Febrero 2026' },
	{ id: 'rec3', title: 'Colca Expedición', cover: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=400&h=560&fit=crop', issue: 'Nº 31', description: 'Cóndores, trekking y experiencias en el valle profundo.', publishedAt: 'Enero 2026' },
	{ id: 'rec4', title: 'Emprendedores AQP', cover: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=400&h=560&fit=crop', issue: 'Nº 07', description: 'Innovación y negocios que transforman la región.', publishedAt: 'Diciembre 2025' },
	{ id: 'rec5', title: 'Lujo & Hospedaje', cover: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=560&fit=crop', issue: 'Nº 15', description: 'Los mejores hoteles boutique y experiencias premium.', publishedAt: 'Noviembre 2025' },
	{ id: 'rec6', title: 'Artesanía Viva', cover: 'https://images.unsplash.com/photo-1558171813-1c088753a386?w=400&h=560&fit=crop', issue: 'Nº 21', description: 'Textiles, cerámica y oficios que mantienen viva la tradición.', publishedAt: 'Octubre 2025' },
	{ id: 'rec7', title: 'Aventura Extrema', cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=560&fit=crop', issue: 'Nº 26', description: 'Rafting, escalada y deportes de altura en el sur peruano.', publishedAt: 'Septiembre 2025' },
	{ id: 'rec8', title: 'Fotografía de Paisaje', cover: 'https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=400&h=560&fit=crop', issue: 'Nº 17', description: 'Los spots perfectos para capturar la belleza arequipeña.', publishedAt: 'Agosto 2025' },
];

export const popularArticles = [
	{
		id: 'a1',
		title: 'Los 10 miradores que debes visitar antes de irte de Arequipa',
		excerpt: 'Desde Yanahuara hasta los volcanes: una guía visual con las mejores vistas de la ciudad.',
		category: 'Turismo',
		readTime: '8 min',
		image: 'https://images.unsplash.com/photo-1526779251927-903a83d489b8?w=800&h=500&fit=crop',
		author: 'María Fernández',
	},
	{
		id: 'a2',
		title: 'La nueva ola gastronómica que redefine la cocina arequipeña',
		excerpt: 'Chefs locales fusionan tradición y técnicas modernas en platos que sorprenden al mundo.',
		category: 'Gastronomía',
		readTime: '12 min',
		image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=500&fit=crop',
		author: 'Carlos Mendoza',
	},
	{
		id: 'a3',
		title: 'Colca: más allá del cóndor — experiencias que pocos conocen',
		excerpt: 'Aguas termales, pueblos coloniales y rutas de trekking fuera del circuito turístico.',
		category: 'Turismo',
		readTime: '10 min',
		image: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=800&h=500&fit=crop',
		author: 'Lucía Vargas',
	},
];

export const recommendedPlaces = {
	restaurants: [
		{ id: 'p1', name: 'Zig Zag Restaurant', type: 'Alta cocina · Alpaca', rating: 4.9, image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop', location: 'Calle Zela 210' },
		{ id: 'p2', name: 'La Nueva Palomino', type: 'Picantería tradicional', rating: 4.8, image: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop', location: 'Yanahuara' },
		{ id: 'p3', name: 'Chicha por Gastón Acurio', type: 'Cocina de autor', rating: 4.7, image: 'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop', location: 'San Lázaro' },
	],
	hotels: [
		{ id: 'h1', name: 'Cirqa Relais & Châteaux', type: 'Boutique · 5 estrellas', rating: 4.9, image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=400&h=300&fit=crop', location: 'Centro Histórico' },
		{ id: 'h2', name: 'Hotel Libertador', type: 'Colonial · Lujo', rating: 4.8, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=400&h=300&fit=crop', location: 'Plaza de Armas' },
		{ id: 'h3', name: 'Casa Andina Premium', type: 'Confort · Vista volcanes', rating: 4.6, image: 'https://images.unsplash.com/photo-1618773928123-c223b93f766b?w=400&h=300&fit=crop', location: 'Selva Alegre' },
	],
	attractions: [
		{ id: 't1', name: 'Monasterio de Santa Catalina', type: 'Patrimonio UNESCO', rating: 4.9, image: 'https://images.unsplash.com/photo-1558642452-9d2a7deb7f62?w=400&h=300&fit=crop', location: 'Centro Histórico' },
		{ id: 't2', name: 'Cañón del Colca', type: 'Naturaleza · Aventura', rating: 4.9, image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&h=300&fit=crop', location: 'Chivay' },
		{ id: 't3', name: 'Museo Santuarios Andinos', type: 'Cultura · Historia', rating: 4.7, image: 'https://images.unsplash.com/photo-1569163139394-de446e577f29?w=400&h=300&fit=crop', location: 'La Merced' },
	],
};

export const advertisers = [
	{
		id: 'exp1',
		name: 'Zig Zag Restaurant',
		tagline: 'Alta cocina arequipeña con alma de montaña',
		category: 'Restaurante',
		logo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&h=200&fit=crop',
		cover: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=800&h=600&fit=crop',
		location: 'Calle Zela 210, Centro',
		rating: 4.9,
		quickInfo: 'Alpaca · Rocoto · Quinua',
		highlight: 'Lun–Sáb 12:00–23:00',
	},
	{
		id: 'exp2',
		name: 'Cirqa Relais & Châteaux',
		tagline: 'Boutique hotel con vistas a los volcanes',
		category: 'Hotel',
		logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=200&fit=crop',
		cover: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop',
		location: 'Centro Histórico, Arequipa',
		rating: 4.9,
		quickInfo: '5 estrellas · Spa · Rooftop',
		highlight: 'Desde S/ 890 / noche',
	},
	{
		id: 'exp3',
		name: 'Clínica Arequipa Medical',
		tagline: 'Atención médica integral con estándares internacionales',
		category: 'Clínica',
		logo: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=200&h=200&fit=crop',
		cover: 'https://images.unsplash.com/photo-1516549656339-1a3924bec289?w=800&h=600&fit=crop',
		location: 'Av. Ejército 520, Cayma',
		rating: 4.8,
		quickInfo: '24/7 · Laboratorio · Imagenología',
		highlight: 'Citas en línea disponibles',
	},
	{
		id: 'exp4',
		name: 'Volcano Adventures',
		tagline: 'Expediciones guiadas al Misti, Chachani y Colca',
		category: 'Operador Turístico',
		logo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
		cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&h=600&fit=crop',
		location: 'Arequipa & Cordillera',
		rating: 4.9,
		quickInfo: 'Trekking · Montañismo · Colca',
		highlight: 'Salidas diarias',
	},
	{
		id: 'exp5',
		name: 'La Nueva Palomino',
		tagline: 'La picantería más emblemática de Yanahuara',
		category: 'Restaurante',
		logo: 'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=200&h=200&fit=crop',
		cover: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=800&h=600&fit=crop',
		location: 'Yanahuara, Arequipa',
		rating: 4.8,
		quickInfo: 'Chupe · Rocoto · Chicha',
		highlight: 'Desde 1958',
	},
	{
		id: 'exp6',
		name: 'Colca Trek Expeditions',
		tagline: 'Tours al Cañón del Colca con guías certificados',
		category: 'Operador Turístico',
		logo: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=200&h=200&fit=crop',
		cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop',
		location: 'Chivay & Valle del Colca',
		rating: 4.8,
		quickInfo: 'Cóndores · Termales · Trekking',
		highlight: 'Tour 2 días / 1 noche',
	},
];

export const businessProfile = {
	name: 'Zig Zag Restaurant',
	logo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=120&h=120&fit=crop',
	tagline: 'Alta cocina arequipeña con alma de montaña',
	description:
		'Desde 2002, Zig Zag ha sido referente gastronómico de Arequipa. Su propuesta fusiona ingredientes locales — alpaca, quinua, rocoto — con técnicas internacionales, en un ambiente que celebra la arquitectura volcánica de la región.',
	gallery: [
		'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&h=300&fit=crop',
		'https://images.unsplash.com/photo-1559339352-11d035aa65de?w=400&h=300&fit=crop',
		'https://images.unsplash.com/photo-1552566626-52f8b828add9?w=400&h=300&fit=crop',
		'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=400&h=300&fit=crop',
	],
	contact: {
		address: 'Calle Zela 210, Cercado, Arequipa',
		phone: '+51 54 206020',
		email: 'reservas@zigzag.pe',
		web: 'www.zigzag.pe',
		hours: 'Lun–Sáb 12:00–23:00',
	},
	editions: [
		{ title: 'Sabores del Altiplano', issue: 'Nº 12', year: '2026' },
		{ title: 'Arequipa Guía', issue: 'Nº 48', year: '2026' },
		{ title: 'Emprendedores AQP', issue: 'Nº 07', year: '2025' },
	],
};

export const features = [
	{ title: 'Lectura digital', description: 'Experiencia inmersiva tipo revista con zoom, páginas y modo nocturno.' },
	{ title: 'Búsqueda inteligente', description: 'Encuentra ediciones, artículos y lugares en segundos.' },
	{ title: 'Filtros por categoría', description: 'Turismo, gastronomía, empresas y más — a tu medida.' },
	{ title: 'Guardar favoritos', description: 'Crea tu biblioteca personal de revistas y artículos.' },
];
