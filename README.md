# 🏝️ Náufrago IA

Um jogo que joga sozinho. Tomás acorda numa ilha deserta e ninguém controla ele: uma IA decide o que ele faz para sobreviver, construir uma base e, com o tempo, fundar uma comunidade inteira, com famílias, profissões, leis, eras e lendas.

Você só observa. Pode acelerar o tempo, ler o **📖 Livro da Ilha** e usar os **✨ poderes do Destino**.

## Como jogar

1. Abra o site e toque em **Começar**.
2. Se quiser, digite um **código da ilha** antes de começar. O mesmo código gera a mesma ilha, então dá para compartilhar uma ilha com alguém.
3. Use os botões de baixo para pausar, mudar a velocidade (1x, 2x, 5x, ⏩), dar zoom e ligar ou desligar a música.

No topo aparece **IA ativa** quando a IA está respondendo. Se aparecer **instinto**, o jogo continua funcionando, mas com decisões automáticas mais simples.

O jogo também funciona como aplicativo no celular (**📲 Instalar no celular**) e continua abrindo sem internet depois da primeira visita.

## Arquivos

| Arquivo ou pasta | O que é |
|---|---|
| `index.html` | A página do jogo |
| `css/estilo.css` | Aparência (cores, botões, painéis) |
| `js/jogo.js` | Todo o jogo: mundo, pessoas, decisões, desenho e testes |
| `js/imagens.js` | Lista das imagens usadas e o tamanho de cada prédio |
| `img/` | Personagens, poses, casas e prédios de cada era, e os ícones |
| `sw.js` e `manifest.webmanifest` | Funcionar sem internet e instalar no celular |
| `netlify/functions/ai.js` | A função no servidor que conversa com a IA (a chave fica só aqui) |
| `netlify.toml` | Configuração do Netlify |

## Publicar e ligar a IA

O passo a passo completo (Netlify, chaves de API e cuidados com custo) está no [LEIA-ME.txt](LEIA-ME.txt).

Resumo: o site é publicado pelo Netlify a partir deste repositório. Cada mudança que entra na branch `main` vai para o ar sozinha. As chaves de API ficam só nas variáveis de ambiente do Netlify, **nunca** no código.

## Testar

Na tela inicial, toque em **🧪 Testar o jogo**. O jogo roda as verificações dele mesmo (simulação, construções, imagens, salvar e carregar...) e mostra se está tudo certo.

## Licença

Domínio público ([CC0 1.0](LICENSE)).
