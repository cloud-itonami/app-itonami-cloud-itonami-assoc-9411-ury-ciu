import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateRegulatoryAudit {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    auditCode: {
      displayName: 'AuditCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    auditScope: {
      displayName: 'AuditScope';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completedAt: {
      displayName: 'CompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    findingCount: {
      displayName: 'FindingCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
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
   * Opens a new regulatory audit scoped to a member organization, recording the start timestamp and audit code.
   */
  export interface Params {
    readonly auditCode: ActionParam.PrimitiveType<'string'>;

    readonly auditScope: ActionParam.PrimitiveType<'string'>;

    readonly completedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly findingCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new regulatory audit scoped to a member organization, recording the start timestamp and audit code.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateRegulatoryAudit.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateRegulatoryAudit.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new regulatory audit scoped to a member organization, recording the start timestamp and audit code.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} auditCode
 * @param {ActionParam.PrimitiveType<"string">} auditScope
 * @param {ActionParam.PrimitiveType<"timestamp">} [completedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"integer">} [findingCount]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateRegulatoryAudit extends ActionDefinition<initiateRegulatoryAudit.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateRegulatoryAudit';
    description: 'Opens a new regulatory audit scoped to a member organization, recording the start timestamp and audit code.';
    displayName: 'Initiate Regulatory Audit';
    modifiedEntities: {
      RegulatoryAudit: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateRegulatoryAudit.ParamsDefinition;
    rid: 'ri.action.initiate-regulatory-audit';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-regulatory-audit';

    signatures: initiateRegulatoryAudit.Signatures;
  };
  apiName: 'initiateRegulatoryAudit';
  type: 'action';
  unsanitizedApiName: 'initiate-regulatory-audit';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateRegulatoryAudit: initiateRegulatoryAudit = {
  apiName: 'initiateRegulatoryAudit',
  type: 'action',
  unsanitizedApiName: 'initiate-regulatory-audit',
  osdkMetadata: $osdkMetadata,
};
