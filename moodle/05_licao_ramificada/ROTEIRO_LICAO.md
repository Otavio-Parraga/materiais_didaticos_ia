# Roteiro de montagem: Lição ramificada "O solo na balada em Dó maior"

Atividade nativa do Moodle: **Lição** (*Lesson*). Tema: escalas pentatônicas maiores e menores e intervalos musicais, para iniciantes em teoria musical.

São **12 páginas**: 9 páginas de conteúdo (o caso com duas decisões) e 3 páginas de questão que valem nota (importadas do arquivo `questoes_licao.txt`).

---

## 1. Premissa do caso

O aluno é guitarrista ou tecladista e foi convidado para improvisar um solo curto numa balada pop em **Dó maior**, sobre os acordes **C – Am – F – G**. Primeiro ele escolhe a escala do solo (Dó maior pentatônica, Dó menor pentatônica ou Lá menor pentatônica) e depois a nota em que termina a frase sobre o acorde final de C. Cada escolha mostra a consequência musical e explica o intervalo envolvido. Escolhas ruins voltam para a decisão, e nenhum caminho fica sem saída.

---

## 2. Fluxograma

Os textos entre aspas são os botões, exatamente como serão digitados.

```
 INÍCIO
   |
   v
 [P1] Decisão 1: qual escala?
   |
   +-- "Dó maior pentatônica" ---> [P2] Funciona! --------------> [P5]
   |
   +-- "Dó menor pentatônica" ---> [P3] As terças brigam -------> volta a [P1]
   |
   +-- "Lá menor pentatônica" ---> [P4] Surpresa! --------------> [P5]


 [P5] Decisão 2: onde terminar a frase?
   |
   +-- "Na nota Dó (tônica)" ----> [P6] A frase resolve --------> [P9]
   |
   +-- "Na nota Si" -------------> [P7] Fica no ar -------------> volta a [P5]
   |
   +-- "Na nota Lá" -------------> [P8] Bonito, mas aberto
                                     |
                                     +-- "Tentar outra nota final" ----> volta a [P5]
                                     |
                                     +-- "Manter o Lá e ver o resumo" -> [P9]


 [P9] Resumo do caso
   |
   |  "Ir para as questões" (Próxima página)
   v
 [P10] Questão 1 ---> [P11] Questão 2 ---> [P12] Questão 3 ---> FIM DA LIÇÃO

   Nas questões, a resposta certa ou errada sempre segue em frente
   (o aluno vê o feedback antes). Só a resposta certa soma pontos.
```

**Ordem das páginas na lista do Moodle:** P1, P2, P3, P4, P5, P6, P7, P8, P9, P10, P11, P12.

---

## 3. Ordem de montagem recomendada (leia antes de começar)

No campo **"Ir para"**, o Moodle só oferece páginas que **já existem**. Por isso a montagem é feita em duas passadas.

**Fase 1: criar todas as páginas, na ordem, sem pensar nos saltos.**

1. Crie a Lição com as configurações da seção 4.
2. Crie as páginas de conteúdo **P1 a P9**, nessa ordem. Em cada uma:
   - digite o **Título** exatamente como está neste roteiro (os saltos da fase 2 são escolhidos pelo título);
   - cole o **Conteúdo** no modo código-fonte do editor (veja a dica abaixo);
   - digite o texto final de cada botão em **Descrição**;
   - em **todos** os botões, deixe **"Ir para" = "Próxima página"**.
3. Importe as questões (**P10 a P12**) logo depois de "Resumo do caso" (seção 6).

**Fase 2: voltar e definir os saltos reais.**

4. Edite as páginas P1 a P8 e troque o "Ir para" de cada botão pelo destino indicado na tabela da página.
5. Em P9 não há nada para mudar: o botão continua em "Próxima página".
6. Ajuste as respostas das questões P10 a P12 (seção 6).
7. Faça o **Teste rápido** (seção 7).

> **Atenção: "Próxima página" no Moodle significa a próxima página na ordem da lista de páginas da lição** (a lista que aparece em *Editar*), e não "a próxima cena da história". Exemplo: na lista, a página depois de P2 é P3, que é o ramo errado. Por isso P2 precisa saltar explicitamente para P5.

