export const REPO_FULL_NAME = "network-awai/app-comfyui" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.network-awai-app-comfyui-v1" as const;
export const ONTOLOGY_NAMESPACE = "network.awai.comfyuifleetontology" as const;
export const ONTOLOGY_API_NAME = "networkAwaiAppComfyui" as const;
export const ONTOLOGY_DISPLAY_NAME = "ComfyUI Fleet Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ComfyUI inference fleet management, model shard lifecycle, AIUEO authentication sessions, and Kotodama lexicon registration across a Vultr L40S deployment." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "comfyuiFleetOntologyToRepositoryAnchor",
    "fromObject": "FleetNode",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "comfyuiFleetOntologyToCanonicalParent",
    "fromObject": "FleetNode",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 3 as const;
export const SDK_PACKAGE_NAME = "@itonami/comfyui-fleet-ontology-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FleetNode": "entityId",
  "ModelShard": "entityId",
  "AiueoAuthSession": "entityId",
  "InferenceRequest": "entityId",
  "KokoroWorkflow": "entityId",
  "KotodamaLexicon": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "provision-fleet-node": {
    "objectType": "FleetNode",
    "primaryKey": "entityId"
  },
  "deploy-model-shard": {
    "objectType": "ModelShard",
    "primaryKey": "entityId"
  },
  "authorize-aiueo-session": {
    "objectType": "AiueoAuthSession",
    "primaryKey": "entityId"
  },
  "route-inference-request": {
    "objectType": "InferenceRequest",
    "primaryKey": "entityId"
  },
  "register-kotodama-lexicon": {
    "objectType": "KotodamaLexicon",
    "primaryKey": "entityId"
  },
  "create-kokoro-workflow": {
    "objectType": "KokoroWorkflow",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
