/**
 * Enlaces internos entre artículos y proyectos. Fuente única de la relación:
 * cada tema del blog apunta a los casos que lo muestran en la práctica, y cada
 * caso muestra los artículos propios de los temas donde aparece.
 */
import { getCollection } from 'astro:content';
import { getArticles } from './articles';
import type { articleTopics } from './taxonomy';

type Topic = keyof typeof articleTopics;

const projectsByTopic: Record<Topic, string[]> = {
  agentes: ['seo-programatico'],
  'ai-engineering': ['seo-programatico', 'd2b-dataframework'],
  aeo: ['seo-programatico', 'd2b-dataframework'],
  'google-cloud': ['d2b-dataframework', 'seo-programatico'],
  backend: ['ashtanga-yoga-costa', 'd2b-dataframework'],
};

export async function projectsForTopic(topic: Topic) {
  const projects = await getCollection('projects');
  return projectsByTopic[topic].flatMap((id) => projects.find((p) => p.id === id) ?? []);
}

/** Solo artículos con página propia: los externos no suman enlaces internos. */
export async function articlesForProject(projectId: string, limit = 3) {
  const own = (await getArticles()).filter((a) => !a.external);
  return own.filter((a) => projectsByTopic[a.topic].includes(projectId)).slice(0, limit);
}
