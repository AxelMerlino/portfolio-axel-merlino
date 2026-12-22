import type { Course, EducationItem, Job, NavItem, Project, StackLayer } from '../types'

const githubUser = 'AxelMerlino'

export const site = {
  url: 'https://portfolio-axel-merlino.vercel.app',
  title: 'Axel Merlino | Software Developer .NET & Backend',
  description:
    'Portfolio de Axel Maximiliano Merlino, desarrollador de software en América Virtual. Backend con C# y .NET, APIs REST, integraciones y bases de datos.',
  repoUrl: `https://github.com/${githubUser}/portfolio-axel-merlino`,
}

export const cv = {
  path: '/cv/Axel-Maximiliano-Merlino-CV.pdf',
  fileName: 'Axel-Maximiliano-Merlino-CV.pdf',
}

export const profile = {
  firstNames: ['Axel', 'Maximiliano'],
  lastName: 'Merlino',
  fullName: 'Axel Maximiliano Merlino',
  shortName: 'Axel Merlino',
  title: 'Software Developer | .NET & Backend',
  location: 'Buenos Aires, Argentina',
  email: 'AxelMerlino@gmail.com',
  /** Avatar público de GitHub: si cambia la foto allá, cambia también acá. */
  photo: 'https://avatars.githubusercontent.com/u/124316222?v=4',
  summary:
    'Desarrollo y mantengo aplicaciones, APIs REST e integraciones con C# y .NET. Trabajo en América Virtual y curso 5.º año de Ingeniería en Sistemas Informáticos en la UAI.',
  statement:
    'Trabajo en la parte del software que casi no se ve: APIs, integraciones, autenticación y datos.',
  about: [
    'Soy desarrollador de software en América Virtual desde junio de 2025. Mi foco es el backend con C# y .NET, y también desarrollo aplicaciones móviles con React Native.',
    'Mientras trabajo, curso 5.º año de Ingeniería en Sistemas Informáticos en la UAI. Antes hice la secundaria técnica en Diseño y Producción Gráfica, así que llegué al backend después de pasar por el diseño.',
    'Quiero seguir creciendo como desarrollador. Por eso sumé cursos de Red Hat sobre Linux y OpenShift, para conocer también la plataforma donde corren las aplicaciones.',
  ],
  availability: 'Estoy abierto a oportunidades como desarrollador .NET, backend o full stack.',
}

export const links = {
  github: `https://github.com/${githubUser}`,
  linkedin: 'https://www.linkedin.com/in/axeel/',
  email: `mailto:${profile.email}?subject=${encodeURIComponent('Consulta profesional')}`,
}

export const navigation: NavItem[] = [
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'stack', label: 'Stack' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'formacion', label: 'Formación' },
  { id: 'contacto', label: 'Contacto' },
]

export const jobs: Job[] = [
  {
    id: 'america-virtual',
    company: 'América Virtual',
    role: 'Desarrollador de software',
    period: 'Junio de 2025 – hoy',
    summary:
      'Desarrollo y mantenimiento de aplicaciones empresariales: el backend, las APIs que las conectan y los datos que usan.',
    responsibilities: [
      {
        id: 'backend',
        title: 'Backend y APIs',
        description:
          'Desarrollo y mantengo servicios y APIs REST, con correcciones e integraciones entre componentes.',
        technologies: ['C#', '.NET', 'ASP.NET Core', 'PostgreSQL'],
      },
      {
        id: 'integraciones',
        title: 'Integraciones',
        description: 'Conecto sistemas del rubro seguros a través de APIs, para vincular sus usuarios y contratos.',
        technologies: ['NestJS', 'Prisma'],
      },
      {
        id: 'autenticacion',
        title: 'Autenticación',
        description: 'Trabajo en el acceso a esos servicios y en el manejo de tokens entre sistemas.',
        technologies: ['OAuth 2.0', 'JWT', 'SSO'],
      },
      {
        id: 'datos',
        title: 'Bases de datos',
        description: 'Consultas, persistencia y acceso a datos desde la aplicación.',
        technologies: ['Entity Framework', 'Dapper'],
      },
      {
        id: 'mobile',
        title: 'Mobile',
        description: 'Desarrollo aplicaciones para iOS y Android.',
        technologies: ['React Native', 'Expo'],
      },
      {
        id: 'pruebas',
        title: 'Pruebas',
        description: 'Hago pruebas funcionales y las automatizo.',
        technologies: ['Playwright', '.NET'],
      },
    ],
  },
  {
    id: 'giver-solutions',
    company: 'Giver Solutions',
    role: 'Outbound Specialist',
    period: 'Julio – diciembre de 2023',
    summary:
      'Trabajé en el área comercial: depuré bases de prospectos, califiqué contactos y lancé campañas de email.',
  },
]

