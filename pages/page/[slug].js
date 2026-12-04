import config from "@config/config.json";
import Base from "@layouts/Baseof";
import Pagination from "@layouts/components/Pagination";
import { getListPage, getSinglePage } from "@lib/contentParser";
import { toPostCardDataList } from "@lib/utils/postPayload";
import { markdownify } from "@lib/utils/textConverter";
import Post from "@partials/Post";
const { blog_folder, summary_length } = config.settings;
const { base_url } = config.site;
// blog pagination
const BlogPagination = ({ postIndex, posts, currentPage, pagination }) => {
  const indexOfLastPost = currentPage * pagination;
  const indexOfFirstPost = indexOfLastPost - pagination;
  const currentPosts = posts.slice(indexOfFirstPost, indexOfLastPost);
  const { frontmatter } = postIndex;
  const heading = frontmatter.title || "All articles";
  const pageTitle =
    currentPage > 1 ? `${heading} - page ${currentPage}` : heading;
  const totalPages = Math.ceil(posts.length / pagination);
  const description =
    currentPage > 1
      ? `Page ${currentPage} of ${totalPages}. Browse Ready for Quantum articles on network monitoring, cybersecurity, AI and quantum readiness.`
      : "Browse every Ready for Quantum article on network monitoring, cybersecurity, AI and quantum readiness.";
  const canonical =
    currentPage > 1
      ? `${base_url}/page/${currentPage}/`
      : `${base_url}/posts/`;

  return (
    <Base
      title={`${pageTitle} | ${config.site.title}`}
      description={description}
      canonical={canonical}
    >
      <section className="section">
        <div className="container">
          {markdownify(heading, "h1", "h2 mb-8 text-center")}
          <div className="row mb-16">
            {currentPosts.map((post, i) => (
              <div className="mt-16 lg:col-6" key={post.slug}>
                <Post post={post} />
              </div>
            ))}
          </div>
          <Pagination totalPages={totalPages} currentPage={currentPage} />
        </div>
      </section>
    </Base>
  );
};

export default BlogPagination;

// get blog pagination slug
export const getStaticPaths = () => {
  const getAllSlug = getSinglePage(`content/${blog_folder}`);
  const allSlug = getAllSlug.map((item) => item.slug);
  const { pagination } = config.settings;
  const totalPages = Math.ceil(allSlug.length / pagination);
  let paths = [];

  for (let i = 1; i < totalPages; i++) {
    paths.push({
      params: {
        slug: (i + 1).toString(),
      },
    });
  }

  return {
    paths,
    fallback: false,
  };
};

// get blog pagination content
export const getStaticProps = async ({ params }) => {
  const currentPage = parseInt((params && params.slug) || 1);
  const { pagination } = config.settings;
  const allPosts = getSinglePage(`content/${blog_folder}`);
  const posts = toPostCardDataList(allPosts);
  const postIndex = await getListPage(`content/${blog_folder}/_index.md`);

  return {
    props: {
      pagination: pagination,
      posts: posts,
      currentPage: currentPage,
      postIndex: {
        frontmatter: postIndex.frontmatter,
      },
    },
  };
};
