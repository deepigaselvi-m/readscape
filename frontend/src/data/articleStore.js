import sampleArticles from './articles';

export function getAllArticles() {
  const savedArticles = JSON.parse(
    localStorage.getItem('adminArticles') || '[]'
  );

  const publishedArticles = savedArticles.filter(
    (article) => article.status === 'published'
  );

  return [...publishedArticles, ...sampleArticles];
}