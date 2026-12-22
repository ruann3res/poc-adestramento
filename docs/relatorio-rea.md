# Relatório técnico: App de Adestramento Salsicha

- **Alvo:** https://solucaopro.com/adestramento-salsicha
- **Data da análise:** 22/12/2026
- **Objetivo:** entender o produto para criar um app próprio
- **Ferramentas:** REA (`capture_browser_scenario`), Chromium 159.0.8154.113, `curl` e leitura das imagens públicas

## 1. Método, evidências e limites

| Evidência | Identificação |
|---|---|
| Sessão gravada no navegador | `ev_12428a150837322a37288883f32b0bd7d79f0277d72d225c090ed66f2cd14183` |
| Requisições da sessão | `ev_992dd86badcbfa798b8e073abf30f4f9d556773e8f238f8c29726555996cd2c8` |
| HTML da página (86.467 bytes) | SHA-256 `a77bf70d8c4631127adf6afe46ef2c53f433ed18cdb41e325cea792ff548e489` |
| Telas do app | 7 imagens publicadas na página de vendas |
| Checkout | HTML inicial de `https://pay.solucaopro.com/V4NME` |

Os registros do REA existem só na sessão em que foram feitos e não foram exportados.

**Limites**
- O app é entregue após o pagamento. Só foi visto pelas 7 imagens, e não houve tentativa de acesso.
- O checkout não foi preenchido nem enviado.
- A sessão durou cerca de 11 segundos, sem rolagem nem cliques. Outras requisições podem ocorrer com o uso.
- O REA marcou a captura como incompleta: parte do conteúdo de rede não ficou disponível.
- A visita gerou registros nas métricas do site.

**Classificação usada:** *comprovado* (visto em código, rede ou imagem), *declarado* (dito pelo vendedor) e *hipótese* (dedução).

## 2. Tecnologias

### Comprovado

| Parte | Tecnologia | Evidência |
|---|---|---|
| Página de vendas | HTML único, CSS e JavaScript puro embutidos | HTML |
| Geração | `arkka/scripts/meu-pet-lp/publish.mjs`, com `template.html` + `configs/salsicha.json` | Comentário no HTML |
| Entrega | Cloudflare e Worker `solucaopro-lp-proxy`, cache de 30 s | Cabeçalhos `server`, `x-arkka-worker`, `cache-control` |
| Imagens | `cdn.arkka.com.br/lp-instances/adestramento-salsicha/v1/` | Requisições |
| Fontes | Bricolage Grotesque e DM Sans, via Google Fonts | HTML e requisições |
| Checkout | Next.js com App Router, na Railway, atrás da Cloudflare | `x-powered-by`, `x-railway-*`, HTML |
| Pagamento | Pagar.me e Google reCAPTCHA | Texto do checkout |
| Rastreamento | Utmify, pixel da Meta, Cloudflare Insights e coletor próprio | Scripts e requisições |

Os dois scripts da Utmify são carregados por código ofuscado, em base64 com XOR. Decodificados, apontam para `utms/latest.js` e `pixel/pixel.js`.

### Desconhecido
Framework, hospedagem, banco de dados e forma de login do app.

## 3. Estrutura do frontend

### Página de vendas (comprovado)
Ordem: topo, dores, telas do app, método, plano de 21 dias, adaptação à raça, conteúdo, prática, público, bônus, oferta, garantia, FAQ e fechamento.

- Ajustes de tela em 360, 640 e 960 px.
- Respeita a preferência por menos movimento.
- Paleta: creme `#F8F2E9`, oliva `#5F6E4F`, terracota `#C4623A`, pêssego `#F7DFCF`, verde-escuro `#1F3326`, marrom `#3A2216`.
- Raio de 18 px e largura máxima de 1120 px.

## 4. Componentes da interface

### Página de vendas (comprovado)
- Botões de compra que recebem o endereço do checkout.
- Barra fixa que aparece depois do topo e some na oferta.
- Telas do app que ampliam ao toque e fecham com toque ou Esc.
- FAQ expansível e elementos revelados ao rolar.

### App (comprovado pelas imagens)

| Tela | O que aparece |
|---|---|
| Início | Foto, busca, SOS, seletor "Salsicha", "Boa tarde, Mel", dia atual e anel 0/21 |
| Treinar | Cartão do plano, palavras da casa e 7 comandos base |
| Plano | Semana 1, dias em botões, estrela no dia 7 e lista de dias |
| Dia 1 | Número, objetivo, etiqueta da semana, sessão de 3 min, passos e quadrado de marcar |
| Comando "Senta" | Capítulo 11, "Parte 2 · 15 de 45", foto e texto |
| Problema "Xixi e cocô" | Capítulo 17, "Parte 3 · 23 de 45", causas em cartões |
| SOS | Cadastro de telefone do veterinário e da emergência 24 h, lista de sinais |

