# Registro de desenvolvimento do ICEH

## ICEH-CALC-001 — Indicador de preenchimento da calculadora

**Estado:** implementado; aguardando confirmação de uso em dispositivo móvel.  
**Escopo:** interface e validação de entrada.  
**Alterações:** inclusão de resumo em tempo real para os onze campos, separando valores válidos, ausentes e inválidos; mensagens indicam os códigos pendentes.  
**Integridade metodológica:** nenhuma alteração na fórmula ICEH = 0,5 × R + 0,5 × F, nos pesos R/F, nos limites históricos, nas definições dos componentes ou em resultados anteriores.  
**Limite:** onze valores numericamente válidos permitem apenas uma simulação; não demonstram evidência suficiente nem autorizam resultado oficial.  
**Testes:** cobrem separação entre ausência, invalidade e zero mensurado.

## ICEH-CALC-002 — Abas informativas do painel

**Estado:** implementado; aguardando testes automatizados e publicação.  
**Abas:** Visão geral, Acontecimento, Evidências, Dimensão R, Dimensão F, Conferência e Metodologia.  
**Conteúdo:** explicações, estados de informação, padrões de registro e pendências documentais. R1–R5 e F1–F6 são exibidos sem inventar nomes, indicadores ou limites.  
**Acessibilidade:** navegação por teclado, foco e atributos ARIA.  
**Preservação:** calculadora, histórico local, exportação, IDs existentes, fórmula e pesos mantidos. As abas informativas não alegam que formulários de evento ou evidência já estejam persistidos.

## ICEH-CALC-003 — Cadastros locais de acontecimentos e evidências

**Estado:** implementado; testes automatizados e publicação a confirmar.  
**Acontecimento:** formulário com nome, categoria, território, unidade de análise, período, horizonte e observações.  
**Evidência:** vínculo obrigatório a acontecimento, tipo, título, fonte, URL opcional, valor/unidade, período, abrangência, datas, método e limitações.  
**Persistência:** armazenamento local, separado das simulações. Registros podem ser consultados e excluídos. A exclusão de acontecimento com evidências vinculadas é bloqueada para evitar registros órfãos.  
**Exportação:** pacote JSON versionado com simulações, acontecimentos e evidências.  
**Validações:** campos essenciais, intervalo de datas e protocolo HTTP/HTTPS.  
**Limites:** sem sincronização em nuvem ou validação automática de fontes. Dados podem ser perdidos se o armazenamento do aplicativo for apagado; recomenda-se exportar backups.


## ICEH-CALC-004 — Entrada simples orientada ao acontecimento

**Estado:** implementado no código; aguardando CI e publicação.
**Princípio de produto:** complexidade metodológica interna; experiência pública simples, em linguagem cotidiana.
**Fluxo principal:** a pessoa informa o acontecimento, local, período e o que deseja compreender, sem preencher códigos, parâmetros ou notas numéricas.
**Separação de áreas:** ferramentas de pesquisa, evidências, componentes, fórmula e simulação passam a ficar dentro de uma área técnica recolhida por padrão.
**Persistência:** o novo formulário grava no mesmo cadastro local de acontecimentos, com identificação da origem simplificada; registros existentes são preservados.
**Integridade:** iniciar uma análise não produz pontuação nem conclusão automática. O sistema informa que fontes, evidências e validação ainda são necessárias. Nenhuma fórmula, peso ou definição metodológica foi alterada.
\n\n## ICEH-CALC-005 — Edição segura de acontecimentos e evidências\n\n**Estado:** implementado no código; aguardando testes e publicação.\n**Acontecimentos:** edição dos campos existentes sem criar novo registro, preservando ID, data de criação e evidências vinculadas.\n**Evidências:** edição de todos os campos, preservando ID, vínculo, data de criação e estado de validação.\n**Controle:** ações de editar e cancelar edição; validações existentes de datas e URL HTTP/HTTPS mantidas.\n**Rastreabilidade:** atualização registrada em `updatedAt`; nenhuma edição altera automaticamente o status para validado.\n**Integridade:** dados existentes e estrutura de armazenamento preservados; sem alterações na fórmula ou nos pesos do ICEH.\n

## ICEH-CALC-006 — Estrutura de investigação em cinco eixos

