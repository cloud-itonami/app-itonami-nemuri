export const REPO_FULL_NAME = "cloud-itonami/app-itonami-nemuri" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-nemuri-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.nemuriregistryxrpc" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiNemuri" as const;
export const ONTOLOGY_DISPLAY_NAME = "Nemuri Registry & XRPC Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Nemuri agent registry, XRPC dispatch layer, and Kotoba worker pipeline that governs Clojure/WASM application lifecycle in the cloud-itonami platform." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/nemuri-registry-xrpc-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "NemuriAgentRegistry": "entityId",
  "XrpcDispatchEndpoint": "entityId",
  "KotobaWorkerPipeline": "entityId",
  "NemuriAppviewArtifact": "entityId",
  "NemuriServerInstance": "entityId",
  "NemuriSchemaDefinition": "entityId"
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
  "pause-kotoba-pipeline": {
    "objectType": "KotobaWorkerPipeline",
    "primaryKey": "entityId"
  },
  "deploy-appview-artifact": {
    "objectType": "NemuriAppviewArtifact",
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
