function absoluteHttpUrl(value, base) {
  if (!value) return undefined;
  try {
    const url = new URL(value, base);
    return /^https?:$/.test(url.protocol) ? url.href : undefined;
  } catch { return undefined; }
}
function sourceDate(value) {
  if (!value || Number.isNaN(Date.parse(value))) return undefined;
  // Preserve the supplied timezone; do not invent one or a modification date.
  return value instanceof Date ? value.toISOString() : String(value);
}
function articleSchema({title, description, date, modified, image, canonical, author, siteName, baseUrl, sources}) {
  return {
    '@context': 'https://schema.org', '@type': 'BlogPosting',
    headline: title, description, url: canonical,
    mainEntityOfPage: {'@type': 'WebPage', '@id': canonical},
    ...(sourceDate(date) ? {datePublished: sourceDate(date)} : {}),
    ...(sourceDate(modified) ? {dateModified: sourceDate(modified)} : {}),
    ...(absoluteHttpUrl(image, baseUrl) ? {image: [absoluteHttpUrl(image, baseUrl)]} : {}),
    ...(author ? {author: {'@type': 'Person', name: author, url: `${baseUrl}/about/`}} : {}),
    publisher: {
      '@type': 'Organization',
      name: siteName,
      url: baseUrl,
      logo: {'@type': 'ImageObject', url: `${baseUrl}/images/logo.png`},
      sameAs: [
        'https://www.linkedin.com/company/readyforquantum',
        'https://github.com/Mungert69/FreeNetworkMonitor',
      ],
    },
    ...(Array.isArray(sources) && sources.length ? {citation: sources} : {}),
  };
}

function faqSchema({questions, answers}) {
  if (!Array.isArray(questions) || !Array.isArray(answers)) return undefined;
  if (questions.length === 0 || questions.length !== answers.length) return undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: questions.map((question, index) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: {'@type': 'Answer', text: answers[index]},
    })),
  };
}

const serializeJsonLd = data => JSON.stringify(data).replace(/</g, '\\u003c');
module.exports = {articleSchema, faqSchema, serializeJsonLd};
