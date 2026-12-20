import { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY, linkClass, Mail, Section, StudioLegalPage } from '../StudioLegalPage';

export const metadata: Metadata = {
    title: "Conditions d'utilisation - Omniventus Studio",
    description: 'Terms of Service of Omniventus Studio, the content publishing tool by Omniventus.',
};

const fr = (
    <>
        <Section title="1. Éditeur">
            <p>
                Omniventus Studio est édité par Omniventus ({COMPANY.name}, SIREN {COMPANY.siren}, {COMPANY.address}).
                Contact : <Mail />.
            </p>
        </Section>

        <Section title="2. Service">
            <p>
                Omniventus Studio est l&apos;outil interne de production de contenu d&apos;Omniventus. Après validation
                humaine, il publie les contenus produits pour les clients d&apos;Omniventus sur leurs propres comptes
                (chaînes YouTube, pages Facebook, comptes Instagram, pages LinkedIn) et gère ensuite ces publications.
            </p>
        </Section>

        <Section title="3. Autorisation du titulaire">
            <p>
                L&apos;outil n&apos;agit que sur les chaînes et comptes dont le titulaire l&apos;a explicitement autorisé.
                Le titulaire reste responsable du contenu publié sur sa chaîne ou son compte.
            </p>
        </Section>

        <Section title="4. Révocation">
            <p>
                Le titulaire peut retirer son autorisation à tout moment, sans préavis. La procédure est décrite sur{' '}
                <Link href="/studio/data-deletion" className={linkClass}>la page de suppression des données</Link> ; le
                traitement des données est décrit dans la{' '}
                <Link href="/studio/privacy" className={linkClass}>politique de confidentialité</Link>.
            </p>
        </Section>

        <Section title="5. YouTube">
            <p>
                En utilisant Omniventus Studio avec une chaîne YouTube, le titulaire accepte les{' '}
                <a href="https://www.youtube.com/t/terms" className={linkClass}>Conditions d&apos;utilisation de YouTube</a>{' '}
                (YouTube Terms of Service).
            </p>
        </Section>
    </>
);

const en = (
    <>
        <Section title="1. Publisher">
            <p>
                Omniventus Studio is published by Omniventus ({COMPANY.name}, SIREN {COMPANY.siren}, {COMPANY.address}).
                Contact: <Mail />.
            </p>
        </Section>

        <Section title="2. Service">
            <p>
                Omniventus Studio is the internal content production tool of Omniventus. After human approval, it
                publishes the content produced for Omniventus clients on their own accounts (YouTube channels, Facebook
                Pages, Instagram accounts, LinkedIn Pages) and then manages those posts.
            </p>
        </Section>

        <Section title="3. Owner authorization">
            <p>
                The tool only acts on channels and accounts whose owner has explicitly authorized it. The owner remains
                responsible for the content published on their channel or account.
            </p>
        </Section>

        <Section title="4. Revocation">
            <p>
                The owner can revoke the authorization at any time, without notice. The procedure is described on{' '}
                <Link href="/studio/data-deletion" className={linkClass}>the data deletion page</Link>; data processing is
                described in the <Link href="/studio/privacy" className={linkClass}>Privacy Policy</Link>.
            </p>
        </Section>

        <Section title="5. YouTube">
            <p>
                By using Omniventus Studio with a YouTube channel, the owner agrees to the{' '}
                <a href="https://www.youtube.com/t/terms" className={linkClass}>YouTube Terms of Service</a>.
            </p>
        </Section>
    </>
);

export default function StudioTerms() {
    return (
        <StudioLegalPage
            title={{ fr: "Conditions d'utilisation", en: 'Terms of Service' }}
            fr={fr}
            en={en}
        />
    );
}
