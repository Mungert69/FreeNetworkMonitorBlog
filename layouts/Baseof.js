import { serializeJsonLd } from "@lib/utils/article-schema.cjs";
import config from "@config/config.json";
import { plainify } from "@lib/utils/textConverter";
import Footer from "@partials/Footer";
import Header from "@partials/Header";
import Head from "next/head";
import { useRouter } from "next/router";

function normalizeCanonicalUrl(baseUrl, canonicalOrPath) {
  const root = String(baseUrl || "").replace(/\/+$/g, "");
  const raw = String(canonicalOrPath || "/").split("?")[0].split("#")[0];

  let full = raw;
  if (!/^https?:\/\//i.test(full)) {
    full = `${root}${full.startsWith("/") ? "" : "/"}${full}`;
  }

  try {
    const parsed = new URL(full);
    let pathname = parsed.pathname.replace(/\/{2,}/g, "/");
    if (!pathname) pathname = "/";
    if (pathname !== "/" && !pathname.endsWith("/")) {
      pathname = `${pathname}/`;
    }
    return `${parsed.origin}${pathname}`;
  } catch {
    return root || "/";
  }
}

const Base = ({
  title,
  meta_title,
  description,
  image,
  noindex,
  canonical,
  structuredData,
  extraStructuredData,
  children,
}) => {
  const { meta_image, meta_author, meta_description } = config.metadata;
  const { base_url } = config.site;
  const router = useRouter();
  const resolvedCanonical = normalizeCanonicalUrl(
    base_url,
    canonical || router.asPath,
  );

  return (
    <>
      <Head>
        {structuredData && <script key="structured-data" type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(structuredData) }} />}
        {Array.isArray(extraStructuredData) && extraStructuredData.filter(Boolean).map((data, index) => (
          <script
            key={`structured-data-extra-${index}`}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
          />
        ))}
        {/* title */}
        <title>
          {plainify(
            meta_title ? meta_title : title ? title : config.site.title
          )}
        </title>

        {/* canonical url */}
        <link
          rel="canonical"
          href={resolvedCanonical}
          itemProp="url"
        />

        {/* robots */}
        {noindex ? (
          <meta name="robots" content="noindex,nofollow" />
        ) : (
          <meta name="robots" content="index,follow,max-image-preview:large" />
        )}

        {/* meta-description */}
        <meta
          name="description"
          content={plainify(description ? description : meta_description)}
        />

        {/* author from config.json */}
        <meta name="author" content={meta_author} />

        {/* og-title */}
        <meta
          property="og:title"
          content={plainify(
            meta_title ? meta_title : title ? title : config.site.title
          )}
        />

        {/* og-description */}
        <meta
          property="og:description"
          content={plainify(description ? description : meta_description)}
        />
        <meta property="og:type" content={structuredData?.["@type"] === "BlogPosting" ? "article" : "website"} />
        <meta
          property="og:url"
          content={resolvedCanonical}
        />

        {/* twitter-title */}
        <meta
          name="twitter:title"
          content={plainify(
            meta_title ? meta_title : title ? title : config.site.title
          )}
        />

        {/* twitter-description */}
        <meta
          name="twitter:description"
          content={plainify(description ? description : meta_description)}
        />

        {/* og-image */}
        <meta
          property="og:image"
          content={`${base_url}${image ? image : meta_image}`}
        />

        {/* twitter-image */}
        <meta
          name="twitter:image"
          content={`${base_url}${image ? image : meta_image}`}
        />
        <meta name="twitter:card" content="summary_large_image" />
      </Head>
      <Header />
      {/* main site */}
      <main>{children}</main>
      <Footer />
    </>
  );
};

export default Base;
