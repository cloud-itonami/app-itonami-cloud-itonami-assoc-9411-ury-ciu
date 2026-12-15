export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-ury-ciu" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.ciuindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411UryCi" as const;
export const ONTOLOGY_DISPLAY_NAME = "CIU Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking industry self-regulatory rules, membership obligations, and compliance history of the Cámara de Industrias del Uruguay (CIU) aligned to ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/ciu-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "IndustryRule": "entityId",
  "MemberOrganization": "entityId",
  "ComplianceEvent": "entityId",
  "RegulatoryAudit": "entityId",
  "RuleRevision": "entityId",
  "MembershipApplication": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-industry-rule": {
    "objectType": "IndustryRule",
    "primaryKey": "entityId"
  },
  "publish-rule-revision": {
    "objectType": "RuleRevision",
    "primaryKey": "entityId"
  },
  "log-compliance-event": {
    "objectType": "ComplianceEvent",
    "primaryKey": "entityId"
  },
  "approve-membership-application": {
    "objectType": "MembershipApplication",
    "primaryKey": "entityId"
  },
  "initiate-regulatory-audit": {
    "objectType": "RegulatoryAudit",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
