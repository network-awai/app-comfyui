import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace routeInferenceRequest {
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    latencyMs: {
      displayName: 'LatencyMs';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    promptText: {
      displayName: 'PromptText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    requestId: {
      displayName: 'RequestId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    routedModel: {
      displayName: 'RoutedModel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    submittedAt: {
      displayName: 'SubmittedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    tier: {
      displayName: 'Tier';
      multiplicity: false;
      nullable: false;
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
  };

  /**
   * Route an inference request through the LiteLLM adapter to the appropriate tier and fleet node.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly latencyMs?: ActionParam.PrimitiveType<'integer'> | null;

    readonly promptText: ActionParam.PrimitiveType<'string'>;

    readonly requestId: ActionParam.PrimitiveType<'string'>;

    readonly routedModel: ActionParam.PrimitiveType<'string'>;

    readonly sessionId?: ActionParam.PrimitiveType<'string'> | null;

    readonly status?: ActionParam.PrimitiveType<'string'> | null;

    readonly submittedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly tier: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Route an inference request through the LiteLLM adapter to the appropriate tier and fleet node.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: routeInferenceRequest.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<routeInferenceRequest.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Route an inference request through the LiteLLM adapter to the appropriate tier and fleet node.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [latencyMs]
 * @param {ActionParam.PrimitiveType<"string">} promptText
 * @param {ActionParam.PrimitiveType<"string">} requestId
 * @param {ActionParam.PrimitiveType<"string">} routedModel
 * @param {ActionParam.PrimitiveType<"string">} [sessionId]
 * @param {ActionParam.PrimitiveType<"string">} [status]
 * @param {ActionParam.PrimitiveType<"timestamp">} [submittedAt]
 * @param {ActionParam.PrimitiveType<"string">} tier
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface routeInferenceRequest extends ActionDefinition<routeInferenceRequest.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'routeInferenceRequest';
    description: 'Route an inference request through the LiteLLM adapter to the appropriate tier and fleet node.';
    displayName: 'Route Inference Request';
    modifiedEntities: {
      InferenceRequest: {
        created: true;
        modified: false;
      };
    };
    parameters: routeInferenceRequest.ParamsDefinition;
    rid: 'ri.action.route-inference-request';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'route-inference-request';

    signatures: routeInferenceRequest.Signatures;
  };
  apiName: 'routeInferenceRequest';
  type: 'action';
  unsanitizedApiName: 'route-inference-request';
  osdkMetadata: typeof $osdkMetadata;
}

export const routeInferenceRequest: routeInferenceRequest = {
  apiName: 'routeInferenceRequest',
  type: 'action',
  unsanitizedApiName: 'route-inference-request',
  osdkMetadata: $osdkMetadata,
};
