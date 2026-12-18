import { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Section, StudioLegalPage } from '../StudioLegalPage';

export const metadata: Metadata = {
    title: 'Suppression des données - Omniventus Studio',
    description: 'How to delete your data from Omniventus Studio.',
};

const list = 'list-decimal pl-6 space-y-2';

const fr = (
    <>
        <Section title="1. Retirer l'accès">
            <p>
                Depuis Meta Business : Paramètres, Intégrations professionnelles, puis supprimer Omniventus Studio. Depuis
                LinkedIn : Paramètres, Données, Applications autorisées. Dès le retrait, Omniventus Studio ne peut plus
                rien publier ni lire.
            </p>
        </Section>

        <Section title="2. Demander la suppression">
            <ol className={list}>
                <li>Écrivez à <Mail /> avec l&apos;objet « Suppression des données Omniventus Studio ».</li>
                <li>Indiquez la page ou le compte concerné.</li>
                <li>
                    Sous 30 jours, nous supprimons les jetons d&apos;accès, les médias, l&apos;historique des publications
                    et les statistiques liés à ce compte, puis nous vous le confirmons par email.
                </li>
            </ol>
            <p>
                Les publications déjà en ligne restent sur vos pages : vous pouvez les supprimer depuis Facebook,
                Instagram ou LinkedIn. Détails dans la <Link href="/studio/privacy" className="text-blue-400 hover:text-blue-300">politique de confidentialité</Link>.
            </p>
        </Section>
    </>
);

const en = (
    <>
        <Section title="1. Revoke access">
            <p>
                From Meta Business: Settings, Business integrations, then remove Omniventus Studio. From LinkedIn:
                Settings, Data privacy, Permitted services. Once revoked, Omniventus Studio can no longer publish or read
                anything.
            </p>
        </Section>

        <Section title="2. Request deletion">
            <ol className={list}>
                <li>Email <Mail /> with the subject &quot;Omniventus Studio data deletion&quot;.</li>
                <li>Tell us which Page or account is concerned.</li>
                <li>
                    Within 30 days, we delete the access tokens, media, publication history and statistics linked to that
                    account, and confirm it by email.
                </li>
            </ol>
            <p>
                Posts already published stay on your Pages: you can delete them from Facebook, Instagram or LinkedIn.
                Details in the <Link href="/studio/privacy" className="text-blue-400 hover:text-blue-300">Privacy Policy</Link>.
            </p>
        </Section>
    </>
);

export default function StudioDataDeletion() {
    return (
        <StudioLegalPage
            title={{ fr: 'Suppression des données', en: 'Data deletion' }}
            fr={fr}
            en={en}
        />
    );
}
