export const REPO_FULL_NAME = "cloud-itonami/app-itonami-nemuri" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-nemuri-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nemuriontology" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNemuri" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nemuri Appview Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for the Nemuri Clojure/Kotoba appview pipeline covering agent registration, schema definitions, server instances, XRPC dispatch endpoints, and appview artifact deployment." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "nemuriOntologyToRepositoryAnchor",
    "fromObject": "NemuriAgentRegistry",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "nemuriOntologyToCanonicalParent",
    "fromObject": "NemuriAgentRegistry",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/nemuri-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NemuriAgentRegistry": "entityId",
  "NemuriSchemaDefinition": "entityId",
  "NemuriServerInstance": "entityId",
  "XrpcDispatchEndpoint": "entityId",
  "NemuriAppviewArtifact": "entityId",
  "KotobaWorkerPipeline": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-nemuri-agent": {
    "objectType": "NemuriAgentRegistry",
    "primaryKey": "entityId"
  },
  "provision-xrpc-endpoint": {
    "objectType": "XrpcDispatchEndpoint",
    "primaryKey": "entityId"
  },
  "deploy-appview-artifact": {
    "objectType": "NemuriAppviewArtifact",
    "primaryKey": "entityId"
  },
  "pause-kotoba-pipeline": {
    "objectType": "KotobaWorkerPipeline",
    "primaryKey": "entityId"
  },
  "health-check-server": {
    "objectType": "NemuriServerInstance",
    "primaryKey": "entityId"
  },
  "datomize-schema": {
    "objectType": "NemuriSchemaDefinition",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