**Estado:** estrutura conceitual documentada; proposta de organização da investigação, não implementação de cálculo automático.
**Eixos:** (1) causa e responsabilidade; (2) duração do acontecimento; (3) tempo de recuperação; (4) duração/persistência das consequências; (5) custo efetivo dos prejuízos.
**Dimensões transversais:** abrangência geográfica, população atingida, mortes, feridos, deslocamentos, infraestrutura, ambiente, setores econômicos e efeitos internacionais.
**Causalidade:** separar fenômeno natural, falha técnica/humana, negligência, imprudência, falha de planejamento, ação deliberada e causas combinadas. A classificação depende de evidências; intenção e responsabilidade não são presumidas.
**Temporalidade:** registrar separadamente o intervalo do evento, o período de recuperação e o período de persistência dos efeitos. Se os efeitos continuarem, registrar como consequência em curso, com data de referência.
**Custos:** distinguir danos diretos a ativos, perdas indiretas de fluxos econômicos, efeitos macroeconômicos, gastos de resposta e necessidades de recuperação/reconstrução. Não somar categorias sobrepostas nem confundir custo estimado, gasto realizado, financiamento e necessidade futura.
**Referência metodológica externa:** a estrutura dialoga com a abordagem DaLA/PDNA utilizada em avaliações de danos, perdas e necessidades de recuperação, sem copiar seus resultados ou substituir a metodologia própria do ICEH.
**Integridade:** nenhuma alteração na fórmula ICEH = 0,5 × R + 0,5 × F, nos pesos, nos componentes, nas séries históricas ou nos critérios de bloqueio de resultado oficial.


## ICEH-CALC-007 — Registro inicial dos cinco eixos no fluxo guiado

**Estado:** implementado no código; testes e publicação a confirmar.
**Interface:** seção opcional e recolhida no fluxo simples, para que a pessoa informe apenas o que já sabe, sem tornar os cinco eixos obrigatórios.
**Eixo 1 — Causa e responsabilidade:** opções preliminares para fenômeno natural, falha humana/técnica, possível negligência/imprudência, falha de planejamento, possível ação deliberada, causas combinadas, causa indeterminada ou não investigada. Texto livre permite registrar a natureza da informação sem tratá-la como fato comprovado.
**Eixo 2 — Duração do acontecimento:** campo para duração conhecida.
**Eixo 3 — Tempo de recuperação:** campo para período de recuperação, inclusive quando ainda está em andamento.
**Eixo 4 — Persistência das consequências:** estado informado e descrição dos efeitos que continuam ou foram encerrados.
**Eixo 5 — Custo:** valor informado opcional, moeda, natureza do valor e explicação/fonte. O valor é armazenado como informação preliminar, não como custo efetivo validado.
**Persistência:** os dados estruturados são anexados ao registro do acontecimento já existente no armazenamento local `iceh-events-v1`; exportação de backup já inclui os registros de acontecimentos e, portanto, esses campos adicionais.
**Integridade:** todos os campos dos cinco eixos são opcionais; nenhum deles gera pontuação ou validação automática. A estrutura não altera fórmula, pesos, componentes R/F ou critérios de bloqueio do ICEH. A classificação de causa é declaratória/preliminar e depende de evidência para qualquer conclusão.


## ICEH-CALC-008 — Seleção padronizada de países e territórios

**Estado:** implementado no código; testes automatizados e publicação a confirmar.
**Problema corrigido:** os formulários principais ainda exigiam digitação livre do país, apesar da solicitação de um catálogo selecionável.
**Interface:** os campos de país do fluxo simplificado e do cadastro técnico passam a ser seletores com bandeira e nome localizado em português. A lista é formada pelos códigos ISO 3166-1 alpha-2, incluindo países e territórios do padrão, com nomes resolvidos por `Intl.DisplayNames` no navegador.
**Evidências:** abrangência geográfica passa a ter opções padronizadas (global, continental/regional, nacional, subnacional, municipal/local, multipaís ou não identificada).
**Compatibilidade:** valores antigos em texto livre são preservados como opção legada no seletor de edição; os novos registros guardam o código de país e a denominação apresentada.
**Integridade:** a seleção é declaratória e não comprova que um país foi afetado. Não houve alteração na fórmula, nos pesos, nos componentes R/F, na metodologia de pontuação ou nos dados já registrados.
**Limites desta etapa:** os campos que descrevem um acontecimento único (nome, período específico e observações) e os metadados singulares de uma fonte (título, autor/instituição, valor e método) continuam podendo exigir texto. A expansão de todos os catálogos temáticos das demais abas será uma etapa separada; esta entrega corrige o catálogo geográfico e a abrangência.