/** De arriba hacia abajo, en el orden en que un request atraviesa el sistema. */
export const stackLayers: StackLayer[] = [
  {
    id: 'frontend',
    title: 'Frontend y mobile',
    description: 'La interfaz arma el pedido.',
    items: ['React', 'React Native', 'Expo', 'TypeScript', 'JavaScript'],
  },
  {
    id: 'seguridad',
    title: 'Seguridad',
    description: 'Se valida quién pide y a qué accede.',
    items: ['OAuth 2.0', 'JWT', 'SSO'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'La API aplica las reglas del negocio. Es mi especialización.',
    lead: 'C# y .NET',
    items: ['ASP.NET Core', 'ASP.NET MVC', 'ASP.NET Web API', '.NET Framework', 'APIs REST', 'NestJS'],
  },
  {
    id: 'datos',
    title: 'Bases de datos',
    description: 'Se lee o se guarda la información.',
    items: ['SQL Server', 'PostgreSQL', 'Entity Framework', 'Dapper', 'Prisma'],
  },
]

export const platformLayer: StackLayer = {
  id: 'herramientas',
  title: 'Herramientas y plataforma',
  description: 'Lo que sostiene todo lo anterior.',
  items: ['Docker', 'Linux', 'OpenShift', 'Git', 'Playwright'],
}

export const featuredProjects: Project[] = [
  {
    id: 'calculadora-mercadolibre',
    title: 'Calculadora de precios para MercadoLibre',
    description: 'Dice a qué precio publicar para recibir el importe neto que buscás.',
    problem:
      'Comisión, impuestos, cuotas y envío se descuentan del precio de venta. Sumarlos sobre el costo da un número equivocado.',
    solution:
      'Despeja el precio desde el neto deseado y muestra el desglose completo, con y sin cuotas. Para recibir $12.000 con $2.000 de envío y 27 % de cargos, sugiere publicar a $19.999. El cálculo tiene sus propias pruebas.',
    technologies: ['JavaScript', 'HTML', 'CSS'],
    image: {
      src: '/projects/calculadora-mercadolibre',
      alt: 'Calculadora con un importe neto de $12.000 cargado y los precios sugeridos: $19.999 sin cuotas y $21.999 con cuotas',
      widths: [720, 1440],
      height: 1056,
    },
    repoUrl: `https://github.com/${githubUser}/calculadora-mercadolibre`,
    demoUrl: 'https://calculadora-mercadolibre-virid.vercel.app/',
  },
  {
    id: 'creador-de-cv',
    title: 'Creador de CV',
    description: 'Genera un currículum en DOCX y PDF a partir de un archivo JSON.',
    problem: 'Cada cambio en un CV obliga a volver a acomodar fechas, márgenes y enlaces a mano.',
    solution:
      'Los datos viven en un JSON y el script arma siempre el mismo diseño, con texto seleccionable. Corre en la computadora, sin enviar datos personales a ningún servicio.',
    technologies: ['Python', 'python-docx'],
    image: {
      src: '/projects/creador-de-cv',
      alt: 'Currículum de ejemplo generado por el script, con datos ficticios',
      widths: [540, 1075],
      height: 1130,
    },
    repoUrl: `https://github.com/${githubUser}/creador-de-cv`,
  },
]

export const practiceProjects: Project[] = [
  {
    id: 'la-aceituna-negra',
    title: 'La Aceituna Negra',
    description: 'Sitio para una pizzería de Gerli, con la carta, el local y pedidos por WhatsApp.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/projects/la-aceituna-negra',
      alt: 'Portada del sitio de La Aceituna Negra, con una pizza de fondo',
      widths: [512, 1024],
      height: 516,
    },
    repoUrl: `https://github.com/${githubUser}/La-Aceituna-Negra`,
    demoUrl: 'https://la-aceituna-negra.vercel.app/',
  },
  {
    id: 'click-and-go',
    title: 'Click & Go',
    description: 'Sitio para un local de mochilas y carteras de Temperley, con venta minorista y mayorista.',
    technologies: ['React', 'TypeScript', 'Tailwind CSS'],
    image: {
      src: '/projects/click-and-go',
      alt: 'Portada del sitio de Click & Go, con una mujer que lleva una mochila',
      widths: [512, 1024],
      height: 515,
    },
    repoUrl: `https://github.com/${githubUser}/click-go-web-launch`,
    demoUrl: 'https://click-go-web-launch.vercel.app/',
  },
]

export const degree = {
  title: 'Ingeniería en Sistemas Informáticos',
  institution: 'Universidad Abierta Interamericana (UAI)',
  period: '2021 – hoy',
  status: 'Cursando 5.º año',
}

export const otherEducation: EducationItem[] = [
  {
    title: 'Técnico en Diseño y Producción Gráfica',
    institution: 'Escuela Técnica N.º 15 “Maipú”',
    period: '2015 – 2020',
  },
  { title: 'Inglés intermedio', institution: 'Nivel 02, Centro Universitario de Idiomas' },
]

/** Cursos completados. No son certificaciones de examen. */
export const redHatCourses: Course[] = [
  {
    code: 'RH104',
    name: 'Getting Started with Linux Fundamentals',
    date: 'Septiembre de 2026',
    credentialUrl: 'https://www.credly.com/badges/afe080de-aaa9-425c-9388-5c0d040f9e5d/public_url',
  },
  {
    code: 'RH124',
    name: 'Red Hat System Administration I',
    date: 'Septiembre de 2026',
    credentialUrl: 'https://www.credly.com/badges/0368355d-286c-484c-ae19-981f0cb0705b/public_url',
  },
  {
    code: 'DO180',
    name: 'Red Hat OpenShift Administration I',
    date: 'Septiembre de 2026',
    credentialUrl: 'https://www.credly.com/badges/b112a745-e58e-498e-90da-faa3a4023cc0/public_url',
  },
  // Para enlazar la credencial de DO280, agregá `credentialUrl` y `date`.
  { code: 'DO280', name: 'Red Hat OpenShift Administration II' },
]
