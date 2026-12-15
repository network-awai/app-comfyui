import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ModelShard } from './ModelShard.js';
import type { FleetNode } from './FleetNode.js';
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

export namespace KokoroWorkflow {
  export type PropertyKeys =
    | 'createdAt'
    | 'defaultCfgScale'
    | 'defaultCheckpoint'
    | 'defaultSampler'
    | 'defaultSteps'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'nodeId'
    | 'outputCategory'
    | 'updatedAt'
    | 'validationDigest'
    | 'workflowId'
    | 'workflowName';

  export interface Links {
    readonly hostNode: $SingleLinkAccessor<FleetNode>;
    readonly modelShards: ModelShard.ObjectSet;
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
     *   display name: 'DefaultCfgScale'
     */
    readonly defaultCfgScale: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefaultCheckpoint'
     */
    readonly defaultCheckpoint: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefaultSampler'
     */
    readonly defaultSampler: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DefaultSteps'
     */
    readonly defaultSteps: $PropType['integer'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'NodeId'
     */
    readonly nodeId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OutputCategory'
     */
    readonly outputCategory: $PropType['string'] | undefined;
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
    readonly workflowId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'WorkflowName'
     */
    readonly workflowName: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KokoroWorkflow, KokoroWorkflow.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KokoroWorkflow.Props = keyof KokoroWorkflow.Props,
  > = $Osdk.Instance<KokoroWorkflow, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KokoroWorkflow.Props = keyof KokoroWorkflow.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KokoroWorkflow extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KokoroWorkflow';
  primaryKeyApiName: 'workflowId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KokoroWorkflow.ObjectSet;
    props: KokoroWorkflow.Props;
    linksType: KokoroWorkflow.Links;
    strictProps: KokoroWorkflow.StrictProps;
    requiredProps: 'workflowId';
    apiName: 'KokoroWorkflow';
    description: 'A ComfyUI node-graph workflow definition used to generate images, video, or audio through the adapter pipeline.';
    displayName: 'Kokoro Workflow';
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
      hostNode: $ObjectMetadata.Link<FleetNode, false>;
      modelShards: $ObjectMetadata.Link<ModelShard, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'workflowId';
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
       *   display name: 'DefaultCfgScale'
       */
      defaultCfgScale: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefaultCheckpoint'
       */
      defaultCheckpoint: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefaultSampler'
       */
      defaultSampler: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DefaultSteps'
       */
      defaultSteps: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'NodeId'
       */
      nodeId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OutputCategory'
       */
      outputCategory: $PropertyDef<'string', 'nullable', 'single'>;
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
      workflowId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'WorkflowName'
       */
      workflowName: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.KokoroWorkflow';
    status: 'ACTIVE';
    titleProperty: 'workflowId';
    type: 'object';
    visibility: undefined;
  };
}

export const KokoroWorkflow = {
  type: 'object',
  apiName: 'KokoroWorkflow',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'workflowId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KokoroWorkflow',
  },
} satisfies KokoroWorkflow & { internalDoNotUseMetadata: { rid: string } } as KokoroWorkflow;
