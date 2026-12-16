# Especificação do MVP — Anatomia Bovina

## 1. Objetivo

Definir a primeira versão funcional do módulo anatômico do Octo VetinLab: uma representação lateral direita de uma vaca Jersey, com regiões corporais selecionáveis, identificação das estruturas priorizadas, painel informativo e navegação preparada para sistemas futuros.

Este documento especifica o comportamento esperado. Não pressupõe HTML, CSS, JavaScript, framework, API ou módulo já existente.

## 2. Escopo do MVP

### Incluído

- Representação lateral do bovino.
- Navegação por regiões externas do corpo.
- Seleção por mouse, toque e teclado.
- Destaque visual da região selecionada.
- Painel com nome em português, nome latino e descrição funcional.
- Identificação da região e da estrutura, quando existir uma estrutura priorizada.
- Modo de visualização externo.
- Seleção única por vez.
- Dados preparados para múltiplos sistemas.
- Estados visuais e textuais consistentes.
- Preparação para integração futura com dados individuais de animais.

### Excluído da primeira versão

- Sistematização completa dos sistemas ósseo, muscular, digestório, respiratório, circulatório, nervoso, urinário e reprodutor.
- Modelo tridimensional.
- Rotação do modelo.
- Análise clínica ou diagnóstico.
- Inferência automática a partir dos registros de uma vaca.
- Cadastro ou edição de animais.
- Históricos clínicos.
- APIs novas, salvo contratos futuros documentados.
- Integrações cujo formato não tenha sido definido.

## 3. Entidades visíveis ao usuário

O MVP começa com regiões corporais externas estáveis. O número e os nomes das regiões devem ser confirmados pelo conteúdo científico antes da implementação visual.

Categorias mínimas:

1. Cabeça.
2. Pescoço.
3. Tronco.
4. Tórax.
5. Abdome.
6. Pelve.
7. Membro torácico.
8. Membro pélvico.
9. Glândula mamária e úbere.

Os nomes devem ser apresentados em português e, quando aplicável, em nomenclatura latina da Nomina Anatomica Veterinaria.

Estruturas específicas internas não devem ser exibidas no MVP até serem validadas. O módulo deve reservar o campo `structureId`, mas não criar nomes ou descrições provisórios sem revisão.

## 4. Fluxo do usuário

1. O usuário abre a visualização da anatomia bovina.
2. Uma vaca Jersey neutra é exibida em vista lateral.
3. Nenhuma região fica selecionada inicialmente.
4. O usuário pode mover o foco por elementos selecionáveis ou apontar o cursor sobre uma região.
5. Ao selecionar uma região:
   - ela recebe estado visual de seleção;
   - o painel informa o nome da região;
   - o nome latino e a descrição são exibidos quando disponíveis;
   - nenhuma outra região continua marcada como selecionada;
   - o foco permanece previsível.
6. Ao selecionar outra região, o painel é atualizado.
7. Ao remover a seleção ou pressionar Escape:
   - o destaque é removido;
   - o painel retorna ao estado vazio;
   - o foco não é perdido.
8. O modo externo permanece ativo no MVP.
9. Os filtros reservados para sistemas devem ser apresentados somente depois de haver dados validados.

## 5. Estados da interface

### Estado inicial

- Visualização lateral visível.
- Nenhuma região selecionada.
- Painel mostra instrução neutra: a instrução textual exata deve seguir o padrão linguístico definido pela futura interface.
- Nenhum dado clínico do animal é exibido.

### Estado em foco

- Indicador visual fora da cor para apontar o elemento.
- Nome curto disponível ao usuário por meio visual ou texto assistivo.
- Estado não deve depender de animação.

### Estado selecionado

- Contorno ou preenchimento distinto.
- Indicador textual no painel.
- Informações disponíveis sem necessidade de hover.
- Estado identificado por atributo semântico ou propriedade já prevista pela arquitetura futura.

### Estado indisponível

- Sistemas ou estruturas não validados não devem ser mostrados como ativos.
- O estado indisponível deve ser omitido ou identificado como não disponível.
- Não usar dados fictícios como se fossem conteúdo científico aprovado.

### Estado de erro

- Falha de carregamento de dados não remove o desenho externo.
- Falha de dados não deve mostrar nomes genéricos como se fossem nomes anatômicos aprovados.
- Mensagem de erro deverá respeitar componentes futuros e linguagem já definida pelo projeto.

