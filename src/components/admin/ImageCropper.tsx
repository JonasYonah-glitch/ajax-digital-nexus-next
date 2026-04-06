'use client';

import { useState, useCallback } from 'react';
import Cropper, { Area, Point } from 'react-easy-crop';
import { SolarIcon } from '@/components/ui/Icon';
import { Button } from '@/components/ui/button';
import { Slider } from '@/components/ui/slider';
import { cn } from '@/lib/utils';

interface ImageCropperProps {
  image: string;
  onCropComplete: (croppedImage: Blob) => void;
  onCancel: () => void;
  aspectRatios?: { label: string; value: number | undefined; icon: React.ReactNode }[];
  defaultAspectRatio?: number;
  minZoom?: number;
  maxZoom?: number;
}

const DEFAULT_ASPECT_RATIOS = [
  { label: 'Livre', value: undefined, icon: <SolarIcon name="maximize-2" className="w-4 h-4" /> },
  { label: '16:9', value: 16 / 9, icon: <SolarIcon name="rectangle-horizontal" className="w-4 h-4" /> },
  { label: '4:3', value: 4 / 3, icon: <SolarIcon name="rectangle-horizontal" className="w-4 h-4" /> },
  { label: '1:1', value: 1, icon: <SolarIcon name="square" className="w-4 h-4" /> },
  { label: '3:2', value: 3 / 2, icon: <SolarIcon name="rectangle-horizontal" className="w-4 h-4" /> },
  { label: 'OG (1200x630)', value: 1200 / 630, icon: <SolarIcon name="image" className="w-4 h-4" /> },
];

