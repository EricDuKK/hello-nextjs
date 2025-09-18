import Image from "next/image";
import BlogCard from "@/components/BlogCard";

export const metadata = {
  title: "Blog",
  description: "My blog posts",
};

type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  publishedAt: string;
};

async function getBlogPosts(): Promise<BlogPost[]> {
  // Server-side mock data fetching
  // In real-world, you might fetch from a database or external API
  return [
    {
      slug: "nextjs-getting-started",
      title: "Next.js 入门指南",
      excerpt:
        "了解如何使用 Next.js 构建现代化的 Web 应用程序，包括路由、数据获取和部署等核心概念。",
      publishedAt: "2024-01-20",
    },
    {
      slug: "react-best-practices",
      title: "React 最佳实践",
      excerpt:
        "探索 React 开发中的最佳实践，包括组件设计、状态管理和性能优化等关键主题。",
      publishedAt: "2024-01-15",
    },
  ];
}

export default async function Blog() {
  const posts = await getBlogPosts();
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-blue-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
      {/* Header Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-600/10 to-blue-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
          <div className="text-center">
            <div className="mb-8">
              <Image
                className="dark:invert mx-auto mb-8 drop-shadow-lg"
                src="/next.svg"
                alt="Next.js logo"
                width={200}
                height={42}
                priority
              />
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r from-purple-600 via-blue-600 to-purple-800 bg-clip-text text-transparent mb-6">
              📚 技术博客
            </h1>
            
            <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto leading-relaxed">
              分享前端开发的最新技术、最佳实践和深度思考
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-8 justify-center mb-12">
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 dark:text-purple-400">{posts.length}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">篇文章</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 dark:text-blue-400">2</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">个分类</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 dark:text-green-400">∞</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">持续更新</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Posts Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">最新文章</h2>
            <div className="w-20 h-1 bg-gradient-to-r from-purple-600 to-blue-600 mx-auto rounded-full"></div>
          </div>
          
          <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-2 max-w-6xl mx-auto">
            {posts.map((post, index) => (
              <div
                key={post.slug}
                className="group relative"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                <div className="absolute -inset-1 bg-gradient-to-r from-purple-600 to-blue-600 rounded-2xl blur opacity-25 group-hover:opacity-75 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative">
                  <BlogCard
                    href={`/blog/${post.slug}`}
                    title={post.title}
                    excerpt={post.excerpt}
                    publishedAt={post.publishedAt}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-16 bg-gradient-to-r from-purple-600/5 to-blue-600/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-white/70 dark:bg-gray-800/70 backdrop-blur-sm rounded-3xl p-12 border border-gray-200/50 dark:border-gray-700/50 shadow-xl">
            <div className="mb-6">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">持续更新中</h3>
              <p className="text-gray-600 dark:text-gray-400">
                更多精彩内容正在路上，敬请期待！关注我们的最新动态，获取第一手的技术资讯。
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <a
                href="/about"
                className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl hover:from-purple-700 hover:to-blue-700 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:scale-105"
              >
                <span>了解更多</span>
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
