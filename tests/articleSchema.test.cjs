const test=require('node:test');const assert=require('node:assert/strict');
const {articleSchema,faqSchema,serializeJsonLd}=require('../lib/utils/article-schema.cjs');
test('article metadata preserves source dates and canonical URL without inventing missing fields',()=>{
 const schema=articleSchema({title:'TLS guide',date:'2026-10-06T12:00:00+01:00',canonical:'https://example.com/posts/tls/',image:'/tls.png',author:'Mahadeva',siteName:'Blog',baseUrl:'https://example.com'});
 assert.equal(schema.datePublished,'2026-10-06T12:00:00+01:00');assert.equal(schema.dateModified,undefined);assert.deepEqual(schema.image,['https://example.com/tls.png']);assert.equal(schema.mainEntityOfPage['@id'],schema.url);
 const absent=articleSchema({title:'Guide',date:'invalid',image:'javascript:alert(1)',canonical:'https://example.com/posts/a/',baseUrl:'https://example.com'});assert.equal(absent.image,undefined);assert.equal(absent.datePublished,undefined);
});
test('JSON-LD safely escapes embedded script terminators',()=>{
 const payload={headline:'</script><script>alert(1)</script>'};const serialized=serializeJsonLd(payload);assert(!serialized.includes('<'));assert.deepEqual(JSON.parse(serialized),payload);
});

test('FAQ schema is emitted only when questions and answers match',()=>{
 const faq=faqSchema({questions:['Q1?'],answers:['A1.']});
 assert.equal(faq['@type'],'FAQPage');assert.equal(faq.mainEntity.length,1);assert.equal(faq.mainEntity[0].acceptedAnswer.text,'A1.');
 assert.equal(faqSchema({questions:['Q1?'],answers:[]}),undefined);
});
test('article schema includes dateModified and citations when supplied',()=>{
 const schema=articleSchema({title:'T',date:'2026-01-01',modified:'2026-02-01',canonical:'https://example.com/p/',baseUrl:'https://example.com',sources:['https://example.com/source']});
 assert.equal(schema.dateModified,'2026-02-01');assert.deepEqual(schema.citation,['https://example.com/source']);
});
