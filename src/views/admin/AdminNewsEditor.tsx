'use client';

import { useRouter, useParams } from 'next/navigation';
import { SolarIcon } from '@/components/ui/Icon';
import { AdvancedNewsEditor } from '@/components/admin/AdvancedNewsEditor';
import { useNewsById, useCreateNews, useUpdateNews } from '@/hooks/useNews';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { NewsFormData } from '@/types/news';

export default function AdminNewsEditor() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { toast } = useToast();
  const { user } = useAuth();

  const isEditing = !!id;
  const { data: existingNews, isLoading: loadingNews } = useNewsById(id || '');
  const createNews = useCreateNews();
  const updateNews = useUpdateNews();

  const handleSave = async (data: NewsFormData) => {
    try {
      if (isEditing && id) {
        await updateNews.mutateAsync({ id, news: data });
        toast({
          title: 'Sucesso',
          description: 'Notícia atualizada com sucesso!'
        });
        router.push('/admin/noticias');
      } else {
        if (!user?.id) {
          toast({
            title: 'Erro',
            description: 'Sessão expirada. Faça login novamente.',
            variant: 'destructive'
          });
          router.push('/auth');
          return;
        }
        const userName = user?.user_metadata?.name || user?.email?.split('@')[0] || 'Admin';
        await createNews.mutateAsync({
          news: data,
          userId: user.id,
          userName
        });
        toast({
          title: 'Sucesso',
          description: 'Notícia criada com sucesso!'
        });
        router.push('/admin/noticias');
      }
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Erro ao salvar notícia. Tente novamente.',
        variant: 'destructive'
      });
    }
  };

  if (isEditing && loadingNews) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <SolarIcon name="loader-2" className="w-8 h-8 animate-spin text-ajax-purple" />
      </div>
    );
  }

  const authorName = user?.user_metadata?.name || user?.email?.split('@')[0] || 'Admin';

  return (
    <div className="min-h-screen bg-gradient-to-b from-ajax-surface to-ajax-white dark:from-ajax-black dark:to-ajax-black pt-24 pb-12">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back button */}
        <button
          onClick={() => router.push('/admin/noticias')}
          className="inline-flex items-center gap-2 text-sm text-ajax-black/60 dark:text-ajax-white/50 hover:text-ajax-purple transition-colors mb-6"
        >
          <SolarIcon name="arrow-left" className="w-4 h-4" />
          Voltar para lista
        </button>

        {/* Header */}
        <div className="mb-6">
          <h1 className="text-3xl font-bold text-ajax-black dark:text-ajax-white">
            {isEditing ? 'Editar Notícia' : 'Nova Notícia'}
          </h1>
          <p className="text-ajax-black/60 dark:text-ajax-white/50 mt-1">
            {isEditing
              ? 'Atualize as informações da notícia'
              : 'Crie uma nova notícia para o blog'}
          </p>
        </div>

        {/* Editor */}
        <div className="bg-ajax-surface dark:bg-ajax-depth border border-ajax-black/15 dark:border-white/15 p-6">
          <AdvancedNewsEditor
            initialData={existingNews ? {
              title: existingNews.title,
              slug: existingNews.slug,
              excerpt: existingNews.excerpt || '',
              content: existingNews.content,
              meta_title: existingNews.meta_title || '',
              meta_description: existingNews.meta_description || '',
              featured_image: existingNews.featured_image || '',
              status: existingNews.status,
              tags: existingNews.tags,
              category: existingNews.category || '',
              priority: existingNews.priority || 0,
              is_featured: existingNews.is_featured || false,
              scheduled_at: existingNews.scheduled_at || '',
            } : undefined}
            onSave={handleSave}
            isLoading={createNews.isPending || updateNews.isPending}
            authorName={authorName}
          />
        </div>
      </div>
    </div>
  );
}
