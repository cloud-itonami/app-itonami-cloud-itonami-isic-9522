import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace submitRegulatoryAssessment {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    assessmentNotes: {
      displayName: 'AssessmentNotes';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    assessmentTimestamp: {
      displayName: 'AssessmentTimestamp';
      multiplicity: false;
      nullable: false;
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
    jurisdictionCode: {
      displayName: 'JurisdictionCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    refrigerantHandlingRequired: {
      displayName: 'RefrigerantHandlingRequired';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    riskScore: {
      displayName: 'RiskScore';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    safetyCompliant: {
      displayName: 'SafetyCompliant';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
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
   * Record the outcome of a jurisdiction-specific regulatory evaluation for a repair job.
   */
  export interface Params {
    readonly assessmentNotes?: ActionParam.PrimitiveType<'string'> | null;

    readonly assessmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly jurisdictionCode: ActionParam.PrimitiveType<'string'>;

    readonly refrigerantHandlingRequired?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly riskScore?: ActionParam.PrimitiveType<'integer'> | null;

    readonly safetyCompliant: ActionParam.PrimitiveType<'boolean'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record the outcome of a jurisdiction-specific regulatory evaluation for a repair job.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: submitRegulatoryAssessment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<submitRegulatoryAssessment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record the outcome of a jurisdiction-specific regulatory evaluation for a repair job.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [assessmentNotes]
 * @param {ActionParam.PrimitiveType<"timestamp">} assessmentTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} jurisdictionCode
 * @param {ActionParam.PrimitiveType<"boolean">} [refrigerantHandlingRequired]
 * @param {ActionParam.PrimitiveType<"integer">} [riskScore]
 * @param {ActionParam.PrimitiveType<"boolean">} safetyCompliant
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface submitRegulatoryAssessment extends ActionDefinition<submitRegulatoryAssessment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'submitRegulatoryAssessment';
    description: 'Record the outcome of a jurisdiction-specific regulatory evaluation for a repair job.';
    displayName: 'Submit Regulatory Assessment';
    modifiedEntities: {
      RegulatoryAssessment: {
        created: true;
        modified: false;
      };
    };
    parameters: submitRegulatoryAssessment.ParamsDefinition;
    rid: 'ri.action.submit-regulatory-assessment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'submit-regulatory-assessment';

    signatures: submitRegulatoryAssessment.Signatures;
  };
  apiName: 'submitRegulatoryAssessment';
  type: 'action';
  unsanitizedApiName: 'submit-regulatory-assessment';
  osdkMetadata: typeof $osdkMetadata;
}

export const submitRegulatoryAssessment: submitRegulatoryAssessment = {
  apiName: 'submitRegulatoryAssessment',
  type: 'action',
  unsanitizedApiName: 'submit-regulatory-assessment',
  osdkMetadata: $osdkMetadata,
};
