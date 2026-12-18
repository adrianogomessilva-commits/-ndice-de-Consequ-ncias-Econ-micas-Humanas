# ICEH — Índice de Consequências Econômicas Humanas

Projeto de pesquisa e sistema de acompanhamento das consequências econômicas e humanas de crises, conflitos, desastres e outros eventos de grande impacto.

**Criador e proponente:** Adriano Gomes da Silva  
**Repositório:** público  
**Idioma principal:** português (Brasil)

## Princípios

- Rastreabilidade: todo dado publicado deve indicar fonte, período, unidade, transformação e versão.
- Separação entre fatos observados, declarações oficiais, estimativas independentes, hipóteses e projeções.
- Ausência de dados não é zero; dado ausente ou inválido bloqueia o cálculo correspondente.
- Não redistribuir pesos quando um componente estiver ausente.
- Evitar dupla contagem e não confundir correlação com causalidade.
- Não publicar um resultado oficial sem evidência suficiente e memória de cálculo reproduzível.
- Preservar decisões metodológicas e histórico de versões.

## Situação inicial deste repositório

Este repositório foi criado para organizar a futura aplicação PWA, calculadora, painel, documentação e trilha de auditoria do ICEH. O conteúdo metodológico histórico e a planilha mestra ainda precisam ser recuperados e conferidos antes de importar limites, mapeamentos, séries ou pontuações.

**Não há, nesta versão inicial, um valor oficial calculado do ICEH.**

## Estrutura planejada

- `/app` — aplicação web progressiva (PWA).
- `/docs` — metodologia, definições, decisões e documentação.
- `/data` — dados aprovados, metadados e fontes (sem inserir valores não verificados).
- `/audit` — registros de validação, alterações e memória de cálculo.

## Fórmula de referência registrada

A estrutura geral informada para o índice é:

`ICEH = 0,5 × R + 0,5 × F`

com R formado por cinco componentes (R1–R5) e F por seis componentes (F1–F6). A implementação operacional depende da recuperação e conferência das definições, limites, escalas, regras e mapeamentos aprovados. Nenhum componente ausente será tratado como zero.

## Transparência

Como este repositório é público, não inclua dados pessoais, credenciais, tokens, documentos privados ou informações protegidas. Antes de publicar bases ou documentos históricos, confira direitos de uso e eventuais dados sensíveis.