## 6. Estrutura do painel informativo

O painel deve apresentar somente campos disponíveis:

- Nome em português.
- Nome latino.
- Sistema anatômico associado.
- Região corporal.
- Descrição funcional.
- Referências científicas.
- Indicação de validação veterinária.

Quando o nome latino não estiver aprovado, o campo deve permanecer vazio ou oculto. O sistema não deve fazer tradução automática de termos.

## 7. Navegação entre regiões

O MVP deve oferecer pelo menos:

- Navegação sequencial por Tab.
- Seleção por Enter ou Espaço.
- Fechamento ou limpeza por Escape.
- Navegação por setas dentro de um conjunto de regiões, se o componente futuro suportar padrões de navegação por grupo.
- Rótulo acessível no elemento selecionável.
- Feedback textual da seleção.
- Preservação da seleção durante atualizações de camada não relacionadas.

Não incluir atalhos conflitantes com padrões já utilizados pelo projeto futuro.

## 8. Organização de dados

O comportamento deve consumir dados estruturados. A implementação não deve codificar nomes anatômicos diretamente em atributos gráficos.

Os dados devem conter pelo menos:

- ID estável da região.
- IDs estáveis de sistemas.
- IDs estáveis de estruturas.
- Nomenclatura localizada.
- Nomenclatura latina.
- Descrições funcionais.
- Referências.
- Estado de revisão.
- Associação entre elementos visuais e entidades.

A entidade visual deve referenciar os dados pelo identificador; os dados não devem armazenar estilos exclusivos da interface.

## 9. Organização visual

O MVP poderá usar SVG para renderizar o contorno e as regiões. SVG deve ser preferido quando a versão vetorial permitir a seleção granular e manutenção legível.

O SVG deverá separar:

- Contorno geral.
- Uma camada por região selecionável.
- Uma camada reservada para elementos anatômicos futuros.
- Uma camada de interação.
- Uma camada de destaque.

O contorno não pode ser usado como substituto da região selecionável. Cada região precisa ter área visual explícita e atributo estável associado ao identificador.

## 10. Critérios de aceitação do MVP

### Navegação

- As regiões podem ser selecionadas por apontador.
- As regiões podem ser selecionadas por teclado.
- A seleção é única.
- Escape limpa a seleção.
- Tab alcança todos os elementos interativos disponíveis.
- Não há foco preso em áreas não interativas.

### Identificação

- Cada região selecionada apresenta nome em português.
- Dados latinos só aparecem após validação.
- Descrição e referência aparecem quando disponíveis.
- Nenhuma região mostra conteúdo científico não aprovado.

### Organização

- Estruturas, regiões e sistemas têm IDs estáveis.
- O SVG referencia o modelo de dados sem nomes de estrutura duplicados como fonte de verdade.
- A alteração de uma nomenclatura não exige alterar geometria.

### Acessibilidade

- Toda região importante possui nome acessível.
- O estado selecionado possui indicação além da cor.
- Texto e ícones mantêm contraste adequado.
- Conteúdo essencial não depende de hover.
- Estados visuais possuem equivalentes textuais.
- A navegação não exige movimento preciso do ponteiro.

### Desempenho

- O desenho inicial é exibido sem biblioteca 3D.
- O carregamento não exige ativos externos não necessários.
- Dados devem ser carregados antes ou junto do desenho, sem substituir silenciosamente estruturas não validadas.
- Seleção e atualização visual não dependem de re-renderizações inteiras desnecessárias.

### Consistência

- Os nomes são iguais entre legenda, painel e dados.
- Cada elemento visual possui no máximo uma entidade principal associada.
- Referências científicas são registradas no modelo e não inseridas ad hoc no SVG.
- Dados universais não misturam estado individual do animal.

## 11. Relação com as 11 fases

A fase oficial em que o módulo será inserido não está documentada no repositório. Esta especificação não atribui uma fase arbitrária.

As integrações devem ser adiadas até que a equipe informe:

- a sequência oficial das fases;
- os componentes compartilhados existentes;
- os contratos de dados de animais;
- o padrão de navegação da aplicação;
- o padrão de internacionalização;
- o padrão de acessibilidade.

