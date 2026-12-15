import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { NemuriAgentRegistry } from './NemuriAgentRegistry.js';
import type { NemuriServerInstance } from './NemuriServerInstance.js';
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

export namespace XrpcDispatchEndpoint {
  export type PropertyKeys =
    | 'createdAt'
    | 'dispatchWeight'
    | 'egressPermitted'
    | 'endpointPath'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isSecure'
    | 'lastProvisioned'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly registryEntry: $SingleLinkAccessor<NemuriAgentRegistry>;
    readonly serverInstance: $SingleLinkAccessor<NemuriServerInstance>;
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
     *   display name: 'DispatchWeight'
     */
    readonly dispatchWeight: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EndpointPath'
     */
    readonly endpointPath: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsSecure'
     */
    readonly isSecure: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastProvisioned'
     */
    readonly lastProvisioned: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<XrpcDispatchEndpoint, XrpcDispatchEndpoint.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof XrpcDispatchEndpoint.Props = keyof XrpcDispatchEndpoint.Props,
  > = $Osdk.Instance<XrpcDispatchEndpoint, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof XrpcDispatchEndpoint.Props = keyof XrpcDispatchEndpoint.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface XrpcDispatchEndpoint extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'XrpcDispatchEndpoint';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: XrpcDispatchEndpoint.ObjectSet;
    props: XrpcDispatchEndpoint.Props;
    linksType: XrpcDispatchEndpoint.Links;
    strictProps: XrpcDispatchEndpoint.StrictProps;
    requiredProps: 'entityId';
    apiName: 'XrpcDispatchEndpoint';
    description: 'Represents an XRPC endpoint used for agent-to-agent communication and dispatch routing.';
    displayName: 'XRPC Dispatch Endpoint';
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
      registryEntry: $ObjectMetadata.Link<NemuriAgentRegistry, false>;
      serverInstance: $ObjectMetadata.Link<NemuriServerInstance, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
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
       *   display name: 'DispatchWeight'
       */
      dispatchWeight: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EndpointPath'
       */
      endpointPath: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsSecure'
       */
      isSecure: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastProvisioned'
       */
      lastProvisioned: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.XrpcDispatchEndpoint';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const XrpcDispatchEndpoint = {
  type: 'object',
  apiName: 'XrpcDispatchEndpoint',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.XrpcDispatchEndpoint',
  },
} satisfies XrpcDispatchEndpoint & { internalDoNotUseMetadata: { rid: string } } as XrpcDispatchEndpoint;
