# Esquema de Dados — Anatomia Bovina

## 1. Princípios

Os dados anatômicos universais devem ser separados dos dados individuais dos animais.

### Dados universais

Representam o conhecimento anatômico aplicável ao bovino:

- sistema;
- estrutura;
- região;
- nomenclatura;
- função;
- referências;
- estado de revisão.

### Dados individuais

Representam o estado ou histórico de uma vaca:

- identificação;
- região ou estrutura observada;
- observações;
- ocorrências clínicas;
- estado fisiológico registrado;
- datas e fontes;
- responsável pelo registro.

Nenhum dado individual deve alterar o modelo anatômico universal.

## 2. Estrutura lógica

```text
AnatomicalSystem
  └── AnatomicalStructure
        └── AnatomicalRegion
              └── VisualElement

Animal
  └── AnimalAnatomicalObservation
        └── AnatomicalStructureReference
        └── AnatomicalRegionReference
```

## 3. AnatomicalSystem

Representa uma categoria anatômica.

| Campo | Tipo | Obrigatório | Descrição |
|---|---:|---:|---|
| `id` | string | Sim | Identificador estável definido pela equipe |
| `slug` | string | Sim | Valor derivado legível para URLs ou filtros |
| `names.pt-BR` | string | Sim | Nome em português |
| `names.la` | string ou nulo | Condicional | Nomenclatura latina padronizada |
| `names.en` | string ou nulo | Não | Nome em inglês, somente se aprovado |
| `description.pt-BR` | string ou nulo | Não | Descrição funcional breve |
| `status` | enum | Sim | `draft`, `scientifically_reviewed`, `published`, `deprecated` |
| `sortOrder` | integer | Não | Ordem para interface |

Os IDs não devem ser traduzidos. Sistemas fora do MVP devem ser cadastrados somente após validação.

No MVP, o sistema pode usar uma categoria visual de superfície externa. O nome científico dessa categoria e eventuais estruturas associadas devem ser definidos na revisão do conteúdo.

## 4. AnatomicalRegion

Representa uma área corporal usada na seleção lateral.

| Campo | Tipo | Obrigatório | Descrição |
|---|---:|---:|---|
| `id` | string | Sim | Identificador estável |
| `slug` | string | Sim | Identificador legível |
| `names.pt-BR` | string | Sim | Nome em português |
| `names.la` | string ou nulo | Condicional | Nome latino aprovado |
| `systemId` | string ou nulo | Não | Sistema associado |
| `parentRegionId` | string ou nulo | Não | Região pai, se houver |
| `description.pt-BR` | string ou nulo | Não | Descrição funcional aprovada |
| `visualElementIds` | array de string | Sim | Elementos SVG associados |
| `sourceIds` | array de string | Condicional | Referências científicas |
| `status` | enum | Sim | Estado de revisão |

As regiões do MVP devem ter correspondência com elementos visuais reais. IDs sugeridos são apenas categorias técnicas e precisam ser validados antes da produção:

- `region.head`
- `region.neck`
- `region.trunk`
- `region.thorax`
- `region.abdomen`
- `region.pelvis`
- `region.thoracic_limb`
- `region.pelvic_limb`
- `region.mammary_apparatus`

Esses valores são modelos de contrato, não nomes científicos aprovados.

## 5. AnatomicalStructure

Representa uma estrutura individual.

| Campo | Tipo | Obrigatório | Descrição |
|---|---:|---:|---|
| `id` | string | Sim | Identificador estável |
| `slug` | string | Sim | Identificador legível |
| `systemId` | string | Sim | Sistema ao qual pertence |
| `regionIds` | array de string | Sim | Regiões nas quais pode aparecer |
| `names.pt-BR` | string | Sim | Nome em português aprovado |
| `names.la` | string | Sim | Nome latino aprovado |
| `names.en` | string ou nulo | Não | Nome em inglês aprovado |
| `description.pt-BR` | string | Sim | Função ou explicação aprovada |
| `synonyms` | array | Não | Sinônimos aprovados |
| `sourceIds` | array de string | Sim | Referências utilizadas |
| `reviewStatus` | enum | Sim | Estado da revisão |
| `reviewedBy` | string ou nulo | Condicional | Identidade profissional ou entidade responsável |
| `reviewedAt` | string ou nulo | Condicional | Data da revisão |
| `deprecatedAt` | string ou nulo | Condicional | Data de descontinuação |

