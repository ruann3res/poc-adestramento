# Dupla Salsicha

App web pessoal para adestrar três cães (começou com dois dachshunds). Uso próprio: sem venda, login, pagamento ou servidor.
Responda e escreva os textos do app em português do Brasil, em linguagem simples.

## Os cachorros

| | Snoopy | Zoe | Mel (fêmea) |
|---|---|---|---|
| Idade em 22/12/2026 | 1 ano e 6 meses | 70 dias | 11 anos |
| Nascimento | junho de 2025 (aproximado) | 13/10/2026 (aproximado) | 18/09/2015 |
| Raça, nas palavras do tutor | "dachshund de basset (mofado)" | dachshund | não informada |

A Mel não está gostando dos filhotes: fica brava quando eles chegam perto. Há treinos de convivência e de mordida no Guia.
O app aceita de 2 a 3 cães. A partir de 8 anos o cão é tratado como idoso.

Calcule a idade pela data de nascimento; não use a idade acima como atual.

A confirmar com o tutor:
- O que "mofado" descreve (provavelmente a pelagem) e se há mistura com basset.
- Vacinas da Zoe e se o veterinário já liberou a rua.
- Se Snoopy é castrado.
- Raça da Mel, se ela já passou por consulta por causa da irritação e se já mordeu algum deles.
- Onde fica o banheiro (tapete, quintal ou rua) e se moram em casa ou apartamento.

## Objetivos, em ordem

1. Ensinar os dois a fazer xixi no lugar certo.
2. Ensinar comandos de voz, ou seja, palavras ditas pelo tutor aos cães. Não é reconhecimento de voz no app.
3. Seguir o plano de 21 dias, com progresso separado para cada um.

## Regras do conteúdo

- Só reforço positivo. Nada de bronca, esfregar o focinho, enforcador, choque ou tranco.
- Coluna: sem pulos, sem ficar em pé nas patas traseiras, colo com duas mãos, rampa e peitoral.
- Zoe é filhote: sessões de 1 a 2 minutos e nada de rua até o veterinário liberar.
- Os cães treinam separados primeiro e juntos só depois.
- Palavras fixas: "Boa!" (acertou), "Pronto!" (acabou), "Banheiro" (ir ao local), "Faz xixi" (durante).
- Cada comando tem uma só palavra, dita uma vez.
- O conteúdo de saúde não teve revisão veterinária. Na dúvida, oriente a procurar o veterinário.
- Não copie textos, fotos, nome ou visual do app analisado em `docs/relatorio-rea.md`.

## Código

HTML, CSS e JavaScript puros, sem dependências nem build.

- `app/conteudo.js`: todo o texto (dias, lições, xixi, SOS)
- `app/app.js`: telas, rotas por `#/` e dados
- `app/estilo.css`: visual
- `app/sw.js`: uso sem internet. Arquivo novo precisa entrar na lista `ARQ`.
- `docs/relatorio-rea.md`: análise do produto que serviu de referência

Os dados ficam no `localStorage`, chave `dupla-salsicha-v1`. Ao mudar o formato, mantenha a leitura de dados e cópias antigas (`normalizar` em `app.js`).
Todo texto digitado pelo usuário passa por `esc()` antes de ir para o HTML.

Rodar: `python3 -m http.server 8123 -d app` e abrir `http://localhost:8123`.
Testar em largura de celular (320 e 390 px), com os três cães, e sem internet.

## Situação

- Ainda não publicado. Opção sugerida: Vercel, só com a autorização do tutor.
- Ainda não testado em celular de verdade.
