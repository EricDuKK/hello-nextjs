import Image from "next/image";
import { notFound } from "next/navigation";

// Mock blog posts data
const blogPosts = {
  "nextjs-getting-started": {
    title: "Next.js 入门指南",
    content: `
      <h2>什么是 Next.js？</h2>
      <p>Next.js 是一个基于 React 的全栈框架，为生产环境而设计。它提供了许多开箱即用的功能，让你能够快速构建现代化的 Web 应用程序。</p>
      
      <h2>核心特性</h2>
      <ul>
        <li><strong>服务器端渲染 (SSR)</strong>：提升 SEO 和首屏加载速度</li>
        <li><strong>静态站点生成 (SSG)</strong>：构建时预渲染页面</li>
        <li><strong>API 路由</strong>：内置的 API 端点支持</li>
        <li><strong>自动代码分割</strong>：按需加载，优化性能</li>
      </ul>
      
      <h2>开始使用</h2>
      <p>要开始使用 Next.js，你可以使用 create-next-app 命令：</p>
      <pre><code>npx create-next-app@latest my-app</code></pre>
      
      <h2>文件系统路由</h2>
      <p>Next.js 使用基于文件系统的路由。在 <code>app</code> 目录中创建文件夹和文件，就会自动生成对应的路由。</p>
      
      <h2>数据获取</h2>
      <p>Next.js 提供了多种数据获取方法：</p>
      <ul>
        <li><strong>静态生成</strong>：在构建时获取数据</li>
        <li><strong>服务器端渲染</strong>：在每次请求时获取数据</li>
        <li><strong>客户端获取</strong>：在浏览器中获取数据</li>
      </ul>
      
      <h2>部署</h2>
      <p>Next.js 应用可以轻松部署到 Vercel 平台，也支持其他托管服务。Vercel 提供了零配置的部署体验。</p>
      
      <h2>总结</h2>
      <p>Next.js 是一个功能强大的 React 框架，适合构建各种类型的 Web 应用程序。无论是静态网站、动态应用还是电商平台，Next.js 都能提供优秀的开发体验和性能。</p>
    `,
    publishDate: "2024-01-20",
    author: "开发者",
    readTime: "8 分钟阅读"
  },
  "react-best-practices": {
    title: "React 最佳实践",
    content: `
      <h2>组件设计原则</h2>
      <p>在 React 开发中，良好的组件设计是构建可维护应用的基础。以下是一些重要的设计原则：</p>
      
      <h3>单一职责原则</h3>
      <p>每个组件应该只负责一个功能。这样可以提高组件的可复用性和可测试性。</p>
      
      <h3>组合优于继承</h3>
      <p>React 推荐使用组合而不是继承来构建复杂的 UI。通过 props 和 children 来实现组件的组合。</p>
      
      <h2>状态管理</h2>
      <p>选择合适的状态管理方案对于应用的可维护性至关重要：</p>
      
      <h3>本地状态</h3>
      <p>对于简单的组件状态，使用 <code>useState</code> 和 <code>useReducer</code> 就足够了。</p>
      
      <h3>全局状态</h3>
      <p>对于需要在多个组件间共享的状态，可以考虑使用 Context API 或第三方状态管理库如 Redux、Zustand 等。</p>
      
      <h2>性能优化</h2>
      <p>React 应用的性能优化有多个层面：</p>
      
      <h3>避免不必要的重渲染</h3>
      <ul>
        <li>使用 <code>React.memo</code> 包装组件</li>
        <li>使用 <code>useMemo</code> 和 <code>useCallback</code> 缓存值和函数</li>
        <li>合理使用 <code>key</code> 属性</li>
      </ul>
      
      <h3>代码分割</h3>
      <p>使用动态导入和 <code>React.lazy</code> 来实现代码分割，减少初始包大小。</p>
      
      <h2>错误处理</h2>
      <p>使用错误边界（Error Boundaries）来捕获和处理组件树中的错误，提供更好的用户体验。</p>
      
      <h2>测试策略</h2>
      <p>编写测试是保证代码质量的重要手段：</p>
      <ul>
        <li>单元测试：测试单个组件的功能</li>
        <li>集成测试：测试组件间的交互</li>
        <li>端到端测试：测试完整的用户流程</li>
      </ul>
      
      <h2>总结</h2>
      <p>遵循这些最佳实践可以帮助你构建更加健壮、可维护的 React 应用程序。记住，最佳实践会随着 React 的发展而变化，保持学习和更新是很重要的。</p>
    `,
    publishDate: "2024-01-15",
    author: "开发者",
    readTime: "12 分钟阅读"
  }
};

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export async function generateMetadata({ params }: BlogPostPageProps) {
  const post = blogPosts[params.slug as keyof typeof blogPosts];
  
  if (!post) {
    return {
      title: "文章未找到",
      description: "请求的文章不存在"
    };
  }

  return {
    title: post.title,
    description: `${post.title} - ${post.readTime}`,
  };
}

export default function BlogPost({ params }: BlogPostPageProps) {
  const post = blogPosts[params.slug as keyof typeof blogPosts];

  if (!post) {
    notFound();
  }

  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-start max-w-4xl w-full">
        <div className="mb-8">
          <a
            href="/blog"
            className="inline-flex items-center gap-2 text-blue-600 dark:text-blue-400 hover:underline mb-6"
          >
            ← 返回博客列表
          </a>
          
          <div className="mb-6">
            <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
            <div className="flex gap-4 text-sm text-gray-600 dark:text-gray-400">
              <span>作者：{post.author}</span>
              <span>•</span>
              <span>发布于 {post.publishDate}</span>
              <span>•</span>
              <span>{post.readTime}</span>
            </div>
          </div>
        </div>

        <article className="prose prose-lg dark:prose-invert max-w-none w-full">
          <div 
            className="blog-content"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </article>

        <div className="mt-12 pt-8 border-t border-gray-200 dark:border-gray-700 w-full">
          <div className="flex gap-4 items-center flex-col sm:flex-row">
            <a
              className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
              href="/blog"
            >
              ← 返回博客
            </a>
            <a
              className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto"
              href="/"
            >
              返回首页
            </a>
          </div>
        </div>
      </main>

      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="/blog"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          更多文章
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="/about"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          关于
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="/"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          首页
        </a>
      </footer>
    </div>
  );
}