# Calculadora ICEH — fluxo simplificado e orientado

**Projeto:** Índice de Consequências Econômicas Humanas  
**Criador e proponente:** Adriano Gomes da Silva  
**Estado:** especificação de interface — proposta em validação  
**Regra:** simplificar a operação sem alterar a metodologia, os pesos ou os critérios de evidência aprovados.

## 1. Problema a resolver

A pessoa que utiliza a calculadora não deve precisar descobrir em qual aba está uma definição, interpretar sozinha códigos R/F ou procurar instruções espalhadas para conseguir registrar um componente. A interface deve apresentar a explicação, os campos, os critérios e o estado de validação no mesmo lugar.

## 2. Princípio de funcionamento

**Uma etapa por vez. Uma instrução clara por campo. Cálculo automático somente quando houver dados válidos.**

A calculadora deve funcionar como um assistente guiado. As abas deixam de ser depósitos de informação isolados e passam a ser etapas de um único fluxo, com navegação anterior/próxima, progresso visível e salvamento do trabalho em andamento.

## 3. Fluxo recomendado

### Etapa 1 — Identificação do acontecimento

Campos:
- Nome do acontecimento.
- Data ou intervalo.
- País, região ou população analisada.
- Categoria.
- Unidade de análise.
- Horizonte temporal do estudo.

Ajuda contextual: explicar que o ICEH mede consequências humanas e econômicas, não culpa ou intenção moral de pessoas.

### Etapa 2 — Evidências e fontes

Para cada evidência:
- Valor observado e unidade.
- Período de referência.
- Fonte e link/documento.
- Data de consulta.
- Tipo de evidência: observação, dado oficial, estimativa independente, hipótese ou projeção.
- Limitações e observações.

A interface deve aceitar evidências incompletas como rascunho, mas não tratá-las como evidência validada.

### Etapa 3 — Componentes R1–R5

Exibir os cinco componentes em uma lista simples. Cada cartão deve conter:
- Código e nome metodológico confirmado.
- Explicação em linguagem simples: o que mede e o que não mede.
- Indicador, unidade e período exigidos.
- Fonte ou evidência vinculada.
- Regra de transformação e limites aprovados.
- Campo de entrada claramente identificado.
- Exemplo ilustrativo somente se estiver rotulado como exemplo, nunca como dado real.
- Estado: pendente, incompleto, em validação, válido ou bloqueado.

Ao selecionar um componente, mostrar sua ficha completa na mesma tela ou em painel expansível. Não exigir que o usuário abra outra aba para consultar a definição.

### Etapa 4 — Componentes F1–F6

Repetir exatamente o mesmo padrão de interação da etapa R. A interface deve deixar claro que F pertence à dimensão F, sem misturar os grupos nem alterar seus pesos.

### Etapa 5 — Conferência automática

Apresentar uma lista de verificação:
- Os 11 componentes obrigatórios estão preenchidos?
- Cada valor tem unidade e período?
- Cada valor tem fonte rastreável?
- A transformação aplicada é a aprovada para aquele componente?
- Há dados ausentes, inválidos ou incompatíveis?
- Há risco de dupla contagem?
- A evidência sustenta o grau de certeza atribuído?

Cada problema deve apontar diretamente para o campo que precisa de correção.

### Etapa 6 — Resultado e memória de cálculo

Somente liberar o resultado oficial quando todos os componentes obrigatórios estiverem válidos.

Exibir:
- Média R e média F.
- Contribuição de cada componente para o resultado.
- Fórmula aplicada.
- Valores originais, unidades e transformações.
- Fontes e períodos.
- Memória de cálculo reproduzível.
- Limitações e classificação de certeza.
- Versão metodológica utilizada.

Se faltar qualquer componente obrigatório, mostrar **CÁLCULO OFICIAL BLOQUEADO**, informar exatamente o que falta e permitir salvar o estudo sem fabricar pontuação.

## 4. Como as abas devem ajudar

As abas podem continuar existindo, mas não devem obrigar o usuário a alternar entre elas para entender o que fazer.

- **Visão geral:** progresso, etapas concluídas e pendências.
- **Acontecimento:** identificação do estudo.
- **Evidências:** cadastro e vínculo das fontes.
- **Dimensão R:** R1–R5 com explicações incorporadas.
- **Dimensão F:** F1–F6 com explicações incorporadas.
- **Conferência:** erros, dados ausentes e validações.
- **Calculadora:** resultado, fórmula e memória de cálculo.
- **Histórico:** versões, alterações e decisões.

As informações metodológicas devem ser reutilizadas nos cartões e campos correspondentes. Não duplicar definições manualmente em vários lugares.

## 5. Regras matemáticas imutáveis nesta melhoria

Quando todos os componentes estiverem válidos:

R = (R1 + R2 + R3 + R4 + R5) / 5

F = (F1 + F2 + F3 + F4 + F5 + F6) / 6

ICEH = 0,5 × R + 0,5 × F

- R1–R5: 10% do ICEH cada.
- F1–F6: 1/12 do ICEH cada.
- Escala dos componentes: 0–100, conforme a ficha metodológica aprovada.
- Ausência de dado nunca é zero.
- Não redistribuir pesos.
- Não calcular resultado oficial com componente obrigatório inválido ou ausente.
- Não criar definições, limites ou correspondências U1–U11 por suposição.

## 6. Facilidade de uso e acessibilidade

- Linguagem simples, sem exigir conhecimento matemático do usuário.
- Uma ação principal por etapa.
- Campos com exemplos de formato e unidade esperada.
- Explicações curtas ao lado do campo, com detalhes expansíveis.
- Indicador de progresso e pendências em linguagem direta.
- Mensagens de erro que expliquem como corrigir, não apenas que há erro.
- Layout adequado a celular.
- Não apagar dados ao voltar de etapa.
- Permitir salvar como rascunho sem apresentar rascunho como resultado oficial.

## 7. Testes de aceitação

1. Um usuário consegue identificar o próximo passo sem consultar documentação externa.
2. A definição de cada R/F está disponível junto ao respectivo campo.
3. É possível preencher o estudo sequencialmente, sem alternância desnecessária entre abas.
4. Um componente sem dado permanece pendente, não recebe zero.
5. Um componente com fonte ou unidade ausente é sinalizado e não validado.
6. Com os 11 componentes válidos, o resultado reproduz a fórmula e os pesos registrados.
7. A interface mostra exatamente quais pendências impedem o cálculo.
8. A navegação funciona em tela de celular.
9. Nenhuma melhoria visual altera o significado metodológico dos indicadores.

## 8. Limites desta proposta

Esta especificação melhora a experiência de preenchimento; não redefine o ICEH. Nomes, indicadores, limites e regras históricas ainda não comprovados devem continuar identificados como pendentes ou reconstruídos em proposta versionada. A implementação deve primeiro inspecionar a aplicação existente e preservar seus dados e funcionalidades antes de substituir qualquer tela.
