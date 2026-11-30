# Rumo ao B2

Projeto de estudo de inglês para sair do nível **A2** e alcançar o **B2** (chegando ao C1 na reta final), com um plano de **130 dias de aula** que você faz no seu ritmo: **3, 6 ou 12 meses**. A rotina base é de cerca de 1 hora por dia.

O projeto é um caderno de estudo que roda direto no navegador, sem instalar nada: [pimenteldiogo.github.io/rumo-ao-b2](https://pimenteldiogo.github.io/rumo-ao-b2/) ou abra o [index.html](index.html).

## Objetivo

Chegar ao nível B2 de inglês, validando a evolução com testes periódicos e, ao final, prestando uma prova de certificação (por exemplo, o B2 First).

## Funcionalidades

- **Ritmo ajustável:** plano de 3, 6 ou 12 meses, escolhido num seletor.
- **Adiantar aulas:** puxe a próxima aula para qualquer dia, inclusive sábado e domingo.
- **Revisar temas:** use um dia para rever um assunto já assistido.
- **Resumo para o tutor:** texto pronto para colar no Claude com o que você estudou.
- **Listening no YouTube:** vídeos do mesmo tema das aulas, com link para abrir ou copiar.
- **Resultados do EF SET:** registre cada teste e veja a evolução num gráfico com as faixas do CEFR e a meta B2.
- **Diário de escrita:** uma página para escrever todo dia em inglês, com roteiro baseado nas aulas do dia.
- **Progresso salvo:** fica no navegador e, quando disponível, sincroniza com a sua conta.

## Como o plano está organizado

O conteúdo é dividido em 26 "semanas de estudo", cada uma com **10 vídeos** de gramática, vocabulário e situações de fala (*speaking*), seguindo o cronograma de 6 meses do canal [Nação Fluente](https://www.nacaofluente.com/blog/como-aprender-ingles-no-youtube/). Cada dia de aula tem 2 vídeos, o que dá 130 dias de aula.

| Semanas de estudo | Foco |
|-------------------|------|
| 1–8 | Revisão A1–A2 |
| 9–16 | A2–B1 |
| 17–20 | B2 |
| 21–26 | C1 + reforço para a prova |

Na semana do calendário, os dias são divididos assim:

- **Segunda a sexta:** aulas em vídeo, Praktika e podcast
- **Sábado:** revisão da semana
- **Domingo:** livre (teste EF SET nas semanas de checkpoint)

## Escolha seu ritmo

O seletor **Ritmo** define quantos dias de aula cabem em cada dia útil. Em todos os ritmos as 130 aulas são cobertas, e a trilha de semanas, as fases e os checkpoints se ajustam.

| Ritmo | Aulas por dia útil | Duração |
|-------|--------------------|---------|
| 3 meses | 2 dias de aula (4 vídeos) | 13 semanas |
| 6 meses | 1 dia de aula (2 vídeos) | 26 semanas (padrão) |
| 12 meses | 1 dia de aula a cada 2 dias úteis | 52 semanas |

### Adiantar ou revisar

Em qualquer dia (inclusive sábado e domingo) há dois controles:

- **+ Adiantar próxima aula:** puxa a próxima aula ainda não agendada para aquele dia. Marcar o vídeo conta no progresso geral.
- **+ Revisar tema já visto:** escolhe um assunto já assistido e usa o dia para revisá-lo. O menu aparece depois que você marcar alguma aula como feita.

Os dois têm botão **×** para remover.

## Rotina diária (cerca de 1h)

- 20–30 min de conversação com IA no **Praktika** (inglês de negócios)
- Os vídeos do dia: pause e repita as frases em voz alta
- 10 min de **Anki** com as palavras novas
- **Podcast** no carro, na corrida ou durante tarefas domésticas

Podcasts sugeridos: *BBC 6 Minute English*, *Business English Pod* e, a partir da semana de estudo 17, um podcast de tecnologia em inglês (Java ou Flutter).

## Listening (YouTube)

Cada aula de vocabulário e de tópico tem o seu próprio vídeo de listening, de canais de professores de inglês (BBC Learning English, Bob the Canadian, English with Lucy, engVid, Oxford Online English, British Council e outros). Cada dia de semana mostra até 3 desses vídeos, com link para abrir e botão para copiar, sem repetir vídeo na mesma semana.

Além disso, cerca de 100 aulas (inclusive de gramática) têm um link **Ronnie ↗** ao lado do **assistir ↗**: uma aula da [Ronnie, do engVid](https://www.youtube.com/@engvidRonnie) sobre o mesmo assunto, como segunda opção de explicação.

Quando uma aula não tem vídeo próprio, entra um vídeo da [playlist de listening A2](https://www.youtube.com/playlist?list=PLhNRdHEdUQexUblCTMd1ATwOd5J4SxtNM) do mesmo tema. A lista completa dessa playlist fica no painel **Listening A2**.

## Resumo para o tutor

A seção **Resumo das atividades** junta o que você concluiu num texto pronto para colar no Claude:

- **Ainda não enviadas** (padrão): traz só o que você ainda não mandou, então dias atrasados ou extras entram juntos. Depois de enviar, use **Marcar como enviado**.
- **Toda a semana aberta:** resume a semana que você está vendo.
- As atividades são agrupadas pelo dia em que você realmente as marcou.
- Há um campo de **anotações** (dificuldades, dúvidas, frases para testar), que entra no texto.
- O texto pede uma conversa curta em inglês sobre os temas, correção dos erros no final e 5 frases com a gramática nova.

## Resultados do EF SET

No painel **Resultados do EF SET** você registra a data, a nota geral (0–100) e, se houver, as notas de leitura e listening. O painel mostra:

- quanto a nota subiu ou caiu desde o último teste e desde o primeiro;
- o nível CEFR de cada nota (faixas do efset.org: A1 21–30, A2 31–40, B1 41–50, B2 51–60, C1 61–70, C2 71+);
- quantos pontos faltam para o B2;
- um gráfico da evolução com a linha da meta B2.

## Diário (diario.html)

Uma entrada curta por dia, escrita em inglês:

1. **Roteiro do dia** com as aulas daquela data: explicar sem olhar as anotações, escrever frases com a gramática nova, usar o vocabulário novo e, no fim, uma reflexão curta sobre o que foi difícil.
2. **Meta de 50 a 150 palavras**, com contador.
3. **Copiar para correção no Claude**: o texto vai com instruções para corrigir só os 2 ou 3 erros mais importantes e explicar em português.
4. **Correções**: cole a resposta; os erros aparecem em **Erros para evitar** nos dias seguintes.
5. Depois de 15 entradas o roteiro fica recolhido, para você escrever com mais liberdade.

Por que funciona, segundo a pesquisa:

- Puxar da memória o que estudou retém mais do que reler ([Roediger & Karpicke, 2006](https://pubmed.ncbi.nlm.nih.gov/16507066/)).
- Escrever faz você notar o que ainda não consegue dizer (hipótese do *output*, Swain).
- Diários com perguntas guiadas rendem mais do que escrita livre, e retirar o roteiro aos poucos é melhor do que mantê-lo ([Nückles et al., 2010](https://link.springer.com/doi/10.1007/s11251-009-9106-9)).
- Escrita curta e frequente com perguntas de reflexão tem efeito positivo pequeno, porém consistente (Bangert-Drowns et al., 2004).
- Diário com correção melhora a precisão mais do que sem correção ([estudo em Taiwan](https://doaj.org/article/38539583c6d2482f8151a72b09c5a02d); Bitchener & Knoch, 2010).

## Revisão de sábado

1. Reler as anotações da semana
2. Fazer o Anki da semana
3. Escrever 5 frases com a gramática nova e mandar para correção
4. Conversa curta de 10 min sobre os temas da semana

## Checkpoints

Testes **EF SET** (90 min, gratuitos) para medir o nível. Ficam no domingo da semana em que termina a respectiva semana de estudo:

| Semana de estudo | Meta |
|------------------|------|
| 8 | Descobrir o nível de partida |
| 16 | B1 firme |
| 20 | B2 com folga, para marcar a prova |
| 26 | Último teste antes da prova |

## Como usar

1. Abra o site e escolha a **data de início** (qualquer dia) e o **ritmo**.
2. Marque os vídeos e tarefas conforme avança; o progresso aparece na trilha de semanas.
3. Quando quiser conversar com o tutor, copie o **Resumo das atividades** e cole no Claude.

## Desenvolvimento

O código está em TypeScript (`src/`): `core.ts` é a base comum, `app.ts` é a página do plano e `diario.ts` a do diário. Eles compilam para `dist/app.js` e `dist/diario.js`, carregados pelo `index.html` e pelo `diario.html`. O CSS das duas páginas está em `style.css`. O `dist/` fica versionado porque o GitHub Pages publica direto da branch, sem build.

```
npm install
npm run build   # gera dist/app.js e dist/diario.js
```

Depois de alterar o TypeScript, rode o build antes de fazer o commit.

## Cronogramas em PDF

- [cronograma-3-meses.pdf](cronograma-3-meses.pdf)
- [cronograma-6-meses.pdf](cronograma-6-meses.pdf)
- [cronograma-12-meses.pdf](cronograma-12-meses.pdf)
