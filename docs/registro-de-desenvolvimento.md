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