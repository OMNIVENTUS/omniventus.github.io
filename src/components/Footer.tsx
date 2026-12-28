'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { siteConfig } from '@/config/site-config';

export function Footer() {
    // Les pages /studio ont leur propre pied de page, en cours de validation Google.
    const isStudio = usePathname().startsWith('/studio');

    return (
        <footer className="py-4 text-center text-sm text-gray-400">
            <p>
                Made by{' '}
                <motion.a
                    href={siteConfig.author.social.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-400 hover:text-blue-300 transition-colors"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                >
                    {siteConfig.author.name}
                </motion.a>
            </p>
            {!isStudio && (
                <p className="mt-2">
                    <Link href="/actualites" className="text-blue-400 hover:text-blue-300 transition-colors">
                        Recevoir nos actualités
                    </Link>
                </p>
            )}
        </footer>
    );
} 