import { useAuth } from "@/_core/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { APP_LOGO, APP_TITLE, getLoginUrl } from "@/const";
import { trpc } from "@/lib/trpc";
import { Download, Loader2, Sparkles, FileText, Shield, Palette } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";

export default function Home() {
  const { user, loading, isAuthenticated } = useAuth();
  const [cnpjUrl, setCnpjUrl] = useState("");
  const [whatsapp, setWhatsapp] = useState("");
  
  const generateMutation = trpc.sites.generate.useMutation({
    onSuccess: (data) => {
      toast.success("Site gerado com sucesso!");
      setCnpjUrl("");
      // Download automático
      window.open(data.zipUrl, '_blank');
    },
    onError: (error) => {
      toast.error(error.message || "Erro ao gerar site");
    }
  });

  const { data: sitesList } = trpc.sites.list.useQuery(undefined, {
    enabled: isAuthenticated
  });

  const handleGenerate = () => {
    if (!cnpjUrl.trim()) {
      toast.error("Por favor, insira o link do CNPJ.biz");
      return;
    }

    // Aceita tanto link do cnpj.biz quanto CNPJ direto
    const hasValidFormat = cnpjUrl.includes('cnpj.biz') || /\d{14}/.test(cnpjUrl.replace(/\D/g, ''));
    if (!hasValidFormat) {
      toast.error("Formato inválido. Use um link do cnpj.biz ou 14 dígitos do CNPJ");
      return;
    }

    generateMutation.mutate({ cnpjUrl, whatsapp: whatsapp.trim() || undefined });
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="w-8 h-8 animate-spin text-primary" />
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-4xl mx-auto text-center">
            <div className="mb-8">
              <h1 className="text-5xl font-bold text-gray-900 mb-4">
                Gerador de Sites de Saúde
              </h1>
              <p className="text-xl text-gray-600">
                Crie sites profissionais automaticamente a partir de dados do CNPJ
              </p>
            </div>

            <Card className="mb-12">
              <CardContent className="pt-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                      <Sparkles className="w-8 h-8 text-blue-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Geração Automática</h3>
                    <p className="text-sm text-gray-600">
                      Insira o link do CNPJ.biz e gere um site completo em segundos
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mb-4">
                      <Palette className="w-8 h-8 text-purple-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Design Único</h3>
                    <p className="text-sm text-gray-600">
                      Cada site tem cores e fontes randomizadas para ser único
                    </p>
                  </div>
                  
                  <div className="flex flex-col items-center text-center">
                    <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mb-4">
                      <Shield className="w-8 h-8 text-green-600" />
                    </div>
                    <h3 className="font-semibold mb-2">Conteúdo Único</h3>
                    <p className="text-sm text-gray-600">
                      Textos gerados por IA e múltiplas páginas adicionais
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Button size="lg" onClick={() => window.location.href = getLoginUrl()}>
              Entrar para Começar
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="container mx-auto px-4 py-8">
        <div className="max-w-4xl mx-auto">
          <div className="mb-8 text-center">
            <h1 className="text-4xl font-bold text-gray-900 mb-2">
              Bem-vindo, {user?.name || 'Usuário'}!
            </h1>
            <p className="text-gray-600">
              Gere sites profissionais de saúde em poucos segundos
            </p>
          </div>

          <Card className="mb-8">
            <CardHeader>
              <CardTitle>Gerar Novo Site</CardTitle>
              <CardDescription>
                Insira o CNPJ e WhatsApp para gerar um site único com conteúdo gerado por IA
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div>
                  <Label htmlFor="cnpj-url">Link do CNPJ.biz ou Número do CNPJ</Label>
                  <Input
                    id="cnpj-url"
                    type="text"
                    placeholder="https://cnpj.biz/... ou 61528665000167"
                    value={cnpjUrl}
                    onChange={(e) => setCnpjUrl(e.target.value)}
                    disabled={generateMutation.isPending}
                  />
                </div>
                
                <div>
                  <Label htmlFor="whatsapp">WhatsApp (Opcional)</Label>
                  <Input
                    id="whatsapp"
                    type="text"
                    placeholder="(11) 99999-9999"
                    value={whatsapp}
                    onChange={(e) => setWhatsapp(e.target.value)}
                    disabled={generateMutation.isPending}
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Os botões do site irão redirecionar para este WhatsApp
                  </p>
                </div>
                
                <Button
                  onClick={handleGenerate}
                  disabled={generateMutation.isPending}
                  className="w-full"
                  size="lg"
                >
                  {generateMutation.isPending ? (
                    <>
                      <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                      Gerando site...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Gerar Site
                    </>
                  )}
                </Button>
              </div>
            </CardContent>
          </Card>

          {sitesList && sitesList.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Seus Sites Gerados</CardTitle>
                <CardDescription>
                  Histórico de sites que você já gerou
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {sitesList.map((site) => (
                    <div
                      key={site.id}
                      className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                      <div className="flex-1">
                        <h3 className="font-semibold text-gray-900">
                          {site.nomeFantasia}
                        </h3>
                        <p className="text-sm text-gray-600">
                          CNPJ: {site.cnpj}
                        </p>
                        <p className="text-xs text-gray-500">
                          Gerado em: {new Date(site.createdAt).toLocaleString('pt-BR')}
                        </p>
                      </div>
                      
                      {site.zipUrl && (
                        <Button
                          variant="outline"
                          size="sm"
                          onClick={() => window.open(site.zipUrl!, '_blank')}
                        >
                          <Download className="w-4 h-4 mr-2" />
                          Baixar ZIP
                        </Button>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}