**Como inserir cada página nova no fim da lista.** Com a lição vazia, o Moodle mostra os links "Importar questões", "Adicionar uma página de conteúdo" e "Adicionar uma página de questão". Use "Adicionar uma página de conteúdo" para criar P1. Da P2 em diante, vá em **Editar** e use o menu **"Adicionar uma nova página…"** da **última** página da lista. A página nova entra logo **depois** daquela em que você abriu o menu. Se uma página ficar fora de ordem, use o ícone de **mover** no modo *Recolhido*.

**Como colar o HTML.** No campo "Conteúdo da página", mude o editor para o modo código-fonte antes de colar:
- TinyMCE (Moodle 4.3 ou mais recente): botão **`<>` Código-fonte**. Se ele não aparecer, clique em **"⋯"** para abrir o resto da barra.
- Atto (Moodle 4.2 ou anterior): clique na seta que mostra mais botões e depois no botão **HTML** (`</>`).

Cole o HTML, volte ao modo visual e clique em **Salvar página**.

**Outros campos da página de conteúdo:** deixe "Organizar botões de conteúdo horizontalmente?" **desmarcado**, porque os botões empilhados funcionam melhor no celular. "Exibir no menu" não faz diferença aqui, já que o menu fica desligado.

---

## 4. Configurações da lição

Os rótulos mudam conforme a versão do Moodle e o pacote de idioma, por isso o nome em inglês aparece entre parênteses para ajudar a localizar cada campo. Os campos que não aparecem aqui ficam no padrão.

| Seção | Configuração | Valor | Por quê |
|---|---|---|---|
| Geral | Nome | `Caso: o solo na balada em Dó maior` | |
| Geral | Descrição | `Você é o solista. Escolha a escala e a nota final e veja as consequências. No final, 3 questões valem nota.` | |
| Aparência | Barra de progresso (*Progress bar*) | Não | Numa lição ramificada, a barra mostra um progresso enganoso. |
| Aparência | Exibir menu (*Display menu*) | Não | Com o menu, o aluno poderia pular as decisões. |
| Aparência | Número máximo de respostas (*Maximum number of answers*) | 4 ou mais | As questões têm 4 alternativas e as decisões têm até 3 botões. |
| Aparência | Usar feedback padrão (*Use default feedback*) | Não | Todo botão e toda resposta já têm feedback próprio. |
| Controle de fluxo | Permitir revisão do aluno (*Allow student review*) | Não | Evita que o aluno volte e troque as respostas das questões. |
| Controle de fluxo | Fornecer opção para tentar novamente uma questão (*Provide option to try a question again*) | Não | As questões finais têm uma única tentativa. |
| Controle de fluxo | Número máximo de tentativas por questão (*Maximum number of attempts per question*) | 1 | Mesmo motivo. |
| Controle de fluxo | Ação após resposta correta (*Action after correct answer*) | Normal - seguir o caminho da lição | Padrão. |
| Nota | Tipo | Ponto | |
| Nota | Nota máxima | 10 | Só as 3 páginas de questão contam. As páginas de conteúdo não valem nota. |
| Nota | Lição de prática (*Practice lesson*) | Não | Com "Sim", a nota não vai para o livro de notas. |
| Nota | Pontuação personalizada (*Custom scoring*) | **Sim** | **Essencial.** Veja a seção 6. |
| Nota | Permitir novas tentativas (*Re-takes allowed*) | Sim | O aluno pode refazer o caso e explorar outros caminhos. |
| Nota | Tratamento de novas tentativas (*Handling of re-takes*) | Usar a maior nota (*Use maximum*) | |
| Conclusão de atividade | Exigir fim da lição (*Require end reached*) | Opcional | |

---

## 5. Páginas

### P1 — Página de conteúdo

**Título:** `Decisão 1: qual escala?`

**Conteúdo:**

```html
<p>Você foi convidado(a) para improvisar um <strong>solo curto</strong> numa balada pop em <strong>Dó maior</strong>. A banda repete estes acordes:</p>
<p style="font-size:1.4em; text-align:center; background-color:#eef3fb; padding:8px;"><strong>C &nbsp;–&nbsp; Am &nbsp;–&nbsp; F &nbsp;–&nbsp; G</strong></p>
<p>Lembrete: C = Dó – Mi – Sol; Am = Lá – Dó – Mi; F = Fá – Lá – Dó; G = Sol – Si – Ré.</p>
<p><strong>O ensaio começa em 5 minutos. Qual escala você vai usar no solo?</strong></p>
```

