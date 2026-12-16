import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objContributor = defineObject({
  apiName: "Contributor",
  displayName: "Contributor",
  pluralDisplayName: "Contributors",
  description: "A person participating in the itonami fleet funnel, tracked from first door entry through reputation accumulation.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    displayName: str(),
    originDomain: str(),
    joinedAt: ts(),
    verified: bool(),
    reputationScore: dbl(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFunnelStage = defineObject({
  apiName: "FunnelStage",
  displayName: "Funnel Stage",
  pluralDisplayName: "Funnel Stages",
  description: "A named stage within the five-domain participation funnel, representing a milestone in the contributor journey.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    stageName: str(),
    stageOrder: int(),
    isActive: bool(),
    activationTimestamp: ts(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStageTransition = defineObject({
  apiName: "StageTransition",
  displayName: "Stage Transition",
  pluralDisplayName: "Stage Transitions",
  description: "An append-only record of a contributor moving from one funnel stage to another.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    fromStage: str(),
    toStage: str(),
    transitionedAt: ts(),
    isVerified: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReputationLedger = defineObject({
  apiName: "ReputationLedger",
  displayName: "Reputation Ledger",
  pluralDisplayName: "Reputation Ledgers",
  description: "An append-only ledger entry recording reputation changes for a contributor.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    delta: dbl(),
    reason: str(),
    recordedAt: ts(),
    isImmutable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFunnelMetric = defineObject({
  apiName: "FunnelMetric",
  displayName: "Funnel Metric",
  pluralDisplayName: "Funnel Metrics",
  description: "A measured metric for a funnel stage, used to evaluate whether contributor movement through the funnel is working.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    metricName: str(),
    metricValue: dbl(),
    measuredAt: ts(),
    isHealthy: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objEmpowermentLoop = defineObject({
  apiName: "EmpowermentLoop",
  displayName: "Empowerment Loop",
  pluralDisplayName: "Empowerment Loops",
  description: "A record of the R-loop system dynamics cycle where reputation feeds back into organic reach and further contributor engagement.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    loopIteration: int(),
    reputationInput: dbl(),
    reachOutput: dbl(),
    startedAt: ts(),
    isClosed: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkContributorTransition = defineLink({
  apiName: "contributorTransition",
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
  manyForeignKeyProperty: "entityId",
});

export const linkContributorReputationEntry = defineLink({
  apiName: "contributorReputationEntry",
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
  manyForeignKeyProperty: "entityId",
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
  manyForeignKeyProperty: "entityId",
});

export const linkStageTransitionRecord = defineLink({
  apiName: "stageTransitionRecord",
  one: {
    object: objFunnelStage,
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
      apiName: "stage",
      displayName: "stage",
      pluralDisplayName: "stage",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReputationLoopInput = defineLink({
  apiName: "reputationLoopInput",
  one: {
    object: objReputationLedger,
    metadata: {
      apiName: "loopEntries",
      displayName: "loopEntries",
      pluralDisplayName: "loopEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEmpowermentLoop,
    metadata: {
      apiName: "loop",
      displayName: "loop",
      pluralDisplayName: "loop",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "yuiParticipationFunnelToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "yuiParticipationFunnelGovernedRecords",
      displayName: "yuiParticipationFunnelGovernedRecords",
      pluralDisplayName: "yuiParticipationFunnelGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributor,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "yuiParticipationFunnelToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "yuiParticipationFunnelDomainItems",
      displayName: "yuiParticipationFunnelDomainItems",
      pluralDisplayName: "yuiParticipationFunnelDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContributor,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionVerifyContributor = defineCreateObjectAction({
  objectType: objContributor,
  apiName: "verify-contributor",
  displayName: "Verify Contributor",
  description: "Marks a contributor as identity-verified after passing the verification gate, enabling them to progress through funnel stages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    displayName: reqStr(),
    originDomain: reqStr(),
    joinedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordStageTransition = defineCreateObjectAction({
  objectType: objStageTransition,
  apiName: "record-stage-transition",
  displayName: "Record Stage Transition",
  description: "Appends a new stage transition record documenting a contributor's movement between funnel stages.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    fromStage: reqStr(),
    toStage: reqStr(),
    transitionedAt: reqTs(),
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
  description: "Adds an immutable append-only entry to the contributor's reputation ledger with a delta and reason.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    delta: reqDbl(),
    reason: reqStr(),
    recordedAt: reqTs(),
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
  description: "Records or updates a funnel metric measurement for a given stage, capturing conversion or drop-off data.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    metricName: reqStr(),
    metricValue: reqDbl(),
    measuredAt: reqTs(),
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
  description: "Initiates a new R-loop iteration, binding reputation input to organic reach output for the feedback cycle.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    loopIteration: reqInt(),
    reputationInput: reqDbl(),
    reachOutput: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
