import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="text-center">
        <div className="text-7xl font-bold text-purple-700">404</div>
        <div className="text-xl mt-2 font-medium">Page not found</div>
        <p className="text-gray-600 mt-2">The page you&apos;re looking for doesn&apos;t exist.</p>
        <Link href="/dashboard" className="btn-primary inline-block mt-6 px-8 py-3 rounded-xl">Go to Dashboard</Link>
      </div>
    </div>
  );
}