| Descrição do botão | Ir para |
|---|---|
| Dó maior pentatônica | `Dó maior pentatônica: funciona!` (P2) |
| Dó menor pentatônica | `Dó menor pentatônica: as terças brigam` (P3) |
| Lá menor pentatônica | `Lá menor pentatônica: surpresa!` (P4) |

### P2 — Página de conteúdo

**Título:** `Dó maior pentatônica: funciona!`

**Conteúdo:**

```html
<p style="background-color:#e8f5e9; border-left:5px solid #2e7d32; padding:8px;"><strong>Boa escolha!</strong> A pentatônica de Dó maior é <strong>Dó – Ré – Mi – Sol – Lá</strong> (graus 1, 2, 3, 5 e 6; passos T – T – 1½T – T – 1½T).</p>
<p>Todas as notas pertencem à tonalidade de Dó maior, e os acordes C (Dó – Mi – Sol) e Am (Lá – Dó – Mi) cabem inteiros dentro da escala.</p>
<p>Ela omite o 4º e o 7º graus (Fá e Si), justamente as notas que ficam a um semitom de Mi e de Dó. Sem semitons entre notas vizinhas, quase nada soa como "nota errada".</p>
<p>Fá e Si aparecem nos acordes de F e G, e tudo bem: no solo você toca <em>sobre</em> o acorde, não precisa tocar todas as notas dele.</p>
```

| Descrição do botão | Ir para |
|---|---|
| Seguir para o fim da música | `Decisão 2: onde terminar a frase?` (P5) |

### P3 — Página de conteúdo

**Título:** `Dó menor pentatônica: as terças brigam`

**Conteúdo:**

```html
<p style="background-color:#fdecea; border-left:5px solid #c62828; padding:8px;"><strong>Ops! No ensaio, algumas notas soaram "erradas".</strong> A pentatônica de Dó menor é <strong>Dó – Mi♭ – Fá – Sol – Si♭</strong> (graus 1, ♭3, 4, 5, ♭7).</p>
<p>O problema é a terça. De Dó até <strong>Mi♭</strong> há <strong>3 semitons</strong>: terça menor (3m). Mas o acorde de C tem <strong>Mi</strong>, a <strong>4 semitons</strong> de Dó: terça maior (3M).</p>
<p>Mi♭ e Mi ficam a apenas 1 semitom de distância, por isso "brigam" quando soam juntos. (O mesmo acontece entre o Si♭ da escala e o Si do acorde de G.)</p>
<p>Nesta balada pop, a terça da escala precisa combinar com a do acorde: aqui, terça maior.</p>
```

| Descrição do botão | Ir para |
|---|---|
| Voltar e escolher outra escala | `Decisão 1: qual escala?` (P1) |

### P4 — Página de conteúdo

**Título:** `Lá menor pentatônica: surpresa!`

**Conteúdo:**

```html
<p style="background-color:#fff8e1; border-left:5px solid #f9a825; padding:8px;"><strong>Surpresa: também funciona!</strong> A pentatônica de Lá menor é <strong>Lá – Dó – Ré – Mi – Sol</strong> (graus 1, ♭3, 4, 5, ♭7).</p>
<p>São <strong>as mesmas cinco notas</strong> da pentatônica de Dó maior, só que começando em Lá. Lá menor é a <strong>relativa menor</strong> de Dó maior: fica no 6º grau de Dó, uma terça menor (3 semitons) abaixo.</p>
<p>O que muda é a nota que soa como "casa". Nesta música o centro é Dó: use as mesmas notas, mas mire o Dó.</p>
```

| Descrição do botão | Ir para |
|---|---|
| Seguir para o fim da música | `Decisão 2: onde terminar a frase?` (P5) |

### P5 — Página de conteúdo

**Título:** `Decisão 2: onde terminar a frase?`

**Conteúdo:**

```html
<p>O solo está indo bem! A música termina num acorde de <strong>C (Dó – Mi – Sol)</strong>, e agora você escolhe a <strong>última nota</strong> da sua frase.</p>
<p style="background-color:#eef3fb; padding:8px;">Escala do solo: Dó – Ré – Mi – Sol – Lá (as mesmas notas da pentatônica de Lá menor).</p>
<p><strong>Em qual nota você termina?</strong></p>
```

