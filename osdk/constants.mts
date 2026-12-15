export const REPO_FULL_NAME = "network-awai/app-comfyui" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-comfyui-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.comfyuiaiueopipeline" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppComfyui" as const;
export const ONTOLOGY_DISPLAY_NAME = "ComfyUI AIUEO Pipeline Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ComfyUI image/video/audio generation pipelines with AIUEO authentication, model management, and fleet routing across Vultr L40S infrastructure." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/comfyui-aiueo-pipeline-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "KokoroWorkflow": "workflowId",
  "ModelShard": "modelId",
  "FleetNode": "nodeId",
  "AiueoAuthSession": "sessionId",
  "KotodamaLexicon": "lexiconId",
  "InferenceRequest": "requestId"
} as const;
export const ACTION_BINDINGS = {
  "deploy-model-shard": {
    "objectType": "ModelShard",
    "primaryKey": "modelId"
  },
  "authorize-aiueo-session": {
    "objectType": "AiueoAuthSession",
    "primaryKey": "sessionId"
  },
  "route-inference-request": {
    "objectType": "InferenceRequest",
    "primaryKey": "requestId"
  },
  "provision-fleet-node": {
    "objectType": "FleetNode",
    "primaryKey": "nodeId"
  },
  "register-kotodama-lexicon": {
    "objectType": "KotodamaLexicon",
    "primaryKey": "lexiconId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