## ICEH-CALC-009 — Catálogos guiados de duração e unidade de medida

**Estado:** implementado no código; testes automatizados e publicação a confirmar.
**Duração do acontecimento:** o campo livre foi substituído por faixas selecionáveis, desde menos de uma hora até mais de cinco anos, com opções para evento contínuo e duração não padronizada.
**Tempo de recuperação:** o campo livre foi substituído por faixas selecionáveis e estados como recuperação em andamento, parcial/desigual e ausência de recuperação demonstrada.
**Unidade de evidência:** catálogo com moedas, percentuais, pessoas, quantidades, massa, energia, área, distância, tempo e pontos de índice, além de opção não padronizada.
**Compatibilidade:** edição de registros antigos agora acrescenta ao seletor uma opção legada quando o valor armazenado não pertence ao catálogo; isso evita apagar ou substituir silenciosamente dados históricos.
**Limites:** faixas temporais são classificações de entrada, não durações exatas. O valor original, a fonte e o período devem continuar documentados quando disponíveis. Nenhuma conversão de unidade, estimativa, agregação ou pontuação foi criada.
**Integridade:** armazenamento local, IDs, vínculos, fórmula, pesos e critérios de validação preservados.


## ICEH-CALC-010 — Sugestões de instituições e fontes no cadastro documental

**Estado:** interface atualizada; aguardando testes automatizados e confirmação da publicação.
**Problema tratado:** o campo de fonte exigia digitação integral, mesmo para instituições recorrentes.
**Interface:** inclusão de sugestões selecionáveis via lista de preenchimento para organismos internacionais, instituições brasileiras, bancos centrais, órgãos públicos e fontes acadêmicas.
**Flexibilidade:** o campo permanece editável e aceita qualquer outra instituição, autor ou publicação; o catálogo não é apresentado como exaustivo.
**Compatibilidade:** o valor continua sendo salvo no campo textual `source`, sem mudança no formato dos registros, IDs, backups ou fluxo de edição. Dados antigos permanecem preservados.
**Integridade:** uma sugestão não autentica o documento nem valida o dado, a independência da fonte ou sua adequação metodológica. Nenhuma alteração na fórmula, pesos, componentes, pontuação ou regras de bloqueio.
**Cache:** versão do shell PWA atualizada para `iceh-shell-v10`.


## ICEH-CALC-011 — Catálogos multisseleção de setores e consequências

**Estado:** implementado no fluxo simplificado; aguardando testes automatizados e confirmação da publicação.
**Setores:** seleção múltipla de agricultura/pecuária, indústria, comércio, serviços, emprego, renda, finanças/crédito, energia, água/saneamento, alimentação, transporte/logística, infraestrutura, saúde, educação, habitação, turismo, comunicações/tecnologia, setor público, comércio exterior e meio ambiente.
**Tipos de consequências:** seleção múltipla de efeitos humanos, sociais, econômicos, físicos, ambientais e necessidades de recuperação, incluindo mortes/desaparecimentos, ferimentos/adoecimento, deslocamento, perda de emprego/renda, danos a ativos, interrupção de serviços, perda de produção, inflação, endividamento, perda de receita pública, gastos emergenciais, danos ambientais, interrupção educacional, efeitos psicossociais e ruptura logística.
**Persistência:** os valores são gravados em investigation.sectors e investigation.impactTypes, sem substituir os campos existentes. O backup local já inclui os objetos completos de acontecimentos. Registros anteriores sem essas propriedades continuam válidos e compatíveis.
**Limites:** as opções identificam setores e consequências a investigar; não confirmam que ocorreram, não medem magnitude, não atribuem causalidade e não representam classificação oficial. A comprovação exige evidências vinculadas.
**Integridade:** nenhuma alteração na fórmula ICEH, nos pesos, nos componentes R1–R5/F1–F6, nas regras de cálculo ou nos critérios de bloqueio.
**Cache:** versão do shell PWA atualizada para iceh-shell-v11.


