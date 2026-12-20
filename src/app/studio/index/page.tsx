import { Metadata } from 'next';
import { COMPANY, linkClass, Mail, Section, StudioLegalPage } from '../StudioLegalPage';

// Route studio/index : l'export statique produit studio/index.html, servi par GitHub Pages a /studio/.
export const metadata: Metadata = {
    title: 'Omniventus Studio',
    description:
        'Omniventus Studio is the internal content production tool of Omniventus. It publishes approved client videos to their own YouTube channels.',
    alternates: { canonical: 'https://omniventus.com/studio/' },
};

const list = 'list-disc pl-6 space-y-2';

const legalLinks = {
    en: [
        { href: '/studio/privacy', label: 'Privacy Policy' },
        { href: '/studio/data-deletion', label: 'Data deletion' },
        { href: '/studio/terms', label: 'Terms of Service' },
    ],
    fr: [
        { href: '/studio/privacy', label: 'Politique de confidentialité' },
        { href: '/studio/data-deletion', label: 'Suppression des données' },
        { href: '/studio/terms', label: "Conditions d'utilisation" },
    ],
};

function Links({ items }: { items: { href: string; label: string }[] }) {
    return (
        <ul className={list}>
            {items.map((l) => (
                <li key={l.href}>
                    <a href={l.href} className={linkClass}>{l.label}</a>
                </li>
            ))}
        </ul>
    );
}

const en = (
    <>
        <p className="text-lg">
            Omniventus Studio is the internal content production tool of Omniventus ({COMPANY.name}). Publisher:
            Omniventus.
        </p>

        <Section title="What it does">
            <ul className={list}>
                <li>
                    Omniventus produces videos for its clients, for example Réseau Evolve Capital, a network of investment
                    clubs.
                </li>
                <li>
                    After human review and approval, Omniventus Studio uploads these videos to the client&apos;s own
                    YouTube channel as unlisted videos, with their thumbnail, title and description.
                </li>
                <li>
                    It then manages those videos: it renames a version that has been replaced and files videos into a
                    private review playlist.
                </li>
            </ul>
        </Section>

        <Section title="Who it concerns">
            <p>
                Only YouTube channel owners who explicitly authorize Omniventus Studio through Google sign-in. No YouTube
                data is shared with third parties or used for advertising.
            </p>
        </Section>

        <Section title="Legal">
            <Links items={legalLinks.en} />
            <p>Contact: <Mail /></p>
        </Section>
    </>
);

const fr = (
    <>
        <p className="text-lg">
            Omniventus Studio est l&apos;outil interne de production de contenu d&apos;Omniventus ({COMPANY.name}).
            Éditeur : Omniventus.
        </p>

        <Section title="Ce que fait l'outil">
            <ul className={list}>
                <li>
                    Omniventus produit des vidéos pour ses clients, par exemple le Réseau Evolve Capital, réseau de clubs
                    d&apos;investissement.
                </li>
                <li>
                    Après relecture et validation humaine, Omniventus Studio publie ces vidéos sur la propre chaîne YouTube
                    du client, en vidéos non répertoriées, avec leur miniature, leur titre et leur description.
                </li>
                <li>
                    Il gère ensuite ces vidéos : il renomme une version remplacée et range les vidéos dans une playlist
                    privée de relecture.
                </li>
            </ul>
        </Section>

        <Section title="Qui est concerné">
            <p>
                Uniquement les titulaires de chaîne YouTube qui autorisent explicitement Omniventus Studio via la connexion
                Google. Aucune donnée YouTube n&apos;est partagée avec des tiers ni utilisée pour la publicité.
            </p>
        </Section>

        <Section title="Informations légales">
            <Links items={legalLinks.fr} />
            <p>Contact : <Mail /></p>
        </Section>
    </>
);

export default function StudioHome() {
    return (
        <StudioLegalPage
            title={{ fr: 'Omniventus Studio', en: 'Omniventus Studio' }}
            fr={fr}
            en={en}
            lead="en"
            dated={false}
        />
    );
}
