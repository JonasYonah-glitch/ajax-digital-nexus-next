'use client';

import { useState, useEffect, useCallback, useRef, lazy, Suspense } from 'react';
import { commands, ICommand } from '@uiw/react-md-editor';
import { LazyMDEditor } from './LazyMDEditor';
import { SolarIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Slider } from '@/components/ui/slider';
import { NewsFormData, NEWS_CATEGORIES, NEWS_TAGS, NEWS_TAGS_BY_CATEGORY, TAG_CATEGORY_LABELS } from '@/types/news';
import { generateSlug, uploadNewsImage } from '@/services/newsApi';
import { useToast } from '@/hooks/use-toast';
import { ImageCropper } from './ImageCropper';
import { NewsPreview } from './NewsPreview';
import { cn } from '@/lib/utils';

interface AdvancedNewsEditorProps {
  initialData?: Partial<NewsFormData>;
  onSave: (data: NewsFormData) => Promise<void>;
  isLoading?: boolean;
  authorName?: string;
}

export function AdvancedNewsEditor({ initialData, onSave, isLoading, authorName = 'Admin' }: AdvancedNewsEditorProps) {
  const { toast } = useToast();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const inlineImageInputRef = useRef<HTMLInputElement>(null);
  const dropZoneRef = useRef<HTMLDivElement>(null);
  const editorRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<NewsFormData>({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    meta_title: '',
    meta_description: '',
    featured_image: '',
    status: 'draft',
    tags: [],
    category: '',
    priority: 0,
    is_featured: false,
    scheduled_at: '',
    ...initialData,
  });

  const [showAllTags, setShowAllTags] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadingInline, setUploadingInline] = useState(false);
  const [activeTab, setActiveTab] = useState<'edit' | 'preview' | 'split'>('edit');
  const [isDragging, setIsDragging] = useState(false);
  const [previewDevice, setPreviewDevice] = useState<'desktop' | 'mobile'>('desktop');

  // Image Cropper State
  const [showCropper, setShowCropper] = useState(false);
  const [imageToCrop, setImageToCrop] = useState<string | null>(null);
  const [originalFile, setOriginalFile] = useState<File | null>(null);

  // Auto-generate slug from title
  useEffect(() => {
    if (!initialData?.slug && formData.title) {
      setFormData(prev => ({
        ...prev,
        slug: generateSlug(formData.title)
      }));
    }
  }, [formData.title, initialData?.slug]);

  // Calculate reading time and word count
  const wordCount = formData.content.split(/\s+/).filter(Boolean).length;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));
  const charCount = formData.content.length;

  const handleChange = useCallback((field: keyof NewsFormData, value: unknown) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  }, []);

  const handleToggleTag = (tagValue: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.includes(tagValue)
        ? prev.tags.filter(tag => tag !== tagValue)
        : [...prev.tags, tagValue]
    }));
  };

  const handleRemoveTag = (tagToRemove: string) => {
    setFormData(prev => ({
      ...prev,
      tags: prev.tags.filter(tag => tag !== tagToRemove)
    }));
  };

  // Get tag label from value
  const getTagLabel = (tagValue: string) => {
    const tag = NEWS_TAGS.find(t => t.value === tagValue);
    return tag?.label || tagValue;
  };

  // Handle file selection for featured image
  const handleFileSelect = useCallback((file: File) => {
    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Erro',
        description: 'Por favor, selecione uma imagem válida.',
        variant: 'destructive'
      });
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      toast({
        title: 'Erro',
        description: 'A imagem deve ter no máximo 10MB.',
        variant: 'destructive'
      });
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setImageToCrop(reader.result as string);
      setOriginalFile(file);
      setShowCropper(true);
    };
    reader.readAsDataURL(file);
  }, [toast]);

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      handleFileSelect(file);
    }
    if (e.target) {
      e.target.value = '';
    }
  };

  // Handle inline image upload (for content)
  const handleInlineImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      toast({
        title: 'Erro',
        description: 'Por favor, selecione uma imagem válida.',
        variant: 'destructive'
      });
      return;
    }

    setUploadingInline(true);
    try {
      const url = await uploadNewsImage(file);
      // Insert markdown image at cursor position or at the end
      const imageMarkdown = `\n![${file.name}](${url})\n`;
      setFormData(prev => ({
        ...prev,
        content: prev.content + imageMarkdown
      }));
      toast({
        title: 'Sucesso',
        description: 'Imagem inserida no conteúdo!'
      });
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Erro ao enviar imagem.',
        variant: 'destructive'
      });
    } finally {
      setUploadingInline(false);
      if (e.target) {
        e.target.value = '';
      }
    }
  };

  const handleCropComplete = async (croppedBlob: Blob) => {
    setShowCropper(false);
    setUploading(true);

    try {
      const fileName = originalFile?.name || 'cropped-image.jpg';
      const file = new File([croppedBlob], fileName, { type: 'image/jpeg' });

      const url = await uploadNewsImage(file);
      setFormData(prev => ({ ...prev, featured_image: url }));
      toast({
        title: 'Sucesso',
        description: 'Imagem enviada com sucesso!'
      });
    } catch (error) {
      toast({
        title: 'Erro',
        description: 'Erro ao enviar imagem.',
        variant: 'destructive'
      });
    } finally {
      setUploading(false);
      setImageToCrop(null);
      setOriginalFile(null);
    }
  };

  const handleCropCancel = () => {
    setShowCropper(false);
    setImageToCrop(null);
    setOriginalFile(null);
  };

  // Drag and drop
  const handleDragEnter = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!dropZoneRef.current?.contains(e.relatedTarget as Node)) {
      setIsDragging(false);
    }
  }, []);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  }, []);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFileSelect(files[0]);
    }
  }, [handleFileSelect]);

  const handleReEditImage = useCallback(() => {
    if (formData.featured_image) {
      setImageToCrop(formData.featured_image);
      setOriginalFile(null);
      setShowCropper(true);
    }
  }, [formData.featured_image]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.title.trim()) {
      toast({
        title: 'Erro',
        description: 'O título é obrigatório.',
        variant: 'destructive'
      });
      return;
    }

    if (!formData.content.trim()) {
      toast({
        title: 'Erro',
        description: 'O conteúdo é obrigatório.',
        variant: 'destructive'
      });
      return;
    }

    await onSave(formData);
  };

  // Custom command for image upload
  const imageUploadCommand: ICommand = {
    name: 'image-upload',
    keyCommand: 'image-upload',
    buttonProps: { 'aria-label': 'Inserir imagem', title: 'Inserir imagem' },
    icon: (
      <span className="flex items-center gap-1">
        <SolarIcon name="image-plus" className="w-4 h-4" />
      </span>
    ),
    execute: () => {
      inlineImageInputRef.current?.click();
    },
  };

  return (
    <>
      {/* Image Cropper Modal */}
      {showCropper && imageToCrop && (
        <ImageCropper
          image={imageToCrop}
          onCropComplete={handleCropComplete}
          onCancel={handleCropCancel}
          defaultAspectRatio={1200 / 630}
        />
      )}

      {/* Hidden file input for inline images */}
      <input
        ref={inlineImageInputRef}
        type="file"
        className="hidden"
        accept="image/*"
        onChange={handleInlineImageUpload}
      />

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Header Actions */}
        <div className="flex items-center justify-between gap-4 sticky top-20 z-20 bg-white/95 dark:bg-ajax-black/95 backdrop-blur-lg py-4 px-6 -mx-6 border-b border-ajax-black/15 dark:border-white/15 shadow-sm">
          <div className="flex items-center gap-4">
            {/* Status */}
            <Select
              value={formData.status}
              onValueChange={(value) => handleChange('status', value)}
            >
              <SelectTrigger className="w-36">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="draft">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-yellow-500" />
                    Rascunho
                  </span>
                </SelectItem>
                <SelectItem value="published">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-green-500" />
                    Publicado
                  </span>
                </SelectItem>
                <SelectItem value="archived">
                  <span className="flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-ajax-black/55 dark:bg-ajax-white/55" />
                    Arquivado
                  </span>
                </SelectItem>
              </SelectContent>
            </Select>

            {/* Featured toggle */}
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-ajax-surface dark:bg-ajax-depth">
              <SolarIcon name="star" className={cn("w-4 h-4", formData.is_featured ? "text-yellow-500 fill-yellow-500" : "text-ajax-black/50 dark:text-ajax-white/50")} />
              <span className="text-sm text-ajax-black/60 dark:text-ajax-white/70">Destaque</span>
              <Switch
                checked={formData.is_featured}
                onCheckedChange={(checked) => handleChange('is_featured', checked)}
              />
            </div>

            {/* Stats */}
            <div className="hidden md:flex items-center gap-4 text-sm text-ajax-black/55 dark:text-ajax-white/55">
              <span className="flex items-center gap-1">
                <SolarIcon name="file-text" className="w-4 h-4" />
                {wordCount} palavras
              </span>
              <span className="flex items-center gap-1">
                <SolarIcon name="clock" className="w-4 h-4" />
                {readingTime} min leitura
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* View mode tabs */}
            <div className="hidden md:flex items-center bg-ajax-surface dark:bg-ajax-depth rounded-lg p-1">
              <button
                type="button"
                onClick={() => setActiveTab('edit')}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                  activeTab === 'edit'
                    ? "bg-white dark:bg-ajax-depth text-ajax-black dark:text-white shadow-sm"
                    : "text-ajax-black/60 dark:text-ajax-white/50 hover:text-ajax-black dark:hover:text-white"
                )}
              >
                Editar
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('split')}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                  activeTab === 'split'
                    ? "bg-white dark:bg-ajax-depth text-ajax-black dark:text-white shadow-sm"
                    : "text-ajax-black/60 dark:text-ajax-white/50 hover:text-ajax-black dark:hover:text-white"
                )}
              >
                <SolarIcon name="layout" className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('preview')}
                className={cn(
                  "px-3 py-1.5 text-sm font-medium rounded-md transition-colors",
                  activeTab === 'preview'
                    ? "bg-white dark:bg-ajax-depth text-ajax-black dark:text-white shadow-sm"
                    : "text-ajax-black/60 dark:text-ajax-white/50 hover:text-ajax-black dark:hover:text-white"
                )}
              >
                <SolarIcon name="eye" className="w-4 h-4" />
              </button>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="gap-2 bg-ajax-purple hover:bg-ajax-purple/90"
            >
              {isLoading ? (
                <SolarIcon name="loader-2" className="w-4 h-4 animate-spin" />
              ) : (
                <SolarIcon name="save" className="w-4 h-4" />
              )}
              Salvar
            </Button>
          </div>
        </div>

        {/* Main Content Area */}
        <div className={cn(
          "grid gap-6",
          activeTab === 'split' ? "lg:grid-cols-2" : "grid-cols-1"
        )}>
          {/* Editor Panel */}
          {(activeTab === 'edit' || activeTab === 'split') && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Main Content */}
                <div className="lg:col-span-2 space-y-6">
                  {/* Title */}
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-base font-semibold">Título *</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => handleChange('title', e.target.value)}
                      placeholder="Digite um título atraente..."
                      className="text-xl font-semibold h-14"
                    />
                  </div>

                  {/* Slug & Category Row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="slug">URL (Slug)</Label>
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-ajax-black/55 dark:text-ajax-white/55 whitespace-nowrap">/noticias/</span>
                        <Input
                          id="slug"
                          value={formData.slug}
                          onChange={(e) => handleChange('slug', e.target.value)}
                          placeholder="url-da-noticia"
                        />
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Categoria</Label>
                      <Select
                        value={formData.category}
                        onValueChange={(value) => handleChange('category', value)}
                      >
                        <SelectTrigger>
                          <SelectValue placeholder="Selecione uma categoria" />
                        </SelectTrigger>
                        <SelectContent>
                          {NEWS_CATEGORIES.map((cat) => (
                            <SelectItem key={cat.value} value={cat.value}>
                              {cat.label}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  {/* Excerpt */}
                  <div className="space-y-2">
                    <Label htmlFor="excerpt">Resumo / Subtítulo</Label>
                    <Textarea
                      id="excerpt"
                      value={formData.excerpt}
                      onChange={(e) => handleChange('excerpt', e.target.value)}
                      placeholder="Uma breve descrição que aparece na listagem e redes sociais..."
                      rows={2}
                      className="resize-none"
                    />
                  </div>

                  {/* Content Editor */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <Label className="text-base font-semibold">Conteúdo *</Label>
                      <div className="flex items-center gap-2">
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => inlineImageInputRef.current?.click()}
                          disabled={uploadingInline}
                          className="gap-1.5 text-xs"
                        >
                          {uploadingInline ? (
                            <SolarIcon name="loader-2" className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <SolarIcon name="image-plus" className="w-3.5 h-3.5" />
                          )}
                          Inserir Imagem
                        </Button>
                      </div>
                    </div>
                    <div data-color-mode="auto" className="border rounded-xl overflow-hidden" ref={editorRef}>
                      <LazyMDEditor
                        value={formData.content}
                        onChange={(value) => handleChange('content', value || '')}
                        preview="edit"
                        height={activeTab === 'split' ? 400 : 500}
                        visibleDragbar={false}
                        extraCommands={[imageUploadCommand, commands.fullscreen]}
                      />
                    </div>
                    <p className="text-xs text-ajax-black/55 dark:text-ajax-white/55">
                      Suporta Markdown. Use **negrito**, *itálico*, # títulos, - listas, etc.
                    </p>
                  </div>
                </div>

                {/* Sidebar */}
                <div className="space-y-4">
                  {/* Featured Image */}
                  <div className="p-4 bg-ajax-surface dark:bg-ajax-depth/50 rounded-xl border border-ajax-black/15 dark:border-white/15">
                    <div className="flex items-center justify-between mb-3">
                      <Label className="flex items-center gap-2 font-semibold">
                        <SolarIcon name="file-image" className="w-4 h-4" />
                        Imagem de Capa
                      </Label>
                      {formData.featured_image && (
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            onClick={handleReEditImage}
                            className="p-1.5 text-ajax-black/50 dark:text-ajax-white/50 hover:text-ajax-purple transition-colors"
                            title="Recortar"
                          >
                            <SolarIcon name="crop" className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() => handleChange('featured_image', '')}
                            className="p-1.5 text-ajax-black/50 dark:text-ajax-white/50 hover:text-red-500 transition-colors"
                            title="Remover"
                          >
                            <SolarIcon name="trash-2" className="w-4 h-4" />
                          </button>
                        </div>
                      )}
                    </div>

                    {formData.featured_image ? (
                      <div className="relative group rounded-lg overflow-hidden">
                        <img
                          src={formData.featured_image}
                          alt="Preview"
                          className="w-full h-40 object-cover"
                        />
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                          <Button
                            type="button"
                            size="sm"
                            variant="secondary"
                            onClick={() => fileInputRef.current?.click()}
                          >
                            Trocar
                          </Button>
                        </div>
                      </div>
                    ) : (
                      <div
                        ref={dropZoneRef}
                        onDragEnter={handleDragEnter}
                        onDragLeave={handleDragLeave}
                        onDragOver={handleDragOver}
                        onDrop={handleDrop}
                        onClick={() => fileInputRef.current?.click()}
                        className={cn(
                          "flex flex-col items-center justify-center h-40 border-2 border-dashed rounded-lg cursor-pointer transition-all",
                          isDragging
                            ? "border-ajax-purple bg-ajax-purple/5 dark:bg-ajax-purple/20"
                            : "border-ajax-black/15 dark:border-white/15 hover:border-ajax-purple",
                          uploading && "pointer-events-none opacity-50"
                        )}
                      >
                        {uploading ? (
                          <SolarIcon name="loader-2" className="w-8 h-8 animate-spin text-purple-500" />
                        ) : (
                          <>
                            <SolarIcon name="image" className="w-8 h-8 mb-2 text-ajax-black/50 dark:text-ajax-white/50" />
                            <p className="text-xs text-ajax-black/55 dark:text-ajax-white/55 text-center px-4">
                              Arraste ou clique para upload
                            </p>
                          </>
                        )}
                      </div>
                    )}

                    <input
                      ref={fileInputRef}
                      type="file"
                      className="hidden"
                      accept="image/*"
                      onChange={handleImageUpload}
                      disabled={uploading}
                    />

                    <Input
                      value={formData.featured_image}
                      onChange={(e) => handleChange('featured_image', e.target.value)}
                      placeholder="Ou cole uma URL..."
                      className="mt-2 text-xs"
                    />
                  </div>

                  {/* Priority */}
                  {formData.is_featured && (
                    <div className="p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-xl border border-yellow-200 dark:border-yellow-700">
                      <Label className="flex items-center gap-2 font-semibold text-yellow-700 dark:text-yellow-400 mb-3">
                        <SolarIcon name="trending-up" className="w-4 h-4" />
                        Prioridade de Destaque
                      </Label>
                      <div className="space-y-2">
                        <Slider
                          value={[formData.priority]}
                          min={1}
                          max={10}
                          step={1}
                          onValueChange={(value) => handleChange('priority', value[0])}
                        />
                        <div className="flex justify-between text-xs text-yellow-600 dark:text-yellow-500">
                          <span>Menor</span>
                          <span className="font-semibold">{formData.priority}</span>
                          <span>Maior</span>
                        </div>
                      </div>
                      <p className="text-xs text-yellow-600 dark:text-yellow-500 mt-2">
                        Notícias com maior prioridade aparecem primeiro nos destaques.
                      </p>
                    </div>
                  )}

                  {/* Tags */}
                  <div className="p-4 bg-ajax-surface dark:bg-ajax-depth/50 rounded-xl border border-ajax-black/15 dark:border-white/15">
                    <div className="flex items-center justify-between mb-3">
                      <Label className="flex items-center gap-2 font-semibold">
                        <SolarIcon name="tag" className="w-4 h-4" />
                        Tags ({formData.tags.length})
                      </Label>
                      <button
                        type="button"
                        onClick={() => setShowAllTags(!showAllTags)}
                        className="text-xs text-ajax-purple hover:underline"
                      >
                        {showAllTags ? 'Ocultar' : 'Ver todas'}
                      </button>
                    </div>

                    {/* Selected tags */}
                    {formData.tags.length > 0 && (
                      <div className="flex flex-wrap gap-1.5 mb-3 pb-3 border-b border-ajax-black/15 dark:border-white/15">
                        {formData.tags.map((tag, index) => (
                          <span
                            key={index}
                            className="inline-flex items-center gap-1 px-2 py-0.5 text-xs bg-ajax-purple text-white rounded-full"
                          >
                            {getTagLabel(tag)}
                            <button
                              type="button"
                              onClick={() => handleRemoveTag(tag)}
                              className="hover:text-red-200"
                            >
                              <SolarIcon name="x" className="w-3 h-3" />
                            </button>
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Tag categories */}
                    <div className={cn(
                      "space-y-3 transition-all",
                      showAllTags ? "max-h-[400px] overflow-y-auto" : "max-h-32 overflow-hidden"
                    )}>
                      {Object.entries(NEWS_TAGS_BY_CATEGORY).map(([categoryKey, tags]) => (
                        <div key={categoryKey}>
                          <p className="text-[10px] font-semibold text-ajax-black/55 dark:text-ajax-white/50 uppercase tracking-wide mb-1.5">
                            {TAG_CATEGORY_LABELS[categoryKey]}
                          </p>
                          <div className="flex flex-wrap gap-1">
                            {tags.map((tag) => {
                              const isSelected = formData.tags.includes(tag.value);
                              return (
                                <button
                                  key={tag.value}
                                  type="button"
                                  onClick={() => handleToggleTag(tag.value)}
                                  className={cn(
                                    "px-2 py-0.5 text-[10px] font-medium rounded-full transition-all",
                                    isSelected
                                      ? "bg-ajax-purple text-white shadow-sm"
                                      : "bg-ajax-black/10 dark:bg-ajax-white/10 text-ajax-black/60 dark:text-ajax-white/70 hover:bg-ajax-purple/10 dark:hover:bg-ajax-purple/30 hover:text-ajax-purple dark:hover:text-ajax-purple"
                                  )}
                                >
                                  {tag.label}
                                </button>
                              );
                            })}
                          </div>
                        </div>
                      ))}
                    </div>

                    {!showAllTags && (
                      <div className="mt-2 pt-2 border-t border-ajax-black/15 dark:border-white/15">
                        <button
                          type="button"
                          onClick={() => setShowAllTags(true)}
                          className="text-xs text-ajax-black/55 dark:text-ajax-white/50 hover:text-ajax-purple dark:hover:text-ajax-purple transition-colors"
                        >
                          + Mais tags disponíveis
                        </button>
                      </div>
                    )}
                  </div>

                  {/* SEO */}
                  <div className="p-4 bg-ajax-surface dark:bg-ajax-depth/50 rounded-xl border border-ajax-black/15 dark:border-white/15">
                    <Label className="flex items-center gap-2 font-semibold mb-3">
                      <SolarIcon name="sparkles" className="w-4 h-4" />
                      SEO
                    </Label>

                    <div className="space-y-3">
                      <div>
                        <Label className="text-xs">Meta Título</Label>
                        <Input
                          value={formData.meta_title}
                          onChange={(e) => handleChange('meta_title', e.target.value)}
                          placeholder="Título para buscadores..."
                          maxLength={70}
                          className="text-sm mt-1"
                        />
                        <p className="text-xs text-ajax-black/50 dark:text-ajax-white/50 mt-1">{formData.meta_title.length}/70</p>
                      </div>

                      <div>
                        <Label className="text-xs">Meta Descrição</Label>
                        <Textarea
                          value={formData.meta_description}
                          onChange={(e) => handleChange('meta_description', e.target.value)}
                          placeholder="Descrição para buscadores..."
                          maxLength={160}
                          rows={2}
                          className="text-sm mt-1 resize-none"
                        />
                        <p className="text-xs text-ajax-black/50 dark:text-ajax-white/50 mt-1">{formData.meta_description.length}/160</p>
                      </div>

                      {/* SEO Preview */}
                      <div className="p-3 bg-white dark:bg-ajax-black rounded-lg border">
                        <p className="text-[10px] text-ajax-black/50 dark:text-ajax-white/50 mb-1.5">Preview no Google:</p>
                        <p className="text-blue-600 dark:text-blue-400 text-sm font-medium truncate">
                          {formData.meta_title || formData.title || 'Título'}
                        </p>
                        <p className="text-green-700 dark:text-green-500 text-[10px] truncate">
                          ajax.dev.br/noticias/{formData.slug || 'url'}
                        </p>
                        <p className="text-ajax-black/60 dark:text-ajax-white/50 text-[10px] line-clamp-2">
                          {formData.meta_description || formData.excerpt || 'Descrição...'}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Preview Panel */}
          {(activeTab === 'preview' || activeTab === 'split') && (
            <div className="space-y-4">
              {activeTab === 'preview' && (
                <div className="flex items-center justify-center gap-2 mb-4">
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('desktop')}
                    className={cn(
                      "p-2 rounded-lg transition-colors",
                      previewDevice === 'desktop'
                        ? "bg-ajax-purple/10 dark:bg-ajax-purple/30 text-ajax-purple"
                        : "text-ajax-black/50 dark:text-ajax-white/50 hover:text-ajax-black/60 dark:hover:text-ajax-white/60"
                    )}
                  >
                    <SolarIcon name="monitor" className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewDevice('mobile')}
                    className={cn(
                      "p-2 rounded-lg transition-colors",
                      previewDevice === 'mobile'
                        ? "bg-ajax-purple/10 dark:bg-ajax-purple/30 text-ajax-purple"
                        : "text-ajax-black/50 dark:text-ajax-white/50 hover:text-ajax-black/60 dark:hover:text-ajax-white/60"
                    )}
                  >
                    <SolarIcon name="phone" className="w-5 h-5" />
                  </button>
                </div>
              )}

              <div className={cn(
                "mx-auto transition-all duration-300",
                activeTab === 'preview' && previewDevice === 'mobile' ? "max-w-sm" : "w-full"
              )}>
                <NewsPreview
                  data={formData}
                  authorName={authorName}
                  className={activeTab === 'split' ? "max-h-[800px] overflow-y-auto" : ""}
                />
              </div>
            </div>
          )}
        </div>
      </form>
    </>
  );
}
