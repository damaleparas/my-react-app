// use the same file path as your original login file (e.g. apps/web/app/login/page.tsx)
// This is a client component that fakes login and redirects to /dashboard

'use client';

import { useEffect } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useUser } from '@/hooks/useUser';
import { useOAuth } from '@/hooks/useOAuth';
import { toast } from 'sonner';

export default function LoginPage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const returnUrl = searchParams?.get('returnUrl') || '/dashboard';

  // These hooks are from your original app; call their setters to simulate a login
  const { setName, setEmail, setAccessToken } = useUser() ?? {};
  const {
    setNotionConnection,
    setAtlassianMCPConnection,
    setGitHubConnection,
    setFigmaConnection,
  } = useOAuth() ?? {};

  useEffect(() => {
    // 1) Set fake user info (components that read these will see a logged-in user)
    try {
      setName && setName('Demo User');
      setEmail && setEmail('demo@example.com');
      setAccessToken && setAccessToken('fake_token_123');
    } catch (e) {
      // ignore if hooks shape differs
      // console.warn('Could not set user via useUser hook', e);
    }

    // 2) Clear / reset any OAuth/integration state (optional)
    try {
      setNotionConnection && setNotionConnection(null);
      setAtlassianMCPConnection && setAtlassianMCPConnection(null);
      setGitHubConnection && setGitHubConnection(null);
      setFigmaConnection && setFigmaConnection(null);
    } catch (e) {
      // ignore if hooks shape differs
    }

    // 3) Show a toast (optional)
    try {
      toast && toast.success && toast.success('Logged in as Demo User');
    } catch {}

    // 4) Redirect to dashboard (or returnUrl)
    const t = setTimeout(() => {
      router.push(returnUrl);
    }, 120);

    return () => clearTimeout(t);
  }, [
    router,
    returnUrl,
    setName,
    setEmail,
    setAccessToken,
    setNotionConnection,
    setAtlassianMCPConnection,
    setGitHubConnection,
    setFigmaConnection,
  ]);

  return <p>Redirecting to dashboard...</p>;
}
