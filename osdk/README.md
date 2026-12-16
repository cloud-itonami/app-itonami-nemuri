<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-nemuri — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-nemuri-v1`
- **Display Name**: Nemuri Appview Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `nemuriOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `nemuriOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `NemuriAgentRegistry` (PK: `entityId`) — Registry entry for a Nemuri agent that participates in the Kotoba pipeline and XRPC dispatch network.
- `NemuriSchemaDefinition` (PK: `entityId`) — Datomized EDN schema definition used by the Nemuri pipeline for structured data transformation.
- `NemuriServerInstance` (PK: `entityId`) — Running server instance that hosts the Nemuri XRPC and Kotoba pipeline services.
- `XrpcDispatchEndpoint` (PK: `entityId`) — Provisioned XRPC endpoint that routes AT Protocol requests to Nemuri server instances.
- `NemuriAppviewArtifact` (PK: `entityId`) — Deployed appview artifact (WASM/JS bundle) that renders Nemuri views via the Kotoba worker pipeline.
- `KotobaWorkerPipeline` (PK: `entityId`) — Kotoba S-form worker pipeline that orchestrates Nemuri appview processing and XRPC dispatch.
