/**
 * Lo que Nacho publica en Instagram, por tema. Alimenta «Lo que comparto».
 * Al publicar un reel que valga la pena destacar, reemplaza el del mismo tema.
 * `resource`: repo o guía que acompaña al reel, si existe.
 */
import type { IconName } from '@/components/ui/Icon.astro';

export type Reel = {
  title: string;
  text: string;
  code: string;
  resource?: { label: string; href: string };
};

export type ContentTopic = { icon: IconName; title: string; reels: Reel[] };

export const reelUrl = (code: string) => `https://www.instagram.com/reel/${code}/`;

export const contentTopics: ContentTopic[] = [
  {
    icon: 'bot',
    title: 'Agentes de IA, paso a paso',
    reels: [
      {
        title: 'Qué son las skills y cómo crear la tuya',
        text: 'Un archivo de texto con las instrucciones de una tarea, para que tu IA la haga como tú quieres.',
        code: 'DghkFl7xky4',
      },
      {
        title: '4 skills para controlar a tu agente',
        text: 'Para que te diga qué entendió antes de tocar tu código.',
        code: 'DgXTCzjxZYg',
      },
    ],
  },
  {
    icon: 'shield-check',
    title: 'Seguridad al programar con IA',
    reels: [
      {
        title: 'Lo que tu IA se salta cuando te arma un login',
        text: '5 buenas prácticas y una skill gratis que las revisa por ti.',
        code: 'DhDJoCoxwJ0',
        resource: { label: 'Repo no-vibe-auth', href: 'https://github.com/NachoRob/no-vibe-auth' },
      },
      {
        title: 'El archivo que le da órdenes a tu agente',
        text: 'Qué es el prompt injection y 4 prácticas para cuidarte.',
        code: 'DhFzxeyRAKG',
      },
    ],
  },
  {
    icon: 'graduation-cap',
    title: 'Herramientas nuevas y cursos gratis',
    reels: [
      {
        title: 'Probé Gemini Helium en Google Antigravity',
        text: 'La misma app 3D, de 35 a 21,3 minutos y con cerca de 80 % menos cuota.',
        code: 'DhJY6bVxQHz',
      },
      {
        title: '5 certificaciones de IA con ruta gratis',
        text: 'Cuáles dan diploma sin pagar y cuáles solo el curso.',
        code: 'Dg0jpBjRC9f',
      },
    ],
  },
];
