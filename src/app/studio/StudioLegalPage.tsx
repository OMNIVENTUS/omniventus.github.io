import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';
import { Logo } from '@/components/Logo';
import { siteConfig } from '@/config/site-config';

// A mettre a jour avec la politique a chaque changement de la factory (voir PRD AI Marketing Factory, section 9.7).
export const LAST_UPDATED = { fr: '18 décembre 2026', en: 'December 18, 2026' };

export const COMPANY = {
    name: 'OMNIVENTUS SAS',
    siren: '982 296 857',
    address: '32 bis rue du Cotentin, 75015 Paris, France',
};

export function Mail() {
    return (
        <a href={`mailto:${siteConfig.author.social.email}`} className="text-blue-400 hover:text-blue-300">
            {siteConfig.author.social.email}
        </a>
    );
}

export function Section({ title, children }: { title: string; children: React.ReactNode }) {
    return (
        <section className="space-y-4">
            <h3 className="text-xl font-bold text-white">{title}</h3>
            {children}
        </section>
    );
}

type Props = {
    title: { fr: string; en: string };
    fr: React.ReactNode;
    en: React.ReactNode;
};

export function StudioLegalPage({ title, fr, en }: Props) {
    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
            <header className="sticky top-0 z-50 backdrop-blur-lg border-b border-gray-800">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 text-gray-400 hover:text-white" aria-label="Omniventus">
                        <FiArrowLeft size={20} />
                        <Logo size={32} animated={false} />
                    </Link>
                    <nav className="flex gap-4 text-sm text-gray-400">
                        <a href="#fr" className="hover:text-white" lang="fr">Français</a>
                        <a href="#en" className="hover:text-white" lang="en">English</a>
                    </nav>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-4xl text-gray-300 space-y-16">
                <article id="fr" lang="fr" className="space-y-6">
                    <h1 className="text-3xl sm:text-4xl font-bold text-white">{title.fr}</h1>
                    <p className="text-gray-400">Omniventus Studio, dernière mise à jour : {LAST_UPDATED.fr}</p>
                    {fr}
                </article>

                <hr className="border-gray-700" />

                <article id="en" lang="en" className="space-y-6">
                    <h2 className="text-3xl sm:text-4xl font-bold text-white">{title.en}</h2>
                    <p className="text-gray-400">Omniventus Studio, last updated: {LAST_UPDATED.en}</p>
                    {en}
                </article>
            </main>
        </div>
    );
}
