'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { SolarIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useAllNews, useDeleteNews, useUpdateNews } from '@/hooks/useNews';
import { useToast } from '@/hooks/use-toast';
import { News, NEWS_CATEGORIES } from '@/types/news';
import { cn } from '@/lib/utils';

export default function AdminNews() {
  const router = useRouter();
  const { toast } = useToast();
  const { data: news, isLoading } = useAllNews();
  const deleteNews = useDeleteNews();
  const updateNews = useUpdateNews();

  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<string>('all');

  const filteredNews = news?.filter(item => {
    const matchesSearch = item.title.toLowerCase().includes(search.toLowerCase());
    const matchesStatus = statusFilter === 'all' || item.status === statusFilter;
    const matchesCategory = categoryFilter === 'all' || item.category === categoryFilter;
    return matchesSearch && matchesStatus && matchesCategory;
  });

  // Separate featured and regular news
  const featuredNews = filteredNews?.filter(item => item.is_featured) || [];
  const regularNews = filteredNews?.filter(item => !item.is_featured) || [];

  const handleDelete = async (item: News) => {
    if (!confirm(`Tem certeza que deseja excluir "${item.title}"?`)) {
      return;
    }

    try {
      await deleteNews.mutateAsync(item.id);
      toast({
        title: 'Sucesso',
        description: 'Notícia excluída com sucesso!'
      });
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Erro ao excluir notícia.',
        variant: 'destructive'
      });
    }
  };

  const toggleFeatured = async (item: News) => {
    try {
      await updateNews.mutateAsync({
        id: item.id,
        news: {
          is_featured: !item.is_featured,
          priority: !item.is_featured ? 1 : 0
        }
      });
      toast({
        title: 'Sucesso',
        description: item.is_featured ? 'Notícia removida dos destaques' : 'Notícia adicionada aos destaques!'
      });
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Erro ao atualizar notícia.',
        variant: 'destructive'
      });
    }
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric'
    });
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      draft: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
      published: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
      archived: 'bg-ajax-surface dark:bg-ajax-depth text-ajax-black/80 dark:text-ajax-white/50',
    };
    const labels = {
      draft: 'Rascunho',
      published: 'Publicado',
      archived: 'Arquivado',
    };
    return (
      <span className={`px-2 py-1 text-xs font-medium rounded-full ${styles[status as keyof typeof styles]}`}>
        {labels[status as keyof typeof labels]}
      </span>
    );
  };

  const getCategoryLabel = (category: string | null) => {
    if (!category) return '-';
    const cat = NEWS_CATEGORIES.find(c => c.value === category);
    return cat?.label || category;
  };

  const renderNewsRow = (item: News) => (
    <tr key={item.id} className={cn(
      "hover:bg-ajax-surface dark:hover:bg-ajax-depth transition-colors",
      item.is_featured && "bg-yellow-50/50 dark:bg-yellow-900/10"
    )}>
      <td className="px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="relative">
            {item.featured_image ? (
              <img
                src={item.featured_image}
                alt=""
                className="w-14 h-14 rounded-lg object-cover"
              />
            ) : (
              <div className="w-14 h-14 rounded-lg bg-ajax-purple/10 dark:bg-ajax-purple/20 flex items-center justify-center">
                <SolarIcon name="newspaper" className="w-6 h-6 text-ajax-purple" />
              </div>
            )}
            {item.is_featured && (
              <span className="absolute -top-1 -right-1 p-1 rounded-full bg-yellow-500 text-white">
                <SolarIcon name="star" className="w-3 h-3 fill-current" />
              </span>
            )}
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <p className="font-medium text-ajax-black dark:text-ajax-white line-clamp-1">
                {item.title}
              </p>
              {item.is_featured && item.priority > 0 && (
                <span className="flex items-center gap-0.5 px-1.5 py-0.5 text-[10px] font-semibold rounded bg-ajax-purple/10 dark:bg-ajax-purple/20 text-ajax-purple dark:text-ajax-purple">
                  <SolarIcon name="trending-up" className="w-3 h-3" />
                  {item.priority}
                </span>
              )}
            </div>
            <div className="flex items-center gap-2 mt-0.5">
              <p className="text-xs text-ajax-black/55 dark:text-ajax-white/55 truncate max-w-[200px]">
                /noticias/{item.slug}
              </p>
              {item.category && (
                <span className="px-1.5 py-0.5 text-[10px] font-medium rounded bg-ajax-surface dark:bg-ajax-depth text-ajax-black/60 dark:text-ajax-white/50">
                  {getCategoryLabel(item.category)}
                </span>
              )}
            </div>
          </div>
        </div>
      </td>
      <td className="px-6 py-4">
        {getStatusBadge(item.status)}
      </td>
      <td className="px-6 py-4">
        <div className="text-sm text-ajax-black/60 dark:text-ajax-white/50">
          {formatDate(item.created_at)}
        </div>
        {item.reading_time > 0 && (
          <div className="flex items-center gap-1 text-xs text-ajax-black/50 dark:text-ajax-white/50 mt-0.5">
            <SolarIcon name="clock" className="w-3 h-3" />
            {item.reading_time} min
          </div>
        )}
      </td>
      <td className="px-6 py-4">
        <div className="flex items-center justify-end gap-1">
          <button
            onClick={() => toggleFeatured(item)}
            className={cn(
              "p-2 rounded-lg transition-colors",
              item.is_featured
                ? "text-yellow-500 bg-yellow-50 dark:bg-yellow-900/20 hover:bg-yellow-100 dark:hover:bg-yellow-900/30"
                : "text-ajax-black/50 dark:text-ajax-white/50 hover:text-yellow-500 hover:bg-ajax-surface dark:hover:bg-ajax-depth"
            )}
            title={item.is_featured ? "Remover destaque" : "Marcar como destaque"}
          >
            <SolarIcon name="star" className={cn("w-4 h-4", item.is_featured && "fill-current")} />
          </button>
          {item.status === 'published' && (
            <a
              href={`/noticias/${item.slug}`}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 text-ajax-black/50 dark:text-ajax-white/50 hover:text-ajax-purple dark:hover:text-ajax-purple hover:bg-ajax-surface dark:hover:bg-ajax-depth rounded-lg transition-colors"
              title="Visualizar"
            >
              <SolarIcon name="eye" className="w-4 h-4" />
            </a>
          )}
          <button
            onClick={() => navigate(`/admin/noticias/editor/${item.id}`)}
            className="p-2 text-ajax-black/50 dark:text-ajax-white/50 hover:text-ajax-purple dark:hover:text-ajax-purple hover:bg-ajax-surface dark:hover:bg-ajax-depth rounded-lg transition-colors"
            title="Editar"
          >
            <SolarIcon name="edit" className="w-4 h-4" />
          </button>
          <button
            onClick={() => handleDelete(item)}
            className="p-2 text-ajax-black/50 dark:text-ajax-white/50 hover:text-red-600 dark:hover:text-red-400 hover:bg-ajax-surface dark:hover:bg-ajax-depth rounded-lg transition-colors"
            title="Excluir"
          >
            <SolarIcon name="trash-2" className="w-4 h-4" />
          </button>
        </div>
      </td>
    </tr>
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-ajax-surface to-ajax-white dark:from-ajax-black dark:to-ajax-black pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-ajax-black dark:text-ajax-white">
              Gerenciar Notícias
            </h1>
            <p className="text-ajax-black/60 dark:text-ajax-white/50 mt-1">
              {news?.length || 0} notícias • {featuredNews.length} em destaque
            </p>
          </div>
          <Button
            onClick={() => router.push('/admin/noticias/editor')}
            className="gap-2 bg-ajax-purple hover:bg-ajax-purple/90"
          >
            <SolarIcon name="plus" className="w-4 h-4" />
            Nova Notícia
          </Button>
        </div>

        {/* Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <SolarIcon name="search" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-ajax-black/50 dark:text-ajax-white/50" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar por título..."
              className="pl-10"
            />
          </div>
          <div className="flex gap-2">
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-36">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos Status</SelectItem>
                <SelectItem value="draft">Rascunho</SelectItem>
                <SelectItem value="published">Publicado</SelectItem>
                <SelectItem value="archived">Arquivado</SelectItem>
              </SelectContent>
            </Select>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas Categorias</SelectItem>
                {NEWS_CATEGORIES.map(cat => (
                  <SelectItem key={cat.value} value={cat.value}>
                    {cat.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Table */}
        <div className="bg-ajax-white dark:bg-ajax-depth rounded-2xl border border-ajax-black/15 dark:border-white/15 overflow-hidden">
          {isLoading ? (
            <div className="flex items-center justify-center py-20">
              <SolarIcon name="loader-2" className="w-8 h-8 animate-spin text-ajax-purple" />
            </div>
          ) : filteredNews && filteredNews.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-ajax-surface dark:bg-ajax-depth">
                  <tr>
                    <th className="text-left px-6 py-4 text-sm font-medium text-ajax-black/55 dark:text-ajax-white/55">
                      Notícia
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-ajax-black/55 dark:text-ajax-white/55">
                      Status
                    </th>
                    <th className="text-left px-6 py-4 text-sm font-medium text-ajax-black/55 dark:text-ajax-white/55">
                      Data
                    </th>
                    <th className="text-right px-6 py-4 text-sm font-medium text-ajax-black/55 dark:text-ajax-white/55">
                      Ações
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ajax-black/15 dark:divide-white/15">
                  {/* Featured news first */}
                  {featuredNews.length > 0 && (
                    <>
                      <tr>
                        <td colSpan={5} className="px-6 py-2 bg-yellow-50/50 dark:bg-yellow-900/10">
                          <div className="flex items-center gap-2 text-xs font-semibold text-yellow-700 dark:text-yellow-400">
                            <SolarIcon name="star" className="w-3.5 h-3.5 fill-current" />
                            DESTAQUES ({featuredNews.length})
                          </div>
                        </td>
                      </tr>
                      {featuredNews.map(renderNewsRow)}
                    </>
                  )}
                  {/* Regular news */}
                  {regularNews.length > 0 && (
                    <>
                      {featuredNews.length > 0 && (
                        <tr>
                          <td colSpan={5} className="px-6 py-2 bg-ajax-surface/50 dark:bg-ajax-depth/50">
                            <div className="flex items-center gap-2 text-xs font-semibold text-ajax-black/55 dark:text-ajax-white/55">
                              <SolarIcon name="newspaper" className="w-3.5 h-3.5" />
                              OUTRAS NOTÍCIAS ({regularNews.length})
                            </div>
                          </td>
                        </tr>
                      )}
                      {regularNews.map(renderNewsRow)}
                    </>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-20">
              <SolarIcon name="newspaper" className="w-16 h-16 mx-auto text-ajax-black/30 dark:text-ajax-white/30 mb-4" />
              <h3 className="text-xl font-semibold text-ajax-black/70 dark:text-ajax-white/70 mb-2">
                Nenhuma notícia encontrada
              </h3>
              <p className="text-ajax-black/55 dark:text-ajax-white/55 mb-6">
                {search || statusFilter !== 'all' || categoryFilter !== 'all'
                  ? 'Tente ajustar os filtros.'
                  : 'Crie sua primeira notícia!'}
              </p>
              {!search && statusFilter === 'all' && categoryFilter === 'all' && (
                <Button
                  onClick={() => router.push('/admin/noticias/editor')}
                  className="gap-2 bg-ajax-purple hover:bg-ajax-purple/90"
                >
                  <SolarIcon name="plus" className="w-4 h-4" />
                  Nova Notícia
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
