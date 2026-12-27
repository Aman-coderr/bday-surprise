import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { chapters } from '../../gifts';
import { chapterContent } from './chapter-content';
import { ChapterScene } from './chapter-scene';

type ChapterPageProps = { params: Promise<{ chapter: string }> };

export function generateStaticParams() {
  return chapters.map(chapter => ({ chapter }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: ChapterPageProps): Promise<Metadata> {
  const { chapter } = await params;
  const id = chapters.find(id => id === chapter);
  if (!id) notFound();
  return { title: chapterContent[id].name };
}

export default async function ChapterPage({ params }: ChapterPageProps) {
  const { chapter } = await params;
  const id = chapters.find(id => id === chapter);
  if (!id) notFound();
  return <ChapterScene chapter={id} />;
}
