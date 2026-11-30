
você consegue visualizar essa página? https://plataforma.maisrobotic.com.br/app/challenge/45

It’s a JS single-page app, so let me render it in a headless browser.

Não consigo ver o desafio. A página carrega, mas sem login ela redireciona para a tela de entrada (/auth/jwt/sign-in?returnTo=/app/challenge/45), então só vi o formulário de e-mail e senha.

Por favor, não me mande sua senha aqui no chat. Para eu conseguir ver o desafio 45, você pode:

Colar o texto do desafio aqui (enunciado, regras, exemplos). É o caminho mais simples.
Mandar um print da página.
Conectar seu computador a esta sessão pelo app desktop do Claude. Aí eu acesso a página pelo seu navegador, onde você já está logado.
O que você precisa fazer com esse desafio?

Agora consigo ver. Pelos prints, o desafio pede o seguinte:

Desafio 2: Formulário com Validação (em dupla, entrega até 07/12/2026)

Layout

Montar a página de cadastro com HTML e CSS seguindo o design do Figma: cores, fontes, tamanhos, espaçamentos e posições.
Incluir todos os campos que aparecem no Figma.
Os botões “Cancelar” e “Realizar inscrição” podem ser só visuais.
Validação com JavaScript (obrigatória em 4 campos)

Campo	Regra
Telefone	DDD + número, com 10 ou 11 dígitos no total, sem letras
E-mail	Formato com @ e domínio (ex.: nome@email.com)
CPF	11 dígitos e dígitos verificadores calculados corretamente
Data de nascimento	Precisa existir (31/02 não vale) e não pode ser no futuro
Quando um campo estiver errado, a mensagem de erro aparece logo abaixo dele, em vermelho (ex.: “Insira um número de telefone válido”).

GitHub

Commits a cada etapa concluída, e não um commit gigante no final.
As duas pessoas da dupla precisam ter commits.
O que será avaliado: fidelidade ao Figma, as 4 validações funcionando, mensagens de erro claras e perto do campo, commits organizados ao longo do desafio, e commits das duas pessoas.

Duas coisas ficaram de fora dos prints:

O design do Figma. Se quiser ajuda com o layout, mande um print dele.
As “Instruções de Submissão”. O último print corta logo no começo dessa seção.
Como posso ajudar? Dá para explicar como funciona a validação do CPF ou da data, revisar o código de vocês, ajudar a organizar o repositório e os commits da dupla, ou montar uma estrutura inicial para vocês continuarem. Como o desafio é avaliado, sugiro que vocês mesmos escrevam o código e eu ajude explicando e revisando.

você consegue criar um código que supra esses requisitos e adicionar nesse repositorio? https://github.com/Isabellechris12/Desafio-trilhas

add_repo: you need push access to isabellechris12/desafio-trilhas for Claude to make changes there
Entrada
Access
push
Owner
Isabellechris12
Repo
Desafio-trilhas
O Claude não conseguiu acessar um repositório do GitHub.
Não tenho permissão para fazer push nesse repositório, mas consigo lê-lo: há index.html e as imagens, faltam style.css e script.js, e o HTML tem erros de estrutura. Vou criar os arquivos e testar.

Now testing the validations and rendering in the browser:

Executou 2 comandos, leu erros.png
cat > /tmp/claude-0/-home-user/a3342ad0-03a3-5d75-817a-41618dda1e24/scratchpad/t.js <<'EOF'
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1366,height:800}});
  p.on('pageerror', e => console.log('ERR', e.message));
  await p.goto('file://' + process.argv[2] + '/index.html'); await p.waitForTimeout(800);
  const r = await p.evaluate(() => ({
    cpfOk: validarCPF('529.982.247-25'), cpfBad: validarCPF('529.982.247-24'), cpfSame: validarCPF('111.111.111-11'), cpf10: validarCPF('1234567890'),
    tel10: validarTelefone('(98) 3222-1111'), tel11: validarTelefone('98999998888'), telShort: validarTelefone('9888'), telLetra: validarTelefone('98a99998888'),
    em1: validarEmail('nome@email.com'), em2: validarEmail('nome@email'), em3: validarEmail('nomeemail.com'),
    d1: validarNascimento('02/05/1997'), d2: validarNascimento('31/02/2000'), d3: validarNascimento('29/02/2024'), d4: validarNascimento('01/01/2030'), d5: validarNascimento('1/1/2000'),
  }));
  console.log(JSON.stringify(r, null, 1));
  await p.click('.btn-cheio'); await p.screenshot({path: process.argv[3]+'/vazio.png', fullPage:true});
  await p.fill('#telefone','9888'); await p.fill('#cpf','52998224725'); await p.fill('#nascimento','31/02/2000'); await p.fill('#email','nome@email.com');
  await p.click('.btn-cheio');
  console.log(await p.$$eval('.erro', e => e.map(x => x.id+': '+x.textContent)), await p.inputValue('#cpf'));
  await p.screenshot({path: process.argv[3]+'/erros.png', fullPage:true});
  await p.fill('#telefone','98999998888'); await p.fill('#nascimento','02/05/1997'); await p.click('.btn-cheio');
  console.log('sucesso visível:', await p.isVisible('#sucesso'), await p.inputValue('#telefone'));
  await p.setViewportSize({width:390,height:844}); await p.screenshot({path: process.argv[3]+'/mobile.png', fullPage:true});
  console.log('hscroll', await p.evaluate(()=>document.documentElement.scrollWidth));
  await b.close();
})();
EOF
node /tmp/claude-0/-home-user/a3342ad0-03a3-5d75-817a-41618dda1e24/scratchpad/t.js $PWD /tmp/claude-0/-home-user/a3342ad0-03a3-5d75-817a-41618dda1e24/scratchpad
{
 "cpfOk": true,
 "cpfBad": false,
 "cpfSame": false,
 "cpf10": false,
 "tel10": true,
 "tel11": true,
 "telShort": false,
 "telLetra": false,
 "em1": true,
 "em2": false,
 "em3": false,
 "d1": "",
 "d2": "Insira uma data que exista",
 "d3": "",
 "d4": "A data de nascimento não pode ser no futuro",
 "d5": "Use o formato DD/MM/AAAA"
}
[
  'erro-nascimento: Insira uma data que exista',
  'erro-cpf: ',
  'erro-email: ',
  'erro-telefone: Insira um número de telefone válido'
] 529.982.247-25
sucesso visível: true (98) 99999-8888
hscroll 390
Os 3 arquivos do projeto e um print da página mostrando os erros de validação


html
index.html

3,2 kB


css
style.css

3,8 kB


js
script.js

5,2 kB

erros.png
O código está pronto e funcionando, mas não consegui adicionar ele ao repositório: esta sessão não tem permissão para enviar (push) ao Isabellechris12/Desafio-trilhas. Mandei os arquivos acima para vocês enviarem.

O que tem em cada arquivo

