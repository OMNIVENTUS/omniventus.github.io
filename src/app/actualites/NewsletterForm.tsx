'use client';

import Link from 'next/link';
import { useState } from 'react';

// Application Web Google Apps Script liee au Sheet prive des inscriptions. Cette adresse est publique par nature.
// Garder la forme /a/macros/omniventus.com/ : l'autre echoue dans un navigateur connecte a plusieurs comptes Google.
const SCRIPT_URL =
    'https://script.google.com/a/macros/omniventus.com/s/AKfycbxn941nUOX9b5OfbQqhSvTzRbS3N06dXGrN-Tw6zCTAUHRuvAS03ilq9h2Zcxgpn1Yi/exec';
// A changer avec le texte de la case : c'est la preuve de ce qui a ete accepte.
const CONSENT_TEXT_VERSION = 'actualites-v1-2026-12-30';

const errors = {
    email: 'Saisissez une adresse e-mail valide, par exemple nom@exemple.fr.',
    consent: 'Cochez la case pour vous inscrire : nous avons besoin de votre accord pour vous écrire.',
    server: "Votre inscription n'a pas pu être enregistrée. Réessayez dans un instant ou écrivez à contact@omniventus.com.",
};

export function NewsletterForm() {
    const [status, setStatus] = useState<'idle' | 'sending' | 'success'>('idle');
    const [error, setError] = useState<keyof typeof errors | null>(null);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (status === 'sending') return;
        const form = event.currentTarget;
        const data = new FormData(form);
        const email = String(data.get('email')).trim();
        const consent = data.get('consent') === 'on';

        const invalid = !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'email' : !consent ? 'consent' : null;
        setError(invalid);
        if (invalid) {
            form.querySelector<HTMLInputElement>(`[name=${invalid}]`)?.focus();
            return;
        }

        setStatus('sending');
        try {
            // text/plain : requete simple, sans pre-controle CORS (Apps Script n'y repond pas).
            const response = await fetch(SCRIPT_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'text/plain;charset=utf-8' },
                body: JSON.stringify({
                    email,
                    consent,
                    consent_text_version: CONSENT_TEXT_VERSION,
                    source: 'omniventus.com/actualites',
                    website: data.get('website'),
                }),
            });
            const result = await response.json();
            // Meme message si deja_inscrit : ne pas reveler qu'une adresse est dans la liste.
            if (result.ok) {
                setStatus('success');
                return;
            }
            setError(result.error === 'email_invalide' ? 'email' : 'server');
        } catch {
            setError('server');
        }
        setStatus('idle');
    };

    const sending = status === 'sending';

    return (
        <div className="mx-auto w-full max-w-[540px] rounded-2xl border border-gray-700 bg-gray-800/50 p-6 shadow-2xl shadow-blue-500/20 sm:p-8">
            <h2 className="text-2xl font-bold text-white">Recevoir les actualités d&apos;Omniventus</h2>

            <div role="status">
                {status === 'success' && (
                    <p className="mt-6 rounded-xl border border-green-500/40 bg-green-500/10 p-4 text-green-300">
                        <strong className="block text-white">Inscription enregistrée.</strong>
                        Vous recevrez un e-mail de confirmation avant nos premières actualités.
                    </p>
                )}
            </div>

            {status !== 'success' && (
                <form method="post" noValidate onSubmit={handleSubmit} className="mt-6 space-y-6">
                    <div>
                        <label htmlFor="email" className="mb-2 block font-medium text-white">
                            Adresse e-mail
                        </label>
                        <input
                            id="email"
                            name="email"
                            type="email"
                            autoComplete="email"
                            required
                            maxLength={254}
                            placeholder="nom@exemple.fr"
                            aria-invalid={error === 'email'}
                            aria-describedby={error === 'email' ? 'form-error' : undefined}
                            className="w-full rounded-lg border border-gray-600 bg-gray-900 px-4 py-3 text-white placeholder:text-gray-500 focus:border-blue-400 focus:outline-none focus:ring-2 focus:ring-blue-400"
                        />
                    </div>

                    <label className="flex cursor-pointer gap-3 text-sm leading-relaxed">
                        <input
                            name="consent"
                            type="checkbox"
                            aria-invalid={error === 'consent'}
                            aria-describedby={error === 'consent' ? 'form-error' : undefined}
                            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-blue-500"
                        />
                        <span>
                            J&apos;accepte de recevoir par e-mail les actualités d&apos;Omniventus : lancements de
                            produits, nouveautés et offres liées à ses produits et services. Je peux retirer mon
                            consentement et me désinscrire à tout moment via le lien présent dans chaque e-mail.
                        </span>
                    </label>

                    {/* Piege a robots, invisible pour les visiteurs */}
                    <div aria-hidden="true" className="absolute left-[-9999px]">
                        <input name="website" type="text" tabIndex={-1} autoComplete="off" />
                    </div>

                    {error && (
                        <p id="form-error" role="alert" className="rounded-lg border border-red-500/40 bg-red-500/10 p-3 text-sm text-red-300">
                            {errors[error]}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={sending}
                        className="w-full rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-300 disabled:cursor-wait disabled:opacity-60"
                    >
                        {sending ? 'Inscription en cours…' : "Je m'inscris"}
                    </button>

                    <p className="text-sm text-gray-400">
                        Omniventus enregistre votre adresse et votre accord pour vous envoyer ses actualités.{' '}
                        <Link href="/confidentialite" className="text-blue-400 underline hover:text-blue-300">
                            Politique de confidentialité
                        </Link>
                    </p>
                </form>
            )}
        </div>
    );
}
