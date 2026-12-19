# ICEH — Calculadora da Maldade Humana | Índice de Consequências Econômicas Humanas

Projeto de pesquisa e sistema integrado de análise das consequências econômicas e humanas de crises, conflitos, desastres, políticas e choques sistêmicos.

**Criador e proponente:** Adriano Gomes da Silva  
**Repositório:** público  
**Idioma principal:** português (Brasil)  
**Estado:** reconstrução metodológica e desenvolvimento em andamento.

## Objetivo

Construir a **Calculadora da Maldade Humana — ICEH**, um índice rastreável para analisar consequências econômicas e humanas de atos, crises, conflitos, decisões e acontecimentos em diferentes populações, países e horizontes temporais. O nome expressa o objeto de estudo — consequências da maldade humana —, mas o cálculo não presume intenção, não sentencia culpa moral e não é um índice direcionado contra uma pessoa. Atribuição de responsabilidade exige evidência separada e suficiente.

## Base matemática preservada

`ICEH = 0,5 × R + 0,5 × F`

- R reúne R1–R5; cada componente representa 10% do ICEH.
- F reúne F1–F6; cada componente representa 1/12 do ICEH.
- Escala de componentes: 0–100, conforme definição e normalização próprias.

Quando todos os componentes estiverem válidos:

`R = (R1 + R2 + R3 + R4 + R5) / 5`  
`F = (F1 + F2 + F3 + F4 + F5 + F6) / 6`

Ausência de dado não é zero. Não há redistribuição de pesos. O cálculo oficial fica bloqueado se algum componente obrigatório estiver ausente ou inválido.

## Reconstrução em andamento

O projeto não ficará paralisado pela ausência de arquivos antigos. O material existente será preservado e as partes ausentes serão reconstruídas em versões identificadas, seguindo os objetivos originais e os princípios de evidência e rastreabilidade.

- [Plano de reconstrução metodológica](docs/reconstrucao-metodologica.md)
- [Modelo de fichas dos componentes](data/modelo-componentes-reconstrucao.json)
- [Registro metodológico inicial](docs/metodologia-inicial.md)

Cada informação terá um estado: **recuperado**, **reconstruído — proposta**, **em validação**, **aprovado** ou **bloqueado**. Uma reconstrução nunca será apresentada como documento histórico recuperado.

## Princípios de integridade

- Toda informação deve indicar fonte, período, unidade, transformação e versão.
- Separar observações, declarações oficiais, estimativas independentes, hipóteses e projeções.
- Não confundir correlação com causalidade nem atribuir automaticamente toda variação ao evento estudado.
- Evitar dupla contagem; distinguir estoque, fluxo, dano, perda e efeito direto ou indireto.
- Não inventar limites, mapeamentos U1–U11, séries ou resultados históricos ausentes.
- Preservar decisões metodológicas e memória de cálculo reproduzível.

## Transparência

Este repositório é público. Não incluir dados pessoais, credenciais, tokens, documentos privados ou informações protegidas. Nenhum resultado será chamado de oficial antes da validação metodológica e matemática.
