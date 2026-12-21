# ICEH — Índice de Consequências Econômicas Humanas

Projeto de pesquisa e sistema integrado de análise das consequências econômicas e humanas de crises, conflitos, desastres, políticas e choques sistêmicos.

**Criador e proponente:** Adriano Gomes da Silva  
**Repositório:** público  
**Idioma principal:** português (Brasil)  
**Estado:** reconstrução metodológica e desenvolvimento em andamento.

## Objetivo

Construir um índice rastreável para analisar consequências humanas e econômicas em diferentes eventos, populações, países e horizontes temporais. O ICEH não é um julgamento moral de indivíduos nem um índice direcionado contra uma pessoa.

## Base matemática preservada

`ICEH = 0,5 × R + 0,5 × F`

- R reúne R1–R5; cada componente representa 10% do ICEH.
- F reúne F1–F6; cada componente representa 1/12 do ICEH.
- Escala de componentes: 0–100, conforme definição e normalização próprias.

Quando todos os componentes estiverem válidos:

`R = (R1 + R2 + R3 + R4 + R5) / 5`  
`F = (F1 + F2 + F3 + F4 + F5 + F6) / 6`

Ausência de dado não é zero. Não há redistribuição de pesos. O cálculo oficial fica bloqueado se algum componente obrigatório estiver ausente ou inválido.

## Edição de registros

Acontecimentos e evidências podem ser editados nos formulários locais. A edição preserva o identificador original e a data de criação, registra a data de atualização e mantém os vínculos entre evidências e acontecimentos. A edição não valida automaticamente o conteúdo.

## Estrutura de investigação em cinco eixos

A investigação de cada acontecimento será organizada em cinco eixos: (1) causa e responsabilidade; (2) duração do acontecimento; (3) tempo de recuperação; (4) duração e persistência das consequências; e (5) custo efetivo dos prejuízos. A abrangência geográfica e os impactos humanos, econômicos, sociais e ambientais serão registrados transversalmente. Esta estrutura orienta a investigação; não altera a fórmula, os pesos ou as definições dos componentes do ICEH.

- [Estrutura de investigação em cinco eixos](docs/estrutura-investigacao-cinco-eixos.md)

## Registro inicial dos cinco eixos

O fluxo guiado permite registrar, de forma opcional e preliminar, informações sobre causa/responsabilidade, duração do acontecimento, tempo de recuperação, persistência das consequências e valor/categoria do prejuízo. Esses dados são anexados ao registro local do acontecimento e incluídos no backup existente. O preenchimento não valida alegações, não substitui pesquisa documental e não gera pontuação.

## Experiência do usuário

A entrada principal do sistema é orientada ao acontecimento e usa linguagem cotidiana. A pessoa informa o que ocorreu, onde, quando e o que deseja compreender; não precisa conhecer códigos, parâmetros ou fórmulas. A área de pesquisa e cálculo fica separada em uma seção técnica. O registro inicial não gera pontuação: conclusões só serão exibidas quando houver evidências suficientes e metodologia validada.

## Calculadora — estado atual

O painel também ganhou abas informativas para Visão geral, Acontecimento, Evidências, Dimensão R, Dimensão F, Conferência e Metodologia. Cada uma explica seu propósito e registra as pendências sem inventar definições históricas. As abas Acontecimento e Evidências aceitam cadastros locais com vínculo entre registros e exportação conjunta em backup JSON. Esses cadastros não validam automaticamente fontes ou componentes. A interface apresenta um indicador de preenchimento dos 11 componentes e separa valores válidos, campos ausentes e entradas inválidas. Esse indicador é apenas uma verificação de entrada: não substitui evidência, ficha metodológica ou validação de componente. Mesmo com 11 valores numéricos, o resultado continua identificado como simulação não oficial. Consulte o [Guia de preenchimento das abas](docs/GUIA-PREENCHIMENTO-ABAS.md) para registrar recortes, fontes, unidades, períodos, bases monetárias e limitações.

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


## Catálogo de países e territórios — ICEH-CALC-008

Os campos de país no fluxo simplificado e no cadastro técnico passam a usar seleção por lista, sem exigir que a pessoa digite o nome do país. A lista utiliza os códigos de região ISO 3166-1 alpha-2 e os nomes em português fornecidos pela API Intl.DisplayNames do navegador. A lista inclui países e territórios abrangidos pelo padrão; a apresentação é ordenada alfabeticamente e inclui bandeiras. Registros antigos com texto livre são preservados como opções legadas quando editados. A seleção padroniza o código do país no novo registro. A abrangência da evidência também passa a oferecer categorias geográficas predefinidas.

