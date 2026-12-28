import { Metadata } from 'next';
import Link from 'next/link';
import { SitePage } from '@/components/SitePage';

export const metadata: Metadata = {
    title: "Recevoir les actualités d'Omniventus",
    description: "Inscrivez-vous pour recevoir par e-mail les actualités des produits et services d'Omniventus.",
    alternates: { canonical: 'https://omniventus.com/actualites' },
};

const FORM_URL =
    'https://2d5c1597.sibforms.com/v2/serve/MUIFAI04bX9GJsH2qxlwUSKcLWAYpkUX38YfgA1DfLPWAWB9xcxsYC2G3VFexMq-Fj__w0YNHYSpY0pLBmaxGGP1oBys77tm66Bp7vGt3MRREgkDJP3-hBxsZ46UcxDE9PellUtNGV62Y-_2OTY1ZJy4cF4X5AzIv_D7qXedEZ_W7ZFcLrHM7Kz8pZ_i_n0GrOFchPLTYlb7M_Zt';

export default function Actualites() {
    return (
        <SitePage>
            <h1 className="text-center text-xl font-bold text-white">Recevoir les actualités d&apos;Omniventus</h1>
            <iframe
                src={FORM_URL}
                title="Formulaire d'inscription aux actualités d'Omniventus"
                className="mx-auto block h-[720px] w-full max-w-[540px] rounded-lg border-0 bg-white"
            />
            <p className="text-center text-sm">
                <Link href="/confidentialite" className="text-blue-400 hover:text-blue-300">Politique de confidentialité</Link>
            </p>
        </SitePage>
    );
}