export function ImageCropper({
  image,
  onCropComplete,
  onCancel,
  aspectRatios = DEFAULT_ASPECT_RATIOS,
  defaultAspectRatio = 16 / 9,
  minZoom = 1,
  maxZoom = 3,
}: ImageCropperProps) {
  const [crop, setCrop] = useState<Point>({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [rotation, setRotation] = useState(0);
  const [aspect, setAspect] = useState<number | undefined>(defaultAspectRatio);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState<Area | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const onCropChange = useCallback((location: Point) => {
    setCrop(location);
  }, []);

  const onZoomChange = useCallback((newZoom: number) => {
    setZoom(newZoom);
  }, []);

  const onRotationChange = useCallback((newRotation: number) => {
    setRotation(newRotation);
  }, []);

  const onCropCompleteHandler = useCallback(
    (_croppedArea: Area, croppedAreaPixels: Area) => {
      setCroppedAreaPixels(croppedAreaPixels);
    },
    []
  );

  const handleRotateLeft = () => {
    setRotation((prev) => (prev - 90 + 360) % 360);
  };

  const handleRotateRight = () => {
    setRotation((prev) => (prev + 90) % 360);
  };

  const handleReset = () => {
    setCrop({ x: 0, y: 0 });
    setZoom(1);
    setRotation(0);
  };

  const createImage = (url: string): Promise<HTMLImageElement> =>
    new Promise((resolve, reject) => {
      const image = new Image();
      image.addEventListener('load', () => resolve(image));
      image.addEventListener('error', (error) => reject(error));
      image.setAttribute('crossOrigin', 'anonymous');
      image.src = url;
    });

  const getRadianAngle = (degreeValue: number) => {
    return (degreeValue * Math.PI) / 180;
  };

  const rotateSize = (width: number, height: number, rotation: number) => {
    const rotRad = getRadianAngle(rotation);
    return {
      width: Math.abs(Math.cos(rotRad) * width) + Math.abs(Math.sin(rotRad) * height),
      height: Math.abs(Math.sin(rotRad) * width) + Math.abs(Math.cos(rotRad) * height),
    };
  };

  const getCroppedImg = async (
    imageSrc: string,
    pixelCrop: Area,
    rotation = 0,
    flip = { horizontal: false, vertical: false }
  ): Promise<Blob> => {
    const image = await createImage(imageSrc);
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');

    if (!ctx) {
      throw new Error('No 2d context');
    }

    const rotRad = getRadianAngle(rotation);

    const { width: bBoxWidth, height: bBoxHeight } = rotateSize(
      image.width,
      image.height,
      rotation
    );

    canvas.width = bBoxWidth;
    canvas.height = bBoxHeight;

    ctx.translate(bBoxWidth / 2, bBoxHeight / 2);
    ctx.rotate(rotRad);
    ctx.scale(flip.horizontal ? -1 : 1, flip.vertical ? -1 : 1);
    ctx.translate(-image.width / 2, -image.height / 2);
    ctx.drawImage(image, 0, 0);

    const croppedCanvas = document.createElement('canvas');
    const croppedCtx = croppedCanvas.getContext('2d');

    if (!croppedCtx) {
      throw new Error('No 2d context');
    }

    croppedCanvas.width = pixelCrop.width;
    croppedCanvas.height = pixelCrop.height;

    croppedCtx.drawImage(
      canvas,
      pixelCrop.x,
      pixelCrop.y,
      pixelCrop.width,
      pixelCrop.height,
      0,
      0,
      pixelCrop.width,
      pixelCrop.height
    );

    return new Promise((resolve, reject) => {
      croppedCanvas.toBlob(
        (blob) => {
          if (blob) {
            resolve(blob);
          } else {
            reject(new Error('Canvas is empty'));
          }
        },
        'image/jpeg',
        0.9
      );
    });
  };

  const handleApplyCrop = async () => {
    if (!croppedAreaPixels) return;

    setIsProcessing(true);
    try {
      const croppedImage = await getCroppedImg(image, croppedAreaPixels, rotation);
      onCropComplete(croppedImage);
    } catch (error) {
      if (process.env.NODE_ENV === "development") console.error('Error cropping image:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-sm">
      <div className="relative w-full max-w-5xl h-[90vh] flex flex-col bg-ajax-black rounded-2xl overflow-hidden shadow-2xl">
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 bg-ajax-depth/80 border-b border-white/15">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-ajax-purple/20 flex items-center justify-center">
              <SolarIcon name="crop" className="w-5 h-5 text-ajax-purple" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-white">Editor de Imagem</h2>
              <p className="text-sm text-ajax-white/50">Ajuste o recorte, zoom e rotação</p>
            </div>
          </div>
          <button
            onClick={onCancel}
            className="p-2 rounded-lg hover:bg-ajax-depth transition-colors"
          >
            <SolarIcon name="x" className="w-5 h-5 text-ajax-white/50" />
          </button>
        </div>

        {/* Cropper Area */}
        <div className="relative flex-1 bg-ajax-black">
          <Cropper
            image={image}
            crop={crop}
            zoom={zoom}
            rotation={rotation}
            aspect={aspect}
            onCropChange={onCropChange}
            onZoomChange={onZoomChange}
            onRotationChange={onRotationChange}
            onCropComplete={onCropCompleteHandler}
            minZoom={minZoom}
            maxZoom={maxZoom}
            cropShape="rect"
            showGrid={true}
            style={{
              containerStyle: {
                background: '#0a0a0a',
              },
              cropAreaStyle: {
                border: '2px solid rgba(168, 85, 247, 0.8)',
                boxShadow: '0 0 0 9999px rgba(0, 0, 0, 0.7)',
              },
            }}
          />
        </div>

        {/* Controls */}
        <div className="px-6 py-5 bg-ajax-depth/80 border-t border-white/15 space-y-5">
          {/* Aspect Ratio Selector */}
          <div className="flex items-center gap-3">
            <span className="text-sm text-ajax-white/50 w-24">Proporção:</span>
            <div className="flex flex-wrap gap-2">
              {aspectRatios.map((ratio) => (
                <button
                  key={ratio.label}
                  onClick={() => setAspect(ratio.value)}
                  className={cn(
                    "flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-all",
                    aspect === ratio.value
                      ? "bg-ajax-purple text-white"
                      : "bg-ajax-depth/50 text-ajax-white/70 hover:bg-ajax-depth"
                  )}
                >
                  {ratio.icon}
                  {ratio.label}
                </button>
              ))}
            </div>
          </div>

          {/* Zoom & Rotation Controls */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Zoom */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-ajax-white/50 w-24">Zoom:</span>
              <button
                onClick={() => setZoom(Math.max(minZoom, zoom - 0.1))}
                className="p-2 rounded-lg bg-ajax-depth/50 hover:bg-ajax-depth transition-colors"
              >
                <SolarIcon name="zoom-out" className="w-4 h-4 text-ajax-white/70" />
              </button>
              <div className="flex-1">
                <Slider
                  value={[zoom]}
                  min={minZoom}
                  max={maxZoom}
                  step={0.01}
                  onValueChange={(value) => setZoom(value[0])}
                  className="cursor-pointer"
                />
              </div>
              <button
                onClick={() => setZoom(Math.min(maxZoom, zoom + 0.1))}
                className="p-2 rounded-lg bg-ajax-depth/50 hover:bg-ajax-depth transition-colors"
              >
                <SolarIcon name="zoom-in" className="w-4 h-4 text-ajax-white/70" />
              </button>
              <span className="text-sm text-ajax-white/50 w-12 text-right">
                {Math.round(zoom * 100)}%
              </span>
            </div>

            {/* Rotation */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-ajax-white/50 w-24">Rotação:</span>
              <button
                onClick={handleRotateLeft}
                className="p-2 rounded-lg bg-ajax-depth/50 hover:bg-ajax-depth transition-colors"
              >
                <SolarIcon name="rotate-ccw" className="w-4 h-4 text-ajax-white/70" />
              </button>
              <div className="flex-1">
                <Slider
                  value={[rotation]}
                  min={0}
                  max={360}
                  step={1}
                  onValueChange={(value) => setRotation(value[0])}
                  className="cursor-pointer"
                />
              </div>
              <button
                onClick={handleRotateRight}
                className="p-2 rounded-lg bg-ajax-depth/50 hover:bg-ajax-depth transition-colors"
              >
                <SolarIcon name="rotate-cw" className="w-4 h-4 text-ajax-white/70" />
              </button>
              <span className="text-sm text-ajax-white/50 w-12 text-right">
                {rotation}°
              </span>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              onClick={handleReset}
              className="gap-2 border-white/15 text-ajax-white/70 hover:bg-ajax-depth hover:text-white"
            >
              <SolarIcon name="refresh-cw" className="w-4 h-4" />
              Resetar
            </Button>

            <div className="flex items-center gap-3">
              <Button
                variant="outline"
                onClick={onCancel}
                className="border-white/15 text-ajax-white/70 hover:bg-ajax-depth hover:text-white"
              >
                Cancelar
              </Button>
              <Button
                onClick={handleApplyCrop}
                disabled={isProcessing}
                className="gap-2 bg-ajax-purple hover:bg-ajax-purple/90 text-white min-w-32"
              >
                {isProcessing ? (
                  <>
                    <SolarIcon name="refresh-cw" className="w-4 h-4 animate-spin" />
                    Processando...
                  </>
                ) : (
                  <>
                    <SolarIcon name="check" className="w-4 h-4" />
                    Aplicar Recorte
                  </>
                )}
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
