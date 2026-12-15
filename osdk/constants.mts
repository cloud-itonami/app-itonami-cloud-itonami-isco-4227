export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4227" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-422-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.surveyinterviewingisco4227" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4227" as const;
export const ONTOLOGY_DISPLAY_NAME = "Community Survey Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISCO-08 4227 (Survey and Market Research Interviewers) covering interview operations, governance decisions, audit ledgers, and survey phases." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/survey-interviewing-isco-4227-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "SurveyOperation": "operationId",
  "InterviewSession": "sessionId",
  "GovernanceDecision": "decisionId",
  "AuditLedgerEntry": "entryId",
  "SurveyPhase": "phaseId",
  "InterviewerProfile": "profileId"
} as const;
export const ACTION_BINDINGS = {
  "register-survey-operation": {
    "objectType": "SurveyOperation",
    "primaryKey": "operationId"
  },
  "initiate-interview-session": {
    "objectType": "InterviewSession",
    "primaryKey": "sessionId"
  },
  "issue-governance-decision": {
    "objectType": "GovernanceDecision",
    "primaryKey": "decisionId"
  },
  "append-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "certify-interviewer-profile": {
    "objectType": "InterviewerProfile",
    "primaryKey": "profileId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
