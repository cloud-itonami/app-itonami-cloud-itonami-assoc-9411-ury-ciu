import {
  defineCreateObjectAction,
  defineLink,
  defineObject,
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

// Governance shell: west-manifest gov/DomainGovernedArtifact from ./governance-core.mts (codex:awai-network-oac-wave4),
// instead of a per-repository copy.
import {
  domainGovernedArtifact,
  governedInterfaceMapping,
  sptEgressPermitted,
  sptExecutionMode,
  sptGovernanceStatus,
  sptValidationDigest,
} from "./governance-core.mts";

export { domainGovernedArtifact, sptEgressPermitted, sptExecutionMode, sptGovernanceStatus, sptValidationDigest };

const interfaceMapping = governedInterfaceMapping;

export const objIndustryRule = defineObject({
  apiName: "IndustryRule",
  displayName: "Industry Rule",
  pluralDisplayName: "Industry Rules",
  description: "A self-regulatory rule or code of conduct published by CIU governing member conduct.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    ruleCode: str(),
    ruleTitle: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isEnforced: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberOrganization = defineObject({
  apiName: "MemberOrganization",
  displayName: "Member Organization",
  pluralDisplayName: "Member Organizations",
  description: "An industrial or professional organization that holds membership in CIU.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    memberName: str(),
    membershipTier: str(),
    registrationDate: ts(),
    annualDues: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceEvent = defineObject({
  apiName: "ComplianceEvent",
  displayName: "Compliance Event",
  pluralDisplayName: "Compliance Events",
  description: "A recorded compliance incident, audit finding, or enforcement action tied to a member organization.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    eventDescription: str(),
    severityLevel: str(),
    occurredAt: ts(),
    resolvedAt: ts(),
    isResolved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRegulatoryAudit = defineObject({
  apiName: "RegulatoryAudit",
  displayName: "Regulatory Audit",
  pluralDisplayName: "Regulatory Audits",
  description: "A formal audit conducted by CIU to verify member compliance with industry rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    auditCode: str(),
    auditScope: str(),
    startedAt: ts(),
    completedAt: ts(),
    findingCount: int(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleRevision = defineObject({
  apiName: "RuleRevision",
  displayName: "Rule Revision",
  pluralDisplayName: "Rule Revisions",
  description: "A specific revision or amendment to an industry rule, forming part of the rule history ledger.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    revisionNumber: int(),
    changeSummary: str(),
    publishedAt: ts(),
    isSuperseded: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMembershipApplication = defineObject({
  apiName: "MembershipApplication",
  displayName: "Membership Application",
  pluralDisplayName: "Membership Applications",
  description: "An application submitted by an organization seeking membership in CIU.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    applicantName: str(),
    requestedTier: str(),
    submittedAt: ts(),
    decisionAt: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkMemberSubjectToRule = defineLink({
  apiName: "memberSubjectToRule",
  one: {
    object: objMemberOrganization,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "subjectMembers",
      displayName: "subjectMembers",
      pluralDisplayName: "subjectMembers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceEventLinkedToMember = defineLink({
  apiName: "complianceEventLinkedToMember",
  one: {
    object: objComplianceEvent,
    metadata: {
      apiName: "relatedEvents",
      displayName: "relatedEvents",
      pluralDisplayName: "relatedEvents",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberOrganization,
    metadata: {
      apiName: "eventSubject",
      displayName: "eventSubject",
      pluralDisplayName: "eventSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditCoversMember = defineLink({
  apiName: "auditCoversMember",
  one: {
    object: objRegulatoryAudit,
    metadata: {
      apiName: "auditedMembers",
      displayName: "auditedMembers",
      pluralDisplayName: "auditedMembers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberOrganization,
    metadata: {
      apiName: "auditSubject",
      displayName: "auditSubject",
      pluralDisplayName: "auditSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkRuleRevisionOfRule = defineLink({
  apiName: "ruleRevisionOfRule",
  one: {
    object: objRuleRevision,
    metadata: {
      apiName: "revisionHistory",
      displayName: "revisionHistory",
      pluralDisplayName: "revisionHistory",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIndustryRule,
    metadata: {
      apiName: "parentRule",
      displayName: "parentRule",
      pluralDisplayName: "parentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkApplicationForMembership = defineLink({
  apiName: "applicationForMembership",
  one: {
    object: objMembershipApplication,
    metadata: {
      apiName: "resultingMemberships",
      displayName: "resultingMemberships",
      pluralDisplayName: "resultingMemberships",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objMemberOrganization,
    metadata: {
      apiName: "applicationSubject",
      displayName: "applicationSubject",
      pluralDisplayName: "applicationSubject",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterIndustryRule = defineCreateObjectAction({
  objectType: objIndustryRule,
  apiName: "register-industry-rule",
  displayName: "Register Industry Rule",
  description: "Creates a new industry rule record in the CIU rule catalog with initial metadata and enforcement status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    ruleCode: reqStr(),
    ruleTitle: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishRuleRevision = defineCreateObjectAction({
  objectType: objRuleRevision,
  apiName: "publish-rule-revision",
  displayName: "Publish Rule Revision",
  description: "Records a new revision against an existing industry rule, updating the revision count and marking the prior revision as superseded.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    revisionNumber: reqInt(),
    changeSummary: reqStr(),
    publishedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogComplianceEvent = defineCreateObjectAction({
  objectType: objComplianceEvent,
  apiName: "log-compliance-event",
  displayName: "Log Compliance Event",
  description: "Logs a compliance incident or audit finding against a member organization with severity classification.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    eventDescription: reqStr(),
    severityLevel: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveMembershipApplication = defineCreateObjectAction({
  objectType: objMembershipApplication,
  apiName: "approve-membership-application",
  displayName: "Approve Membership Application",
  description: "Marks a membership application as approved and triggers creation of the corresponding member organization record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    applicantName: reqStr(),
    requestedTier: reqStr(),
    submittedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionInitiateRegulatoryAudit = defineCreateObjectAction({
  objectType: objRegulatoryAudit,
  apiName: "initiate-regulatory-audit",
  displayName: "Initiate Regulatory Audit",
  description: "Opens a new regulatory audit scoped to a member organization, recording the start timestamp and audit code.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    auditCode: reqStr(),
    auditScope: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
