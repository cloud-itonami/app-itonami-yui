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
  description: "Common governed interface for cloud-itonami/app-itonami-yui under ADR-2608130100 and ADR-0093.",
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

export const objFunnelStage = defineObject({
  apiName: "FunnelStage",
  displayName: "Funnel Stage",
  pluralDisplayName: "Funnel Stages",
  description: "A single domain in the five-door participation funnel (murakumo.cloud, kotobase.net, isekai.network, kotoba.cloud, itonami.cloud).",
  primaryKeyPropertyApiName: "stageId",
  titlePropertyApiName: "stageId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stageId: str(),
    domainName: str(),
    stageOrder: int(),
    isActive: bool(),
    lastUpdated: ts(),
    transitionId: str(),
    loopId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContributor = defineObject({
  apiName: "Contributor",
  displayName: "Contributor",
  pluralDisplayName: "Contributors",
  description: "A person or entity participating in the itonami fleet, tracked across funnel stages.",
  primaryKeyPropertyApiName: "contributorId",
  titlePropertyApiName: "contributorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    contributorId: str(),
    displayName: str(),
    reputationScore: dbl(),
    joinedAt: ts(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStageTransition = defineObject({
  apiName: "StageTransition",
  displayName: "Stage Transition",
  pluralDisplayName: "Stage Transitions",
  description: "An observed movement of a contributor from one funnel stage to another.",
  primaryKeyPropertyApiName: "transitionId",
  titlePropertyApiName: "transitionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    transitionId: str(),
    fromStageId: str(),
    toStageId: str(),
    occurredAt: ts(),
    isSuccessful: bool(),
    contributorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReputationLedger = defineObject({
  apiName: "ReputationLedger",
  displayName: "Reputation Ledger",
  pluralDisplayName: "Reputation Ledgers",
  description: "Append-only observation ledger recording reputation changes for contributors.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    contributorId: str(),
    scoreDelta: dbl(),
    reasonCode: str(),
    recordedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFunnelMetric = defineObject({
  apiName: "FunnelMetric",
  displayName: "Funnel Metric",
  pluralDisplayName: "Funnel Metrics",
  description: "A measured metric for a funnel stage used to assess whether stage-to-stage moves worked.",
  primaryKeyPropertyApiName: "metricId",
  titlePropertyApiName: "metricId",
  implementsInterfaces: interfaceMapping,
  properties: {
    metricId: str(),
    stageId: str(),
    metricName: str(),
    metricValue: dbl(),
    measuredAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmpowermentLoop = defineObject({
  apiName: "EmpowermentLoop",
  displayName: "Empowerment Loop",
  pluralDisplayName: "Empowerment Loops",
  description: "A system-dynamics feedback loop (R loop) connecting contributor reputation back to organic reach.",
  primaryKeyPropertyApiName: "loopId",
  titlePropertyApiName: "loopId",
  implementsInterfaces: interfaceMapping,
  properties: {
    loopId: str(),
    loopType: str(),
    description: str(),
    isActive: bool(),
    lastModeledAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkStageTransition = defineLink({
  apiName: "stageTransition",
  one: {
    object: objContributor,
    metadata: {
      apiName: "transitions",
      displayName: "transitions",
      pluralDisplayName: "transitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStageTransition,
    metadata: {
      apiName: "contributor",
      displayName: "contributor",
      pluralDisplayName: "contributor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contributorId",
});

export const linkTransitionOriginStage = defineLink({
  apiName: "transitionOriginStage",
  one: {
    object: objStageTransition,
    metadata: {
      apiName: "outgoingTransitions",
      displayName: "outgoingTransitions",
      pluralDisplayName: "outgoingTransitions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFunnelStage,
    metadata: {
      apiName: "originStage",
      displayName: "originStage",
      pluralDisplayName: "originStage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "transitionId",
});

export const linkReputationEntry = defineLink({
  apiName: "reputationEntry",
  one: {
    object: objContributor,
    metadata: {
      apiName: "ledgerEntries",
      displayName: "ledgerEntries",
      pluralDisplayName: "ledgerEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReputationLedger,
    metadata: {
      apiName: "contributor",
      displayName: "contributor",
      pluralDisplayName: "contributor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "contributorId",
});

export const linkStageMetric = defineLink({
  apiName: "stageMetric",
  one: {
    object: objFunnelStage,
    metadata: {
      apiName: "metrics",
      displayName: "metrics",
      pluralDisplayName: "metrics",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFunnelMetric,
    metadata: {
      apiName: "stage",
      displayName: "stage",
      pluralDisplayName: "stage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "stageId",
});

export const linkLoopInvolvesStage = defineLink({
  apiName: "loopInvolvesStage",
  one: {
    object: objEmpowermentLoop,
    metadata: {
      apiName: "involvedStages",
      displayName: "involvedStages",
      pluralDisplayName: "involvedStages",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFunnelStage,
    metadata: {
      apiName: "loop",
      displayName: "loop",
      pluralDisplayName: "loop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "loopId",
});

export const actionRecordStageTransition = defineCreateObjectAction({
  objectType: objStageTransition,
  apiName: "record-stage-transition",
  displayName: "Record Stage Transition",
  description: "Log an observed movement of a contributor between funnel stages.",
  status: "active",
  parameterConfiguration: {
    transitionId: reqStr(),
    fromStageId: reqStr(),
    toStageId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendReputationEntry = defineCreateObjectAction({
  objectType: objReputationLedger,
  apiName: "append-reputation-entry",
  displayName: "Append Reputation Entry",
  description: "Append a new reputation change entry to the contributor's ledger.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    contributorId: reqStr(),
    scoreDelta: reqDbl(),
    reasonCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionUpdateFunnelMetric = defineCreateObjectAction({
  objectType: objFunnelMetric,
  apiName: "update-funnel-metric",
  displayName: "Update Funnel Metric",
  description: "Record a new measurement value for a funnel stage metric.",
  status: "active",
  parameterConfiguration: {
    metricId: reqStr(),
    stageId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyContributor = defineCreateObjectAction({
  objectType: objContributor,
  apiName: "verify-contributor",
  displayName: "Verify Contributor",
  description: "Mark a contributor as identity-verified.",
  status: "active",
  parameterConfiguration: {
    contributorId: reqStr(),
    displayName: reqStr(),
    reputationScore: reqDbl(),
    joinedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionActivateEmpowermentLoop = defineCreateObjectAction({
  objectType: objEmpowermentLoop,
  apiName: "activate-empowerment-loop",
  displayName: "Activate Empowerment Loop",
  description: "Enable a system-dynamics feedback loop in the active model.",
  status: "active",
  parameterConfiguration: {
    loopId: reqStr(),
    loopType: reqStr(),
    description: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