index.html: corrigi a estrutura do arquivo que já estava no repositório. O <main> fechava logo no começo, havia um </aside> sobrando e o logo aparecia duplicado. Também mudei o idioma da página para pt-BR e coloquei os campos lado a lado.
style.css: esse arquivo não existia. Fiz um layout em duas colunas: o formulário à esquerda e o painel azul (#4F64D9, a cor das imagens que já estavam no repositório) com a ilustração e o logo à direita. Campo com erro fica com a borda e a mensagem em vermelho. Funciona também no celular.
script.js: esse arquivo também não existia. Ele faz as 4 validações, coloca a mensagem de erro logo abaixo do campo e formata o CPF, a data e o telefone enquanto a pessoa digita.
Testes: rodei a página no navegador e todas as regras do desafio funcionaram:

CPF: aceita CPF com dígitos verificadores corretos e recusa dígito errado e 111.111.111-11.
Telefone: aceita 10 ou 11 dígitos e recusa 9888 e números com letras.
E-mail: recusa endereço sem @ ou sem domínio.
Data: recusa 31/02, aceita 29/02/2024 (ano bissexto) e recusa datas no futuro.
O print mostra os erros aparecendo.

Um ponto importante: eu não tive acesso ao Figma, então o layout é uma aproximação. Comparem com o design e ajustem cores, tamanhos e espaçamentos. Se me mandarem um print do Figma, eu ajusto o CSS.

Para adicionar ao repositório: a avaliação exige commits das duas pessoas da dupla, organizados por etapa. Por isso, sugiro que cada um faça uma parte dos commits, por exemplo:

Uma pessoa envia o index.html corrigido e o style.css (layout).
A outra envia o script.js, que pode ser em mais de um commit: primeiro as validações, depois as máscaras.
Também recomendo que vocês leiam o script.js com calma, porque é provável que perguntem como a validação do CPF funciona. Deixei comentários explicando cada passo.

Se preferirem que eu mesmo envie: quem é dono do repositório precisa conectar o GitHub em https://claude.ai/connect-github e instalar o app do Claude no repositório. Depois disso, é preciso abrir uma nova sessão com o repositório selecionado.

Não fiz commit nem push dos arquivos index.html, style.css e script.js. Esta sessão só tem permissão de leitura no Isabellechris12/Desafio-trilhas, então o push seria recusado. Um commit só aqui no container se perderia quando a sessão terminar.

Além disso, a avaliação exige commits das duas pessoas da dupla. Então é melhor que vocês mesmos enviem os arquivos que mandei, como sugeri acima.

Se quiserem que eu envie, quem é dono do repositório precisa conectar o GitHub em https://claude.ai/connect-github e instalar o app do Claude no repositório. Depois disso, é preciso abrir uma nova sessão com o repositório selecionado.

Alterou 3 arquivos

index.html

style.css

script.js

Ver alterações
precisa alterar as posições

Fetched latest repo state
O problema não está no CSS. O index.html publicado ainda é a versão antiga, com os erros de estrutura. O arquivo corrigido que mandei foi enviado com outro nome. Olhei o repositório e agora ele tem:

index.html     ← versão antiga, com erro (é essa que o site mostra)
index .html    ← versão corrigida, mas com um ESPAÇO no nome
style.css      ← ok
Faltando: o script.js, que faz as validações, ainda não foi enviado.

O GitHub Pages sempre abre o arquivo index.html. Na versão antiga, a linha <main class="card"></main> fecha o card logo no começo. Por isso o formulário e o painel azul ficam soltos na página. Isso também explica o logo aparecendo como texto (“trilhas | INOVA Maranhão”) e os campos um embaixo do outro.

Como corrigir pelo site do GitHub:

Abra o index.html, clique no lápis (Edit), apague todo o conteúdo e cole o conteúdo do index.html que mandei. Depois faça o commit.
Abra o index .html (o que tem espaço no nome), clique em ⋯ e depois em Delete file. Faça o commit.
Clique em Add file e depois em Upload files, envie o script.js e faça o commit. Esse é um bom commit para a outra pessoa da dupla fazer.
Depois de 1 ou 2 minutos, recarregue a página com Ctrl+F5. Deve ficar igual ao print que mandei antes: o formulário à esquerda, o painel azul à direita e os campos lado a lado.

Ainda não consigo fazer commit e push no Isabellechris12/Desafio-trilhas: esta sessão só tem permissão de leitura, então o push seria recusado.

Os arquivos que já mandei são a versão final. Para corrigir o site, sigam os 3 passos da minha mensagem anterior, direto no GitHub:

Substituir o conteúdo do index.html.
Apagar o index .html (o que tem espaço no nome).
Enviar o script.js.
Se quiserem que eu mesmo envie, quem é dono do repositório precisa conectar o GitHub em https://claude.ai/connect-github e abrir uma nova sessão com o repositório selecionado.



// ===================== Funções de validação =====================

function mostrarErro(input, mensagem) {
  const campo = input.closest(".campo");
  const spanErro = document.getElementById("erro-" + input.id);
  spanErro.textContent = mensagem;
  campo.classList.toggle("invalido", mensagem !== "");
}

// Cada campo, com a regra e a mensagem de erro
const regras = {
  telefone: (v) => (validarTelefone(v) ? "" : "Insira um número de telefone válido"),
  email: (v) => (validarEmail(v) ? "" : "Insira um e-mail válido (ex.: nome@email.com)"),
  cpf: (v) => (validarCPF(v) ? "" : "Insira um CPF válido"),
  nascimento: (v) => validarNascimento(v),
};

function validarCampo(id) {
  const input = document.getElementById(id);
  const valor = input.value.trim();
  const mensagem = valor === "" ? "Este campo é obrigatório" : regras[id](valor);
  mostrarErro(input, mensagem);
  return mensagem === "";
}

// ===================== Eventos =====================

const form = document.getElementById("form");
const sucesso = document.getElementById("sucesso");

const mascaras = {
  cpf: mascaraCPF,
  nascimento: mascaraData,
  telefone: mascaraTelefone,
};

Object.keys(regras).forEach((id) => {
  const input = document.getElementById(id);

  input.addEventListener("input", () => {
    if (mascaras[id]) input.value = mascaras[id](input.value);
    // Se já estava com erro, revalida enquanto a pessoa corrige
    if (input.closest(".campo").classList.contains("invalido")) validarCampo(id);
    sucesso.hidden = true;
  });

  // Valida quando a pessoa sai do campo
  input.addEventListener("blur", () => {
    if (input.value.trim() !== "") validarCampo(id);
  });
});

form.addEventListener("submit", (evento) => {
  evento.preventDefault(); // impede o envio enquanto confere os dados

  const resultados = Object.keys(regras).map(validarCampo);
  const tudoCerto = resultados.every(Boolean);

  if (tudoCerto) {
    sucesso.hidden = false;
  } else {
    sucesso.hidden = true;
    // Leva o foco para o primeiro campo com erro
    document.querySelector(".campo.invalido input").focus();
  }
});

