import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { InferenceRequest } from './InferenceRequest.js';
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

export namespace AiueoAuthSession {
  export type PropertyKeys =
    | 'authMethod'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'expiresAt'
    | 'governanceStatus'
    | 'isParityVerified'
    | 'operatorDid'
    | 'sessionId'
    | 'sessionStartedAt'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly authorizedRequests: InferenceRequest.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AuthMethod'
     */
    readonly authMethod: $PropType['string'] | undefined;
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
     *   display name: 'ExpiresAt'
     */
    readonly expiresAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsParityVerified'
     */
    readonly isParityVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperatorDid'
     */
    readonly operatorDid: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SessionId'
     */
    readonly sessionId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'SessionStartedAt'
     */
    readonly sessionStartedAt: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AiueoAuthSession, AiueoAuthSession.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AiueoAuthSession.Props = keyof AiueoAuthSession.Props,
  > = $Osdk.Instance<AiueoAuthSession, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AiueoAuthSession.Props = keyof AiueoAuthSession.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AiueoAuthSession extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AiueoAuthSession';
  primaryKeyApiName: 'sessionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AiueoAuthSession.ObjectSet;
    props: AiueoAuthSession.Props;
    linksType: AiueoAuthSession.Links;
    strictProps: AiueoAuthSession.StrictProps;
    requiredProps: 'sessionId';
    apiName: 'AiueoAuthSession';
    description: 'An authenticated session managed by the AIUEO WASM auth module, enforcing parity between ComfyUI and adapter authentication.';
    displayName: 'AIUEO Auth Session';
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
      authorizedRequests: $ObjectMetadata.Link<InferenceRequest, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'sessionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AuthMethod'
       */
      authMethod: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'ExpiresAt'
       */
      expiresAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsParityVerified'
       */
      isParityVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperatorDid'
       */
      operatorDid: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionId'
       */
      sessionId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SessionStartedAt'
       */
      sessionStartedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.AiueoAuthSession';
    status: 'ACTIVE';
    titleProperty: 'sessionId';
    type: 'object';
    visibility: undefined;
  };
}

export const AiueoAuthSession = {
  type: 'object',
  apiName: 'AiueoAuthSession',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'sessionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AiueoAuthSession',
  },
} satisfies AiueoAuthSession & { internalDoNotUseMetadata: { rid: string } } as AiueoAuthSession;
