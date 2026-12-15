import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerRepairJob {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applianceBrand: {
      displayName: 'ApplianceBrand';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    applianceModel: {
      displayName: 'ApplianceModel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    applianceType: {
      displayName: 'ApplianceType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completionTimestamp: {
      displayName: 'CompletionTimestamp';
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
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    intakeTimestamp: {
      displayName: 'IntakeTimestamp';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    jobCode: {
      displayName: 'JobCode';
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
   * Create a new repair job record when an appliance is received for repair.
   */
  export interface Params {
    readonly applianceBrand: ActionParam.PrimitiveType<'string'>;

    readonly applianceModel?: ActionParam.PrimitiveType<'string'> | null;

    readonly applianceType: ActionParam.PrimitiveType<'string'>;

    readonly completionTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly intakeTimestamp?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly jobCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new repair job record when an appliance is received for repair.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerRepairJob.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerRepairJob.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new repair job record when an appliance is received for repair.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applianceBrand
 * @param {ActionParam.PrimitiveType<"string">} [applianceModel]
 * @param {ActionParam.PrimitiveType<"string">} applianceType
 * @param {ActionParam.PrimitiveType<"timestamp">} [completionTimestamp]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [intakeTimestamp]
 * @param {ActionParam.PrimitiveType<"string">} jobCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerRepairJob extends ActionDefinition<registerRepairJob.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerRepairJob';
    description: 'Create a new repair job record when an appliance is received for repair.';
    displayName: 'Register Repair Job';
    modifiedEntities: {
      RepairJob: {
        created: true;
        modified: false;
      };
    };
    parameters: registerRepairJob.ParamsDefinition;
    rid: 'ri.action.register-repair-job';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-repair-job';

    signatures: registerRepairJob.Signatures;
  };
  apiName: 'registerRepairJob';
  type: 'action';
  unsanitizedApiName: 'register-repair-job';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerRepairJob: registerRepairJob = {
  apiName: 'registerRepairJob',
  type: 'action',
  unsanitizedApiName: 'register-repair-job',
  osdkMetadata: $osdkMetadata,
};
