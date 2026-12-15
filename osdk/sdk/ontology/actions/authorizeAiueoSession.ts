import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeAiueoSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    authMethod: {
      displayName: 'AuthMethod';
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
    expiresAt: {
      displayName: 'ExpiresAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isParityVerified: {
      displayName: 'IsParityVerified';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operatorDid: {
      displayName: 'OperatorDid';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    sessionStartedAt: {
      displayName: 'SessionStartedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
   * Initiate a new AIUEO WASM authentication session, verifying operator DID and running parity checks.
   */
  export interface Params {
    readonly authMethod: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiresAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isParityVerified: ActionParam.PrimitiveType<'boolean'>;

    readonly operatorDid: ActionParam.PrimitiveType<'string'>;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly sessionStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Initiate a new AIUEO WASM authentication session, verifying operator DID and running parity checks.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeAiueoSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeAiueoSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Initiate a new AIUEO WASM authentication session, verifying operator DID and running parity checks.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} authMethod
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiresAt]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isParityVerified
 * @param {ActionParam.PrimitiveType<"string">} operatorDid
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [sessionStartedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeAiueoSession extends ActionDefinition<authorizeAiueoSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeAiueoSession';
    description: 'Initiate a new AIUEO WASM authentication session, verifying operator DID and running parity checks.';
    displayName: 'Authorize AIUEO Session';
    modifiedEntities: {
      AiueoAuthSession: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeAiueoSession.ParamsDefinition;
    rid: 'ri.action.authorize-aiueo-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-aiueo-session';

    signatures: authorizeAiueoSession.Signatures;
  };
  apiName: 'authorizeAiueoSession';
  type: 'action';
  unsanitizedApiName: 'authorize-aiueo-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeAiueoSession: authorizeAiueoSession = {
  apiName: 'authorizeAiueoSession',
  type: 'action',
  unsanitizedApiName: 'authorize-aiueo-session',
  osdkMetadata: $osdkMetadata,
};
