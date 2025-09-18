import Image from "next/image";
import Link from "next/link";

export default function NotFound() {
  return (
    <div className="font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20">
      <main className="flex flex-col gap-8 row-start-2 items-center text-center">
        <Image
          className="dark:invert"
          src="/next.svg"
          alt="Next.js logo"
          width={180}
          height={38}
          priority
        />
        <div className="space-y-4">
          <h1 className="text-4xl font-bold">404 - 页面未找到</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            抱歉，您访问的页面不存在。
          </p>
        </div>
        <Link
          href="/"
          className="rounded-full border border-solid border-transparent transition-colors flex items-center justify-center bg-foreground text-background gap-2 hover:bg-[#383838] dark:hover:bg-[#ccc] font-medium text-sm sm:text-base h-10 sm:h-12 px-4 sm:px-5"
        >
          返回首页
        </Link>
      </main>
    </div>
  );
}
