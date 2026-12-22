/**
 * Preguntas frecuentes de la portada. El mismo texto alimenta la sección visible
 * y los datos estructurados (FAQPage): deben coincidir, así que se edita solo aquí.
 */
export type FaqItem = { question: string; answer: string };

export const faq: FaqItem[] = [
  {
    question: '¿Qué hace un Cloud & AI Engineer?',
    answer:
      'Construye sistemas que usan inteligencia artificial y los deja funcionando en la nube. En mi caso: agentes de IA que hacen tareas reales, y los servicios y datos en Google Cloud que necesitan para trabajar todos los días.',
  },
  {
    question: '¿Qué es un agente de IA y en qué se diferencia de un chat?',
    answer:
      'Un chat te responde. Un agente además hace cosas: consulta tus datos, usa herramientas, revisa su propio resultado y pide aprobación cuando corresponde. Por ejemplo, construí uno que investiga palabras clave, propone páginas y redacta el contenido, con una persona que aprueba el plan.',
  },
  {
    question: '¿Qué tipo de proyectos puedes hacer?',
    answer:
      'Agentes de IA conectados a las herramientas de un equipo, automatización de procesos y datos en Google Cloud, y aplicaciones o sitios web completos. En la sección de proyectos hay ejemplos de cada uno, con su arquitectura y sus decisiones.',
  },
  {
    question: '¿Trabajas con proyectos independientes?',
    answer:
      'Sí. Trabajo en D2B Inteligencia Digital y también reviso proyectos independientes, como la plataforma de reservas de Ashtanga Yoga Costa y el sitio de Colitas Social Club. Cuéntame qué necesitas y te digo si puedo ayudarte.',
  },
  {
    question: '¿Haces colaboraciones con marcas o charlas?',
    answer:
      'Sí, si el tema es IA, Google Cloud o herramientas para desarrolladores. En Instagram explico estos temas en español y con ejemplos prácticos. Escríbeme con la idea, el formato y la fecha.',
  },
  {
    question: '¿Dónde puedo aprender de lo que haces?',
    answer:
      'En Instagram, como @nachodev.tech, publico videos cortos sobre agentes de IA, seguridad y herramientas nuevas. En este sitio están los artículos más largos, y en GitHub, el código.',
  },
];