O menu inferior tem 5 abas. "Início" e "Treinar" têm nome visível. As outras mostram coração, quebra-cabeça e rosto de bebê; pela tela de SOS, a do coração parece ser cuidados.

## 5. Fluxos de navegação

- **Compra (comprovado):** anúncio → página → `#oferta` → checkout. Todos os parâmetros da URL são repassados ao checkout.
- **Acesso (declarado):** pagamento confirmado → link → navegador → salvar na tela inicial.
- **Uso (hipótese):** Início → dia → sessões; Treinar → lição; SOS → sinais e telefones.

## 6. Funcionalidades

| Funcionalidade | Situação |
|---|---|
| Plano por dia, comandos, problemas e SOS | Comprovada nas imagens |
| Busca e seletor de raça | Elemento visível; funcionamento não observado |
| Progresso salvo | Declarada; há contador 0/21 |
| Combinado da família | Declarada |
| 20 brincadeiras, lista da Shopee e kit para imprimir | Declaradas como bônus |

## 7. Regras de negócio

### Treino
- 21 dias em 3 semanas: base, controle e vida real.
- Até 3 sessões de 3 a 5 minutos por dia, cerca de 10 minutos no total.
- Cada dia tem uma atividade de energia e um critério para avançar; sem atingir, repete no dia seguinte.
- Checklist nos dias 7, 14 e 21.
- "isso!" marca o acerto e "livre!" encerra.

### Venda
- R$ 37,00 em pagamento único; acesso vitalício e 7 dias de garantia (declarados).
- PIX expira em 1.800 segundos (30 minutos).
- Cartão em até 12 vezes, com acréscimo de 8,19% (2x) a 25,29% (12x).

| Extra no checkout | Preço |
|---|---|
| Guia de Cuidados do Salsicha | R$ 17,00 |
| Filhote do Zero Salsicha | R$ 14,90 |
| Brincadeiras para o Salsicha | R$ 12,90 |
| **App com todos os extras** | **R$ 81,80** |

O checkout pede nome, e-mail, CPF/CNPJ e telefone. A frase "87% levam junto" não tem fonte na página.

## 8. Requisições do navegador

Foram 28, todas com resposta 2xx.

| Destino | Qtd. | Função |
|---|---|---|
| `solucaopro.com` | 2 | Página e métricas da Cloudflare (`/cdn-cgi/rum`) |
| `cdn.arkka.com.br` | 12 | Imagens |
| `fonts.googleapis.com` / `fonts.gstatic.com` | 3 | Fontes |
| `static.cloudflareinsights.com` | 1 | Script de métricas |
| `cdn.utmify.com.br` | 2 | Scripts de rastreamento |
| `tracking.utmify.com.br` | 3 | 1 POST em `/events` e 2 PUT em `/lead` |
| `connect.facebook.net` | 2 | Pixel da Meta |
| `api.ipify.org` / `api6.ipify.org` | 2 | Consulta de IP |
| `painel.arkka.com.br` | 1 | POST em `/api/analytics/collect` |

O coletor próprio envia identificador de sessão, URL, origem, UTMs, tamanho de tela, idioma e nome do projeto. Não foi encontrado aviso de cookies no HTML.

## 9. Arquitetura provável (hipótese)

```
Anúncio → Cloudflare Worker → HTML estático (provável Backblaze B2)
        → Checkout Next.js → Pagar.me → confirmação → link do app
                                                        ↓
                                     App web com conteúdo por raça
```

| Hipótese | Confiança | Base |
|---|---|---|
| Várias raças usam o mesmo modelo | Alta | Config por raça, seletor no app e "MULTI-RAÇA" no anúncio |
| HTML guardado no Backblaze B2 | Média | Comentário "Não edite no B2" |
| Conteúdo separado do código | Média | Numeração e padrão das telas |
| App é um PWA | Média | "Salvar na tela inicial"; manifest não visto |
| Progresso salvo só no aparelho | Baixa | Sem evidência direta |
| Funciona sem internet | Desconhecida | Nenhuma evidência |

## 10. Conclusões para o app próprio

- O valor está no conteúdo, não na tecnologia.
- Para uso pessoal, servidor, login e pagamento são dispensáveis.
- Dois cães exigem progresso separado, algo que não aparece nas telas analisadas.
- SOS e orientações de coluna precisam de revisão veterinária.
- Textos, fotos, nome e visual devem ser próprios.

## 11. Perguntas do pedido

| Pergunta | Situação |
|---|---|
| Tecnologias | Respondida para página e checkout; aberta para o app |
| Estrutura do frontend | Respondida para a página |
| Componentes | Parcial no app |
| Navegação | Parcial no app |
| Funcionalidades | Parcial |
| Regras de negócio | Respondida para o que é público |
| Requisições | Respondida para o carregamento da página |
| Arquitetura | Hipótese |
