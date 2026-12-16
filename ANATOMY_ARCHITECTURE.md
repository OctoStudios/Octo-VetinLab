# Arquitetura — Módulo Anatômico Bovino

## 1. Objetivo

Definir como o módulo deve ser organizado e como o SVG ou outra tecnologia vetorial pode representar o bovino sem acoplar ciência, estilo e interação.

## 2. Tecnologia vetorial

### Alternativa SVG

Vantagens:

- Compatibilidade ampla.
- Atualização por DOM.
- Elementos semânticos e selecionáveis.
- Estilos controlados por CSS.
- Escala sem perda.
- Boa compatibilidade com leitura por teclado.
- Pouco peso em relação a um motor 3D.
- Manutenção visual por grupos e IDs.

Desvantagens:

- Não oferece visão tridimensional real.
- Camadas profundas podem exigir arte separada.
- Interações complexas precisam ser implementadas deliberadamente.

### Alternativa Canvas

Vantagens:

- Boa performance em desenhos muito complexos.
- Controle detalhado da renderização.

Desvantagens:

- Seleção exige cálculo adicional.
- A acessibilidade é mais difícil.
- Não oferece elementos semânticos naturalmente.
- Atualizações exigem redesenho ou estratégias próprias.

### Alternativa imagem raster

Vantagens:

- Simples de criar.
- Compatível com larga variedade de navegadores.

Desvantagens:

- Dificulta seleção precisa.
- Não escala bem.
- Exige áreas de interação sobre a imagem.
- Não permite destacar camadas internas com precisão.

### Decisão

**SVG será a tecnologia padrão do MVP.**

Canvas ou raster devem ser usados apenas como fallback ou exportação, não como fonte primária da interação.

## 3. Estrutura do SVG

O arquivo SVG deve conter grupos explícitos:

```text
svg
├── view_frame
├── external_outline
├── selectable_regions
│   ├── region_head
│   ├── region_neck
│   ├── region_trunk
│   ├── region_thorax
│   ├── region_abdomen
│   ├── region_pelvis
│   ├── region_thoracic_limb
│   ├── region_pelvic_limb
│   └── region_mammary_apparatus
├── anatomical_structures_future
├── labels_optional
└── selection_highlights
```

Essa estrutura representa uma proposta técnica. Os IDs de região devem ser definidos no modelo de dados antes da produção do SVG.

## 4. Associação entre SVG e dados

Cada elemento selecionável deverá ser associado ao modelo por um atributo definido pela implementação futura.

Contrato visual mínimo:

```text
regionId
elementId
selectable
```

Regras:

- `regionId` é obrigatório para uma região selecionável.
- `elementId` identifica o elemento gráfico.
- `selectable=true` habilita interação.
- `structureId` é opcional no MVP.
- O nome visível não deve ser obtido por texto embutido no SVG.
- Fichas explicativas vêm do modelo de dados.
- A camada de destaque não deve conter dados científicos.

O formato exato dos atributos HTML ou data attributes deve seguir as convenções da aplicação quando criada. Este documento não cria contratos DOM existentes.

## 5. CSS

O CSS deve controlar:

- preenchimento neutro;
- contorno externo;
- estado em hover;
- estado em foco;
- estado selecionado;
- contraste;
- cores de estados;
- ocupação responsiva;
- propriedades de impressão, se aplicável.

O CSS não deve conter nomenclatura anatômica nem textos científicos.

Estados visuais devem permanecer independentes da cor:

- contorno mais espesso;
- marcador adicional;
- texto de seleção no painel;
- estado acessível no elemento interativo.

## 6. JavaScript

Responsabilidades futuras:

- carregar dados;
- validar versões mínimas do esquema;
- localizar elementos SVG;
- associar elementos aos dados;
- tratar seleção;
- atualizar painel;
- controlar teclado;
- controlar estado da camada;
- anunciar seleção ao leitor de tela;
- remover destaque anterior;
- impedir seleção de dados não publicados;

O JavaScript não deve substituir dados científicos por strings locais.

Cada sistema deverá ser registrado em uma estrutura que permita ativação sem duplicar o renderizador principal.

## 7. HTML

A estrutura semântica futura deve separar:

- visualização;
- painel informativo;
- navegação de regiões;
- mensagens de estado;
- legenda;
- controles reservados para sistemas futuros.

O HTML não deve depender de detalhes internos do SVG para informar o usuário.

## 8. Dados JSON

Os dados devem ser separados da representação visual.

Arquivos possíveis, somente na implementação futura:

```text
systems.json
regions.json
structures.json
sources.json
visual-elements.json
```

Arquivos separados ajudam conteúdo e revisão, mas não são obrigatórios. Uma estrutura exportada única também pode ser usada se preservar as mesmas entidades e responsabilidades.

O modelo não deve repetir textos em cada elemento SVG.

## 9. Árvore de diretórios proposta

```text
ANATOMY_MVP_SPEC.md
ANATOMY_DATA_SCHEMA.md
ANATOMY_ARCHITECTURE.md
ANATOMY_IMPLEMENTATION_ROADMAP.md

anatomy/
├── assets/
│   ├── external-right-lateral.svg
│   └── external-right-lateral-fallback.svg
├── data/
│   ├── systems.json
│   ├── regions.json
│   ├── structures.json
│   ├── sources.json
│   └── visual-elements.json
├── components/
│   ├── AnatomyViewer/
│   ├── RegionSelector/
│   ├── StructurePanel/
│   ├── SystemSelector/
│   └── ScientificSourceList/
├── styles/
│   └── anatomy.css
├── scripts/
│   └── anatomy.js
└── index.html
```

A árvore é uma proposta. Os diretórios reais devem ser adicionados somente após aprovar a arquitetura geral do projeto.

## 10. Fronteira entre universais e individuais

```text
Visualizador
  -> AnatomicalData
       -> System
       -> Region
       -> Structure
       -> Source

Futuro contexto animal
  -> AnimalReference
       -> anatomicalRegionId
       -> anatomicalStructureId
       -> observations
```

O visualizador não consulta nem modifica dados individuais diretamente.

Essa fronteira permite que o mesmo modelo anatômico seja usado por várias vacas sem duplicação.

## 11. Compatibilidade futura com 3D

O contrato de dados não deve depender de SVG.

Um visualizador 3D futuro deverá implementar os mesmos:

- `AnatomicalSystem.id`;
- `AnatomicalStructure.id`;
- `AnatomicalRegion.id`;
- `ScientificSource.id`;
- estados de seleção;
- estados de revisão.

A geometria 3D deverá referenciar essas entidades por IDs. A migração não deve exigir alteração no esquema científico.

