import Link from 'next/link';
import { FiArrowLeft } from 'react-icons/fi';
import { Logo } from '@/components/Logo';
import { siteConfig } from '@/config/site-config';

// A mettre a jour avec la politique a chaque changement de la factory (voir PRD AI Marketing Factory, section 9.7).
export const LAST_UPDATED = { fr: '20 décembre 2026', en: '20 December 2026' };

export const COMPANY = {
    name: 'OMNIVENTUS SAS',
    siren: '982 296 857',
    address: '32 bis rue du Cotentin, 75015 Paris, France',
};

export const linkClass = 'text-blue-400 hover:text-blue-300';

export function Mail() {
    return (
        <a href={`mailto:${siteConfig.author.social.email}`} className={linkClass}>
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

// /studio/ est exporte en studio/index.html (route studio/index), d'ou le slash final.
const STUDIO_LINKS = [
    { href: '/studio/', label: 'Omniventus Studio' },
    { href: '/studio/privacy', label: 'Privacy Policy' },
    { href: '/studio/data-deletion', label: 'Data deletion' },
    { href: '/studio/terms', label: 'Terms of Service' },
];

type Lang = 'fr' | 'en';

type Props = {
    title: { fr: string; en: string };
    fr: React.ReactNode;
    en: React.ReactNode;
    lead?: Lang;
    dated?: boolean;
};

export function StudioLegalPage({ title, fr, en, lead = 'fr', dated = true }: Props) {
    const content = { fr, en };
    const updated = { fr: 'Omniventus Studio, dernière mise à jour :', en: 'Omniventus Studio, last updated:' };
    const order: Lang[] = lead === 'fr' ? ['fr', 'en'] : ['en', 'fr'];

    return (
        <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black text-white">
            <header className="sticky top-0 z-50 backdrop-blur-lg border-b border-gray-800">
                <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                    <Link href="/" className="flex items-center gap-3 text-gray-400 hover:text-white" aria-label="Omniventus">
                        <FiArrowLeft size={20} />
                        <Logo size={32} animated={false} />
                    </Link>
                    <nav className="flex gap-4 text-sm text-gray-400">
                        {order.map((lang) => (
                            <a key={lang} href={`#${lang}`} className="hover:text-white" lang={lang}>
                                {lang === 'fr' ? 'Français' : 'English'}
                            </a>
                        ))}
                    </nav>
                </div>
            </header>

            <main className="container mx-auto px-4 py-8 max-w-4xl text-gray-300 space-y-16">
                {order.map((lang, i) => {
                    const Heading = i === 0 ? 'h1' : 'h2';
                    return (
                        <div key={lang} className="space-y-16">
                            {i > 0 && <hr className="border-gray-700" />}
                            <article id={lang} lang={lang} className="space-y-6">
                                <Heading className="text-3xl sm:text-4xl font-bold text-white">{title[lang]}</Heading>
                                {dated && <p className="text-gray-400">{updated[lang]} {LAST_UPDATED[lang]}</p>}
                                {content[lang]}
                            </article>
                        </div>
                    );
                })}
            </main>

            <footer className="container mx-auto px-4 py-8 max-w-4xl border-t border-gray-800">
                <nav className="flex flex-wrap gap-x-6 gap-y-2 text-sm" aria-label="Omniventus Studio">
                    {STUDIO_LINKS.map((l) => (
                        <a key={l.href} href={l.href} className={linkClass}>
                            {l.label}
                        </a>
                    ))}
                    <Mail />
                </nav>
            </footer>
        </div>
    );
}
