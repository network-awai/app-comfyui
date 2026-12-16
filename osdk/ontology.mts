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

export const objFleetNode = defineObject({
  apiName: "FleetNode",
  displayName: "Fleet Node",
  pluralDisplayName: "Fleet Nodes",
  description: "A provisioned Vultr L40S compute node hosting ComfyUI inference workloads.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    hostname: str(),
    vultrInstanceId: str(),
    gpuCount: int(),
    vramGb: dbl(),
    provisionedAt: ts(),
    lastHeartbeat: ts(),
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

export const objModelShard = defineObject({
  apiName: "ModelShard",
  displayName: "Model Shard",
  pluralDisplayName: "Model Shards",
  description: "A deployable model artifact (checkpoint, LoRA, or motion module) managed within the ComfyUI model registry.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    modelName: str(),
    shardType: str(),
    fileSizeBytes: int(),
    sha256Digest: str(),
    deployedAt: ts(),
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

export const objAiueoAuthSession = defineObject({
  apiName: "AiueoAuthSession",
  displayName: "AIUEO Auth Session",
  pluralDisplayName: "AIUEO Auth Sessions",
  description: "An authenticated session governed by the AIUEO WASM authentication module for ComfyUI access control.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorDid: str(),
    authMethod: str(),
    sessionTokenHash: str(),
    expiresAt: ts(),
    revoked: bool(),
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

export const objInferenceRequest = defineObject({
  apiName: "InferenceRequest",
  displayName: "Inference Request",
  pluralDisplayName: "Inference Requests",
  description: "A routed inference request dispatched through the LiteLLM adapter to a ComfyUI backend node.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowId: str(),
    promptText: str(),
    negativePrompt: str(),
    samplerName: str(),
    schedulerName: str(),
    stepCount: int(),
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

export const objKokoroWorkflow = defineObject({
  apiName: "KokoroWorkflow",
  displayName: "Kokoro Workflow",
  pluralDisplayName: "Kokoro Workflows",
  description: "A named ComfyUI workflow definition used for image, video, audio, or TTS generation pipelines.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    workflowName: str(),
    pipelineType: str(),
    defaultModel: str(),
    defaultResolution: str(),
    defaultFps: int(),
    defaultDurationS: dbl(),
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

export const objKotodamaLexicon = defineObject({
  apiName: "KotodamaLexicon",
  displayName: "Kotodama Lexicon",
  pluralDisplayName: "Kotodama Lexicons",
  description: "A registered Kotodama S-form lexicon entry governing domain vocabulary and invariant constraints.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    lexiconKey: str(),
    conceptName: str(),
    role: str(),
    invariantText: str(),
    registeredAt: ts(),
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

export const linkHostedOnFleetNode = defineLink({
  apiName: "hostedOnFleetNode",
  one: {
    object: objModelShard,
    metadata: {
      apiName: "hostedOnFleetNode",
      displayName: "hostedOnFleetNode",
      pluralDisplayName: "hostedOnFleetNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
    metadata: {
      apiName: "deployedModelShards",
      displayName: "deployedModelShards",
      pluralDisplayName: "deployedModelShards",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuthorizedBySession = defineLink({
  apiName: "authorizedBySession",
  one: {
    object: objInferenceRequest,
    metadata: {
      apiName: "authorizedBySession",
      displayName: "authorizedBySession",
      pluralDisplayName: "authorizedBySession",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAiueoAuthSession,
    metadata: {
      apiName: "inferenceRequests",
      displayName: "inferenceRequests",
      pluralDisplayName: "inferenceRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutedViaWorkflow = defineLink({
  apiName: "executedViaWorkflow",
  one: {
    object: objInferenceRequest,
    metadata: {
      apiName: "executedViaWorkflow",
      displayName: "executedViaWorkflow",
      pluralDisplayName: "executedViaWorkflow",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKokoroWorkflow,
    metadata: {
      apiName: "inferenceRequests",
      displayName: "inferenceRequests",
      pluralDisplayName: "inferenceRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernedByLexicon = defineLink({
  apiName: "governedByLexicon",
  one: {
    object: objKokoroWorkflow,
    metadata: {
      apiName: "governedByLexicon",
      displayName: "governedByLexicon",
      pluralDisplayName: "governedByLexicon",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKotodamaLexicon,
    metadata: {
      apiName: "governingLexicons",
      displayName: "governingLexicons",
      pluralDisplayName: "governingLexicons",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRoutedToNode = defineLink({
  apiName: "routedToNode",
  one: {
    object: objInferenceRequest,
    metadata: {
      apiName: "routedToNode",
      displayName: "routedToNode",
      pluralDisplayName: "routedToNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
    metadata: {
      apiName: "routedInferenceRequests",
      displayName: "routedInferenceRequests",
      pluralDisplayName: "routedInferenceRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "comfyuiFleetOntologyToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "comfyuiFleetOntologyGovernedRecords",
      displayName: "comfyuiFleetOntologyGovernedRecords",
      pluralDisplayName: "comfyuiFleetOntologyGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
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
  apiName: "comfyuiFleetOntologyToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "comfyuiFleetOntologyDomainItems",
      displayName: "comfyuiFleetOntologyDomainItems",
      pluralDisplayName: "comfyuiFleetOntologyDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionProvisionFleetNode = defineCreateObjectAction({
  objectType: objFleetNode,
  apiName: "provision-fleet-node",
  displayName: "Provision Fleet Node",
  description: "Provisions a new Vultr L40S compute node and registers it in the fleet inventory with egress posture and GPU configuration.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    hostname: reqStr(),
    vultrInstanceId: reqStr(),
    gpuCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeployModelShard = defineCreateObjectAction({
  objectType: objModelShard,
  apiName: "deploy-model-shard",
  displayName: "Deploy Model Shard",
  description: "Deploys a validated model shard to a target fleet node, binding the validation digest to VALIDATE_AND_EXECUTE admission.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    modelName: reqStr(),
    shardType: reqStr(),
    fileSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAuthorizeAiueoSession = defineCreateObjectAction({
  objectType: objAiueoAuthSession,
  apiName: "authorize-aiueo-session",
  displayName: "Authorize AIUEO Session",
  description: "Creates or refreshes an AIUEO WASM-authenticated session for operator access to the ComfyUI inference backend.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    operatorDid: reqStr(),
    authMethod: reqStr(),
    sessionTokenHash: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRouteInferenceRequest = defineCreateObjectAction({
  objectType: objInferenceRequest,
  apiName: "route-inference-request",
  displayName: "Route Inference Request",
  description: "Dispatches an inference request through the LiteLLM adapter to an available fleet node, enforcing workflow and session constraints.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowId: reqStr(),
    promptText: reqStr(),
    negativePrompt: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterKotodamaLexicon = defineCreateObjectAction({
  objectType: objKotodamaLexicon,
  apiName: "register-kotodama-lexicon",
  displayName: "Register Kotodama Lexicon",
  description: "Registers a new Kotodama S-form lexicon entry with invariant constraints for domain governance.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    lexiconKey: reqStr(),
    conceptName: reqStr(),
    role: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCreateKokoroWorkflow = defineCreateObjectAction({
  objectType: objKokoroWorkflow,
  apiName: "create-kokoro-workflow",
  displayName: "Create Kokoro Workflow",
  description: "Registers a new named ComfyUI workflow definition with default model, resolution, and pipeline parameters.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    workflowName: reqStr(),
    pipelineType: reqStr(),
    defaultModel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
