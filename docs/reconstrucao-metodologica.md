# Reconstrução metodológica do ICEH

**Projeto:** Índice de Consequências Econômicas Humanas  
**Criador e proponente:** Adriano Gomes da Silva  
**Estado:** reconstrução metodológica em andamento  
**Regra de integridade:** reconstruir a estrutura sem atribuir a ela a condição de documento histórico recuperado.

## 1. Objetivo original preservado

Construir um instrumento rastreável para analisar consequências econômicas e humanas associadas a crises, conflitos, desastres, decisões e choques sistêmicos, em escalas temporais e geográficas distintas. O ICEH avalia consequências; não é um julgamento moral de pessoas nem um índice contra qualquer indivíduo.

O sistema deve permitir análise por evento, país, grupo ou população afetada, desde que a unidade de análise esteja explicitada e os dados sejam comparáveis. O horizonte temporal deve ser declarado em cada estudo.

## 2. O que está confirmado como base

- Fórmula geral: **ICEH = 0,5 × R + 0,5 × F**.
- Cinco componentes R1–R5, com participação igual dentro da metade R: 10% do ICEH cada.
- Seis componentes F1–F6, com participação igual dentro da metade F: 1/12 do ICEH cada.
- Escala de componente: 0 a 100, sujeita às definições e limites próprios de cada componente.
- Zero é resultado mensurado válido; ausência de dado é ausência, nunca zero.
- Não redistribuir pesos quando houver componente ausente.
- Um cálculo oficial fica bloqueado se qualquer componente obrigatório estiver ausente, inválido ou sem evidência suficiente.
- Não presumir correspondência entre U1–U11 e R/F. Os limites e mapeamentos históricos serão recuperados quando houver evidência; na falta deles, serão reconstruídos como proposta nova e identificados como tal.

## 3. Equação operacional da estrutura conhecida

Quando todos os onze componentes estiverem validamente apurados:

`R = (R1 + R2 + R3 + R4 + R5) / 5`

`F = (F1 + F2 + F3 + F4 + F5 + F6) / 6`

`ICEH = 0,5R + 0,5F`

Forma equivalente:

`ICEH = 0,10(R1+R2+R3+R4+R5) + (F1+F2+F3+F4+F5+F6)/12`

A equivalência matemática não autoriza preencher definições, indicadores ou limites ausentes. Cada nota de componente deve ser produzida pela sua regra documentada, não por julgamento intuitivo.

## 4. Método de reconstrução

A reconstrução será feita em camadas, preservando os registros já existentes:

1. **Inventário:** listar o que existe no repositório, nas planilhas, nos estudos de caso e nas decisões registradas.
2. **Especificação:** para cada componente, documentar finalidade, fenômeno medido, indicador, unidade, direção, período, escala, limites, fonte e transformação.
3. **Evidência:** registrar dado bruto, fonte primária, fonte independente quando disponível, data de consulta, cobertura, limitações e memória de cálculo.
4. **Normalização:** definir uma transformação reproduzível para a escala 0–100, com limites justificados e tratamento explícito de extremos, revisões e valores ausentes.
5. **Não sobreposição:** mapear riscos de dupla contagem entre componentes e entre danos, perdas, estoques e fluxos.
6. **Validação:** testar casos históricos e extremos, sensibilidade aos limites, estabilidade temporal e coerência entre unidades de análise.
7. **Publicação:** separar versão experimental, versão reconstruída proposta e versão validada. Somente esta última pode gerar resultado oficial.

## 5. Ficha obrigatória de cada componente

Cada R ou F terá uma ficha com estes campos:

- Código e nome aprovado ou, se novo, nome provisório identificado como reconstruído.
- Objetivo de medição e conceito operacional.
- Fenômeno, população e unidade de análise.
- Indicador(es), fórmula e unidade original.
- Direção da escala: quando a consequência aumenta, o valor sobe ou desce?
- Limites inferior e superior, justificativa e regra para valores fora da faixa.
- Janela temporal e frequência.
- Fonte primária, fonte complementar e critérios de qualidade.
- Transformações, arredondamento e memória de cálculo.
- Dados ausentes, revisões, incerteza e condições de bloqueio.
- Relação com os demais componentes e risco de dupla contagem.
- Estado: recuperado, reconstruído-proposto, em validação ou aprovado.

## 6. Regras para evidência e causalidade

- Distinguir observação direta, estatística oficial, declaração oficial, estimativa independente, hipótese e projeção.
- Registrar separadamente impacto observado e parcela atribuível ao evento quando a atribuição causal não for demonstrável.
- Não atribuir automaticamente toda variação posterior ao evento analisado.
- Não confundir correlação com causalidade.
- Separar estoque de fluxo, dano patrimonial de perda de renda, custo fiscal de custo social e efeito direto de efeito indireto.
- Evitar dupla contagem de uma mesma consequência em indicadores diferentes.
- Registrar contrafactual apenas quando houver método e premissas explícitos.
- Não converter alerta ou risco potencial em consequência já realizada.

## 7. Governança dos estados

**RECUPERADO** — encontrado em documento ou registro anterior identificável e conferido.  
**RECONSTRUÍDO — PROPOSTA** — elaborado novamente a partir dos objetivos e princípios disponíveis; não é apresentado como original histórico.  
**EM VALIDAÇÃO** — há proposta e evidência, mas os testes ou a aprovação interna ainda não terminaram.  
**APROVADO** — passou por conferência metodológica, evidencial e matemática e tem versão registrada.  
**BLOQUEADO** — faltam dados ou condições essenciais para calcular.

A aprovação é interna ao projeto; não será alegada auditoria externa inexistente.

## 8. Plano de reconstrução por entregas

- **Entrega A — Arquitetura:** estrutura R/F, governança, dados, evidências e estados.
- **Entrega B — Fichas R1–R5 e F1–F6:** reconstruir definições e indicadores sem inventar equivalências.
- **Entrega C — Limites e normalização:** propor limites documentados e testar sensibilidade.
- **Entrega D — Casos e séries:** reconstruir séries comparáveis, começando pelos casos já trabalhados e mantendo as fontes.
- **Entrega E — Calculadora e painel:** implementar apenas regras especificadas e validar com testes independentes.
- **Entrega F — Histórico e auditoria interna:** registrar versões, decisões, correções e memória de cálculo.

## 9. Critério de conclusão

O ICEH só será considerado operacional quando cada componente tiver ficha completa, fonte e transformação rastreáveis, regras de ausência e incerteza, teste de não sobreposição e validação matemática. Até lá, o sistema pode exibir estrutura, pendências e simulações claramente identificadas, mas não pontuação oficial.

## 10. Limite desta reconstrução inicial

Este documento formaliza a arquitetura e o processo de reconstrução. Ele **não** inventa os nomes conceituais, os indicadores, os limites originais U1–U11, os resultados históricos ou o mapeamento U→R/F que ainda não foram comprovados. Esses itens serão reconstruídos em fichas versionadas, com justificativa e estado explícito.
