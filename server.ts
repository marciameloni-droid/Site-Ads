import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-loaded Gemini client to prevent startup crashes when API key is not yet set
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const key = process.env.GEMINI_API_KEY;
    if (!key) {
      throw new Error("GEMINI_API_KEY is not defined in environment variables. Please check the Secrets panel in AI Studio.");
    }
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// REST Endpoint to process business diagnostic through Gemini API
app.get("/api/download-zip", (req, res) => {
  const zipPath = path.join(process.cwd(), "project.zip");
  res.download(zipPath, "Anuncios_Online_e_Vendas.zip", (err) => {
    if (err) {
      console.error("Erro ao baixar o zip:", err);
      res.status(500).send("Erro ao baixar o arquivo ZIP.");
    }
  });
});

app.post("/api/briefing", async (req, res) => {
  try {
    const {
      businessName,
      segment,
      primaryGoal,
      ticketPrice,
      monthlyBudget,
      challenges,
      businessSummary,
      whatsapp,
    } = req.body;

    if (!businessName || !segment || !primaryGoal || !ticketPrice || !monthlyBudget || !businessSummary) {
      return res.status(400).json({ error: "Preencha todos os campos obrigatórios, incluindo o Resumo do Negócio." });
    }

    const ai = getGeminiClient();

    const prompt = `
      Você é uma inteligência artificial especialista em tráfego pago (Meta Ads e Google Ads) trabalhando como assistente estratégico para a especialista da agência "Anúncios Online e Vendas" (link de contato: https://www.instagram.com/anunciosonlineevendas/).
      
      Analise a seguinte empresa e seus objetivos de anúncio para criar uma Auditoria Express e Estratégia de Tráfego customizada de alta conversão em português do Brasil. Utilize as informações do nicho, desafios e o resumo do negócio fornecido para sugerir criativos específicos (ex: ganchos que citem o produto/serviço exato do cliente) e campanhas exatas que façam completo sentido para o modelo de venda dele:
      - Nome da Empresa: ${businessName}
      - Segmento/Nicho: ${segment}
      - Resumo do Negócio (o que vende, cliente-alvo e faturamento): ${businessSummary}
      - Principal Objetivo: ${primaryGoal}
      - Ticket Médio do Produto/Serviço: R$ ${ticketPrice}
      - Orçamento de Anúncios Mensal Estimado: R$ ${monthlyBudget}
      - Desafios atuais relatados: ${challenges || "Não informados"}
      - WhatsApp de Contato do Lead: ${whatsapp || "Não informado"}

      Sua resposta DEVE ser um objeto JSON válido que siga estritamente o esquema fornecido.
      Seja realista, estratégico, use gatilhos mentais voltados para venda e persuasão empresarial, e termine com entusiasmo sobre o potencial invisível de faturamento que eles podem alcançar focando nas campanhas corretas.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          required: [
            "marketOpportunity",
            "suggestedPlatforms",
            "platformReasoning",
            "campaigns",
            "creativeIdeas",
            "nextSteps",
            "estimatedGrowthMessage"
          ],
          properties: {
            marketOpportunity: {
              type: Type.STRING,
              description: "Análise sucinta da oportunidade de mercado para o segmento no tráfego pago hoje, em português.",
            },
            suggestedPlatforms: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
              description: "Lista de canais recomendados (ex: ['Meta Ads', 'Google Ads', 'Youtube Ads']).",
            },
            platformReasoning: {
              type: Type.STRING,
              description: "Explicação lógica de por que essas plataformas são as mais lucrativas para o orçamento e ticket médio informados, em português.",
            },
            campaigns: {
              type: Type.ARRAY,
              description: "Lista de 2 a 3 campanhas estratégicas que devem ser estruturadas imediatamente.",
              items: {
                type: Type.OBJECT,
                required: ["name", "objective", "audience", "estimatedDailyBudget", "tacticalTip"],
                properties: {
                  name: { type: Type.STRING, description: "Nome limpo e profissional da campanha (ex: 'Campanha de Captação no Whatsapp')" },
                  objective: { type: Type.STRING, description: "Objetivo do anúncio (ex: Leads, Mensagens, Cadastro)" },
                  audience: { type: Type.STRING, description: "Público alvo recomendado detalhado (ex: Interesses em estética, mulheres 25-45)" },
                  estimatedDailyBudget: { type: Type.STRING, description: "Sugestão de verba diária recomendada em reais para essa campanha específica" },
                  tacticalTip: { type: Type.STRING, description: "Dica tática de ouro para fazer essa campanha performar melhor que a concorrência" },
                },
              },
            },
            creativeIdeas: {
              type: Type.ARRAY,
              description: "Idéias práticas e mastigadas de criativos que convertem muito.",
              items: {
                type: Type.OBJECT,
                required: ["type", "hook", "body", "cta"],
                properties: {
                  type: { type: Type.STRING, description: "Tipo de criativo (ex: Vídeo de Depoimento, Foto de Antes/Depois, Carrossel de Dor x Benefício)" },
                  hook: { type: Type.STRING, description: "Gancho (Frase de Impacto dos primeiros 3 segundos para ler ou ouvir)" },
                  body: { type: Type.STRING, description: "Texto de legenda (Copy principal do anúncio)" },
                  cta: { type: Type.STRING, description: "Chamada para ação recomendada (ex: 'Clique em Saiba Mais')" },
                },
              },
            },
            nextSteps: {
              type: Type.ARRAY,
              items: {
                type: Type.STRING,
              },
              description: "3 passos táticos recomendados para iniciar essas campanhas com segurança.",
            },
            estimatedGrowthMessage: {
              type: Type.STRING,
              description: "Frase de encerramento impactante motivando o lead a agendar uma reunião via WhatsApp / focar em escala de vendas.",
            },
          },
        },
      },
    });

    const responseText = response.text;
    if (!responseText) {
      throw new Error("Não foi possível gerar a auditoria com a Inteligência Artificial.");
    }

    const payload = JSON.parse(responseText.trim());
    return res.json(payload);
  } catch (error: any) {
    console.error("Erro na rota /api/briefing:", error);
    return res.status(500).json({
      error: error.message || "Ocorreu um erro ao processar seu briefing. Tente novamente em breve.",
    });
  }
});

// Configure Vite middleware or Static files serving
async function setupServer() {
  if (process.env.NODE_ENV !== "production") {
    console.log("Configurando servidor com Vite Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("Servindo arquivos estáticos em ambiente de Produção...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Servidor rodando com sucesso no endereço http://localhost:${PORT}`);
  });
}

setupServer();
