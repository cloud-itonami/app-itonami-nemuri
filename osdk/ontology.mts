import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-nemuri under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNemuriAgentRegistry = defineObject({
  apiName: "NemuriAgentRegistry",
  displayName: "Agent Registry",
  pluralDisplayName: "Agent Registrys",
  description: "Tracks registered Nemuri agents and their operational status within the registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentName: str(),
    registryVersion: int(),
    isActive: bool(),
    lastHeartbeat: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcDispatchEndpoint = defineObject({
  apiName: "XrpcDispatchEndpoint",
  displayName: "XRPC Dispatch Endpoint",
  pluralDisplayName: "XRPC Dispatch Endpoints",
  description: "Represents an XRPC endpoint used for agent-to-agent communication and dispatch routing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointPath: str(),
    dispatchWeight: dbl(),
    isSecure: bool(),
    lastProvisioned: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaWorkerPipeline = defineObject({
  apiName: "KotobaWorkerPipeline",
  displayName: "Kotoba Worker Pipeline",
  pluralDisplayName: "Kotoba Worker Pipelines",
  description: "Models the Kotoba S-form worker pipeline that processes Nemuri appview tasks via WASM.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineStage: str(),
    taskCount: int(),
    isPaused: bool(),
    startedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNemuriAppviewArtifact = defineObject({
  apiName: "NemuriAppviewArtifact",
  displayName: "Appview Artifact",
  pluralDisplayName: "Appview Artifacts",
  description: "Represents a deployed appview artifact including its WASM bundle, migrations, and configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactId: str(),
    migrationVersion: int(),
    isDeployed: bool(),
    deployedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNemuriServerInstance = defineObject({
  apiName: "NemuriServerInstance",
  displayName: "Server Instance",
  pluralDisplayName: "Server Instances",
  description: "Tracks a running Nemuri server instance including its Clojure runtime and LangGraph configuration.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    instanceName: str(),
    langgraphVersion: str(),
    isHealthy: bool(),
    lastHealthCheck: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNemuriSchemaDefinition = defineObject({
  apiName: "NemuriSchemaDefinition",
  displayName: "Schema Definition",
  pluralDisplayName: "Schema Definitions",
  description: "Represents a Nemuri schema definition (schema.edn) used for datomization and data modeling.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemaName: str(),
    datomCount: int(),
    isCanonical: bool(),
    lastModified: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentRegistryEndpoint = defineLink({
  apiName: "agentRegistryEndpoint",
  one: {
    object: objNemuriAgentRegistry,
    metadata: {
      apiName: "registeredEndpoints",
      displayName: "registeredEndpoints",
      pluralDisplayName: "registeredEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcDispatchEndpoint,
    metadata: {
      apiName: "registryEntry",
      displayName: "registryEntry",
      pluralDisplayName: "registryEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineAppviewArtifact = defineLink({
  apiName: "pipelineAppviewArtifact",
  one: {
    object: objKotobaWorkerPipeline,
    metadata: {
      apiName: "processedArtifacts",
      displayName: "processedArtifacts",
      pluralDisplayName: "processedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriAppviewArtifact,
    metadata: {
      apiName: "pipeline",
      displayName: "pipeline",
      pluralDisplayName: "pipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServerInstanceEndpoint = defineLink({
  apiName: "serverInstanceEndpoint",
  one: {
    object: objNemuriServerInstance,
    metadata: {
      apiName: "servedEndpoints",
      displayName: "servedEndpoints",
      pluralDisplayName: "servedEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcDispatchEndpoint,
    metadata: {
      apiName: "serverInstance",
      displayName: "serverInstance",
      pluralDisplayName: "serverInstance",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSchemaArtifactDefinition = defineLink({
  apiName: "schemaArtifactDefinition",
  one: {
    object: objNemuriSchemaDefinition,
    metadata: {
      apiName: "governedArtifacts",
      displayName: "governedArtifacts",
      pluralDisplayName: "governedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriAppviewArtifact,
    metadata: {
      apiName: "schemaDefinition",
      displayName: "schemaDefinition",
      pluralDisplayName: "schemaDefinition",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRegistryServerInstance = defineLink({
  apiName: "registryServerInstance",
  one: {
    object: objNemuriAgentRegistry,
    metadata: {
      apiName: "managedInstances",
      displayName: "managedInstances",
      pluralDisplayName: "managedInstances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriServerInstance,
    metadata: {
      apiName: "registry",
      displayName: "registry",
      pluralDisplayName: "registry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterNemuriAgent = defineCreateObjectAction({
  objectType: objNemuriAgentRegistry,
  apiName: "register-nemuri-agent",
  displayName: "Register Nemuri Agent",
  description: "Registers a new Nemuri agent in the registry and activates it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentName: reqStr(),
    registryVersion: reqInt(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionXrpcEndpoint = defineCreateObjectAction({
  objectType: objXrpcDispatchEndpoint,
  apiName: "provision-xrpc-endpoint",
  displayName: "Provision XRPC Endpoint",
  description: "Provisions a new XRPC dispatch endpoint and links it to the agent registry.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointPath: reqStr(),
    dispatchWeight: reqDbl(),
    isSecure: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPauseKotobaPipeline = defineCreateObjectAction({
  objectType: objKotobaWorkerPipeline,
  apiName: "pause-kotoba-pipeline",
  displayName: "Pause Kotoba Pipeline",
  description: "Pauses the Kotoba worker pipeline to prevent further task dispatch.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineStage: reqStr(),
    taskCount: reqInt(),
    isPaused: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployAppviewArtifact = defineCreateObjectAction({
  objectType: objNemuriAppviewArtifact,
  apiName: "deploy-appview-artifact",
  displayName: "Deploy Appview Artifact",
  description: "Deploys a new version of the appview artifact and runs migrations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactId: reqStr(),
    migrationVersion: reqInt(),
    isDeployed: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionHealthCheckServer = defineCreateObjectAction({
  objectType: objNemuriServerInstance,
  apiName: "health-check-server",
  displayName: "Health Check Server",
  description: "Performs a health check on the server instance and updates its status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    instanceName: reqStr(),
    langgraphVersion: reqStr(),
    isHealthy: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDatomizeSchema = defineCreateObjectAction({
  objectType: objNemuriSchemaDefinition,
  apiName: "datomize-schema",
  displayName: "Datomize Schema",
  description: "Runs the edn-datomize script to convert the schema definition into datoms.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schemaName: reqStr(),
    datomCount: reqInt(),
    isCanonical: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
