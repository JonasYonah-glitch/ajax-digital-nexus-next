'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { SolarIcon } from '@/components/ui/Icon';
import { useIsAdmin } from '@/hooks/useIsAdmin';
import { useAuth } from '@/hooks/useAuth';
import { toast } from '@/hooks/use-toast';

interface AdminProtectedRouteProps {
  children: React.ReactNode;
}

export function AdminProtectedRoute({ children }: AdminProtectedRouteProps) {
  const { loading: authLoading } = useAuth();
  const { isAdmin, isLoading, user } = useIsAdmin();
  const router = useRouter();

  useEffect(() => {
    if (!authLoading && !isLoading) {
      if (!user) {
        router.push('/auth');
      } else if (!isAdmin) {
        toast({
          title: 'Acesso negado',
          description: 'Voce nao tem permissao para acessar esta pagina.',
          variant: 'destructive',
        });
        router.push('/');
      }
    }
  }, [user, isAdmin, authLoading, isLoading, router]);

  if (authLoading || isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <SolarIcon name="loader-2" className="h-8 w-8 animate-spin text-purple-500" />
      </div>
    );
  }

  if (!user || !isAdmin) return null;

  return <>{children}</>;
}
