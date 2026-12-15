import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ModelShard } from './ModelShard.js';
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

export namespace KotodamaLexicon {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastUpdated'
    | 'lexiconId'
    | 'namespace'
    | 'ontologyClass'
    | 'term'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly definedModelShards: ModelShard.ObjectSet;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LexiconId'
     */
    readonly lexiconId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'Namespace'
     */
    readonly namespace: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OntologyClass'
     */
    readonly ontologyClass: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Term'
     */
    readonly term: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<KotodamaLexicon, KotodamaLexicon.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotodamaLexicon.Props = keyof KotodamaLexicon.Props,
  > = $Osdk.Instance<KotodamaLexicon, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof KotodamaLexicon.Props = keyof KotodamaLexicon.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface KotodamaLexicon extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'KotodamaLexicon';
  primaryKeyApiName: 'lexiconId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: KotodamaLexicon.ObjectSet;
    props: KotodamaLexicon.Props;
    linksType: KotodamaLexicon.Links;
    strictProps: KotodamaLexicon.StrictProps;
    requiredProps: 'lexiconId';
    apiName: 'KotodamaLexicon';
    description: 'A lexicon entry in the kotodama.jsonld knowledge graph, mapping domain terms to structured ontology classes.';
    displayName: 'Kotodama Lexicon';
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
      definedModelShards: $ObjectMetadata.Link<ModelShard, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'lexiconId';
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LexiconId'
       */
      lexiconId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Namespace'
       */
      namespace: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OntologyClass'
       */
      ontologyClass: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Term'
       */
      term: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.KotodamaLexicon';
    status: 'ACTIVE';
    titleProperty: 'lexiconId';
    type: 'object';
    visibility: undefined;
  };
}

export const KotodamaLexicon = {
  type: 'object',
  apiName: 'KotodamaLexicon',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'lexiconId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.KotodamaLexicon',
  },
} satisfies KotodamaLexicon & { internalDoNotUseMetadata: { rid: string } } as KotodamaLexicon;
