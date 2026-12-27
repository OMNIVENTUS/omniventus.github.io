import { Metadata } from 'next';
import Link from 'next/link';
import { COMPANY, linkClass, Mail, Section, StudioLegalPage } from '../StudioLegalPage';

export const metadata: Metadata = {
    title: 'Politique de confidentialité - Omniventus Studio',
    description: 'Privacy Policy of Omniventus Studio, the content publishing tool by Omniventus.',
};

const list = 'list-disc pl-6 space-y-2';

const fr = (
    <>
        <p>
            Omniventus Studio est l&apos;outil de {COMPANY.name} qui prépare et publie des contenus (vidéos, images,
            carrousels, stories) sur les pages Facebook, les comptes Instagram professionnels, les pages LinkedIn et les
            chaînes YouTube des marques qui l&apos;ont autorisé. Cette politique explique quelles données l&apos;outil traite et pourquoi.
        </p>

        <Section title="1. Responsable du traitement">
            <p>
                {COMPANY.name}, SIREN {COMPANY.siren}, {COMPANY.address}. Contact : <Mail />.
            </p>
        </Section>

        <Section title="2. Données traitées">
            <ul className={list}>
                <li>Les identifiants et noms des pages et comptes que la marque connecte.</li>
                <li>Les jetons d&apos;accès délivrés par Meta, LinkedIn et Google lors de l&apos;autorisation.</li>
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

        <div id="protection-des-donnees" className="scroll-mt-24">
            <Section title="4. Protection des données et sécurité">
                <p>
                    Les jetons d&apos;autorisation et les données reçues des API, y compris celles de Google, sont traités
                    comme des données sensibles et protégés ainsi :
                </p>
                <ul className={list}>
                    <li>
                        <strong>Chiffrement en transit :</strong> les échanges avec les API de Google / YouTube, Meta et
                        LinkedIn passent par HTTPS (TLS).
                    </li>
                    <li>
                        <strong>Chiffrement au repos :</strong> les jetons Google sont conservés uniquement sur le poste de
                        l&apos;opérateur d&apos;Omniventus, dont le disque est entièrement chiffré. Ils ne figurent dans
                        aucune sauvegarde. Les jetons Meta et LinkedIn sont conservés sur ce même poste et, pour les
                        publications programmées, dans le coffre de secrets chiffré de Cloudflare.
                    </li>
                    <li>
                        <strong>Contrôle d&apos;accès :</strong> seul l&apos;opérateur a accès à ce poste et aux jetons. Les
                        fichiers de jetons Google sont réservés à son compte, protégé par mot de passe. Les comptes utilisés
                        pour le service sont protégés par une double authentification.
                    </li>
                    <li>
                        <strong>Accès minimal :</strong> l&apos;outil ne demande que les autorisations nécessaires au
                        service. Il ne reçoit jamais le mot de passe des comptes connectés.
                    </li>
                    <li>
                        <strong>Incident :</strong> si un jeton est compromis, nous le révoquons dès la découverte,
                        supprimons les fichiers concernés et prévenons la marque par email sous 72 heures.
                    </li>
                </ul>
                <h4 className="font-bold text-white">Conservation et suppression</h4>
                <ul className={list}>
                    <li>
                        Les jetons Google et les données YouTube sont conservés tant que la marque nous confie sa chaîne,
                        puis supprimés sous 7 jours après la fin du contrat, le retrait de l&apos;accès ou une demande de
                        suppression.
                    </li>
                    <li>Les médias déposés pour publication sont supprimés 7 jours après leur publication.</li>
                    <li>
                        Le reste de l&apos;historique des publications est supprimé au plus tard 12 mois après la fin de la
                        relation avec la marque, ou plus tôt sur demande.
                    </li>
                </ul>
            </Section>
        </div>

        <Section title="5. Prestataires">
            <p>
                Nous ne vendons ni ne louons aucune donnée et ne faisons pas de publicité. Les données transitent par les
                prestataires nécessaires au service : Meta, LinkedIn et Google / YouTube (publication), Cloudflare (stockage temporaire des
                médias), Google (sauvegarde des fichiers de production), Anthropic (assistant IA qui prépare les
                publications) et Discord (notifications internes).
            </p>
        </Section>

        <div id="youtube-fr" className="scroll-mt-24">
            <Section title="6. Google / YouTube">
                <p>
                    Cette section s&apos;applique lorsque le titulaire d&apos;une chaîne YouTube autorise Omniventus Studio
                    via la connexion Google.
                </p>
                <ul className={list}>
                    <li>
                        <strong>Données Google accédées :</strong> l&apos;identifiant et le nom de la chaîne YouTube
                        autorisée, et les métadonnées de ses vidéos et playlists (identifiants, titres, descriptions, miniatures, statut de visibilité). Aucune
                        donnée de visionnage, d&apos;abonnés ni d&apos;analytics n&apos;est consultée. Autorisations
                        demandées : <code>youtube.upload</code> et <code>youtube</code>.
                    </li>
                    <li>
                        <strong>Usage :</strong> uniquement téléverser et ranger les vidéos produites pour le titulaire de
                        la chaîne, après validation humaine. Les vidéos sont publiées en non répertoriées (unlisted) ; une
                        version remplacée est renommée et rangée dans une playlist privée de relecture.
                    </li>
                    <li>
                        <strong>Stockage :</strong> les jetons d&apos;autorisation Google sont conservés sur le poste chiffré
                        de l&apos;opérateur, ne sont jamais partagés et sont protégés comme décrit à la{' '}
                        <a href="#protection-des-donnees" className={linkClass}>section 4</a>. Les données Google ne sont ni
                        vendues, ni utilisées pour la publicité, ni utilisées pour entraîner des modèles d&apos;IA.
                    </li>
                    <li>
                        <strong>Révocation :</strong> le titulaire peut retirer l&apos;accès à tout moment depuis{' '}
                        <a href="https://myaccount.google.com/permissions" className={linkClass}>https://myaccount.google.com/permissions</a>{' '}
                        ou depuis les paramètres d&apos;accès des applications tierces de son compte YouTube. Pour faire
                        supprimer les jetons, voir <Link href="/studio/data-deletion" className={linkClass}>la page de suppression des données</Link>.
                    </li>
                </ul>
                <p>
                    En utilisant Omniventus Studio, l&apos;utilisateur accepte les{' '}
                    <a href="https://www.youtube.com/t/terms" className={linkClass}>Conditions d&apos;utilisation de YouTube</a>{' '}
                    (YouTube Terms of Service) et les{' '}
                    <a href="https://policies.google.com/privacy" className={linkClass}>Règles de confidentialité de Google</a>{' '}
                    (Google Privacy Policy).
                </p>
                <p>
                    L&apos;utilisation et le transfert à toute autre application des informations reçues des API Google
                    par Omniventus Studio respectent la{' '}
                    <a href="https://developers.google.com/terms/api-services-user-data-policy" className={linkClass}>Google API Services User Data Policy</a>,
                    y compris les exigences « Limited Use ».
                </p>
            </Section>
        </div>

        <Section title="7. Retirer l'accès et supprimer ses données">
            <p>
                La marque peut retirer l&apos;accès à tout moment depuis Meta Business (Paramètres, Intégrations
                professionnelles), LinkedIn (Paramètres, Données, Applications autorisées) ou Google (voir la section 6). Pour faire supprimer ses
                données, voir <Link href="/studio/data-deletion" className="text-blue-400 hover:text-blue-300">la page de suppression des données</Link>.
            </p>
        </Section>

        <Section title="8. Vos droits">
            <p>
                Conformément au RGPD, vous disposez d&apos;un droit d&apos;accès, de rectification, d&apos;effacement,
                de limitation, d&apos;opposition et de portabilité. Écrivez à <Mail />. Vous pouvez aussi saisir la CNIL
                (cnil.fr).
            </p>
        </Section>

        <Section title="9. Modifications">
            <p>Nous mettons cette politique à jour à chaque évolution du service ; la date en haut de page fait foi.</p>
        </Section>
    </>
);

