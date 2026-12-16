# Roadmap de Implementação — MVP da Anatomia Bovina

## 1. Status atual

O repositório contém apenas o README. Não existe base HTML, CSS, JavaScript, JSON, sistema de componentes ou sistema de animais implementado.

Este roadmap descreve dependências e aprovação necessárias, mas não autoriza implementação.

## 2. Pendência das 11 fases

A documentação oficial das 11 fases não foi localizada.

Nenhuma fase foi atribuída ao módulo de anatomia.

Antes de implementar, a equipe deve fornecer:

- nomes das fases;
- objetivos;
- sequência;
- dependências;
- entregas;
- localização pretendida do módulo;
- arquitetura relacionada.

## 3. Pré-requisitos

1. Aprovação desta documentação.
2. Definição da arquitetura geral do repositório.
3. Definição da tecnologia principal.
4. Definição dos padrões de i18n e acessibilidade.
5. Presença ou ausência de build tool e framework confirmada.
6. Validação dos nomes e regiões prioritárias por veterinário.
7. Aprovação da vista lateral e das regiões exibidas.
8. Confirmação da integração futura com registros animais.

## 4. Sequência proposta

### Fase A — Conteúdo científico

Entregas:

- Lista das regiões corporais externas do MVP.
- Nome em português.
- Nome latino aprovado, quando aplicável.
- Fonte identificada.
- Estado de revisão.

Critérios:

- Nenhum nome está baseado apenas em suposição.
- Nenhuma estrutura interna é apresentada sem validação.
- Todas as regiões são compatíveis com uma vaca adulta em vista lateral.

### Fase B — Modelo visual

Entregas:

- Silhueta lateral direita do bovino.
- Divisão das regiões em áreas selecionáveis.
- Contorno externo.
- Cores neutras.
- Estados visual de foco e seleção.

Critérios:

- A silhueta mantém proporções gerais respeitosas.
- A raça Jersey não é representada por características não aprovadas.
- O contorno não substitui a seleção granular.
- Nenhum elemento visual apresenta dados científicos não publicados.

### Fase C — Esquema de dados

Entregas:

- Arquivos ou módulos com sistemas, regiões, estruturas, fontes e elementos visuais.
- IDs estáveis.
- Estado de revisão.
- Referências científicas.

Critérios:

- A estrutura pode ser validada contra o esquema.
- Não há nome duplicado como fonte de verdade.
- Um elemento visual referencia uma entidade.
- Dados individuais não estão misturados com dados universais.

### Fase D — Componentes do MVP

Entregas:

- Visualizador externo.
- Navegação por regiões.
- Painel informativo.
- Seletor reservado por sistemas.
- Estados vazios e de erro.

Critérios:

- Funcionalidade não depende de hover.
- Dados não aprovados não aparecem.
- Seleção única é consistente.
- Atualização de uma região não altera outra.

### Fase E — Acessibilidade e responsividade

Entregas:

- Navegação por teclado.
- Nome acessível.
- Estado selecionado acessível.
- Contraste adequado.
- Layout responsivo.

Critérios:

- Todos os elementos selecionáveis podem ser alcançados por teclado.
- Enter ou Espaço ativa a seleção.
- Escape limpa a seleção.
- Estados não dependem exclusivamente de cor.
- Texto permanece legível em diferentes larguras.

### Fase F — Desempenho e integração

Entregas:

- Carregamento do SVG.
- Carregamento dos dados.
- Medição de tempo inicial.
- Medição de transferência.
- Preparação de contrato futuro com animal.

Critérios:

- A primeira visualização não exige modelo 3D.
- O módulo não bloqueia o restante da aplicação.
- Os dados são carregados de forma previsível.
- Atualizações de seleção não reinicializam o visualizador.

### Fase G — Revisão científica e técnica

Entregas:

- Revisão veterinária.
- Revisão técnica.
- Correções documentadas.
- Aprovação de conteúdo.

Critérios:

- Nomes, fontes e regiões aprovados.
- Nenhuma estrutura aprovada possui associação visual incorreta.
- Nenhuma inferência clínica é apresentada.

## 5. Ativos necessários

- Ilustração lateral vetorial.
- Mapa das regiões selecionáveis.
- Arquivo de dados anatômicos.
- Lista de fontes científicas verificadas.
- Aprovação visual da proporção bovina.
- Aprovação veterinária da separação das regiões.

O MVP não deve iniciar produção de modelos internos detalhados até que o conteúdo externo seja aprovado.

## 6. Dependências futuras

O módulo depende, somente quando existente no projeto real, de:

- sistema de componentes;
- estado de navegação;
- localização;
- identidade visual;
- sistema de dados;
- sistema de animais;
- infraestrutura de testes;
- padrões de acessibilidade;
- padrões de documentação.

Nenhuma dependência anterior é presumida nesta especificação.

## 7. Critérios de aceitação gerais

### Funcional

- Uma vista lateral é exibida.
- Pelo menos as regiões externas definidas no modelo podem ser selecionadas.
- A seleção atual é única.
- O painel mostra dados correspondentes.
- O usuário consegue navegar por teclado.
- O usuário consegue limpar a seleção.
- Novos sistemas podem ser adicionados sem alterar o visualizador principal.

### Científico

- Nomenclatura latina vem da Nomina Anatómica Veterinaria ou de revisão veterinária referenciada.
- Nenhum nome científico aparece sem status aprovado.
- Fontes são registradas no modelo.
- Estruturas não validadas são omitidas.
- Nenhum texto é apresentado como diagnóstico.

Observação: o nome correto em português da obra deve ser usado pela equipe após validação da edição e da tradução.

### Visual

- Identidade visual clara.
- Contraste adequado.
- Estados de seleção distinguíveis sem dependência exclusiva de cor.
- Silhueta externa legível.
- Estruturas futuras não interferem na seleção externa.

### Dados

- IDs são estáveis.
- Tradução não altera identificadores.
- Dados universais são separados de observações individuais.
- `view`, `regionId`, `structureId` e `systemId` são consistentes.
- Referências estão ligadas aos conteúdos.

### Desempenho

- O primeiro desenho não depende de WebGL.
- Seleções não recarregam o SVG inteiro.
- A interface continua responsiva durante atualização do painel.
- O módulo não inclui bibliotecas externas não aprovadas.

### Acessibilidade

- Elementos selecionáveis possuem nome acessível.
- O estado atual é anunciado.
- Painel não depende de hover.
- O foco é preservado.
- Navegação por Tab e Escape funciona.
- Cores possuem contraste adequado.

### Integração

- Nenhum contrato específico de API é presumido.
- Nenhum método de animais é inventado.
- IDs universais podem ser referenciados por registros futuros.
- Dados individuais não alteram dados universais.

## 8. Ordem de validação

A equipe deverá validar nesta ordem:

1. Arquitetura geral.
2. Conteúdo científico das regiões.
3. Silhueta lateral.
4. Modelo de dados.
5. Elementos SVG.
6. Interação.
7. Acessibilidade.
8. Desempenho.
9. Integração futura.

## 9. Aprovação final necessária

A implementação não deve começar até obter:

- aprovação desta especificação;
- documentação das 11 fases;
- confirmação da arquitetura dos diretórios;
- revisão científica dos nomes;
- aprovação dos ativos visuais;
- confirmação dos padrões de componentes e acessibilidade.
