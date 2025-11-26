
'use client';

import { useRouter } from 'next/navigation';
import { useEffect } from 'react';

// This page is no longer used for the application form.
// We redirect users to the homepage.
export default function ApplyPageRedirect() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/');
  }, [router]);

  return (
    <div className="container mx-auto max-w-4xl py-12 px-4 text-center">
        <p>Redirection...</p>
    </div>
    );
}
