# ICEH — Comparação experimental de cenários (v1)

## Objetivo
Adicionar uma ferramenta matemática para comparar dois conjuntos completos de componentes ICEH já normalizados entre 0 e 100: um cenário de referência e um cenário de comparação.

## O que a ferramenta faz
- valida separadamente os 11 componentes de cada cenário;
- bloqueia a comparação se houver dado ausente, não numérico ou fora de 0–100;
- calcula R, F e ICEH de cada cenário usando o núcleo existente;
- apresenta diferenças aritméticas por componente, por grupo e no resultado combinado;
- mantém o estado como SIMULATION_ONLY e official=false.

## O que a ferramenta NÃO faz
- não atribui significado causal às diferenças;
- não classifica automaticamente uma variação como boa ou ruim;
- não afirma significância estatística;
- não cria dados nem preenche componentes ausentes;
- não substitui a validação das definições, fontes, limites e normalizações dos componentes.

## Convenção
Delta = valor do cenário de comparação − valor do cenário de referência.

Um delta positivo significa apenas que o valor numérico aumentou. A interpretação substantiva depende da definição validada do componente e das evidências do caso.

## Uso
```js
import { compareICEHScenarios } from "./scenario-comparison.js";

const resultado = compareICEHScenarios(cenarioBase, cenarioComparado);
```

## Estado
Implementação experimental. Os testes automatizados cobrem igualdade, diferença aritmética, bloqueio por ausência e bloqueio por valor fora do intervalo. A execução dos testes deve ser registrada separadamente; aprovação dos testes não valida a metodologia científica dos componentes.
