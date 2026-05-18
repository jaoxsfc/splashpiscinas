Splash Piscinas - V12 Obras Completo

Versão local em HTML, CSS e JavaScript.
Abra o arquivo index.html no navegador.

Para exibir a logo oficial:
assets/logo-splash.png

Principais recursos:
- Dashboard operacional
- Clientes
- Produtos com planta técnica
- Orçamentos com impressão/PDF premium
- Simulador profissional de taxas e parcelamentos
- Financeiro completo
- Obras completo: status, etapas, responsável, prioridade, prazo, endereço, checklist, histórico, custos extras, alertas e agenda operacional

Observação:
Os dados ficam salvos no navegador via localStorage. Depois a estrutura pode ser migrada para Firebase.


V14 - Revisão visual geral
- Adicionado css/v14-polish.css para padronizar espaçamentos, cards, grids, formulários e responsividade.
- Mantida a base funcional da V13 corrigida.
- Nenhuma integração Firebase adicionada nesta etapa.
- Para trocar a logo: coloque o arquivo em assets/logo-splash.png.


V15 - Layout uniforme
- Adicionada camada css/v15-uniform-layout.css.
- Botões padronizados em altura, padding, raio, fonte e alinhamento.
- Cards, painéis, formulários, modais e listas receberam espaçamentos mais consistentes.
- Ajustes responsivos para mobile e desktop.
- Base funcional mantida sem alteração de regra de negócio.


V16 - Ajustes grid e botões
- Atalhos principais corrigidos para ficar em linha única no desktop.
- Botões do simulador padronizados com mesma altura, padding e espaçamento.
- Formulário do simulador alinhado em grid de duas colunas no desktop.
- Responsividade preservada para tablets e celulares.


V17 - Cards e botões corrigidos
- Texto dos cards principais não vaza mais para fora.
- Cards mantidos em linha única no desktop amplo, com fallback para 3/2/1 colunas.
- Botões do simulador afastados dos campos e padronizados.


V18 - Cards com quebra de texto
- Títulos e descrições dos cards principais agora quebram linha.
- Removido corte com reticências.
- Altura dos cards ajustada para manter uniformidade visual.


V19 - Central de Orçamentos Pro
- Adicionados cards de resumo comercial.
- Adicionada busca por cliente, valor, status e data.
- Adicionados filtros rápidos por status.
- Cards de orçamento redesenhados com valor destacado.
- Adicionado preview expandível com pagamento, entrada, parcelas e lucro.
- Adicionadas ações rápidas: PDF/impressão e WhatsApp.


V20 - Orçamentos Pro corrigido
- Corrigido problema da Central de Orçamentos aparecer na tela inicial.
- Agora a melhoria busca a lista real de orçamentos e aplica apenas na aba Orçamentos.
- Mantidos KPIs, busca, filtros, cards premium, valor destacado e preview expansível.


V21 - Orçamentos CSS organizado
- Botão Novo orçamento alinhado visualmente com a página.
- KPIs, filtros e lista ajustados no mesmo eixo.
- Toolbar de busca e filtros organizada.
- Empty state centralizado e com altura mais profissional.


V22 - Layout final da aba Orçamentos
- Cabeçalho refeito com título e botão Novo orçamento alinhados.
- KPIs, toolbar e lista colocados em uma estrutura única no mesmo eixo.
- Corrigido botão solto na lateral.
- Ajustado respiro, largura e responsividade da página.


V23 - Orçamentos limpo/final
- Removida duplicidade visual de títulos e botões da aba Orçamentos.
- Criado cabeçalho único com botão Novo orçamento.
- KPIs, filtros e lista organizados em uma única coluna alinhada.
- Removido script duplicador da V22.


V24 - Ajuste de espaço e botão
- Aumentado o espaçamento no começo da aba Orçamentos.
- Removido/ocultado o botão flutuante do canto inferior direito.


V25 - Orçamentos apenas na aba correta
- Corrigido vazamento do cabeçalho/estrutura de Orçamentos para outras abas.
- Removido script antigo que aplicava o layout de forma ampla demais.
- O layout profissional de Orçamentos agora só roda quando a aba Orçamentos estiver ativa.


V26 - Remove VENDAS residual
- Corrigido texto 'VENDAS' sobrando na tela.
- Mantido apenas o cabeçalho correto da aba Orçamentos.


V27 - Ajuste header/abas
- Corrigido espaço excessivo entre o header e a página Financeiro.
- Padronizado o respiro superior das abas internas.
- Mantido o layout atual sem alteração de funcionalidade.