| Descrição do botão | Ir para |
|---|---|
| Na nota Dó (tônica) | `Final em Dó: a frase resolve` (P6) |
| Na nota Si | `Final em Si: a frase fica no ar` (P7) |
| Na nota Lá | `Final em Lá: bonito, mas aberto` (P8) |

### P6 — Página de conteúdo

**Título:** `Final em Dó: a frase resolve`

**Conteúdo:**

```html
<p style="background-color:#e8f5e9; border-left:5px solid #2e7d32; padding:8px;"><strong>Resolveu!</strong> Dó é a <strong>tônica</strong>: a nota que dá nome à tonalidade e é a fundamental do acorde final.</p>
<p>Terminar nela, em uníssono (1J) ou oitava (8J) com a fundamental do acorde, dá a sensação de "chegamos em casa". É o final mais conclusivo possível.</p>
```

| Descrição do botão | Ir para |
|---|---|
| Ver o resumo do caso | `Resumo do caso` (P9) |

### P7 — Página de conteúdo

**Título:** `Final em Si: a frase fica no ar`

**Conteúdo:**

```html
<p style="background-color:#fdecea; border-left:5px solid #c62828; padding:8px;"><strong>A frase ficou pendurada.</strong> Para começar, Si <strong>nem está</strong> na pentatônica de Dó maior (Dó – Ré – Mi – Sol – Lá).</p>
<p>Si fica <strong>11 semitons</strong> acima de Dó (sétima maior, 7M), ou seja, <strong>1 semitom abaixo</strong> da tônica. Sobre o acorde de C, ele parece "pedir" para subir até o Dó, e o ouvinte fica esperando uma resolução que não vem.</p>
<p>Não é à toa que, em Dó maior, o Si é chamado de <em>sensível</em>.</p>
```

| Descrição do botão | Ir para |
|---|---|
| Tentar outra nota final | `Decisão 2: onde terminar a frase?` (P5) |

### P8 — Página de conteúdo

**Título:** `Final em Lá: bonito, mas aberto`

**Conteúdo:**

```html
<p style="background-color:#fff8e1; border-left:5px solid #f9a825; padding:8px;"><strong>Funciona, mas não conclui.</strong> Lá está na escala e não briga com o acorde de C.</p>
<p>Lá fica <strong>9 semitons</strong> acima de Dó (sexta maior, 6M). Como não é nota do acorde de C (Dó – Mi – Sol), o final soa suave, porém <strong>aberto</strong>, como reticências...</p>
<p>Bom para um final "sonhador", mas menos conclusivo que a tônica. Quer tentar outra nota ou manter o Lá?</p>
```

| Descrição do botão | Ir para |
|---|---|
| Tentar outra nota final | `Decisão 2: onde terminar a frase?` (P5) |
| Manter o Lá e ver o resumo | `Resumo do caso` (P9) |

### P9 — Página de conteúdo

**Título:** `Resumo do caso`

**Conteúdo:**

```html
<p><strong>O que levamos deste caso:</strong></p>
<ul><li>Pentatônica <strong>maior</strong>: graus 1, 2, 3, 5, 6 (em Dó: Dó – Ré – Mi – Sol – Lá). Pentatônica <strong>menor</strong>: graus 1, ♭3, 4, 5, ♭7.</li>
<li><strong>Relativas</strong>: Dó maior e Lá menor têm as mesmas notas; o que muda é o centro.</li>
<li>Terça menor (3m) = 3 semitons; terça maior (3M) = 4. Numa balada pop sobre acorde maior, a 3m da escala choca com a 3M do acorde.</li>
<li>Terminar na <strong>tônica</strong> conclui; a 7M (Si) pede resolução; a 6M (Lá) soa aberta.</li></ul>
<p>A seguir: 3 questões que valem nota.</p>
```

| Descrição do botão | Ir para |
|---|---|
| Ir para as questões | Próxima página (P10) |

> P9 é a única página de conteúdo que continua com "Próxima página" na fase 2. Isso só funciona se as questões estiverem logo depois dela na lista (seção 6).

