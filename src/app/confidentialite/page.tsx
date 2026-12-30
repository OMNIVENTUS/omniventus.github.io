import { Metadata } from 'next';
import Link from 'next/link';
import { SitePage } from '@/components/SitePage';
import { COMPANY, linkClass, Section } from '../studio/StudioLegalPage';

export const metadata: Metadata = {
    title: 'Politique de confidentialité - Omniventus',
    description: "Politique de confidentialité générale d'Omniventus : données collectées, finalités, durées et droits.",
    alternates: { canonical: 'https://omniventus.com/confidentialite' },
};

const CONTACT = 'contact@omniventus.com';

function Contact() {
    return <a href={`mailto:${CONTACT}`} className={linkClass}>{CONTACT}</a>;
}

export default function Confidentialite() {
    return (
        <SitePage>
            <h1 className="text-3xl sm:text-4xl font-bold text-white">Politique de confidentialité</h1>
            <p className="text-gray-400">Dernière mise à jour : 30 décembre 2026</p>
            <p>
                Cette politique concerne le site omniventus.com et l&apos;envoi des actualités d&apos;Omniventus par
                e-mail. L&apos;outil Omniventus Studio a{' '}
                <Link href="/studio/privacy" className={linkClass}>sa propre politique de confidentialité</Link>.
            </p>

            <Section title="1. Responsable du traitement">
                <p>
                    Omniventus ({COMPANY.name}), SIREN {COMPANY.siren}, {COMPANY.address}. Contact : <Contact />.
                </p>
            </Section>

            <Section title="2. Données collectées">
                <p>
                    Quand vous vous inscrivez à nos actualités, nous collectons votre adresse e-mail et la preuve de votre
                    consentement : la date, la version du texte accepté et la page d&apos;inscription.
                </p>
            </Section>

            <Section title="3. Finalité">
                <p>
                    Vous envoyer les actualités des produits et services d&apos;Omniventus : lancements, nouveautés et
                    offres liées.
                </p>
            </Section>

            <Section title="4. Base légale">
                <p>
                    Votre consentement. Vous pouvez le retirer à tout moment avec le lien de désinscription présent dans
                    chaque e-mail, ou en écrivant à <Contact />.
                </p>
            </Section>

            <Section title="5. Sous-traitants">
                <p>
                    Google enregistre et héberge le registre des inscriptions pour notre compte, avec Google Apps Script
                    et Google Sheets. Ce registre est privé.
                </p>
                <p>
                    Brevo (Sendinblue) envoie les actualités pour notre compte. Votre adresse lui est transmise pour vous
                    demander de confirmer votre inscription par e-mail. Vous ne recevez nos actualités qu&apos;après cette
                    confirmation.
                </p>
            </Section>

            <Section title="6. Durée de conservation">
                <p>
                    Nous conservons votre adresse tant que vous restez inscrit, puis nous la supprimons après votre
                    désinscription. La preuve de votre consentement est conservée le temps nécessaire à nos obligations
                    légales.
                </p>
            </Section>

            <Section title="7. Vos droits">
                <p>
                    Vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement, de limitation et
                    d&apos;opposition, et vous pouvez retirer votre consentement à tout moment. Écrivez à <Contact />.
                    Vous pouvez aussi adresser une réclamation à la{' '}
                    <a href="https://www.cnil.fr" className={linkClass}>CNIL</a>.
                </p>
            </Section>

            <Section title="8. Mesure d'audience">
                <p>
                    Le site utilise Cloudflare Web Analytics, qui mesure les visites sans déposer de cookie.
                </p>
            </Section>
        </SitePage>
    );
}
