import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerKotodamaLexicon {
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastUpdated: {
      displayName: 'LastUpdated';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    lexiconId: {
      displayName: 'LexiconId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    namespace: {
      displayName: 'Namespace';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ontologyClass: {
      displayName: 'OntologyClass';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    term: {
      displayName: 'Term';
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
   * Register a new lexicon entry in kotodama.jsonld mapping a domain term to an ontology class.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastUpdated?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly lexiconId: ActionParam.PrimitiveType<'string'>;

    readonly namespace: ActionParam.PrimitiveType<'string'>;

    readonly ontologyClass: ActionParam.PrimitiveType<'string'>;

    readonly term: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Register a new lexicon entry in kotodama.jsonld mapping a domain term to an ontology class.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerKotodamaLexicon.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerKotodamaLexicon.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Register a new lexicon entry in kotodama.jsonld mapping a domain term to an ontology class.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastUpdated]
 * @param {ActionParam.PrimitiveType<"string">} lexiconId
 * @param {ActionParam.PrimitiveType<"string">} namespace
 * @param {ActionParam.PrimitiveType<"string">} ontologyClass
 * @param {ActionParam.PrimitiveType<"string">} term
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerKotodamaLexicon extends ActionDefinition<registerKotodamaLexicon.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerKotodamaLexicon';
    description: 'Register a new lexicon entry in kotodama.jsonld mapping a domain term to an ontology class.';
    displayName: 'Register Kotodama Lexicon';
    modifiedEntities: {
      KotodamaLexicon: {
        created: true;
        modified: false;
      };
    };
    parameters: registerKotodamaLexicon.ParamsDefinition;
    rid: 'ri.action.register-kotodama-lexicon';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-kotodama-lexicon';

    signatures: registerKotodamaLexicon.Signatures;
  };
  apiName: 'registerKotodamaLexicon';
  type: 'action';
  unsanitizedApiName: 'register-kotodama-lexicon';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerKotodamaLexicon: registerKotodamaLexicon = {
  apiName: 'registerKotodamaLexicon',
  type: 'action',
  unsanitizedApiName: 'register-kotodama-lexicon',
  osdkMetadata: $osdkMetadata,
};
