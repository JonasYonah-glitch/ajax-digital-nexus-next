'use client';

import { useAuth } from './useAuth';
import { useQuery } from '@tanstack/react-query';

export function useIsAdmin() {
  const { user, loading: authLoading } = useAuth();

  const { data: isAdmin = false, isLoading: queryLoading } = useQuery({
    queryKey: ['user-role', user?.id],
    queryFn: async () => {
      if (!user) return false;
      const { checkIsAdmin } = await import('@/services/newsApi');
      return checkIsAdmin(user.id);
    },
    enabled: !!user && !authLoading,
    staleTime: 1000 * 60 * 10, // 10 minutes
  });

  // Consider loading if auth is loading OR if we have a user but query is still loading
  const isLoading = authLoading || (!!user && queryLoading);

  return { isAdmin, isLoading, user };
}
