import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace performSafetyScreening {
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
    electricalTestResult: {
      displayName: 'ElectricalTestResult';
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
    leakTestResult: {
      displayName: 'LeakTestResult';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    passed: {
      displayName: 'Passed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    remediationRequired: {
      displayName: 'RemediationRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    screeningTimestamp: {
      displayName: 'ScreeningTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    thermalTestResult: {
      displayName: 'ThermalTestResult';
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
   * Log post-repair safety test results and determine if the appliance is safe for return.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly electricalTestResult: ActionParam.PrimitiveType<'string'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly leakTestResult?: ActionParam.PrimitiveType<'string'> | null;

    readonly passed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly remediationRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly screeningTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly thermalTestResult: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log post-repair safety test results and determine if the appliance is safe for return.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: performSafetyScreening.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<performSafetyScreening.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log post-repair safety test results and determine if the appliance is safe for return.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} electricalTestResult
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [leakTestResult]
 * @param {ActionParam.PrimitiveType<"boolean">} [passed]
 * @param {ActionParam.PrimitiveType<"boolean">} [remediationRequired]
 * @param {ActionParam.PrimitiveType<"timestamp">} screeningTimestamp
 * @param {ActionParam.PrimitiveType<"string">} thermalTestResult
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface performSafetyScreening extends ActionDefinition<performSafetyScreening.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'performSafetyScreening';
    description: 'Log post-repair safety test results and determine if the appliance is safe for return.';
    displayName: 'Perform Safety Screening';
    modifiedEntities: {
      SafetyScreening: {
        created: true;
        modified: false;
      };
    };
    parameters: performSafetyScreening.ParamsDefinition;
    rid: 'ri.action.perform-safety-screening';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'perform-safety-screening';

    signatures: performSafetyScreening.Signatures;
  };
  apiName: 'performSafetyScreening';
  type: 'action';
  unsanitizedApiName: 'perform-safety-screening';
  osdkMetadata: typeof $osdkMetadata;
}

export const performSafetyScreening: performSafetyScreening = {
  apiName: 'performSafetyScreening',
  type: 'action',
  unsanitizedApiName: 'perform-safety-screening',
  osdkMetadata: $osdkMetadata,
};
