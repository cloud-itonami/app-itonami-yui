<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-yui — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-yui-v1`
- **Display Name**: Yui Participation Funnel Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `yuiParticipationFunnelToRepositoryAnchor` -> `gov.RepositoryAnchor`, `yuiParticipationFunnelToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `Contributor` (PK: `entityId`) — A person participating in the itonami fleet funnel, tracked from first door entry through reputation accumulation.
- `FunnelStage` (PK: `entityId`) — A named stage within the five-domain participation funnel, representing a milestone in the contributor journey.
- `StageTransition` (PK: `entityId`) — An append-only record of a contributor moving from one funnel stage to another.
- `ReputationLedger` (PK: `entityId`) — An append-only ledger entry recording reputation changes for a contributor.
- `FunnelMetric` (PK: `entityId`) — A measured metric for a funnel stage, used to evaluate whether contributor movement through the funnel is working.
- `EmpowermentLoop` (PK: `entityId`) — A record of the R-loop system dynamics cycle where reputation feeds back into organic reach and further contributor engagement.