## ICEH-CALC-011 — Catálogos de setores e tipos de consequências

**Estado:** implementado no fluxo simplificado e no cadastro técnico; testes automatizados e publicação a confirmar.
**Setores:** seleção múltipla para emprego/trabalho, renda/salários, saúde, educação, energia, alimentação/agricultura, água/saneamento, indústria/produção, comércio/serviços, transporte/logística, habitação, finanças/crédito, infraestrutura/construção, meio ambiente, tecnologia/telecomunicações, turismo e administração pública.
**Consequências:** seleção múltipla para mortes/lesões, saúde/doenças, desemprego, renda/pobreza, produção/produtividade, danos a ativos/infraestrutura, interrupção de serviços, deslocamento/moradia, inflação/custo de vida, endividamento, comércio/investimento, degradação ambiental, interrupção educacional, insegurança alimentar, efeitos fiscais/dívida e outras consequências.
**Persistência e compatibilidade:** novas seleções são gravadas em arrays `sectors` e `impactCategories` nos registros de acontecimentos; registros antigos sem esses campos continuam compatíveis e não são reescritos.
**Limites:** taxonomia operacional proposta, não classificação oficial universal nem prova de ocorrência. Selecionar setor ou consequência não demonstra impacto, causalidade ou magnitude.
**Integridade:** fórmula, pesos, componentes R1–R5 e F1–F6, mapeamentos, limites e bloqueios não foram alterados. Nenhuma pontuação é produzida.
**Cache:** `iceh-shell-v11`.


## ICEH-CALC-012 — Consolidação dos catálogos e compatibilidade histórica

**Objetivo:** eliminar a duplicação dos catálogos de setores e consequências no fluxo simplificado, mantendo uma única seleção para evitar divergência e confusão.
**Alteração:** os catálogos canônicos são os mesmos usados no formulário técnico. A gravação fica nos arrays `sectors` e `impactCategories` do acontecimento.
**Compatibilidade:** registros anteriores que armazenaram setores e consequências nos campos legados `investigation.sectors` e `investigation.impactTypes` continuam sendo exibidos. Os rótulos antigos são reconhecidos; os registros não são regravados nem descartados.
**Integridade:** fórmula, pesos, componentes, mapeamentos e regras de cálculo não foram alterados.
**Cache:** `iceh-shell-v12`.


## ICEH-CALC-013 — Migração segura de seleções legadas

**Ajuste:** ao abrir registros antigos na edição técnica, o sistema recupera as seleções armazenadas no formato anterior. Ao salvar, mantém valores legados sem opção equivalente no catálogo atual e atualiza os campos canônicos com as seleções atuais.
**Exibição:** as listas de acontecimentos e do fluxo simplificado leem os campos atuais e, quando necessário, os campos legados. Arrays vazios não ocultam dados antigos.
**Integridade:** nenhuma informação de seleção é descartada por incompatibilidade de nomenclatura; não há validação automática dos impactos.
**Método:** fórmula, pesos, componentes e regras de cálculo permanecem inalterados.


## ICEH-CALC-014 — Localização da base oficial IBGE/SCN 2024

**Fonte localizada:** IBGE, Sistema de Contas Nacionais — Brasil, 2024, referência 2010; Tabela 5, componentes do PIB sob as três óticas, valores correntes e constantes e variação de volume, preço e valor. A publicação cobre as tabelas sinóticas de 2000 a 2024.
**Uso previsto:** conferir as séries-base de R1 (PIB total), R3 (consumo das famílias) e R5 (exportações de bens e serviços), conforme pendências do checklist.
**Estado:** proveniência identificada; arquivo XLS/ODS ainda precisa ser obtido, aberto e conferido por aba, linha, coluna, unidade, período e revisão. Nenhum valor foi extraído ou transformado nesta etapa.
**Integridade:** não foram alterados fórmula, pesos, limites ou notas de componentes.



## ICEH-CALC-015 — Memória de cálculo por componente

