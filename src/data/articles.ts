export interface ArticleBusiness {
	id: string;
	name: string;
	category: string;
	tagline: string;
	logo: string;
	cover: string;
	location: string;
	rating: number;
}

export interface ArticleMagazine {
	title: string;
	issue: string;
	cover: string;
	publishedAt: string;
	page: string;
}

export interface ArticleBlock {
	type: 'paragraph' | 'heading' | 'quote' | 'image' | 'business';
	text?: string;
	attribution?: string;
	src?: string;
	caption?: string;
	business?: ArticleBusiness;
}

export interface Article {
	slug: string;
	title: string;
	subtitle: string;
	category: string;
	author: string;
	authorRole: string;
	authorAvatar: string;
	publishedAt: string;
	readTime: string;
	heroImage: string;
	heroCaption: string;
	magazine: ArticleMagazine;
	body: ArticleBlock[];
	relatedSlugs: string[];
}

export const articles: Article[] = [
	{
		slug: 'miradores-arequipa',
		title: 'Los 10 miradores que debes visitar antes de irte de Arequipa',
		subtitle: 'Desde Yanahuara hasta los volcanes: una guía visual con las mejores vistas de la Ciudad Blanca y su entorno.',
		category: 'Turismo',
		author: 'María Fernández',
		authorRole: 'Editora de viajes · Kamil',
		authorAvatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop',
		publishedAt: '12 de marzo, 2026',
		readTime: '8 min',
		heroImage: 'https://images.unsplash.com/photo-1526779251927-903a83d489b8?w=1600&h=900&fit=crop',
		heroCaption: 'Vista desde el Mirador de Yanahuara al atardecer. Foto: Kamil Media',
		magazine: {
			title: 'Arequipa Guía',
			issue: 'Nº 48',
			cover: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=200&h=280&fit=crop',
			publishedAt: 'Marzo 2026',
			page: 'Págs. 24–31',
		},
		body: [
			{
				type: 'paragraph',
				text: 'Arequipa no se contempla desde un solo ángulo. La Ciudad Blanca se revela en capas: los arcos de sillar de Yanahuara, el humo tenue de los volcanes al amanecer, los techos coloniales desde las terrazas del centro histórico. Esta guía reúne los diez miradores que todo visitante —y todo arequipeño— debería conocer antes de irse.',
			},
			{
				type: 'heading',
				text: '1. Mirador de Yanahuara',
			},
			{
				type: 'paragraph',
				text: 'El clásico por excelencia. Sus arcos de sillar enmarcan el Misti como si fuera una postal viviente. Llega antes de las 7 a.m. para evitar multitudes y capturar la luz dorada sobre los tres volcanes. Los locales vienen a leer el periódico aquí; tú deberías venir a entender por qué Arequipa se llama la Ciudad Blanca.',
			},
			{
				type: 'image',
				src: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?w=900&h=600&fit=crop',
				caption: 'Los arcos de Yanahuara con el Misti al fondo, el encuadre más icónico de la ciudad.',
			},
			{
				type: 'heading',
				text: '2. Mirador Carmen Alto',
			},
			{
				type: 'paragraph',
				text: 'A pocos minutos de Yanahuara, Carmen Alto ofrece una perspectiva más amplia del valle del Chili. Aquí el paisaje cambia: campos de cultivo, el río serpenteando y el perfil completo del Chachani. Es el lugar perfecto para un picnic matutino con vista.',
			},
			{
				type: 'business',
				business: {
					id: 'exp4',
					name: 'Volcano Adventures',
					category: 'Operador Turístico',
					tagline: 'Tours guiados a miradores y volcanes con guías certificados',
					logo: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=200&h=200&fit=crop',
					cover: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&h=400&fit=crop',
					location: 'Arequipa & Cordillera',
					rating: 4.9,
				},
			},
			{
				type: 'heading',
				text: '3. Terraza de la Catedral',
			},
			{
				type: 'paragraph',
				text: 'Pocas ciudades en América Latina tienen una plaza de armas tan perfectamente conservada. Subir a las terrazas accesibles del perímetro de la catedral —o a los balcones de los portales— ofrece una vista cenital de la Plaza de Armas que parece detenida en el siglo XVII.',
			},
			{
				type: 'quote',
				text: 'Arequipa se entiende desde arriba: cada mirador es un capítulo distinto de la misma historia volcánica.',
				attribution: 'María Fernández',
			},
			{
				type: 'heading',
				text: '4. Mirador de Sachaca',
			},
			{
				type: 'paragraph',
				text: 'En el distrito de Sachaca, este mirador menos conocido regala atardeceres espectaculares. La altitud moderada permite ver la ciudad iluminarse mientras los volcanes se tiñen de naranja. Lleva abrigo: el viento puede ser fresco incluso en verano.',
			},
			{
				type: 'heading',
				text: '5. Selva Alegre',
			},
			{
				type: 'paragraph',
				text: 'El parque Selva Alegre combina naturaleza urbana con vistas parciales de los volcanes entre los eucaliptos. Ideal para familias y para quienes buscan un mirador sin salir del perímetro urbano. Los fines de semana hay vendedores de queso helado artesanal.',
			},
			{
				type: 'business',
				business: {
					id: 'exp2',
					name: 'Cirqa Relais & Châteaux',
					category: 'Hotel',
					tagline: 'Rooftop con vista panorámica a los volcanes',
					logo: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=200&h=200&fit=crop',
					cover: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=600&h=400&fit=crop',
					location: 'Centro Histórico',
					rating: 4.9,
				},
			},
			{
				type: 'heading',
				text: 'Del sexto al décimo: rutas de altura',
			},
			{
				type: 'paragraph',
				text: 'Los miradores restantes —Socabaya, Tiabaya, Paucarpata, el mirador del Misti base camp y el Cañón del Colca— requieren más tiempo pero ofrecen recompensas incomparables. El Colca, a cuatro horas de la ciudad, es técnicamente fuera de Arequipa metropolitana, pero ninguna lista de miradores del sur peruano estaría completa sin él.',
			},
			{
				type: 'image',
				src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=600&fit=crop',
				caption: 'El Cañón del Colca al amanecer: el mirador natural más impresionante de la región.',
			},
			{
				type: 'paragraph',
				text: 'Planifica al menos tres días si quieres cubrir todos los miradores urbanos, y una excursión adicional para el Colca. La Ciudad Blanca guarda sus mejores vistas para quienes saben dónde mirar.',
			},
		],
		relatedSlugs: ['nueva-ola-gastronomica', 'colca-experiencias'],
	},
	{
		slug: 'nueva-ola-gastronomica',
		title: 'La nueva ola gastronómica que redefine la cocina arequipeña',
		subtitle: 'Chefs locales fusionan tradición y técnicas modernas en platos que sorprenden al mundo.',
		category: 'Gastronomía',
		author: 'Carlos Mendoza',
		authorRole: 'Crítico gastronómico · Kamil',
		authorAvatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=80&h=80&fit=crop',
		publishedAt: '8 de marzo, 2026',
		readTime: '12 min',
		heroImage: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&h=900&fit=crop',
		heroCaption: 'Alta cocina con ingredientes del altiplano. Foto: Kamil Media',
		magazine: {
			title: 'Sabores del Altiplano',
			issue: 'Nº 12',
			cover: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?w=200&h=280&fit=crop',
			publishedAt: 'Febrero 2026',
			page: 'Págs. 8–19',
		},
		body: [
			{
				type: 'paragraph',
				text: 'La cocina arequipeña vive un momento de reinvención. Mientras las picanterías mantienen viva la tradición del rocoto y el chupe, una nueva generación de chefs está llevando la alpaca, la quinua y el maíz morado a escenarios internacionales.',
			},
			{
				type: 'heading',
				text: 'Tradición como punto de partida',
			},
			{
				type: 'paragraph',
				text: 'El error sería pensar que la nueva ola rechaza la cocina tradicional. Al contrario: la usa como vocabulario. El rocoto relleno se desconstruye, la alpaca se cocina a baja temperatura, y la chicha morada aparece en reducciones que acompañan postres de queso helado.',
			},
			{
				type: 'business',
				business: {
					id: 'exp1',
					name: 'Zig Zag Restaurant',
					category: 'Restaurante',
					tagline: 'Referente de la alta cocina arequipeña desde 2002',
					logo: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=200&h=200&fit=crop',
					cover: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=600&h=400&fit=crop',
					location: 'Calle Zela 210',
					rating: 4.9,
				},
			},
			{
				type: 'quote',
				text: 'No modernizamos la cocina arequipeña —la traducimos al presente.',
				attribution: 'Chef del Zig Zag',
			},
			{
				type: 'paragraph',
				text: 'Restaurantes como Zig Zag, Chicha y los nuevos bistrós de San Lázaro están posicionando a Arequipa como destino gastronómico en Sudamérica, al nivel de Lima pero con identidad propia.',
			},
		],
		relatedSlugs: ['miradores-arequipa', 'colca-experiencias'],
	},
	{
		slug: 'colca-experiencias',
		title: 'Colca: más allá del cóndor — experiencias que pocos conocen',
		subtitle: 'Aguas termales, pueblos coloniales y rutas de trekking fuera del circuito turístico.',
		category: 'Turismo',
		author: 'Lucía Vargas',
		authorRole: 'Periodista de aventura · Kamil',
		authorAvatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop',
		publishedAt: '1 de marzo, 2026',
		readTime: '10 min',
		heroImage: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1600&h=900&fit=crop',
		heroCaption: 'Valle del Colca al amanecer. Foto: Kamil Media',
		magazine: {
			title: 'Colca Expedición',
			issue: 'Nº 31',
			cover: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=200&h=280&fit=crop',
			publishedAt: 'Enero 2026',
			page: 'Págs. 12–22',
		},
		body: [
			{
				type: 'paragraph',
				text: 'La mayoría de visitantes llega al Colca, mira el cóndor y se va. Pero el valle más profundo del mundo guarda experiencias que requieren más tiempo y curiosidad: aguas termales de Chivay, el pueblo de Coporaque, rutas de trekking hacia el volcán Hualca Hualca.',
			},
			{
				type: 'heading',
				text: 'La Cruz del Cóndor no es el final',
			},
			{
				type: 'paragraph',
				text: 'Quédate al menos dos noches. La primera para aclimatarte en Chivay y probar el caldo de cordero en el mercado. La segunda para explorar los baños termales La Calera al amanecer, cuando el vapor se mezcla con la luz del sol.',
			},
			{
				type: 'business',
				business: {
					id: 'exp6',
					name: 'Colca Trek Expeditions',
					category: 'Operador Turístico',
					tagline: 'Tours al Colca con guías locales certificados',
					logo: 'https://images.unsplash.com/photo-1526392060635-9d6019884377?w=200&h=200&fit=crop',
					cover: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=400&fit=crop',
					location: 'Chivay & Valle del Colca',
					rating: 4.8,
				},
			},
			{
				type: 'image',
				src: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=900&h=600&fit=crop',
				caption: 'El cañón desde un sendero poco transitado cerca de Cabanaconde.',
			},
			{
				type: 'paragraph',
				text: 'El Colca no es una parada de un día. Es un territorio que se absorbe despacio, con respeto por la altura y los ritmos de sus comunidades.',
			},
		],
		relatedSlugs: ['miradores-arequipa', 'nueva-ola-gastronomica'],
	},
];

export function getArticleBySlug(slug: string): Article | undefined {
	return articles.find((a) => a.slug === slug);
}

export function getRelatedArticles(slugs: string[]): Article[] {
	return slugs.map((s) => getArticleBySlug(s)).filter((a): a is Article => !!a);
}
