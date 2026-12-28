import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';
import { Logo } from '@/components/Logo';

export function SitePage({ children, wide = false }: { children: React.ReactNode; wide?: boolean }) {
    return (
        <div lang="fr" className="flex-grow text-white">
            <header className="sticky top-0 z-50 backdrop-blur-lg border-b border-gray-800">
                <div className="container mx-auto px-4 py-4">
                    <Link href="/" className="inline-flex items-center gap-3 text-gray-400 hover:text-white" aria-label="Omniventus, accueil">
                        <FiArrowLeft size={20} />
                        <Logo size={32} animated={false} />
                    </Link>
                </div>
            </header>
            <main className={`container mx-auto px-4 py-8 text-gray-300 space-y-6 ${wide ? 'max-w-6xl' : 'max-w-4xl'}`}>{children}</main>
        </div>
    );
}