const en = (
    <>
        <p>
            Omniventus Studio is the tool {COMPANY.name} uses to prepare and publish content (videos, images, carousels,
            stories) on the Facebook Pages, Instagram professional accounts, LinkedIn Pages and YouTube channels of the
            brands that authorized it. This policy explains what data the tool processes and why.
        </p>

        <Section title="1. Data controller">
            <p>
                {COMPANY.name}, SIREN {COMPANY.siren}, {COMPANY.address}. Contact: <Mail />.
            </p>
        </Section>

        <Section title="2. Data we process">
            <ul className={list}>
                <li>The IDs and names of the Pages and accounts the brand connects.</li>
                <li>The access tokens issued by Meta, LinkedIn and Google during authorization.</li>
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

        <div id="data-protection" className="scroll-mt-24">
            <Section title="4. Data protection and security">
                <p>
                    Authorization tokens and data received from APIs, including Google user data, are treated as sensitive
                    data and protected as follows:
                </p>
                <ul className={list}>
                    <li>
                        <strong>Encryption in transit:</strong> all exchanges with the Google / YouTube, Meta and LinkedIn
                        APIs use HTTPS (TLS).
                    </li>
                    <li>
                        <strong>Encryption at rest:</strong> Google tokens are stored only on the Omniventus
                        operator&apos;s workstation, whose disk is fully encrypted. They are not included in any backup.
                        Meta and LinkedIn tokens are stored on the same workstation and, for scheduled posts, in
                        Cloudflare&apos;s encrypted secret store.
                    </li>
                    <li>
                        <strong>Access control:</strong> only the operator has access to this workstation and to the tokens.
                        Google token files are restricted to the operator&apos;s password-protected user account. The
                        accounts used to run the service are protected by two-factor authentication.
                    </li>
                    <li>
                        <strong>Least privilege:</strong> the tool requests only the permissions the service needs. It never
                        receives the passwords of connected accounts.
                    </li>
                    <li>
                        <strong>Incident response:</strong> if a token is compromised, we revoke it as soon as we discover
                        it, delete the affected files and notify the brand by email within 72 hours.
                    </li>
                </ul>
                <h4 className="font-bold text-white">Retention and deletion</h4>
                <ul className={list}>
                    <li>
                        Google tokens and YouTube data are kept for as long as the brand entrusts us with its channel, then
                        deleted within 7 days of the end of the contract, the revocation of access or a deletion request.
                    </li>
                    <li>Media uploaded for publication are deleted 7 days after being published.</li>
                    <li>
                        The rest of the publication history is deleted no later than 12 months after the relationship with
                        the brand ends, or earlier on request.
                    </li>
                </ul>
            </Section>
        </div>

        <Section title="5. Service providers">
            <p>
                We do not sell or rent any data and run no advertising. Data passes through the providers the service
                requires: Meta, LinkedIn and Google / YouTube (publishing), Cloudflare (temporary media storage), Google (backup of
                production files), Anthropic (AI assistant preparing the posts) and Discord (internal notifications).
            </p>
        </Section>

        <div id="youtube" className="scroll-mt-24">
            <Section title="6. Google / YouTube">
                <p>
                    This section applies when a YouTube channel owner authorizes Omniventus Studio through Google sign-in.
                </p>
                <ul className={list}>
                    <li>
                        <strong>Google data accessed:</strong> the ID and name of the authorized YouTube channel, and
                        the metadata of its videos and playlists (IDs, titles, descriptions, thumbnails, privacy status). No watch history,
                        subscriber or analytics data is accessed. Scopes requested: <code>youtube.upload</code> and{' '}
                        <code>youtube</code>.
                    </li>
                    <li>
                        <strong>Use:</strong> only to upload and organize the videos produced for the channel owner, after
                        human approval. Videos are published as unlisted; a replaced version is renamed and filed into a
                        private review playlist.
                    </li>
                    <li>
                        <strong>Storage:</strong> Google authorization tokens are kept on the operator&apos;s encrypted
                        workstation, are never shared, and are protected as described in{' '}
                        <a href="#data-protection" className={linkClass}>section 4</a>. Google data is not sold, not used for advertising and not used to
                        train AI models.
                    </li>
                    <li>
                        <strong>Revocation:</strong> the channel owner can revoke access at any time at{' '}
                        <a href="https://myaccount.google.com/permissions" className={linkClass}>https://myaccount.google.com/permissions</a>{' '}
                        or from the third-party app access settings of their YouTube account. To have the tokens deleted,
                        see <Link href="/studio/data-deletion" className={linkClass}>the data deletion page</Link>.
                    </li>
                </ul>
                <p>
                    By using Omniventus Studio, users agree to the{' '}
                    <a href="https://www.youtube.com/t/terms" className={linkClass}>YouTube Terms of Service</a> and the{' '}
                    <a href="https://policies.google.com/privacy" className={linkClass}>Google Privacy Policy</a>.
                </p>
                <p>
                    Omniventus Studio&apos;s use and transfer to any other app of information received from Google APIs
                    will adhere to the{' '}
                    <a href="https://developers.google.com/terms/api-services-user-data-policy" className={linkClass}>Google API Services User Data Policy</a>,
                    including the Limited Use requirements.
                </p>
            </Section>
        </div>

        <Section title="7. Revoking access and deleting data">
            <p>
                The brand can revoke access at any time from Meta Business (Settings, Business integrations) or LinkedIn
                (Settings, Data privacy, Permitted services) or Google (see section 6). To have data deleted, see{' '}
                <Link href="/studio/data-deletion" className="text-blue-400 hover:text-blue-300">the data deletion page</Link>.
            </p>
        </Section>

        <Section title="8. Your rights">
            <p>
                Under the GDPR you have the right to access, rectify, erase, restrict, object to and port your data.
                Write to <Mail />. You may also lodge a complaint with the CNIL (cnil.fr).
            </p>
        </Section>

        <Section title="9. Changes">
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
