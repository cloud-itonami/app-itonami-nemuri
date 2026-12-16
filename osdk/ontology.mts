import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objNemuriAgentRegistry = defineObject({
  apiName: "NemuriAgentRegistry",
  displayName: "Nemuri Agent Registry",
  pluralDisplayName: "Nemuri Agent Registrys",
  description: "Registry entry for a Nemuri agent that participates in the Kotoba pipeline and XRPC dispatch network.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    agentName: str(),
    agentVersion: str(),
    registrationTimestamp: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNemuriSchemaDefinition = defineObject({
  apiName: "NemuriSchemaDefinition",
  displayName: "Nemuri Schema Definition",
  pluralDisplayName: "Nemuri Schema Definitions",
  description: "Datomized EDN schema definition used by the Nemuri pipeline for structured data transformation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    schemaName: str(),
    schemaVersion: str(),
    datomCount: int(),
    lastModified: ts(),
    isMigratable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNemuriServerInstance = defineObject({
  apiName: "NemuriServerInstance",
  displayName: "Nemuri Server Instance",
  pluralDisplayName: "Nemuri Server Instances",
  description: "Running server instance that hosts the Nemuri XRPC and Kotoba pipeline services.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    serverHostname: str(),
    portNumber: int(),
    uptimeSeconds: dbl(),
    startedAt: ts(),
    isHealthy: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objXrpcDispatchEndpoint = defineObject({
  apiName: "XrpcDispatchEndpoint",
  displayName: "XRPC Dispatch Endpoint",
  pluralDisplayName: "XRPC Dispatch Endpoints",
  description: "Provisioned XRPC endpoint that routes AT Protocol requests to Nemuri server instances.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    endpointPath: str(),
    dispatchMethod: str(),
    requestCount: int(),
    provisionedAt: ts(),
    isActive: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objNemuriAppviewArtifact = defineObject({
  apiName: "NemuriAppviewArtifact",
  displayName: "Nemuri Appview Artifact",
  pluralDisplayName: "Nemuri Appview Artifacts",
  description: "Deployed appview artifact (WASM/JS bundle) that renders Nemuri views via the Kotoba worker pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    artifactName: str(),
    artifactVersion: str(),
    bundleSizeBytes: int(),
    deployedAt: ts(),
    isDeployed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotobaWorkerPipeline = defineObject({
  apiName: "KotobaWorkerPipeline",
  displayName: "Kotoba Worker Pipeline",
  pluralDisplayName: "Kotoba Worker Pipelines",
  description: "Kotoba S-form worker pipeline that orchestrates Nemuri appview processing and XRPC dispatch.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pipelineName: str(),
    workerCount: int(),
    throughputPerSecond: dbl(),
    lastRunAt: ts(),
    isPaused: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkAgentAssignedToServer = defineLink({
  apiName: "agentAssignedToServer",
  one: {
    object: objNemuriAgentRegistry,
    metadata: {
      apiName: "serverInstances",
      displayName: "serverInstances",
      pluralDisplayName: "serverInstances",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriServerInstance,
    metadata: {
      apiName: "registeredAgents",
      displayName: "registeredAgents",
      pluralDisplayName: "registeredAgents",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkServerHostsEndpoint = defineLink({
  apiName: "serverHostsEndpoint",
  one: {
    object: objNemuriServerInstance,
    metadata: {
      apiName: "dispatchEndpoints",
      displayName: "dispatchEndpoints",
      pluralDisplayName: "dispatchEndpoints",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objXrpcDispatchEndpoint,
    metadata: {
      apiName: "hostingServer",
      displayName: "hostingServer",
      pluralDisplayName: "hostingServer",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEndpointRoutesToArtifact = defineLink({
  apiName: "endpointRoutesToArtifact",
  one: {
    object: objXrpcDispatchEndpoint,
    metadata: {
      apiName: "routedArtifacts",
      displayName: "routedArtifacts",
      pluralDisplayName: "routedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriAppviewArtifact,
    metadata: {
      apiName: "routingEndpoint",
      displayName: "routingEndpoint",
      pluralDisplayName: "routingEndpoint",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineProcessesSchema = defineLink({
  apiName: "pipelineProcessesSchema",
  one: {
    object: objKotobaWorkerPipeline,
    metadata: {
      apiName: "processedSchemas",
      displayName: "processedSchemas",
      pluralDisplayName: "processedSchemas",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriSchemaDefinition,
    metadata: {
      apiName: "processingPipeline",
      displayName: "processingPipeline",
      pluralDisplayName: "processingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPipelineDeploysArtifact = defineLink({
  apiName: "pipelineDeploysArtifact",
  one: {
    object: objKotobaWorkerPipeline,
    metadata: {
      apiName: "deployedArtifacts",
      displayName: "deployedArtifacts",
      pluralDisplayName: "deployedArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriAppviewArtifact,
    metadata: {
      apiName: "deployingPipeline",
      displayName: "deployingPipeline",
      pluralDisplayName: "deployingPipeline",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "nemuriOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "nemuriOntologyGovernedRecords",
      displayName: "nemuriOntologyGovernedRecords",
      pluralDisplayName: "nemuriOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriAgentRegistry,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "nemuriOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "nemuriOntologyDomainItems",
      displayName: "nemuriOntologyDomainItems",
      pluralDisplayName: "nemuriOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objNemuriAgentRegistry,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterNemuriAgent = defineCreateObjectAction({
  objectType: objNemuriAgentRegistry,
  apiName: "register-nemuri-agent",
  displayName: "Register Nemuri Agent",
  description: "Registers a new Nemuri agent in the ontology with validation digest and execution mode binding.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    agentName: reqStr(),
    agentVersion: reqStr(),
    registrationTimestamp: reqTs(),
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
  description: "Provisions a new XRPC dispatch endpoint and binds it to a Nemuri server instance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    endpointPath: reqStr(),
    dispatchMethod: reqStr(),
    requestCount: reqInt(),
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
  description: "Deploys a Nemuri appview artifact bundle and validates its integrity digest.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    artifactName: reqStr(),
    artifactVersion: reqStr(),
    bundleSizeBytes: reqInt(),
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
  description: "Pauses the Kotoba worker pipeline to prevent further processing until resumed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pipelineName: reqStr(),
    workerCount: reqInt(),
    throughputPerSecond: reqDbl(),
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
  description: "Executes a health check against a Nemuri server instance and updates its isHealthy property.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    serverHostname: reqStr(),
    portNumber: reqInt(),
    uptimeSeconds: reqDbl(),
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
  description: "Datomizes an EDN schema definition into the Nemuri structured data format.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    schemaName: reqStr(),
    schemaVersion: reqStr(),
    datomCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
