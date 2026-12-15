import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace healthCheckServer {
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
    instanceName: {
      displayName: 'InstanceName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isHealthy: {
      displayName: 'IsHealthy';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    langgraphVersion: {
      displayName: 'LanggraphVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastHealthCheck: {
      displayName: 'LastHealthCheck';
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
   * Performs a health check on the server instance and updates its status.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly instanceName: ActionParam.PrimitiveType<'string'>;

    readonly isHealthy: ActionParam.PrimitiveType<'boolean'>;

    readonly langgraphVersion: ActionParam.PrimitiveType<'string'>;

    readonly lastHealthCheck?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Performs a health check on the server instance and updates its status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: healthCheckServer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<healthCheckServer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Performs a health check on the server instance and updates its status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} instanceName
 * @param {ActionParam.PrimitiveType<"boolean">} isHealthy
 * @param {ActionParam.PrimitiveType<"string">} langgraphVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastHealthCheck]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface healthCheckServer extends ActionDefinition<healthCheckServer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'healthCheckServer';
    description: 'Performs a health check on the server instance and updates its status.';
    displayName: 'Health Check Server';
    modifiedEntities: {
      NemuriServerInstance: {
        created: true;
        modified: false;
      };
    };
    parameters: healthCheckServer.ParamsDefinition;
    rid: 'ri.action.health-check-server';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'health-check-server';

    signatures: healthCheckServer.Signatures;
  };
  apiName: 'healthCheckServer';
  type: 'action';
  unsanitizedApiName: 'health-check-server';
  osdkMetadata: typeof $osdkMetadata;
}

export const healthCheckServer: healthCheckServer = {
  apiName: 'healthCheckServer',
  type: 'action',
  unsanitizedApiName: 'health-check-server',
  osdkMetadata: $osdkMetadata,
};
