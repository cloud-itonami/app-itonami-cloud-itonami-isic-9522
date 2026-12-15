export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-9522" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-952-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.householdappliancerepair" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic9522" as const;
export const ONTOLOGY_DISPLAY_NAME = "Appliance Repair Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for ISIC Rev.5 9522 — repair of household appliances and home and garden equipment — covering intake, regulatory assessment, safety screening, refrigerant certification, and completion workfl" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/household-appliance-repair-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "RepairJob": "entityId",
  "RegulatoryAssessment": "entityId",
  "SafetyScreening": "entityId",
  "RefrigerantCertification": "entityId",
  "RepairOperator": "entityId",
  "RepairPhase": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-repair-job": {
    "objectType": "RepairJob",
    "primaryKey": "entityId"
  },
  "submit-regulatory-assessment": {
    "objectType": "RegulatoryAssessment",
    "primaryKey": "entityId"
  },
  "perform-safety-screening": {
    "objectType": "SafetyScreening",
    "primaryKey": "entityId"
  },
  "verify-refrigerant-certification": {
    "objectType": "RefrigerantCertification",
    "primaryKey": "entityId"
  },
  "advance-repair-phase": {
    "objectType": "RepairPhase",
    "primaryKey": "entityId"
  },
  "complete-repair-job": {
    "objectType": "RepairJob",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
