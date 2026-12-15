import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendReputationEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contributorId: {
      displayName: 'ContributorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    ledgerEntryId: {
      displayName: 'LedgerEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    reasonCode: {
      displayName: 'ReasonCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scoreDelta: {
      displayName: 'ScoreDelta';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
   * Append a new reputation change entry to the contributor's ledger.
   */
  export interface Params {
    readonly contributorId: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ledgerEntryId: ActionParam.PrimitiveType<'string'>;

    readonly reasonCode: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scoreDelta: ActionParam.PrimitiveType<'double'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Append a new reputation change entry to the contributor's ledger.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendReputationEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendReputationEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Append a new reputation change entry to the contributor's ledger.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} contributorId
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} ledgerEntryId
 * @param {ActionParam.PrimitiveType<"string">} reasonCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [recordedAt]
 * @param {ActionParam.PrimitiveType<"double">} scoreDelta
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendReputationEntry extends ActionDefinition<appendReputationEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendReputationEntry';
    description: "Append a new reputation change entry to the contributor's ledger.";
    displayName: 'Append Reputation Entry';
    modifiedEntities: {
      ReputationLedger: {
        created: true;
        modified: false;
      };
    };
    parameters: appendReputationEntry.ParamsDefinition;
    rid: 'ri.action.append-reputation-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-reputation-entry';

    signatures: appendReputationEntry.Signatures;
  };
  apiName: 'appendReputationEntry';
  type: 'action';
  unsanitizedApiName: 'append-reputation-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendReputationEntry: appendReputationEntry = {
  apiName: 'appendReputationEntry',
  type: 'action',
  unsanitizedApiName: 'append-reputation-entry',
  osdkMetadata: $osdkMetadata,
};