**Objetivo:** tornar cada simulação matematicamente conferível sem alterar o modelo histórico.
**Implementação:** o núcleo passa a retornar, para cada R1–R5 e F1–F6, o valor informado, o peso aplicado e a contribuição individual ao resultado. A memória registra também a fórmula, os pesos dos grupos, a soma das contribuições e a diferença numérica em relação ao ICEH calculado.
**Persistência:** novas simulações salvas passam a incluir essa memória de cálculo no registro local e nos backups já existentes. Registros antigos permanecem compatíveis e não são modificados.
**Testes:** verificam os pesos de 10% em R, 1/12 em F, os pesos de 50% por dimensão, a identificação dos onze componentes e a reconciliação da soma das contribuições com o resultado, dentro de tolerância numérica de 1e-10.
**Integridade:** a fórmula ICEH = 0,5 × R + 0,5 × F, as definições, os limites, os mapeamentos e os critérios de bloqueio permanecem inalterados. A memória melhora a rastreabilidade matemática; não valida evidências nem transforma simulação em resultado oficial.


## ICEH-CALC-016 — Bloqueio de salvamento de simulação desatualizada

**Problema corrigido:** após calcular, a pessoa podia alterar um ou mais componentes e salvar inadvertidamente o resultado anterior, que já não correspondia aos campos visíveis.
**Comportamento:** o botão de salvar começa desabilitado, é habilitado somente após cálculo completo e válido, e volta a ser desabilitado sempre que qualquer componente é alterado ou a simulação é limpa. O resultado anterior é invalidado imediatamente. Depois de salvar, o botão é desabilitado para evitar gravações duplicadas acidentais; uma nova gravação exige novo cálculo.
**Integridade:** não altera fórmula, pesos, definições, evidências, critérios de validação ou status oficial. Impede apenas que uma simulação obsoleta seja salva como se refletisse os valores atuais.
**Compatibilidade:** não modifica registros antigos nem o formato de backup. Cache PWA atualizado para `iceh-shell-v14`.


## ICEH-CALC-017 — Exibição da memória matemática no painel

**Objetivo:** permitir que a pessoa confira visualmente como cada valor informado participa da simulação, sem precisar interpretar apenas o resultado agregado.
**Interface:** após uma simulação completa, o painel exibe uma tabela com os onze códigos, seus valores, pesos percentuais e contribuições individuais, agrupados em R e F. Exibe também a soma das contribuições, o resultado e a diferença numérica entre ambos.
**Transparência metodológica:** a tabela identifica R1–R5 e F1–F6 somente pelos códigos. Não atribui nomes, indicadores, limites ou significados ainda pendentes de recuperação e validação. O aviso informa que memória aritmética não comprova evidências nem valida o componente.
**Segurança de estado:** a memória é ocultada e limpa quando qualquer componente muda, quando o cálculo é bloqueado ou quando os campos são limpos; só reaparece após novo cálculo válido.
**Integridade:** fórmula, pesos, limites, definições, mapeamentos, status não oficial e registros históricos permanecem inalterados. Cache PWA atualizado para `iceh-shell-v15`.


## ICEH-CALC-018 — Conferência de CI e localização direta da Tabela 5 do IBGE

**Verificação do repositório:** o commit `0570c846790468632806e52156279d4dab462c6e` foi conferido. O fluxo `ICEH — testes automatizados` (execução 60) terminou com conclusão `success`; as etapas de checkout, configuração do Node.js e execução de `npm test` também terminaram com `success`. O fluxo `Publish ICEH PWA` (execução 49) e a implantação do GitHub Pages associados ao mesmo commit também terminaram com `success`.

**Conferência matemática:** o núcleo mantém a fórmula e os pesos documentados; os testes cobrem ausência versus zero válido, valores fora da escala, entradas não numéricas, bloqueio de cálculo oficial, pesos individuais, soma das contribuições e tolerância numérica.

**Fonte IBGE:** foi confirmado no diretório oficial de arquivos XLS do SCN 2024 o arquivo `tab05.xls`, correspondente à Tabela 5 e à série 2000–2024. A URL direta foi acrescentada ao documento `docs/base-oficial-ibge-scn-2024.md`.

**Limite desta etapa:** a listagem do arquivo foi confirmada, mas sua extração, abertura e conferência de abas, linhas, colunas, unidades e revisões ainda não foram concluídas. Nenhum dado foi incorporado nem pontuação foi produzida.

