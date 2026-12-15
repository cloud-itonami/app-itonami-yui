import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace activateEmpowermentLoop {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    description: {
      displayName: 'Description';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    lastModeledAt: {
      displayName: 'LastModeledAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    loopId: {
      displayName: 'LoopId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    loopType: {
      displayName: 'LoopType';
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
   * Enable a system-dynamics feedback loop in the active model.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly description: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly lastModeledAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly loopId: ActionParam.PrimitiveType<'string'>;

    readonly loopType: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Enable a system-dynamics feedback loop in the active model.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: activateEmpowermentLoop.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<activateEmpowermentLoop.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Enable a system-dynamics feedback loop in the active model.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} description
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModeledAt]
 * @param {ActionParam.PrimitiveType<"string">} loopId
 * @param {ActionParam.PrimitiveType<"string">} loopType
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface activateEmpowermentLoop extends ActionDefinition<activateEmpowermentLoop.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'activateEmpowermentLoop';
    description: 'Enable a system-dynamics feedback loop in the active model.';
    displayName: 'Activate Empowerment Loop';
    modifiedEntities: {
      EmpowermentLoop: {
        created: true;
        modified: false;
      };
    };
    parameters: activateEmpowermentLoop.ParamsDefinition;
    rid: 'ri.action.activate-empowerment-loop';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'activate-empowerment-loop';

    signatures: activateEmpowermentLoop.Signatures;
  };
  apiName: 'activateEmpowermentLoop';
  type: 'action';
  unsanitizedApiName: 'activate-empowerment-loop';
  osdkMetadata: typeof $osdkMetadata;
}

export const activateEmpowermentLoop: activateEmpowermentLoop = {
  apiName: 'activateEmpowermentLoop',
  type: 'action',
  unsanitizedApiName: 'activate-empowerment-loop',
  osdkMetadata: $osdkMetadata,
};
