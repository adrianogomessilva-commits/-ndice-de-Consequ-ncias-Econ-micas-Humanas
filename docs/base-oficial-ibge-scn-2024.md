# Base oficial de referência — IBGE, SCN 2024

**Projeto:** Índice de Consequências Econômicas Humanas (ICEH)  
**Criador/proponente:** Adriano Gomes da Silva  
**Estado:** fonte oficial localizada; extração e conferência dos dados ainda pendentes.

## Fonte primária identificada

Instituto Brasileiro de Geografia e Estatística (IBGE), *Sistema de Contas Nacionais — Brasil, 2024*, referência 2010.

- Página oficial da publicação: https://www.ibge.gov.br/estatisticas/economicas/contas-nacionais/9052-sistema-de-contas-nacionais-novoportal/economicas/contas-nacionais/9052-sistema-de-contas-nacionais-brasil.html
- Índice oficial das tabelas sinóticas 2024: https://ftp.ibge.gov.br/Contas_Nacionais/Sistema_de_Contas_Nacionais/2024/indice_tabelas_sinoticas.pdf
- Diretório oficial de arquivos XLS: https://ftp.ibge.gov.br/Contas_Nacionais/Sistema_de_Contas_Nacionais/2024/tabelas_xls/sinoticas/
- Arquivo identificado no diretório oficial: `tab05.xls`.
- URL direta do arquivo listado pelo IBGE: https://ftp.ibge.gov.br/Contas_Nacionais/Sistema_de_Contas_Nacionais/2024/tabelas_xls/sinoticas/tab05.xls.

A página do IBGE informa que a publicação de 2024 apresenta as Tabelas de Recursos e Usos e as Tabelas Sinóticas para 2000–2024. A Tabela 5 é intitulada “Componentes do Produto Interno Bruto sob as três óticas, valores correntes e constantes e variação de volume, preço e valor”.

## Relação com o ICEH

O checklist de conclusão do ICEH indica a Tabela 5 do SCN 2024 como base a conferir para:
- **R1:** PIB total — conferir linha, coluna, conceito e variação de volume;
- **R3:** consumo das famílias — conferir linha, coluna, conceito e variação de volume;
- **R5:** exportações de bens e serviços — conferir linha, coluna, conceito e variação de volume.

Essa relação é um roteiro de conferência documental, não autorização para presumir a normalização, o limite ou a nota de qualquer componente.

## O que ainda falta antes de incorporar números

1. Obter e abrir o arquivo original `tab05.xls` ou sua versão ODS correspondente.
2. Registrar aba, linhas, colunas, unidade, período, edição e eventuais notas metodológicas.
3. Conferir todos os anos de 2000 a 2024 e registrar revisões ou ausências.
4. Confirmar se a série/coluna identificada corresponde exatamente à definição aprovada de cada componente.
5. Preservar os valores brutos e a memória de cálculo; não converter variações em notas ICEH sem recuperar a regra e os limites aprovados.

## Limite metodológico

A localização da fonte não significa que os dados tenham sido extraídos, validados ou incorporados ao cálculo. Não foram atribuídos valores, limites ou pontuações nesta etapa. A fórmula ICEH, os pesos e os componentes permanecem inalterados.


## Verificação complementar da publicação e controle de versão

Em nova consulta à página oficial do IBGE, foi confirmada a publicação **Sistema de Contas Nacionais: Brasil — 2024**, com Tabelas Sinóticas para o período de 2000 a 2024. A página identifica a Tabela 5 pelo título acima e informa que o IBGE adota política de revisão dos dados divulgados. O índice oficial das tabelas também lista a Tabela 5 para 2000–2024.

**Atenção à comparabilidade:** esta publicação está identificada como referência 2010. O IBGE também documenta o processo de implantação da nova série do SCN com ano-base 2021. Portanto, qualquer série extraída desta publicação deverá guardar explicitamente a edição, a referência metodológica e a data de extração; eventual série futura com base 2021 não poderá ser concatenada automaticamente com a série de referência 2010 sem estudo de compatibilidade e retropolação.

**Estado de obtenção:** os diretórios oficiais XLS e ODS foram localizados, inclusive o arquivo `tab05.ods` no diretório sinótico. A tentativa de obter o binário diretamente pelo ambiente de execução desta sessão não foi concluída. Nenhum valor foi extraído, conferido ou incorporado. A etapa continua pendente até a abertura efetiva do arquivo.
