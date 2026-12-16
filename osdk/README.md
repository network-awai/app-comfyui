<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# network-awai/app-comfyui — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.network-awai-app-comfyui-v1`
- **Display Name**: ComfyUI Fleet Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `comfyuiFleetOntologyToRepositoryAnchor` -> `gov.RepositoryAnchor`, `comfyuiFleetOntologyToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `FleetNode` (PK: `entityId`) — A provisioned Vultr L40S compute node hosting ComfyUI inference workloads.
- `ModelShard` (PK: `entityId`) — A deployable model artifact (checkpoint, LoRA, or motion module) managed within the ComfyUI model registry.
- `AiueoAuthSession` (PK: `entityId`) — An authenticated session governed by the AIUEO WASM authentication module for ComfyUI access control.
- `InferenceRequest` (PK: `entityId`) — A routed inference request dispatched through the LiteLLM adapter to a ComfyUI backend node.
- `KokoroWorkflow` (PK: `entityId`) — A named ComfyUI workflow definition used for image, video, audio, or TTS generation pipelines.
- `KotodamaLexicon` (PK: `entityId`) — A registered Kotodama S-form lexicon entry governing domain vocabulary and invariant constraints.
