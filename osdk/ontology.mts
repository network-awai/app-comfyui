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
  description: "Common governed interface for network-awai/app-comfyui under ADR-2608130100 and ADR-0093.",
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

export const objKokoroWorkflow = defineObject({
  apiName: "KokoroWorkflow",
  displayName: "Kokoro Workflow",
  pluralDisplayName: "Kokoro Workflows",
  description: "A ComfyUI node-graph workflow definition used to generate images, video, or audio through the adapter pipeline.",
  primaryKeyPropertyApiName: "workflowId",
  titlePropertyApiName: "workflowId",
  implementsInterfaces: interfaceMapping,
  properties: {
    workflowId: str(),
    workflowName: str(),
    outputCategory: str(),
    defaultCheckpoint: str(),
    defaultSampler: str(),
    defaultSteps: int(),
    defaultCfgScale: dbl(),
    nodeId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objModelShard = defineObject({
  apiName: "ModelShard",
  displayName: "Model Shard",
  pluralDisplayName: "Model Shards",
  description: "A safetensors or GGUF model file deployed on the fleet for inference, tracked with provenance and publication metadata.",
  primaryKeyPropertyApiName: "modelId",
  titlePropertyApiName: "modelId",
  implementsInterfaces: interfaceMapping,
  properties: {
    modelId: str(),
    modelName: str(),
    modelFormat: str(),
    modelCategory: str(),
    fileSizeBytes: int(),
    isPublished: bool(),
    provenanceDid: str(),
    workflowId: str(),
    lexiconId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetNode = defineObject({
  apiName: "FleetNode",
  displayName: "Fleet Node",
  pluralDisplayName: "Fleet Nodes",
  description: "A Vultr L40S compute node managed by Ansible roles, hosting ComfyUI, adapter, LLM backend, or Cloudflare tunnel services.",
  primaryKeyPropertyApiName: "nodeId",
  titlePropertyApiName: "nodeId",
  implementsInterfaces: interfaceMapping,
  properties: {
    nodeId: str(),
    hostname: str(),
    ansibleRole: str(),
    gpuCount: int(),
    isOnline: bool(),
    lastHeartbeat: ts(),
    tunnelEnabled: bool(),
    requestId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAiueoAuthSession = defineObject({
  apiName: "AiueoAuthSession",
  displayName: "AIUEO Auth Session",
  pluralDisplayName: "AIUEO Auth Sessions",
  description: "An authenticated session managed by the AIUEO WASM auth module, enforcing parity between ComfyUI and adapter authentication.",
  primaryKeyPropertyApiName: "sessionId",
  titlePropertyApiName: "sessionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    sessionId: str(),
    operatorDid: str(),
    authMethod: str(),
    isParityVerified: bool(),
    sessionStartedAt: ts(),
    expiresAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objKotodamaLexicon = defineObject({
  apiName: "KotodamaLexicon",
  displayName: "Kotodama Lexicon",
  pluralDisplayName: "Kotodama Lexicons",
  description: "A lexicon entry in the kotodama.jsonld knowledge graph, mapping domain terms to structured ontology classes.",
  primaryKeyPropertyApiName: "lexiconId",
  titlePropertyApiName: "lexiconId",
  implementsInterfaces: interfaceMapping,
  properties: {
    lexiconId: str(),
    term: str(),
    ontologyClass: str(),
    namespace: str(),
    isActive: bool(),
    lastUpdated: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objInferenceRequest = defineObject({
  apiName: "InferenceRequest",
  displayName: "Inference Request",
  pluralDisplayName: "Inference Requests",
  description: "A single generation request routed through the LiteLLM adapter to the appropriate ComfyUI or LLM backend tier.",
  primaryKeyPropertyApiName: "requestId",
  titlePropertyApiName: "requestId",
  implementsInterfaces: interfaceMapping,
  properties: {
    requestId: str(),
    promptText: str(),
    tier: str(),
    routedModel: str(),
    status: str(),
    latencyMs: int(),
    submittedAt: ts(),
    sessionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkWorkflowUsesModel = defineLink({
  apiName: "workflowUsesModel",
  one: {
    object: objKokoroWorkflow,
    metadata: {
      apiName: "modelShards",
      displayName: "modelShards",
      pluralDisplayName: "modelShards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelShard,
    metadata: {
      apiName: "workflows",
      displayName: "workflows",
      pluralDisplayName: "workflows",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "workflowId",
});

export const linkNodeHostsWorkflow = defineLink({
  apiName: "nodeHostsWorkflow",
  one: {
    object: objFleetNode,
    metadata: {
      apiName: "hostedWorkflows",
      displayName: "hostedWorkflows",
      pluralDisplayName: "hostedWorkflows",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objKokoroWorkflow,
    metadata: {
      apiName: "hostNode",
      displayName: "hostNode",
      pluralDisplayName: "hostNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "nodeId",
});

export const linkSessionAuthorizesRequest = defineLink({
  apiName: "sessionAuthorizesRequest",
  one: {
    object: objAiueoAuthSession,
    metadata: {
      apiName: "authorizedRequests",
      displayName: "authorizedRequests",
      pluralDisplayName: "authorizedRequests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objInferenceRequest,
    metadata: {
      apiName: "authorizingSession",
      displayName: "authorizingSession",
      pluralDisplayName: "authorizingSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "sessionId",
});

export const linkLexiconDefinesClass = defineLink({
  apiName: "lexiconDefinesClass",
  one: {
    object: objKotodamaLexicon,
    metadata: {
      apiName: "definedModelShards",
      displayName: "definedModelShards",
      pluralDisplayName: "definedModelShards",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objModelShard,
    metadata: {
      apiName: "definingLexicon",
      displayName: "definingLexicon",
      pluralDisplayName: "definingLexicon",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "lexiconId",
});

export const linkRequestRoutedToNode = defineLink({
  apiName: "requestRoutedToNode",
  one: {
    object: objInferenceRequest,
    metadata: {
      apiName: "routedNodes",
      displayName: "routedNodes",
      pluralDisplayName: "routedNodes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
    metadata: {
      apiName: "receivedRequests",
      displayName: "receivedRequests",
      pluralDisplayName: "receivedRequests",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "requestId",
});

export const actionDeployModelShard = defineCreateObjectAction({
  objectType: objModelShard,
  apiName: "deploy-model-shard",
  displayName: "Deploy Model Shard",
  description: "Deploy a new model shard to the fleet via Ansible models role, setting isPublished to true and recording provenance.",
  status: "active",
  parameterConfiguration: {
    modelId: reqStr(),
    modelName: reqStr(),
    modelFormat: reqStr(),
    modelCategory: reqStr(),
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
  description: "Initiate a new AIUEO WASM authentication session, verifying operator DID and running parity checks.",
  status: "active",
  parameterConfiguration: {
    sessionId: reqStr(),
    operatorDid: reqStr(),
    authMethod: reqStr(),
    isParityVerified: reqBool(),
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
  description: "Route an inference request through the LiteLLM adapter to the appropriate tier and fleet node.",
  status: "active",
  parameterConfiguration: {
    requestId: reqStr(),
    promptText: reqStr(),
    tier: reqStr(),
    routedModel: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProvisionFleetNode = defineCreateObjectAction({
  objectType: objFleetNode,
  apiName: "provision-fleet-node",
  displayName: "Provision Fleet Node",
  description: "Provision a new Vultr L40S node by running Ansible site.yml with the appropriate role assignments.",
  status: "active",
  parameterConfiguration: {
    nodeId: reqStr(),
    hostname: reqStr(),
    ansibleRole: reqStr(),
    gpuCount: reqInt(),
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
  description: "Register a new lexicon entry in kotodama.jsonld mapping a domain term to an ontology class.",
  status: "active",
  parameterConfiguration: {
    lexiconId: reqStr(),
    term: reqStr(),
    ontologyClass: reqStr(),
    namespace: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