### P10 — Página de questão (Múltipla escolha), importada do GIFT

**Título:** `Questão 1 - Pentatônica de Dó maior`

**Conteúdo** (já vem pela importação; use só se precisar criar a página à mão):

```html
<p>Quais são as notas da escala pentatônica de Dó maior?</p>
```

| Resposta | Feedback | Ir para | Pontuação |
|---|---|---|---|
| Dó, Ré, Mi, Sol, Lá | Correto! São os graus 1, 2, 3, 5 e 6 de Dó maior. A escala omite o 4º grau (Fá) e o 7º grau (Si). | Próxima página (P11) | 1 |
| Dó, Ré, Mi, Fá, Sol | Fá é o 4º grau, que a pentatônica maior omite. E ficou faltando o Lá (6º grau). | Próxima página (P11) | 0 |
| Dó, Mi♭, Fá, Sol, Si♭ | Essa é a pentatônica de Dó MENOR (graus 1, ♭3, 4, 5, ♭7), a que brigou com o acorde de C no caso. | Próxima página (P11) | 0 |
| Dó, Ré, Mi, Sol, Si | Si é o 7º grau, que a pentatônica maior omite. A quinta nota deveria ser Lá (6º grau). | Próxima página (P11) | 0 |

### P11 — Página de questão (Múltipla escolha), importada do GIFT

**Título:** `Questão 2 - Terça menor e terça maior`

**Conteúdo** (já vem pela importação):

```html
<p>No caso, a pentatônica de Dó menor soou estranha sobre o acorde de C. Quantos semitons há de Dó até Mi♭ e de Dó até Mi, respectivamente?</p>
```

| Resposta | Feedback | Ir para | Pontuação |
|---|---|---|---|
| 3 e 4 semitons (terça menor e terça maior) | Correto! Dó–Mi♭ é uma terça menor (3m, 3 semitons) e Dó–Mi é uma terça maior (3M, 4 semitons). Como Mi♭ e Mi ficam a 1 semitom de distância, as duas notas se chocam. | Próxima página (P12) | 1 |
| 4 e 3 semitons | Está invertido. A terça menor (Dó–Mi♭) tem 3 semitons e a terça maior (Dó–Mi) tem 4. | Próxima página (P12) | 0 |
| 2 e 4 semitons | 2 semitons formam uma segunda maior (2M), como Dó–Ré. De Dó até Mi♭ são 3 semitons. | Próxima página (P12) | 0 |
| 3 e 5 semitons | 5 semitons formam uma quarta justa (4J), como Dó–Fá. De Dó até Mi são 4 semitons. | Próxima página (P12) | 0 |

### P12 — Página de questão (Múltipla escolha), importada do GIFT

**Título:** `Questão 3 - Escalas relativas`

**Conteúdo** (já vem pela importação):

```html
<p>A pentatônica de Sol maior tem as notas Sol, Lá, Si, Ré, Mi. Qual pentatônica menor tem exatamente as mesmas notas?</p>
```

| Resposta | Feedback | Ir para | Pontuação |
|---|---|---|---|
| Mi menor pentatônica | Correto! A relativa menor fica no 6º grau da maior, uma terça menor abaixo da tônica. Em Sol maior, o 6º grau é Mi, e a pentatônica de Mi menor tem Mi, Sol, Lá, Si, Ré. | Fim da lição | 1 |
| Lá menor pentatônica | Lá menor (Lá, Dó, Ré, Mi, Sol) é a relativa de Dó maior, como no caso. Ela tem Dó, que não está na pentatônica de Sol maior. | Fim da lição | 0 |
| Sol menor pentatônica | Sol menor (Sol, Si♭, Dó, Ré, Fá) tem a mesma tônica, mas não as mesmas notas. Si♭, Dó e Fá não estão na pentatônica de Sol maior. A relativa fica no 6º grau. | Fim da lição | 0 |
| Ré menor pentatônica | Ré menor (Ré, Fá, Sol, Lá, Dó) tem Fá e Dó, que não estão na pentatônica de Sol maior. | Fim da lição | 0 |

---

## 6. Importar as questões e ajustar os saltos

**Importar.**

