import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployModelShard {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    fileSizeBytes: {
      displayName: 'FileSizeBytes';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isPublished: {
      displayName: 'IsPublished';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lexiconId: {
      displayName: 'LexiconId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    modelCategory: {
      displayName: 'ModelCategory';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelFormat: {
      displayName: 'ModelFormat';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelId: {
      displayName: 'ModelId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    modelName: {
      displayName: 'ModelName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    provenanceDid: {
      displayName: 'ProvenanceDid';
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
    workflowId: {
      displayName: 'WorkflowId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Deploy a new model shard to the fleet via Ansible models role, setting isPublished to true and recording provenance.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fileSizeBytes?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublished?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lexiconId?: ActionParam.PrimitiveType<'string'> | null;

    readonly modelCategory: ActionParam.PrimitiveType<'string'>;

    readonly modelFormat: ActionParam.PrimitiveType<'string'>;

    readonly modelId: ActionParam.PrimitiveType<'string'>;

    readonly modelName: ActionParam.PrimitiveType<'string'>;

    readonly provenanceDid?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly workflowId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploy a new model shard to the fleet via Ansible models role, setting isPublished to true and recording provenance.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployModelShard.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployModelShard.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploy a new model shard to the fleet via Ansible models role, setting isPublished to true and recording provenance.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [fileSizeBytes]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublished]
 * @param {ActionParam.PrimitiveType<"string">} [lexiconId]
 * @param {ActionParam.PrimitiveType<"string">} modelCategory
 * @param {ActionParam.PrimitiveType<"string">} modelFormat
 * @param {ActionParam.PrimitiveType<"string">} modelId
 * @param {ActionParam.PrimitiveType<"string">} modelName
 * @param {ActionParam.PrimitiveType<"string">} [provenanceDid]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"string">} [workflowId]
 */
export interface deployModelShard extends ActionDefinition<deployModelShard.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployModelShard';
    description: 'Deploy a new model shard to the fleet via Ansible models role, setting isPublished to true and recording provenance.';
    displayName: 'Deploy Model Shard';
    modifiedEntities: {
      ModelShard: {
        created: true;
        modified: false;
      };
    };
    parameters: deployModelShard.ParamsDefinition;
    rid: 'ri.action.deploy-model-shard';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-model-shard';

    signatures: deployModelShard.Signatures;
  };
  apiName: 'deployModelShard';
  type: 'action';
  unsanitizedApiName: 'deploy-model-shard';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployModelShard: deployModelShard = {
  apiName: 'deployModelShard',
  type: 'action',
  unsanitizedApiName: 'deploy-model-shard',
  osdkMetadata: $osdkMetadata,
};
