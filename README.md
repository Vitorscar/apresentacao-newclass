# NEWCLASS — apresentação institucional

Página de apresentação independente, construída em HTML, CSS e JavaScript sem framework ou etapa de compilação.

## Arquivos

- `index.html`: narrativa, seções, conteúdo e telas demonstrativas.
- `css/styles.css`: identidade visual NEWCLASS, responsividade, animações e componentes.
- `js/app.js`: navegação móvel, troca interativa de perfis/dispositivos, painel docente demonstrativo, animações, acordeão de perguntas e formulário.
- Na vitrine, cinco celulares aparecem juntos: estudante, família, professor, escola e administração central. As abas Professor e Escola também abrem os respectivos painéis demonstrativos de notebook. Os dados de exemplo são ilustrativos.
- `assets/comunidade-escolar.jpg`: foto local usada na abertura. Obtida de Unsplash; veja [Unsplash License](https://unsplash.com/license).
- `preview-demos-desktop.png`, `preview-demos-mobile.png` e `preview-demos-professor.png`: capturas das telas demonstrativas.

## Visualizar

Abra `index.html` em um navegador moderno. Para uma visualização local mais previsível, sirva a pasta por HTTP:

```bash
cd newclass-apresentacao
python3 -m http.server 8000
```

Depois acesse `http://localhost:8000`.

## Personalização

- Paleta e tipografia: variáveis CSS no início de `css/styles.css`.
- Logo: o símbolo atual NEWCLASS é desenhado em CSS (`.brand-mark`). O comentário junto à regra reserva o ponto de troca futura por um arquivo `assets/logo-newclass.png`.
- Textos, seções e telas demonstrativas: `index.html`.
- Perfis, animações e formulário: `js/app.js`.
- O número de WhatsApp está como `whatsappNumber` em `js/app.js`. Ele foi reaproveitado do material de referência enviado; confirme que continua sendo o canal desejado antes de publicar.

## Transparência editorial

As cinco telas móveis e os painéis de notebook são pré-visualizações conceituais baseadas no protótipo NEWCLASS. Os nomes, números, eventos e indicadores exibidos são dados de demonstração; não representam estatísticas ou resultados reais. O texto diferencia a visão do produto de recursos já confirmados e recomenda validar disponibilidade, integrações, implantação e práticas de privacidade com a equipe. O formulário apenas prepara uma mensagem e abre o WhatsApp mediante ação da pessoa; não há backend ou armazenamento de respostas nesta página.

O rodapé e o conteúdo de apresentação usam © dinâmico para o ano atual; isso não equivale a registro ou aconselhamento jurídico de marca.
