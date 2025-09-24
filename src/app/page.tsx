// app/page.tsx
import Image from "next/image";

export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-6">
      {/* Heading */}
      <h1 className="text-4xl font-bold mb-4 text-blue-600">
        My Next.js 15 Project
      </h1>

      {/* Intro */}
      <p className="text-lg text-gray-700 mb-6 text-center max-w-xl">
        Ye ek simple Next.js 15 project hai. Yahan aap AI ya apne topic related 
        content likh sakte ho.
      </p>

      {/* Image (public folder se load hogi) */}
      <Image
        src="/ai-pic4.jpeg"
        alt="AI Project"
        width={200}
        height={200}
        className="rounded-lg shadow-md"
      />
    </main>
  );
}
