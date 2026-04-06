'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import * as newsApi from '@/services/newsApi';
import { NewsFormData } from '@/types/news';

// Hook for published news (public) - ordered by featured + priority
export function usePublishedNews(limit = 10, offset = 0) {
  return useQuery({
    queryKey: ['news', 'published', limit, offset],
    queryFn: () => newsApi.getPublishedNews(limit, offset),
    staleTime: 1000 * 60 * 10, // 10 minutes - longer cache for better performance
    gcTime: 1000 * 60 * 30, // Keep in cache for 30 minutes
  });
}

// Hook for featured news only
export function useFeaturedNews(limit = 3) {
  return useQuery({
    queryKey: ['news', 'featured', limit],
    queryFn: () => newsApi.getFeaturedNews(limit),
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
}

// Hook for news by category
export function useNewsByCategory(category: string, limit = 10, offset = 0) {
  return useQuery({
    queryKey: ['news', 'category', category, limit, offset],
    queryFn: () => newsApi.getNewsByCategory(category, limit, offset),
    enabled: !!category,
    staleTime: 1000 * 60 * 10,
    gcTime: 1000 * 60 * 30,
  });
}

// Hook for news by slug (public)
export function useNewsBySlug(slug: string) {
  return useQuery({
    queryKey: ['news', 'slug', slug],
    queryFn: () => newsApi.getNewsBySlug(slug),
    enabled: !!slug,
    staleTime: 1000 * 60 * 15, // Article content cached longer
    gcTime: 1000 * 60 * 60, // 1 hour
  });
}

// Hook for all news (admin)
export function useAllNews() {
  return useQuery({
    queryKey: ['news', 'all'],
    queryFn: newsApi.getAllNews,
    staleTime: 1000 * 60 * 2, // 2 minutes for admin freshness
    gcTime: 1000 * 60 * 10,
  });
}

// Hook for news by ID (admin)
export function useNewsById(id: string) {
  return useQuery({
    queryKey: ['news', 'id', id],
    queryFn: () => newsApi.getNewsById(id),
    enabled: !!id,
  });
}

// Create news mutation
export function useCreateNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ news, userId, userName }: { news: NewsFormData; userId: string; userName: string }) =>
      newsApi.createNews(news, userId, userName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
    },
  });
}

// Update news mutation
export function useUpdateNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ id, news }: { id: string; news: Partial<NewsFormData> }) =>
      newsApi.updateNews(id, news),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
    },
  });
}

// Delete news mutation
export function useDeleteNews() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: newsApi.deleteNews,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['news'] });
    },
  });
}