**Integridade:** esta etapa registra verificações técnicas e proveniência documental. Não altera fórmula, pesos, definições históricas, limites U1–U11, mapeamentos U→R/F, dados ou resultados anteriores. A calculadora continua sendo instrumento de simulação não oficial até a validação dos componentes e das evidências.

## ICEH-CALC-019 — Auditoria do núcleo matemático, integração metodológica e publicação

**Auditoria do núcleo:** foi revisado o arquivo `calculator-core.js`. A implementação mantém R1–R5 com peso final individual de 0,10 e F1–F6 com peso final individual de 1/12, totalizando 0,50 para cada dimensão. A forma operacional implementada é compatível com a fórmula de referência, desde que todos os onze valores tenham sido validamente apurados na escala 0–100.

**Testes existentes:** a suíte cobre zero medido, valor máximo, equilíbrio entre R e F, dados ausentes, entradas inválidas, texto numérico, pesos individuais, soma das contribuições e reconciliação numérica. A execução GitHub Actions `50587303837`, no commit `91e80c4f18c01f3eb1ad14f97beae8e1d94b2f76`, terminou com `success`.

**Integração pendente identificada:** o cadastro de acontecimentos, o cadastro de evidências e a simulação numérica ainda são fluxos separados. A simulação recebe onze valores manuais; não existe ainda uma cadeia validada que transforme evidências vinculadas a um acontecimento em valores de R1–R5 e F1–F6. Não se deve criar essa automação antes de recuperar ou validar as definições, indicadores, unidades, limites, normalizações e regras de não sobreposição dos componentes.

**Próxima prioridade técnica:** concluir as fichas metodológicas e a proveniência das séries; depois, construir uma ligação auditável entre acontecimento → evidências → indicador → transformação → componente → contribuição ao ICEH. Cada etapa deverá manter fonte, período, unidade, versão, limitações e memória de cálculo, com bloqueio quando faltar informação essencial.

**Cloudflare Pages:** o projeto `iceh` está conectado ao repositório e à branch `main`. A implantação de produção associada ao commit `91e80c4f18c01f3eb1ad14f97beae8e1d94b2f76` concluiu as etapas de fila, inicialização, clonagem, build e deploy com estado `success`. URL pública: https://iceh-121.pages.dev.

**Integridade:** esta auditoria não altera fórmula, pesos, definições, limites, mapeamentos históricos, dados ou resultados. A calculadora continua identificada como simulação não oficial; a ausência de definições ou evidências continua impedindo resultado oficial.



## ICEH-CALC-020 — Confirmação da publicação e busca documental da planilha mestra

**CI e publicação:** os fluxos do commit `3ed4ca483dfdb203d760f601dcf455cd047e42fe` foram consultados novamente. `ICEH — testes automatizados` (execução `50587560253`) e `Publish ICEH PWA` (execução `50587560277`) terminaram com `success`. A API do Cloudflare Pages confirmou a implantação de produção vinculada ao mesmo commit, com as etapas `queued`, `initialize`, `clone_repo`, `build` e `deploy` concluídas em `success`. URL: https://iceh-121.pages.dev.

**Busca documental:** a busca semântica na Biblioteca e o inventário de planilhas localizaram apenas `ICEH_checklist_de_conclusao_e_envio.xlsx` como arquivo ICEH. Ele contém pendências e uma ficha vazia para R1–R5/F1–F6; não é a planilha mestra histórica de 11 abas. Também foram examinadas a raiz, `docs`, `data` e as árvores recursivas das branches `main`, `feature/iceh-calculadora-da-maldade-humana-2026-12-18`, `maintenance/iceh-input-validation-2026-12-18` e a branch de Android. Nenhuma contém a planilha mestra ou a antiga Tabela 5 do ICEH.

**Conclusão:** a planilha mestra histórica, os limites originais U1–U11 e o mapeamento histórico U→R/F continuam NÃO LOCALIZADOS nas fontes examinadas. Os documentos atuais são registros de reconstrução controlada e declaram que as definições substantivas aguardam validação; não comprovam recuperação dos parâmetros históricos.

**Próxima ação:** localizar a planilha mestra original fora das fontes examinadas, por exemplo em arquivo antigo ainda não enviado nesta conversa ou em outra pasta/conta. Se não puder ser recuperada, qualquer reconstrução será identificada como proposta nova, versionada e submetida à validação, nunca como restauração do original.

