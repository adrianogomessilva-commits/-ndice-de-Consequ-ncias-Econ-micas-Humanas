# Integração documental entre evidências e componentes do ICEH

**Identificador:** ICEH-CALC-023  
**Estado:** implementado em branch de desenvolvimento; aguardando testes automatizados e revisão antes da integração à produção.  
**Escopo:** associação de registros de evidência aos códigos já existentes R1–R5 e F1–F6.

## O que foi acrescentado

- O formulário de evidências aceita associação opcional a um ou mais componentes.
- A associação é armazenada em componentCodes no próprio registro de evidência.
- A edição recupera as marcações existentes; salvar mantém o identificador e os metadados anteriores.
- A lista de evidências exibe os componentes associados.
- A aba Conferência mostra a quantidade de evidências associadas a cada componente.
- Evidências antigas sem componentCodes continuam legíveis e são classificadas apenas como ainda não associadas.
- O resumo conta por componente somente registros ligados a um acontecimento existente; associações órfãs são informadas separadamente.
- O módulo foi incluído no cache offline e tem testes próprios.

## O que a associação NÃO faz

A associação é um apontamento documental preliminar. Ela não decide se um documento é pertinente, confiável, independente ou suficiente; não comprova causalidade; não transforma valores brutos em notas; não aprova fichas metodológicas; não define indicadores, unidades, limites ou normalização; não altera pesos nem fórmulas; e não libera pontuação oficial.

Uma evidência pode ser relacionada a mais de um componente quando isso fizer sentido para a investigação. Essa marcação não autoriza somar o mesmo prejuízo várias vezes: a análise de sobreposição continua obrigatória.

## Preservação

A alteração é aditiva e retrocompatível. Não é executada migração em massa dos registros locais. Os campos existentes, identificadores, datas, vínculos com acontecimentos, backups e estrutura do ICEH permanecem. O código calculator-core.js não foi modificado nesta entrega.

A fórmula documentada continua ICEH = 0,5 × R + 0,5 × F; os pesos documentados do grupo R e do grupo F permanecem inalterados. Nenhum limite histórico U1–U11 ou mapeamento U→R/F foi reconstruído ou presumido nesta entrega.

## Pendências que permanecem

1. Recuperar a planilha mestra histórica original e a Tabela 5 correspondente, que não foram localizadas no inventário disponível nesta sessão.
2. Conferir os limites históricos U1–U11 e a correspondência aprovada entre U1–U11 e R/F a partir dessa fonte original.
3. Completar as fichas de cada R/F com definição, indicador, fonte, unidade, janela temporal, normalização e limites justificados.
4. Validar a pertinência e suficiência de cada evidência marcada, investigar causalidade e testar sobreposição/dupla contagem.
5. Somente após essas etapas, decidir se algum componente pode ser considerado aprovado e se o ICEH pode deixar o estado de simulação não oficial.

## Testes previstos

Os testes deste módulo verificam o catálogo dos onze códigos, normalização de marcações, compatibilidade com registros antigos, contagem sem duplicação por registro e tratamento de vínculos órfãos. Eles não substituem a validação metodológica ou probatória.
