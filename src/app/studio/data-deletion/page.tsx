import { Metadata } from 'next';
import Link from 'next/link';
import { linkClass, Mail, Section, StudioLegalPage } from '../StudioLegalPage';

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
                LinkedIn : Paramètres, Données, Applications autorisées. Depuis Google / YouTube :{' '}
                <a href="https://myaccount.google.com/permissions" className={linkClass}>https://myaccount.google.com/permissions</a>,
                puis retirer l&apos;accès d&apos;Omniventus Studio (ou depuis les paramètres d&apos;accès des applications
                tierces de votre compte YouTube). Dès le retrait, Omniventus Studio ne peut plus rien publier ni lire.
            </p>
        </Section>

        <Section title="2. Demander la suppression">
            <ol className={list}>
                <li>Écrivez à <Mail /> avec l&apos;objet « Suppression des données Omniventus Studio ».</li>
                <li>Indiquez la page, le compte ou la chaîne YouTube concernés.</li>
                <li>
                    Sous 7 jours pour les jetons Google et les données YouTube, et sous 30 jours pour le reste, nous supprimons les jetons d&apos;accès (y compris les jetons d&apos;autorisation
                    Google conservés sur le poste de l&apos;opérateur), les médias, l&apos;historique des publications et
                    les statistiques liés à ce compte, puis nous vous le confirmons par email.
                </li>
            </ol>
            <p>
                Les publications déjà en ligne restent sur vos pages : vous pouvez les supprimer depuis Facebook,
                Instagram, LinkedIn ou YouTube Studio. Détails dans la <Link href="/studio/privacy" className="text-blue-400 hover:text-blue-300">politique de confidentialité</Link>.
            </p>
        </Section>
    </>
);

const en = (
    <>
        <Section title="1. Revoke access">
            <p>
                From Meta Business: Settings, Business integrations, then remove Omniventus Studio. From LinkedIn:
                Settings, Data privacy, Permitted services. From Google / YouTube:{' '}
                <a href="https://myaccount.google.com/permissions" className={linkClass}>https://myaccount.google.com/permissions</a>,
                then remove Omniventus Studio&apos;s access (or use the third-party app access settings of your YouTube
                account). Once revoked, Omniventus Studio can no longer publish or read anything.
            </p>
        </Section>

        <Section title="2. Request deletion">
            <ol className={list}>
                <li>Email <Mail /> with the subject &quot;Omniventus Studio data deletion&quot;.</li>
                <li>Tell us which Page, account or YouTube channel is concerned.</li>
                <li>
                    Within 7 days for Google tokens and YouTube data, and within 30 days for everything else, we delete the access tokens (including the Google authorization tokens kept on the
                    operator&apos;s workstation), media, publication history and statistics linked to that account, and
                    confirm it by email.
                </li>
            </ol>
            <p>
                Posts already published stay on your Pages: you can delete them from Facebook, Instagram, LinkedIn or YouTube Studio.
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
