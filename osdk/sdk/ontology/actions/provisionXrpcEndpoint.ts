import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace provisionXrpcEndpoint {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    dispatchWeight: {
      displayName: 'DispatchWeight';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    endpointPath: {
      displayName: 'EndpointPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isSecure: {
      displayName: 'IsSecure';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastProvisioned: {
      displayName: 'LastProvisioned';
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
   * Provisions a new XRPC dispatch endpoint and links it to the agent registry.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly dispatchWeight: ActionParam.PrimitiveType<'double'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly endpointPath: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSecure: ActionParam.PrimitiveType<'boolean'>;

    readonly lastProvisioned?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Provisions a new XRPC dispatch endpoint and links it to the agent registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: provisionXrpcEndpoint.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<provisionXrpcEndpoint.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Provisions a new XRPC dispatch endpoint and links it to the agent registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"double">} dispatchWeight
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} endpointPath
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isSecure
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastProvisioned]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface provisionXrpcEndpoint extends ActionDefinition<provisionXrpcEndpoint.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'provisionXrpcEndpoint';
    description: 'Provisions a new XRPC dispatch endpoint and links it to the agent registry.';
    displayName: 'Provision XRPC Endpoint';
    modifiedEntities: {
      XrpcDispatchEndpoint: {
        created: true;
        modified: false;
      };
    };
    parameters: provisionXrpcEndpoint.ParamsDefinition;
    rid: 'ri.action.provision-xrpc-endpoint';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'provision-xrpc-endpoint';

    signatures: provisionXrpcEndpoint.Signatures;
  };
  apiName: 'provisionXrpcEndpoint';
  type: 'action';
  unsanitizedApiName: 'provision-xrpc-endpoint';
  osdkMetadata: typeof $osdkMetadata;
}

export const provisionXrpcEndpoint: provisionXrpcEndpoint = {
  apiName: 'provisionXrpcEndpoint',
  type: 'action',
  unsanitizedApiName: 'provision-xrpc-endpoint',
  osdkMetadata: $osdkMetadata,
};
