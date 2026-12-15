import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionFleetNode {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    ansibleRole: {
      displayName: 'AnsibleRole';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    gpuCount: {
      displayName: 'GpuCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    hostname: {
      displayName: 'Hostname';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isOnline: {
      displayName: 'IsOnline';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastHeartbeat: {
      displayName: 'LastHeartbeat';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    nodeId: {
      displayName: 'NodeId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    tunnelEnabled: {
      displayName: 'TunnelEnabled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
  };

  /**
   * Provision a new Vultr L40S node by running Ansible site.yml with the appropriate role assignments.
   */
  export interface Params {
    readonly ansibleRole: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly gpuCount: ActionParam.PrimitiveType<'integer'>;

    readonly hostname: ActionParam.PrimitiveType<'string'>;

    readonly isOnline?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastHeartbeat?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly nodeId: ActionParam.PrimitiveType<'string'>;

    readonly requestId?: ActionParam.PrimitiveType<'string'> | null;

    readonly tunnelEnabled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Provision a new Vultr L40S node by running Ansible site.yml with the appropriate role assignments.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionFleetNode.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionFleetNode.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Provision a new Vultr L40S node by running Ansible site.yml with the appropriate role assignments.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} ansibleRole
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} gpuCount
 * @param {ActionParam.PrimitiveType<"string">} hostname
 * @param {ActionParam.PrimitiveType<"boolean">} [isOnline]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHeartbeat]
 * @param {ActionParam.PrimitiveType<"string">} nodeId
 * @param {ActionParam.PrimitiveType<"string">} [requestId]
 * @param {ActionParam.PrimitiveType<"boolean">} [tunnelEnabled]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionFleetNode extends ActionDefinition<provisionFleetNode.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionFleetNode';
    description: 'Provision a new Vultr L40S node by running Ansible site.yml with the appropriate role assignments.';
    displayName: 'Provision Fleet Node';
    modifiedEntities: {
      FleetNode: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionFleetNode.ParamsDefinition;
    rid: 'ri.action.provision-fleet-node';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-fleet-node';

    signatures: provisionFleetNode.Signatures;
  };
  apiName: 'provisionFleetNode';
  type: 'action';
  unsanitizedApiName: 'provision-fleet-node';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionFleetNode: provisionFleetNode = {
  apiName: 'provisionFleetNode',
  type: 'action',
  unsanitizedApiName: 'provision-fleet-node',
  osdkMetadata: $osdkMetadata,
};
