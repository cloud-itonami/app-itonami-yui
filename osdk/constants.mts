export const REPO_FULL_NAME = "cloud-itonami/app-itonami-yui" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-yui-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.yuiparticipationfunnel" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiYui" as const;
export const ONTOLOGY_DISPLAY_NAME = "Yui Participation Funnel Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for the Yui empowerment bot that binds contributors across the five-domain itonami participation funnel and measures whether each stage-to-stage move succeeded." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/yui-participation-funnel-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FunnelStage": "stageId",
  "Contributor": "contributorId",
  "StageTransition": "transitionId",
  "ReputationLedger": "ledgerEntryId",
  "FunnelMetric": "metricId",
  "EmpowermentLoop": "loopId"
} as const;
export const ACTION_BINDINGS = {
  "record-stage-transition": {
    "objectType": "StageTransition",
    "primaryKey": "transitionId"
  },
  "append-reputation-entry": {
    "objectType": "ReputationLedger",
    "primaryKey": "ledgerEntryId"
  },
  "update-funnel-metric": {
    "objectType": "FunnelMetric",
    "primaryKey": "metricId"
  },
  "verify-contributor": {
    "objectType": "Contributor",
    "primaryKey": "contributorId"
  },
  "activate-empowerment-loop": {
    "objectType": "EmpowermentLoop",
    "primaryKey": "loopId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