O catálogo não presume quais países foram afetados: a seleção continua sendo uma informação declarada pelo usuário, sujeita à verificação documental. A seleção de um país não prova causalidade nem impacto. A lista é local e não depende de serviço externo em tempo de uso.


## Catálogos guiados adicionais — ICEH-CALC-009

O formulário dos cinco eixos oferece faixas selecionáveis para duração do acontecimento e tempo de recuperação, e o cadastro de evidências oferece unidades de medida comuns em uma lista padronizada. As opções são categorias de entrada, não estimativas automáticas nem substitutos de valores precisos. Quando uma unidade ou duração específica não estiver na lista, há opção de classificação não padronizada. Ao editar registros antigos, valores históricos que não existam no catálogo são preservados como opções legadas. Nenhuma conversão, agregação ou pontuação automática é aplicada por esta mudança.


## Catálogo de instituições e fontes — ICEH-CALC-010

O campo de instituição/autor/fonte no cadastro de evidências oferece sugestões de organismos internacionais, instituições brasileiras, bancos centrais, órgãos públicos e fontes acadêmicas. O campo continua aceitando texto livre para autores, instituições e publicações não incluídos no catálogo. As sugestões servem apenas para padronizar a identificação informada: não certificam a autenticidade do documento, a qualidade da instituição, a independência da estimativa ou a validade do dado. A URL, o título, o método, o período e as limitações continuam registrados separadamente. Registros anteriores permanecem compatíveis, pois o valor final continua armazenado no mesmo campo `source`.


## Catálogos de setores e consequências — ICEH-CALC-011

O fluxo simplificado permite selecionar simultaneamente setores econômicos e serviços possivelmente afetados, além de tipos de consequências a investigar. Os setores incluem atividades produtivas, trabalho, renda, finanças, energia, água, alimentação, transporte, infraestrutura, saúde, educação, habitação, turismo, comunicações, setor público, comércio exterior e meio ambiente. Os tipos de consequência incluem efeitos humanos, sociais, econômicos, físicos, ambientais e necessidades de recuperação. As seleções ficam em listas próprias no registro do acontecimento e acompanham o backup local já existente. Registros antigos que guardavam essas escolhas dentro do objeto de investigação continuam sendo lidos. São marcadores de escopo investigativo, não evidência de ocorrência, magnitude, causalidade ou responsabilidade. Nenhuma pontuação, conversão, agregação ou alteração de fórmula é aplicada.



## Associação documental entre evidências e componentes — ICEH-CALC-023

O cadastro de evidências permite marcar, de forma opcional, quais componentes R1–R5 e F1–F6 podem ser relevantes para o documento ou dado registrado. A associação é armazenada no próprio registro de evidência (componentCodes), preserva os campos anteriores e integra o backup JSON existente. Registros antigos sem essa propriedade continuam válidos e aparecem como ainda não associados.

A aba Conferência apresenta a contagem das associações por componente. A contagem exige que a evidência continue vinculada a um acontecimento existente. Marcar um componente não valida a fonte, o conteúdo, a causalidade, a definição, o limite ou a suficiência probatória; não gera nota e não altera a fórmula, os pesos, os limites históricos ou o estado de simulação não oficial. O vínculo é uma etapa de organização documental, não aprovação metodológica.

- [Registro da integração evidência–componente](docs/integracao-evidencias-componentes.md)

## Fonte oficial IBGE — SCN 2024

A referência oficial identificada para a conferência das séries macroeconômicas de R1, R3 e R5 é a Tabela 5 do Sistema de Contas Nacionais 2024 (referência 2010), com tabelas sinóticas cobrindo 2000–2024. A localização da fonte não equivale à extração ou validação dos dados. Consulte [docs/base-oficial-ibge-scn-2024.md](docs/base-oficial-ibge-scn-2024.md) para o registro de proveniência e as pendências de conferência.

## Relação com a Quinta Revolução Industrial GENIALIDADE

O ICEH poderá, em uma investigação futura e delimitada, contribuir para estudar consequências humanas e econômicas de mudanças tecnológicas ou produtivas. Isso dependerá de perguntas específicas, fontes adequadas, método definido e evidência suficiente. O ICEH permanece uma pesquisa independente; sua fórmula e seus componentes não foram convertidos em medida oficial da Quinta Revolução Industrial, e não existe integração técnica neste momento.


## Referência — Quinta Revolução Industrial GENIALIDADE

Este projeto mantém sua finalidade e seu histórico próprios. Sua possível contribuição ao programa industrial deve seguir o escopo e os limites descritos no mapa de integração. Referência do programa: https://github.com/adrianogomessilva-commits/QUINTA-REVOLUCAO-INDUSTRIAL. A existência desta referência não significa integração técnica, transferência de código ou validação de funcionalidades.