1. Vá em **Editar**. Na página **"Resumo do caso"** (P9), abra o menu **"Adicionar uma nova página…"** e escolha **"Importar questões"**.
2. Escolha o formato **GIFT**, envie `questoes_licao.txt` e clique em **Importar**.
3. Confira no modo *Recolhido* se as três questões aparecem **logo depois de "Resumo do caso"**, na ordem Questão 1, 2 e 3.

> Se você usar "Importar questões" fora do menu de uma página (por exemplo, na tela da lição vazia), o Moodle coloca as questões **no início** da lição, e o aluno começaria pela Questão 1. Nesse caso, mova as três para depois de P9.

**Ajustar.** Depois da importação, o Moodle define os saltos e pontos assim:

- resposta **correta**: Ir para = **"Próxima página"**, Pontuação = 1;
- respostas **erradas**: Ir para = **"Esta página"**, Pontuação = 0.

Edite cada questão e deixe os saltos como nas tabelas de P10 a P12:

- **P10 e P11:** mude as 3 respostas erradas de "Esta página" para **"Próxima página"**. O aluno lê o feedback e segue em frente, sem pontos.
- **P12:** mude as **4** respostas para **"Fim da lição"**.
- Confira se a resposta correta vale **1** e as outras valem **0**.

> **Por que "Pontuação personalizada = Sim" é essencial:** com essa opção em "Não", o Moodle considera correta **qualquer resposta que salta para a frente**. Uma resposta errada apontando para "Próxima página" contaria como acerto. Com "Sim", quem decide se a resposta conta é a pontuação (1 ou 0).
>
> **Variante com segunda chance:** deixe as erradas em "Esta página" e configure "Número máximo de tentativas por questão" = 2. Ao esgotar as tentativas, o Moodle leva o aluno à próxima página. Em P12, mesmo nessa variante, a resposta correta deve ir para "Fim da lição".

---

## 7. Teste rápido

Abra a lição como aluno veria (aba **Lição** ou **Visualizar**; o nome depende da versão). Como professor, a nota não é gravada. Para conferir a nota final, use **"Mudar papel para… > Estudante"** ou uma conta de aluno de teste. Duas passadas cobrem todos os caminhos.

**Passada 1** (os desvios):

- [ ] P1 → "Dó menor pentatônica" → abre **P3** (terças brigam) → "Voltar e escolher outra escala" → volta a **P1**
- [ ] P1 → "Lá menor pentatônica" → abre **P4** (surpresa) → "Seguir para o fim da música" → abre **P5**
- [ ] P5 → "Na nota Si" → abre **P7** → "Tentar outra nota final" → volta a **P5**
- [ ] P5 → "Na nota Lá" → abre **P8** → "Tentar outra nota final" → volta a **P5**
- [ ] P5 → "Na nota Dó (tônica)" → abre **P6** → "Ver o resumo do caso" → abre **P9**
- [ ] P9 → "Ir para as questões" → abre a **Questão 1** (não pode cair em "Fim da lição")
- [ ] Questão 1 **errada**: aparece o feedback e o aluno vai para a Questão 2 (não volta para a Questão 1)
- [ ] Questão 2 **certa**: vai para a Questão 3 → qualquer resposta → tela de **fim da lição**

**Passada 2** (o caminho ideal e o final alternativo):

- [ ] P1 → "Dó maior pentatônica" → abre **P2** → "Seguir para o fim da música" → abre **P5** (não pode abrir P3)
- [ ] P5 → "Na nota Lá" → **P8** → "Manter o Lá e ver o resumo" → abre **P9**
- [ ] Responda Questão 1 certa, Questão 2 errada e Questão 3 certa → nota esperada: 2 de 3 acertos (6,67 de 10)

**Conferência visual:** em *Editar* > *Recolhido*, a coluna de saltos (*Jumps*) mostra o destino de cada botão. Compare com o fluxograma da seção 2.

**Se algo der errado:**

- Uma página abre no lugar errado: algum botão ficou em "Próxima página". Confira as tabelas da seção 5.
- A lição começa pela Questão 1: a importação caiu no início. Mova as questões para depois de P9.
- Uma resposta errada conta ponto: "Pontuação personalizada" está em "Não", ou a pontuação da resposta não é 0.
- Os estilos (cores, bordas) sumiram: o HTML foi colado no modo visual, e não no modo código-fonte. Cole de novo.
