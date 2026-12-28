import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { FiGift, FiRefreshCw, FiZap } from 'react-icons/fi';
import { SitePage } from '@/components/SitePage';

export const metadata: Metadata = {
    title: "Recevoir les actualités d'Omniventus",
    description: "Inscrivez-vous pour recevoir par e-mail les actualités des produits et services d'Omniventus.",
    alternates: { canonical: 'https://omniventus.com/actualites' },
};

const FORM_URL =
    'https://2d5c1597.sibforms.com/v2/serve/MUIFAI04bX9GJsH2qxlwUSKcLWAYpkUX38YfgA1DfLPWAWB9xcxsYC2G3VFexMq-Fj__w0YNHYSpY0pLBmaxGGP1oBys77tm66Bp7vGt3MRREgkDJP3-hBxsZ46UcxDE9PellUtNGV62Y-_2OTY1ZJy4cF4X5AzIv_D7qXedEZ_W7ZFcLrHM7Kz8pZ_i_n0GrOFchPLTYlb7M_Zt';

const benefits = [
    { icon: FiZap, title: 'Les lancements', text: 'Nos nouvelles applications et nos nouveaux outils, quand ils sortent.' },
    { icon: FiRefreshCw, title: 'Les nouveautés', text: 'Ce qui change et s\'améliore dans nos produits.' },
    { icon: FiGift, title: 'Les offres', text: 'Les offres liées à nos produits et services.' },
];

const products = [
    {
        id: 'swarmcrush',
        name: 'SwarmCrush',
        kind: 'Jeu mobile',
        text: 'Écrasez des essaims de mutants et grimpez dans le classement mondial. Sur iPhone et Android.',
    },
    {
        id: 'recipe-ingredient-range',
        name: 'DynamicDish',
        kind: 'Extension WordPress',
        text: "Les quantités d'une recette s'ajustent toutes seules au nombre de parts.",
    },
];

export default function Actualites() {
    return (
        <SitePage wide>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:py-8">
                <div>
                    <h1 className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text pb-1 text-4xl font-bold text-transparent sm:text-5xl">
                        Ne manquez rien de ce que nous lançons
                    </h1>
                    <p className="mt-4 text-lg">
                        Omniventus crée des applications, des jeux et des outils web. Laissez votre e-mail pour suivre ce
                        qui sort.
                    </p>
                    <ul className="mt-8 space-y-5">
                        {benefits.map(({ icon: Icon, title, text }) => (
                            <li key={title} className="flex gap-4">
                                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-blue-500/10 text-blue-400">
                                    <Icon size={20} aria-hidden />
                                </span>
                                <span>
                                    <strong className="block text-white">{title}</strong>
                                    {text}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-8 text-sm text-gray-400">
                        Désinscription à tout moment, depuis chaque e-mail.{' '}
                        <Link href="/confidentialite" className="text-blue-400 hover:text-blue-300">
                            Politique de confidentialité
                        </Link>
                    </p>
                </div>
                <iframe
                    src={FORM_URL}
                    title="Formulaire d'inscription aux actualités d'Omniventus"
                    className="mx-auto block h-[720px] w-full max-w-[540px] rounded-2xl border-0 bg-white shadow-2xl shadow-blue-500/20"
                />
            </div>

            <section className="pt-8">
                <h2 className="text-2xl font-bold text-white">Déjà sortis de l&apos;atelier</h2>
                <div className="mt-6 grid gap-6 md:grid-cols-2">
                    {products.map((product) => (
                        <Link
                            key={product.id}
                            href={`/projects/${product.id}`}
                            className="group overflow-hidden rounded-xl border border-gray-700 bg-gray-800/50 transition-colors hover:border-blue-500/50"
                        >
                            <div className="relative aspect-video overflow-hidden">
                                <Image
                                    src={`/projects/${product.id}/main.jpg`}
                                    alt=""
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transform-none"
                                />
                            </div>
                            <div className="p-6">
                                <p className="text-sm text-blue-400">{product.kind}</p>
                                <h3 className="mt-1 text-xl font-semibold text-white">{product.name}</h3>
                                <p className="mt-2 text-gray-400">{product.text}</p>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </SitePage>
    );
}
