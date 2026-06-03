# Agrisolo PWA - Apontamentos

Sistema PWA para apontamento de serviços, controle de horímetro e histórico em formato de tabela.

## Funcionalidades

- Identificação por crachá
- Seleção de turno
- Registro de horímetro inicial
- Registro de serviços com início e final
- Observação específica para carregamento (código 183)
- Histórico de apontamentos com filtro por data
- Controle de horímetro final e cálculo de horas trabalhadas
- Botão preparado para envio à planilha (integração futura)
- Layout responsivo para notebook, tablet/iPad e celular

## Tecnologias

- HTML
- CSS
- JavaScript puro (sem framework)
- PWA (Progressive Web App)
- localStorage

## Como usar

1. Abra `index.html` no navegador ou acesse via GitHub Pages.
2. Informe o crachá e o turno.
3. Se for o primeiro acesso do turno, informe o horímetro inicial da máquina.
4. Clique em **Prosseguir / Apontar**.
5. Na tela de apontamentos, selecione o serviço e registre início e final.
6. Ao final do turno, registre o horímetro final.

## Observação

A integração com Excel via Power Automate ainda será configurada após a empresa fornecer a URL segura do fluxo.
