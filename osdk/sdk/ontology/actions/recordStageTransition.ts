import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordStageTransition {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    contributorId: {
      displayName: 'ContributorId';
      multiplicity: false;
      nullable: true;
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
    fromStageId: {
      displayName: 'FromStageId';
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
    isSuccessful: {
      displayName: 'IsSuccessful';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    occurredAt: {
      displayName: 'OccurredAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    toStageId: {
      displayName: 'ToStageId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    transitionId: {
      displayName: 'TransitionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Log an observed movement of a contributor between funnel stages.
   */
  export interface Params {
    readonly contributorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly fromStageId: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuccessful?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly occurredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly toStageId: ActionParam.PrimitiveType<'string'>;

    readonly transitionId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log an observed movement of a contributor between funnel stages.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordStageTransition.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordStageTransition.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log an observed movement of a contributor between funnel stages.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [contributorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} fromStageId
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuccessful]
 * @param {ActionParam.PrimitiveType<"timestamp">} occurredAt
 * @param {ActionParam.PrimitiveType<"string">} toStageId
 * @param {ActionParam.PrimitiveType<"string">} transitionId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordStageTransition extends ActionDefinition<recordStageTransition.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordStageTransition';
    description: 'Log an observed movement of a contributor between funnel stages.';
    displayName: 'Record Stage Transition';
    modifiedEntities: {
      StageTransition: {
        created: true;
        modified: false;
      };
    };
    parameters: recordStageTransition.ParamsDefinition;
    rid: 'ri.action.record-stage-transition';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-stage-transition';

    signatures: recordStageTransition.Signatures;
  };
  apiName: 'recordStageTransition';
  type: 'action';
  unsanitizedApiName: 'record-stage-transition';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordStageTransition: recordStageTransition = {
  apiName: 'recordStageTransition',
  type: 'action',
  unsanitizedApiName: 'record-stage-transition',
  osdkMetadata: $osdkMetadata,
};
