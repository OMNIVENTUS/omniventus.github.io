import { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY, Mail, Section, StudioLegalPage } from '../StudioLegalPage';

export const metadata: Metadata = {
    title: 'Politique de confidentialité - Omniventus Studio',
    description: 'Privacy Policy of Omniventus Studio, the content publishing tool by Omniventus.',
};

const list = 'list-disc pl-6 space-y-2';

const fr = (
    <>
        <p>
            Omniventus Studio est l&apos;outil de {COMPANY.name} qui prépare et publie des contenus (vidéos, images,
            carrousels, stories) sur les pages Facebook, les comptes Instagram professionnels et les pages LinkedIn des
            marques qui l&apos;ont autorisé. Cette politique explique quelles données l&apos;outil traite et pourquoi.
        </p>

        <Section title="1. Responsable du traitement">
            <p>
                {COMPANY.name}, SIREN {COMPANY.siren}, {COMPANY.address}. Contact : <Mail />.
            </p>
        </Section>

        <Section title="2. Données traitées">
            <ul className={list}>
                <li>Les identifiants et noms des pages et comptes que la marque connecte.</li>
                <li>Les jetons d&apos;accès délivrés par Meta et LinkedIn lors de l&apos;autorisation.</li>
                <li>Les contenus que nous publions : médias, légendes, dates de publication.</li>
                <li>Les liens et identifiants des publications créées.</li>
                <li>Les statistiques agrégées des pages et des publications (portée, impressions, engagement), si la marque l&apos;active.</li>
            </ul>
            <p>
                Omniventus Studio ne lit pas les messages privés et ne collecte aucune donnée individuelle sur les abonnés
                des pages.
            </p>
        </Section>

        <Section title="3. Finalités">
            <ul className={list}>
                <li>Publier, à l&apos;heure prévue, les contenus validés par la marque.</li>
                <li>Informer la marque du résultat de chaque publication.</li>
                <li>Mesurer la performance des publications pour la marque.</li>
            </ul>
            <p>Ces traitements reposent sur le contrat qui lie Omniventus à la marque.</p>
        </Section>

        <Section title="4. Conservation et sécurité">
            <ul className={list}>
                <li>Les jetons d&apos;accès sont conservés dans un coffre de secrets chiffré et ne sont jamais partagés.</li>
                <li>Les médias déposés pour publication sont supprimés 7 jours après leur publication.</li>
                <li>
                    L&apos;historique des publications est conservé pendant la relation avec la marque, puis supprimé au
                    plus tard 12 mois après sa fin, ou plus tôt sur demande.
                </li>
            </ul>
        </Section>

        <Section title="5. Prestataires">
            <p>
                Nous ne vendons ni ne louons aucune donnée et ne faisons pas de publicité. Les données transitent par les
                prestataires nécessaires au service : Meta et LinkedIn (publication), Cloudflare (stockage temporaire des
                médias), Google (sauvegarde des fichiers de production), Anthropic (assistant IA qui prépare les
                publications) et Discord (notifications internes).
            </p>
        </Section>

        <Section title="6. Retirer l'accès et supprimer ses données">
            <p>
                La marque peut retirer l&apos;accès à tout moment depuis Meta Business (Paramètres, Intégrations
                professionnelles) ou LinkedIn (Paramètres, Données, Applications autorisées). Pour faire supprimer ses
                données, voir <Link href="/studio/data-deletion" className="text-blue-400 hover:text-blue-300">la page de suppression des données</Link>.
            </p>
        </Section>

        <Section title="7. Vos droits">
            <p>
                Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
                de limitation, d&apos;opposition et de portabilité. Écrivez à <Mail />. Vous pouvez aussi saisir la CNIL
                (cnil.fr).
            </p>
        </Section>

        <Section title="8. Modifications">
            <p>Nous mettons cette politique à jour à chaque évolution du service ; la date en haut de page fait foi.</p>
        </Section>
    </>
);

const en = (
    <>
        <p>
            Omniventus Studio is the tool {COMPANY.name} uses to prepare and publish content (videos, images, carousels,
            stories) on the Facebook Pages, Instagram professional accounts and LinkedIn Pages of the brands that
            authorized it. This policy explains what data the tool processes and why.
        </p>

        <Section title="1. Data controller">
            <p>
                {COMPANY.name}, SIREN {COMPANY.siren}, {COMPANY.address}. Contact: <Mail />.
            </p>
        </Section>

        <Section title="2. Data we process">
            <ul className={list}>
                <li>The IDs and names of the Pages and accounts the brand connects.</li>
                <li>The access tokens issued by Meta and LinkedIn during authorization.</li>
                <li>The content we publish: media, captions, publication dates.</li>
                <li>The links and IDs of the posts created.</li>
                <li>Aggregated Page and post statistics (reach, impressions, engagement), if the brand enables them.</li>
            </ul>
            <p>Omniventus Studio does not read private messages and collects no individual data about Page followers.</p>
        </Section>

        <Section title="3. Purposes">
            <ul className={list}>
                <li>Publish the content approved by the brand at the scheduled time.</li>
                <li>Inform the brand of the outcome of each publication.</li>
                <li>Measure post performance for the brand.</li>
            </ul>
            <p>This processing is based on the contract between Omniventus and the brand.</p>
        </Section>

        <Section title="4. Retention and security">
            <ul className={list}>
                <li>Access tokens are kept in an encrypted secret store and are never shared.</li>
                <li>Media uploaded for publication are deleted 7 days after being published.</li>
                <li>
                    Publication history is kept for the duration of the relationship with the brand, then deleted no
                    later than 12 months after it ends, or earlier on request.
                </li>
            </ul>
        </Section>

        <Section title="5. Service providers">
            <p>
                We do not sell or rent any data and run no advertising. Data passes through the providers the service
                requires: Meta and LinkedIn (publishing), Cloudflare (temporary media storage), Google (backup of
                production files), Anthropic (AI assistant preparing the posts) and Discord (internal notifications).
            </p>
        </Section>

        <Section title="6. Revoking access and deleting data">
            <p>
                The brand can revoke access at any time from Meta Business (Settings, Business integrations) or LinkedIn
                (Settings, Data privacy, Permitted services). To have data deleted, see{' '}
                <Link href="/studio/data-deletion" className="text-blue-400 hover:text-blue-300">the data deletion page</Link>.
            </p>
        </Section>

        <Section title="7. Your rights">
            <p>
                Under the GDPR you have the right to access, rectify, erase, restrict, object to and port your data.
                Write to <Mail />. You may also lodge a complaint with the CNIL (cnil.fr).
            </p>
        </Section>

        <Section title="8. Changes">
            <p>We update this policy whenever the service changes; the date at the top of the page applies.</p>
        </Section>
    </>
);

export default function StudioPrivacy() {
    return (
        <StudioLegalPage
            title={{ fr: 'Politique de confidentialité', en: 'Privacy Policy' }}
            fr={fr}
            en={en}
        />
    );
}
