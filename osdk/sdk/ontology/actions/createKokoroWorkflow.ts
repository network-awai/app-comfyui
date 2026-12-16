import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createKokoroWorkflow {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    defaultDurationS: {
      displayName: 'DefaultDurationS';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    defaultFps: {
      displayName: 'DefaultFps';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    defaultModel: {
      displayName: 'DefaultModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    defaultResolution: {
      displayName: 'DefaultResolution';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    pipelineType: {
      displayName: 'PipelineType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    workflowName: {
      displayName: 'WorkflowName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Registers a new named ComfyUI workflow definition with default model, resolution, and pipeline parameters.
   */
  export interface Params {
    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly defaultDurationS?: ActionParam.PrimitiveType<'double'> | null;

    readonly defaultFps?: ActionParam.PrimitiveType<'integer'> | null;

    readonly defaultModel: ActionParam.PrimitiveType<'string'>;

    readonly defaultResolution?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly pipelineType: ActionParam.PrimitiveType<'string'>;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workflowName: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new named ComfyUI workflow definition with default model, resolution, and pipeline parameters.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createKokoroWorkflow.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createKokoroWorkflow.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new named ComfyUI workflow definition with default model, resolution, and pipeline parameters.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} [defaultDurationS]
 * @param {ActionParam.PrimitiveType<"integer">} [defaultFps]
 * @param {ActionParam.PrimitiveType<"string">} defaultModel
 * @param {ActionParam.PrimitiveType<"string">} [defaultResolution]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"string">} pipelineType
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} workflowName
 */
export interface createKokoroWorkflow extends ActionDefinition<createKokoroWorkflow.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createKokoroWorkflow';
    description: 'Registers a new named ComfyUI workflow definition with default model, resolution, and pipeline parameters.';
    displayName: 'Create Kokoro Workflow';
    modifiedEntities: {
      KokoroWorkflow: {
        created: true;
        modified: false;
      };
    };
    parameters: createKokoroWorkflow.ParamsDefinition;
    rid: 'ri.action.create-kokoro-workflow';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-kokoro-workflow';

    signatures: createKokoroWorkflow.Signatures;
  };
  apiName: 'createKokoroWorkflow';
  type: 'action';
  unsanitizedApiName: 'create-kokoro-workflow';
  osdkMetadata: typeof $osdkMetadata;
}

export const createKokoroWorkflow: createKokoroWorkflow = {
  apiName: 'createKokoroWorkflow',
  type: 'action',
  unsanitizedApiName: 'create-kokoro-workflow',
  osdkMetadata: $osdkMetadata,
};
