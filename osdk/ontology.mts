import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-9522 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objRepairJob = defineObject({
  apiName: "RepairJob",
  displayName: "Repair Job",
  pluralDisplayName: "Repair Jobs",
  description: "A single appliance repair engagement tracked from intake through completion.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jobCode: str(),
    applianceType: str(),
    applianceBrand: str(),
    applianceModel: str(),
    intakeTimestamp: ts(),
    completionTimestamp: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAssessment = defineObject({
  apiName: "RegulatoryAssessment",
  displayName: "Regulatory Assessment",
  pluralDisplayName: "Regulatory Assessments",
  description: "Per-jurisdiction consumer-product-safety and refrigerant-handling regulatory evaluation for a repair job.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    jurisdictionCode: str(),
    assessmentTimestamp: ts(),
    safetyCompliant: bool(),
    refrigerantHandlingRequired: bool(),
    assessmentNotes: str(),
    riskScore: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSafetyScreening = defineObject({
  apiName: "SafetyScreening",
  displayName: "Safety Screening",
  pluralDisplayName: "Safety Screenings",
  description: "Post-repair safety verification record confirming the appliance is safe for return to the owner.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    screeningTimestamp: ts(),
    electricalTestResult: str(),
    thermalTestResult: str(),
    leakTestResult: str(),
    passed: bool(),
    remediationRequired: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRefrigerantCertification = defineObject({
  apiName: "RefrigerantCertification",
  displayName: "Refrigerant Handling Certification",
  pluralDisplayName: "Refrigerant Handling Certifications",
  description: "Verification that the operator holds valid refrigerant-handling certification for the jurisdiction.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    certificationNumber: str(),
    issuedTimestamp: ts(),
    expiryTimestamp: ts(),
    certificationLevel: str(),
    jurisdictionCode: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairOperator = defineObject({
  apiName: "RepairOperator",
  displayName: "Repair Operator",
  pluralDisplayName: "Repair Operators",
  description: "An individual or entity authorized to perform household appliance repair operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    operatorName: str(),
    operatorType: str(),
    registrationTimestamp: ts(),
    activeStatus: bool(),
    certificationCount: int(),
    completedJobCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRepairPhase = defineObject({
  apiName: "RepairPhase",
  displayName: "Repair Phase",
  pluralDisplayName: "Repair Phases",
  description: "A discrete phase within the repair workflow lifecycle (intake, assessment, repair, screening, completion).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    phaseName: str(),
    phaseOrder: int(),
    startedTimestamp: ts(),
    endedTimestamp: ts(),
    isCurrent: bool(),
    phaseDescription: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRepairJobHasAssessment = defineLink({
  apiName: "repairJobHasAssessment",
  one: {
    object: objRepairJob,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRegulatoryAssessment,
    metadata: {
      apiName: "repairJob",
      displayName: "repairJob",
      pluralDisplayName: "repairJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairJobHasSafetyScreening = defineLink({
  apiName: "repairJobHasSafetyScreening",
  one: {
    object: objRepairJob,
    metadata: {
      apiName: "safetyScreenings",
      displayName: "safetyScreenings",
      pluralDisplayName: "safetyScreenings",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSafetyScreening,
    metadata: {
      apiName: "repairJob",
      displayName: "repairJob",
      pluralDisplayName: "repairJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairOperatorHoldsCertification = defineLink({
  apiName: "repairOperatorHoldsCertification",
  one: {
    object: objRepairOperator,
    metadata: {
      apiName: "certifications",
      displayName: "certifications",
      pluralDisplayName: "certifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRefrigerantCertification,
    metadata: {
      apiName: "repairOperator",
      displayName: "repairOperator",
      pluralDisplayName: "repairOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairJobHasPhase = defineLink({
  apiName: "repairJobHasPhase",
  one: {
    object: objRepairJob,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairPhase,
    metadata: {
      apiName: "repairJob",
      displayName: "repairJob",
      pluralDisplayName: "repairJob",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRepairOperatorExecutesJob = defineLink({
  apiName: "repairOperatorExecutesJob",
  one: {
    object: objRepairOperator,
    metadata: {
      apiName: "assignedJobs",
      displayName: "assignedJobs",
      pluralDisplayName: "assignedJobs",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRepairJob,
    metadata: {
      apiName: "repairOperator",
      displayName: "repairOperator",
      pluralDisplayName: "repairOperator",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterRepairJob = defineCreateObjectAction({
  objectType: objRepairJob,
  apiName: "register-repair-job",
  displayName: "Register Repair Job",
  description: "Create a new repair job record when an appliance is received for repair.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobCode: reqStr(),
    applianceType: reqStr(),
    applianceBrand: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitRegulatoryAssessment = defineCreateObjectAction({
  objectType: objRegulatoryAssessment,
  apiName: "submit-regulatory-assessment",
  displayName: "Submit Regulatory Assessment",
  description: "Record the outcome of a jurisdiction-specific regulatory evaluation for a repair job.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jurisdictionCode: reqStr(),
    assessmentTimestamp: reqTs(),
    safetyCompliant: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformSafetyScreening = defineCreateObjectAction({
  objectType: objSafetyScreening,
  apiName: "perform-safety-screening",
  displayName: "Perform Safety Screening",
  description: "Log post-repair safety test results and determine if the appliance is safe for return.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    screeningTimestamp: reqTs(),
    electricalTestResult: reqStr(),
    thermalTestResult: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyRefrigerantCertification = defineCreateObjectAction({
  objectType: objRefrigerantCertification,
  apiName: "verify-refrigerant-certification",
  displayName: "Verify Refrigerant Certification",
  description: "Validate that an operator's refrigerant-handling certification is current and valid.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    certificationNumber: reqStr(),
    issuedTimestamp: reqTs(),
    expiryTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceRepairPhase = defineCreateObjectAction({
  objectType: objRepairPhase,
  apiName: "advance-repair-phase",
  displayName: "Advance Repair Phase",
  description: "Transition a repair job to the next phase in the workflow lifecycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    phaseName: reqStr(),
    phaseOrder: reqInt(),
    startedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteRepairJob = defineCreateObjectAction({
  objectType: objRepairJob,
  apiName: "complete-repair-job",
  displayName: "Complete Repair Job",
  description: "Mark a repair job as completed and record the final cost and return timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    jobCode: reqStr(),
    applianceType: reqStr(),
    applianceBrand: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
