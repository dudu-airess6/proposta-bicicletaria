# Proposta de landing page para bicicletaria

Uma página responsiva para apresentar a bicicletaria, acessada pelo link “Conheça a bicicletaria” no Linktree da bio do Instagram. O nome exibido é genérico; a paleta usa preto, azul e amarelo como referência visual, sem usar o nome ou o logo oficial.

A navegação por seções vira uma gaveta lateral no mobile, com acesso ao WhatsApp. O `assets/js/script.js` controla a gaveta e atualiza o destaque da seção atual na navbar.

O controle no cabeçalho alterna entre os temas claro e escuro e salva a preferência neste navegador.

## Personalização antes de publicar

No `index.html`, substitua os links demonstrativos pelos endereços oficiais:

- WhatsApp: troque `SEU_NUMERO_AQUI` pelo número com código do país e DDD, somente números (por exemplo, `5511999999999`).
- Os botões de serviço abrem mensagens pré-preenchidas de orçamento ou disponibilidade; eles usam o mesmo número demonstrativo e precisam ser atualizados junto com o botão principal.
- Avaliação: troque `LINK_DE_AVALIACAO_NO_GOOGLE` pelo link direto de avaliação da empresa no Google.
- Ajuste os textos e serviços para refletir o negócio.

O endereço e os horários exibidos na seção de contato são dados de referência consultados no perfil público e devem ser confirmados com a loja antes de qualquer divulgação. O botão “Ver como chegar” e os botões da seção de avaliações apontam para o perfil no Google Maps e para a tela de avaliação; confirme esses destinos com a loja antes de publicar.

Abra `index.html` no navegador para visualizar a proposta. O link de WhatsApp ainda é demonstrativo e precisa ser substituído antes de compartilhar a página com clientes.

## Estrutura do projeto

- `index.html`: conteúdo e estrutura da página.
- `assets/css/style.css`: estilos, tokens visuais e regras responsivas.
- `assets/js/script.js`: menu mobile e estado da navegação.
- `assets/images/`: imagens usadas na página.
- `assets/icons/LICENSE`: licença dos ícones Lucide incorporados no HTML.

## Foto da bicicleta

A foto do hero mostra uma Orbea Alma 29er H50 e é usada apenas como referência ilustrativa; o modelo e as cores não representam o estoque da bicicletaria nem indicam parceria com a marca.

- Autor: Glory Cycles
- Fonte: [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Orbea_Alma_29er_H50.jpg)
- Licença: [Creative Commons Attribution 2.0 (CC BY 2.0)](https://creativecommons.org/licenses/by/2.0/)
- Foi usada uma versão redimensionada da foto; o crédito, a licença e a indicação da alteração aparecem na legenda do hero.

Fotos de lojas ou fabricantes não devem ser copiadas sem autorização ou uma licença de uso adequada.
