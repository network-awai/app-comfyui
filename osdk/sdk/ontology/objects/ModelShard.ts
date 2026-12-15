import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { KokoroWorkflow } from './KokoroWorkflow.js';
import type { KotodamaLexicon } from './KotodamaLexicon.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ModelShard {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fileSizeBytes'
    | 'governanceStatus'
    | 'isPublished'
    | 'lexiconId'
    | 'modelCategory'
    | 'modelFormat'
    | 'modelId'
    | 'modelName'
    | 'provenanceDid'
    | 'updatedAt'
    | 'validationDigest'
    | 'workflowId';

  export interface Links {
    readonly definingLexicon: $SingleLinkAccessor<KotodamaLexicon>;
    readonly workflows: $SingleLinkAccessor<KokoroWorkflow>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FileSizeBytes'
     */
    readonly fileSizeBytes: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsPublished'
     */
    readonly isPublished: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LexiconId'
     */
    readonly lexiconId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelCategory'
     */
    readonly modelCategory: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelFormat'
     */
    readonly modelFormat: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ModelId'
     */
    readonly modelId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ModelName'
     */
    readonly modelName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ProvenanceDid'
     */
    readonly provenanceDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'WorkflowId'
     */
    readonly workflowId: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ModelShard, ModelShard.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ModelShard.Props = keyof ModelShard.Props,
  > = $Osdk.Instance<ModelShard, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ModelShard.Props = keyof ModelShard.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ModelShard extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ModelShard';
  primaryKeyApiName: 'modelId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ModelShard.ObjectSet;
    props: ModelShard.Props;
    linksType: ModelShard.Links;
    strictProps: ModelShard.StrictProps;
    requiredProps: 'modelId';
    apiName: 'ModelShard';
    description: 'A safetensors or GGUF model file deployed on the fleet for inference, tracked with provenance and publication metadata.';
    displayName: 'Model Shard';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      definingLexicon: $ObjectMetadata.Link<KotodamaLexicon, false>;
      workflows: $ObjectMetadata.Link<KokoroWorkflow, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'modelId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FileSizeBytes'
       */
      fileSizeBytes: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsPublished'
       */
      isPublished: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LexiconId'
       */
      lexiconId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelCategory'
       */
      modelCategory: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelFormat'
       */
      modelFormat: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelId'
       */
      modelId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ModelName'
       */
      modelName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ProvenanceDid'
       */
      provenanceDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkflowId'
       */
      workflowId: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.ModelShard';
    status: 'ACTIVE';
    titleProperty: 'modelId';
    type: 'object';
    visibility: undefined;
  };
}

export const ModelShard = {
  type: 'object',
  apiName: 'ModelShard',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'modelId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ModelShard',
  },
} satisfies ModelShard & { internalDoNotUseMetadata: { rid: string } } as ModelShard;
