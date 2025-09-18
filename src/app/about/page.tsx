import Image from "next/image";

export const metadata = {
  title: "About Next.js",
  description: "Learn about Next.js - The React Framework for the Web",
};

export default function About() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-center max-w-4xl">
        <div className="text-center mb-8">
          <Image
            className="dark:invert mx-auto mb-6"
            src="/next.svg"
            alt="Next.js logo"
            width={240}
            height={50}
            priority
          />
          <h1 className="text-4xl font-bold mb-4">关于 Next.js</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            用于生产环境的 React 框架
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2 w-full">
          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold mb-4">🚀 核心特性</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>服务器端渲染 (SSR):</strong> 提升 SEO 和首屏加载速度</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>静态站点生成 (SSG):</strong> 构建时预渲染页面</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>API 路由:</strong> 内置的 API 端点支持</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-green-500 font-bold">✓</span>
                <span><strong>自动代码分割:</strong> 按需加载，优化性能</span>
              </li>
            </ul>
          </div>

          <div className="bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
            <h2 className="text-2xl font-semibold mb-4">⚡ 开发体验</h2>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start gap-2">
                <span className="text-blue-500 font-bold">◆</span>
                <span><strong>热重载:</strong> 开发时即时预览更改</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 font-bold">◆</span>
                <span><strong>TypeScript 支持:</strong> 开箱即用的 TypeScript</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 font-bold">◆</span>
                <span><strong>文件系统路由:</strong> 基于文件结构的路由系统</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-blue-500 font-bold">◆</span>
                <span><strong>内置优化:</strong> 图片、字体和脚本自动优化</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="w-full bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 p-8 rounded-lg border border-blue-200 dark:border-blue-700">
          <h2 className="text-2xl font-semibold mb-4 text-center">🌟 为什么选择 Next.js？</h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="text-center">
              <div className="text-3xl mb-2">🎯</div>
              <h3 className="font-semibold mb-2">生产就绪</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                内置性能优化和最佳实践，为生产环境而设计
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🔧</div>
              <h3 className="font-semibold mb-2">灵活配置</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                支持多种渲染方式，满足不同项目需求
              </p>
            </div>
            <div className="text-center">
              <div className="text-3xl mb-2">🌍</div>
              <h3 className="font-semibold mb-2">全栈框架</h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                前端和后端功能一体化，简化开发流程
              </p>
            </div>
          </div>
        </div>

        <div className="w-full bg-white dark:bg-gray-800 p-6 rounded-lg border border-gray-200 dark:border-gray-700">
          <h2 className="text-2xl font-semibold mb-4">📚 学习资源</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <h3 className="font-semibold mb-2">官方文档</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a 
                    href="https://nextjs.org/docs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Next.js 官方文档
                  </a>
                </li>
                <li>
                  <a 
                    href="https://nextjs.org/learn" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    Next.js 学习教程
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold mb-2">社区资源</h3>
              <ul className="space-y-2 text-sm">
                <li>
                  <a 
                    href="https://github.com/vercel/next.js" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    GitHub 仓库
                  </a>
                </li>
                <li>
                  <a 
                    href="https://nextjs.org/showcase" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-blue-600 dark:text-blue-400 hover:underline"
                  >
                    案例展示
                  </a>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="flex gap-4 items-center flex-col sm:flex-row">
          <a
            className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 sm:w-auto"
            href="/"
          >
            ← 返回首页
          </a>
          <a
            className="rounded-full border border-solid border-black/[.08] dark:border-white/[.145] transition-colors flex items-center justify-center hover:bg-[#f2f2f2] dark:hover:bg-[#1a1a1a] hover:border-transparent font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5 w-full sm:w-auto md:w-[158px]"
            href="https://nextjs.org/docs"
            target="_blank"
            rel="noopener noreferrer"
          >
            开始学习
          </a>
        </div>
      </main>

      <footer className="row-start-3 flex gap-[24px] flex-wrap items-center justify-center">
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org/learn"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          学习
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://vercel.com/templates?framework=next.js"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/window.svg"
            alt="Window icon"
            width={16}
            height={16}
          />
          模板
        </a>
        <a
          className="flex items-center gap-2 hover:underline hover:underline-offset-4"
          href="https://nextjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          访问 nextjs.org →
        </a>
      </footer>
    </div>
  );
}