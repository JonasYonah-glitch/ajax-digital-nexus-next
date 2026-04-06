'use client';


import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/hooks/use-toast';
import { SolarIcon } from '@/components/ui/Icon';

const N8N_BASE_URL = process.env.NEXT_PUBLIC_N8N_WEBHOOK_BASE_URL || 'https://n8n-hook.ajax.dev.br/webhook';

export default function WhatsApp() {
  const { user } = useAuth();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [instanceName, setInstanceName] = useState('');
  const [qrCodeUrl, setQrCodeUrl] = useState('');
  const [timer, setTimer] = useState(0);
  const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    return () => {
      if (timerInterval) {
        clearInterval(timerInterval);
      }
    };
  }, [timerInterval]);

  const startTimer = () => {
    if (timerInterval) clearInterval(timerInterval);
    setTimer(30);
    const interval = setInterval(() => {
      setTimer(prev => {
        if (prev <= 1) {
          clearInterval(interval);
          updateQRCode();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);
    setTimerInterval(interval);
  };

  const generateQRCode = async () => {
    if (!instanceName.trim()) {
      toast({
        title: "Erro",
        description: "Insira o nome da instância!",
        variant: "destructive",
      });
      return;
    }

    setLoading(true);
    setQrCodeUrl('');

    try {
      const response = await fetch(`${N8N_BASE_URL}/criar-instancia-evolution`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instanceName: instanceName.trim() }),
      });

      if (!response.ok) {
        throw new Error(`Erro na resposta do servidor: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      let imgSrc;

      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        imgSrc = `data:image/png;base64,${data.qrCodeBase64}`;
      } else {
        const blob = await response.blob();
        imgSrc = URL.createObjectURL(blob);
      }

      setQrCodeUrl(imgSrc);
      startTimer();

      toast({
        title: "Sucesso",
        description: "QR Code gerado com sucesso!",
      });

    } catch (error) {
      toast({
        title: "Erro",
        description: "Erro ao gerar QR code. Tente novamente.",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  const updateQRCode = async () => {
    if (!instanceName.trim()) return;

    try {
      const response = await fetch(`${N8N_BASE_URL}/att`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instanceName: instanceName.trim() }),
      });

      if (!response.ok) {
        throw new Error(`Erro na resposta do servidor: ${response.status}`);
      }

      const contentType = response.headers.get('content-type');
      let imgSrc;

      if (contentType && contentType.includes('application/json')) {
        const data = await response.json();
        imgSrc = `data:image/png;base64,${data.qrCodeBase64}`;
      } else {
        const blob = await response.blob();
        imgSrc = URL.createObjectURL(blob);
      }

      setQrCodeUrl(imgSrc);
      startTimer();

    } catch (error) {
      // Silenciar erro - retry automático
    }
  };

  const checkStatus = async () => {
    if (!instanceName.trim()) {
      toast({
        title: "Erro",
        description: "Insira o nome da instância para verificar o status!",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch(`${N8N_BASE_URL}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instanceName: instanceName.trim() }),
      });

      const data = await response.json();
      
      toast({
        title: "Status da Instância",
        description: `Status da instância "${instanceName}": ${data.state}`,
        variant: data.state === 'open' ? 'default' : 'destructive',
      });

    } catch (error) {
      toast({
        title: "Erro",
        description: "Falha ao verificar status.",
        variant: "destructive",
      });
    }
  };

  const deleteInstance = async () => {
    if (!instanceName.trim()) {
      toast({
        title: "Erro",
        description: "Insira o nome da instância para deletar!",
        variant: "destructive",
      });
      return;
    }

    try {
      const response = await fetch(`${N8N_BASE_URL}/deletar`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ instanceName: instanceName.trim() })
      });

      const data = await response.json();

      if (data.state === 'SUCCESS') {
        toast({
          title: "Sucesso",
          description: `Instância deletada com sucesso: ${data.message}`,
        });
        setQrCodeUrl('');
        setTimer(0);
        if (timerInterval) {
          clearInterval(timerInterval);
          setTimerInterval(null);
        }
      } else {
        toast({
          title: "Erro",
          description: `Erro ao deletar: ${data.message}`,
          variant: "destructive",
        });
      }
    } catch (error) {
      toast({
        title: "Erro",
        description: "Falha na comunicação com o servidor.",
        variant: "destructive",
      });
    }
  };

  return (
    <div className="min-h-screen custom-scrollbar bg-ajax-white dark:bg-ajax-black">
      <main className="pt-8 pb-12 sm:pt-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-2xl">
          <div className="mb-6 sm:mb-8 animate-fade-in text-center">
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold gradient-text mb-2 sm:mb-3">
              WhatsApp Business
            </h1>
            <p className="text-sm sm:text-base text-ajax-black/60 dark:text-ajax-white/50">
              Gerador de QR Code para WhatsApp
            </p>
          </div>

          <Card className="border-2 border-green-600/20 dark:border-green-600/30 bg-ajax-surface dark:bg-ajax-depth animate-fade-in">
            <CardHeader className="p-4 sm:p-6 text-center">
              <div className="w-16 h-16 sm:w-20 sm:h-20 bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center mx-auto mb-3 sm:mb-4 shadow-md">
                <SolarIcon name="message-circle" className="w-8 h-8 sm:w-10 sm:h-10 text-white" />
              </div>
              <CardTitle className="text-lg sm:text-xl md:text-2xl text-ajax-black dark:text-ajax-white">
                Gerador de QR Code
              </CardTitle>
              <CardDescription className="text-sm sm:text-base text-ajax-black/60 dark:text-ajax-white/50 mt-1">
                Configure sua instância do WhatsApp Business
              </CardDescription>
            </CardHeader>
            
            <CardContent className="p-4 sm:p-6 space-y-4 sm:space-y-6">
              <div className="space-y-2">
                <Label htmlFor="instanceName" className="text-sm sm:text-base font-medium">
                  Nome da Instância
                </Label>
                <Input
                  id="instanceName"
                  type="text"
                  value={instanceName}
                  onChange={(e) => setInstanceName(e.target.value)}
                  placeholder="Digite o nome da sua instância"
                  className="w-full"
                  disabled={loading}
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
                <Button
                  onClick={generateQRCode}
                  disabled={loading || !instanceName.trim()}
                  className="w-full bg-green-600 hover:bg-green-700 text-white flex items-center gap-2"
                >
                  {loading ? (
                    <SolarIcon name="loader-2" className="h-4 w-4 animate-spin" />
                  ) : (
                    <SolarIcon name="qr-code" className="h-4 w-4" />
                  )}
                  Gerar QR Code
                </Button>

                <Button
                  onClick={checkStatus}
                  disabled={!instanceName.trim()}
                  variant="outline"
                  className="w-full border-green-600 text-green-600 hover:bg-green-50 dark:hover:bg-green-900/20 flex items-center gap-2"
                >
                  <SolarIcon name="check-circle" className="h-4 w-4" />
                  Status
                </Button>

                <Button
                  onClick={deleteInstance}
                  disabled={!instanceName.trim()}
                  variant="destructive"
                  className="w-full flex items-center gap-2"
                >
                  <SolarIcon name="trash-2" className="h-4 w-4" />
                  Deletar
                </Button>
              </div>

              {loading && (
                <div className="flex justify-center py-8">
                  <div className="animate-spin h-12 w-12 border-b-2 border-green-600"></div>
                </div>
              )}

              {qrCodeUrl && !loading && (
                <div className="text-center space-y-4 animate-fade-in">
                  <div className="bg-white p-4 inline-block shadow-md">
                    <img
                      src={qrCodeUrl}
                      alt="QR Code"
                      className="max-w-full h-auto"
                      style={{ maxWidth: '280px' }}
                    />
                  </div>
                  
                  {timer > 0 && (
                    <div className="flex items-center justify-center gap-2 text-sm text-ajax-black/60 dark:text-ajax-white/50">
                      <SolarIcon name="alert-circle" className="h-4 w-4" />
                      <span className="font-mono">
                        Novo QR Code em: {timer}s
                      </span>
                    </div>
                  )}
                </div>
              )}

              <div className="text-xs text-ajax-black/55 dark:text-ajax-white/55 text-center bg-ajax-surface dark:bg-ajax-depth p-3">
                <p className="mb-1">
                  <strong>Instruções:</strong>
                </p>
                <p>
                  1. Digite o nome da instância<br />
                  2. Clique em "Gerar QR Code"<br />
                  3. Escaneie o código com seu WhatsApp<br />
                  4. Use "Status" para verificar a conexão
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </main>
    </div>
  );
}