Estruturas não devem ser criadas no MVP por suposição. Nenhum campo pode ser preenchido com texto provisório apresentado como conteúdo aprovado.

## 6. ScientificSource

Representa uma referência técnica.

| Campo | Tipo | Obrigatório | Descrição |
|---|---:|---:|---|
| `id` | string | Sim | Identificador estável |
| `title` | string | Sim | Título completo |
| `authors` | array | Não | Autores |
| `publisher` | string | Não | Entidade responsável |
| `edition` | string ou nulo | Não | Edição |
| `publicationYear` | integer ou nulo | Não | Ano |
| `identifier` | string ou nulo | Não | ISBN, DOI ou identificador público |
| `url` | string ou nulo | Não | URL oficial, quando disponível |
| `language` | string | Não | Idioma do conteúdo |

No MVP, a referência obrigatória para nomenclatura será a Nomina Anatomica Veterinaria, 6ª edição, publicada pela World Association of Veterinary Anatomists. O URL oficial já identificado pela organização é:

`https://www.wava-amav.org/wava-documents.html`

Novas referências não devem ser adicionadas sem identificação verificável.

## 7. VisualElement

Vincula dados e representação visual.

| Campo | Tipo | Obrigatório | Descrição |
|---|---:|---:|---|
| `id` | string | Sim | Identificador estável do elemento gráfico |
| `regionId` | string ou nulo | Condicional | Região associada |
| `structureId` | string ou nulo | Condicional | Estrutura associada |
| `systemId` | string ou nulo | Condicional | Sistema associado |
| `view` | enum | Sim | `left_lateral`, `right_lateral`, `frontal`, `posterior`, `section` |
| `svgElementId` | string | Sim | ID do elemento ou grupo no SVG |
| `visibleByDefault` | boolean | Sim | Visibilidade inicial |
| `selectable` | boolean | Sim | Permite seleção direta |
| `interactionPriority` | integer | Não | Controle de empate em superposição |

O elemento visual não pode conter a descrição científica nem dependência de nome traduzido.

## 8. Estado de revisão

Todos os dados científicos devem seguir o estado:

```text
draft
  -> scientifically_reviewed
  -> published
  -> deprecated
```

Somente `scientifically_reviewed` ou `published` pode aparecer como conteúdo final validado.

O estado `draft` pode existir apenas como conteúdo editorial não apresentado ao usuário final.

## 9. Dados individuais do animal

Não criar contratos de API. Esta seção define apenas os campos futuros necessários.

```text
AnimalAnatomicalObservation
- id
- animalId
- anatomicalRegionId
- anatomicalStructureId (opcional)
- observationType
- recordedAt
- source
- text
- validationStatus
```

Regras:

- `anatomicalRegionId` e `anatomicalStructureId` referenciam o modelo universal.
- Nenhum animal deve receber uma cópia diferente do nome anatômico.
- Uma observação não altera geometria ou nomenclatura universal.
- Dados não validados não devem ser apresentados como fato anatômico.
- O módulo não deve inferir doenças ou recomendações clínicas.

## 10. Identificadores

Regras obrigatórias:

- IDs são estáveis e não mudam com tradução.
- Slugs são legíveis, mas não substituem IDs.
- A alteração de nome não altera o ID.
- O ID não contém informações clínicas temporárias.
- Elementos gráficos não são a fonte de verdade dos nomes.
- Um elemento não deve ser associado a dois sistemas conflitantes.

## 11. Exemplo de documento anatômico

Exemplo ilustrativo para validar o formato; não representa conteúdo científico aprovado:

```json
{
  "schemaVersion": "1.0",
  "locale": "pt-BR",
  "systems": [],
  "regions": [],
  "structures": [],
  "sources": [],
  "visualElements": []
}
```

As listas vazias tornam explícito que o MVP não inclui estruturas internas inventadas.