**Integridade:** nenhuma fórmula, peso, limite, definição, mapeamento, dado, resultado ou registro anterior foi alterado. A fórmula ICEH = 0,5 × R + 0,5 × F e os pesos permanecem intactos. O resultado oficial continua bloqueado até a validação dos onze componentes e suas evidências.


## ICEH-CALC-021 — Controle de versão da série oficial do IBGE

**Nova conferência de fonte:** a página oficial do IBGE e o índice das Tabelas Sinóticas confirmam a Tabela 5 do SCN 2024, com cobertura 2000–2024. O diretório oficial ODS também lista `tab05.ods`, além do arquivo XLS já identificado.

**Controle metodológico:** a publicação está identificada como referência 2010 e o IBGE informa que seus dados estão sujeitos a revisões. O IBGE também documenta o processo de implantação de nova série com ano-base 2021. Assim, cada extração ICEH deverá preservar edição, referência metodológica, data de extração e revisões; uma série futura de referência 2021 não será concatenada automaticamente à série de referência 2010 sem análise de compatibilidade.

**Limite operacional:** a tentativa de obter o arquivo binário XLS/ODS diretamente pelo ambiente desta sessão não foi concluída. A localização e a descrição oficial da tabela foram confirmadas, mas nenhum dado foi aberto, extraído, conferido ou incorporado.

**Integridade:** nenhum valor R1, R3 ou R5 foi calculado. Fórmula, pesos, limites, definições, mapeamentos e resultados permanecem inalterados; o resultado oficial continua bloqueado.


## ICEH-CALC-022 — Protocolo controlado para extração da Tabela 5 do IBGE

**Nova confirmação:** o índice oficial do diretório ODS do IBGE lista expressamente `tab05.ods` para o SCN 2024. A ficha/checklist ICEH recuperada na Biblioteca identifica R1 (PIB total), R3 (consumo das famílias) e R5 (exportações de bens e serviços) como séries a conferir nessa tabela; o checklist também mantém pendentes R2, R4, F1–F6, o documento-mestre e os limites U1–U11. A ficha de definição dos onze componentes ainda está vazia.

**Aperfeiçoamento documental:** foi acrescentado a `docs/base-oficial-ibge-scn-2024.md` um protocolo de extração controlada que exige identificação de aba/linha/coluna, unidade, ótica, tipo de valor, cobertura temporal, edição, referência metodológica, revisões, ausências, valor bruto, transformação e memória de cálculo. Também exige conferência cruzada XLS/ODS e proíbe transformar uma série em nota ICEH sem regra operacional aprovada.

**Limite:** o arquivo binário `tab05.ods` foi localizado no índice oficial, mas não pôde ser baixado/aberto nesta sessão. Nenhum valor foi extraído. A associação R1/R3/R5 é roteiro de conferência herdado do checklist, não validação final das definições ou pontuações.

**Integridade:** fórmula, pesos, limites, definições e resultados não foram alterados. Resultado oficial continua bloqueado.


## ICEH-CALC-023 — Associação documental entre evidências e componentes R/F

**Implementação em branch:** acrescentada seleção opcional dos códigos R1–R5 e F1–F6 ao cadastro de evidências, armazenada como componentCodes. Edição, consulta e backup permanecem compatíveis com os registros anteriores; evidências antigas sem marcação não recebem componente presumido.

**Conferência:** a aba técnica passa a exibir contagens por componente. Apenas registros com acontecimento existente entram na contagem por componente; evidências sem acontecimento válido ou sem associação são mostradas separadamente. A marcação é declaratória, não valida documento, método, causalidade, definição, limite ou suficiência e não produz nota.

**Preservação:** nenhuma alteração em calculator-core.js, fórmula, pesos, limites, definições, mapeamento U1–U11, resultados ou registros existentes. O módulo novo foi incluído no cache offline com versão incrementada; testes de associação e de interface foram acrescentados.

**Pendente:** execução da suíte no GitHub Actions e implantação de prévia Cloudflare para revisão. A planilha mestra histórica e a Tabela 5 original permanecem não localizadas no inventário disponível; portanto, limites U1–U11 e mapeamento histórico U→R/F continuam sem reconstrução.
