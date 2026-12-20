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
