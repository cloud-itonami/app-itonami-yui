import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateFunnelMetric {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    measuredAt: {
      displayName: 'MeasuredAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    metricId: {
      displayName: 'MetricId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metricName: {
      displayName: 'MetricName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    metricValue: {
      displayName: 'MetricValue';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    stageId: {
      displayName: 'StageId';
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
   * Record a new measurement value for a funnel stage metric.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly measuredAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly metricId: ActionParam.PrimitiveType<'string'>;

    readonly metricName: ActionParam.PrimitiveType<'string'>;

    readonly metricValue: ActionParam.PrimitiveType<'double'>;

    readonly stageId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new measurement value for a funnel stage metric.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateFunnelMetric.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateFunnelMetric.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new measurement value for a funnel stage metric.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [measuredAt]
 * @param {ActionParam.PrimitiveType<"string">} metricId
 * @param {ActionParam.PrimitiveType<"string">} metricName
 * @param {ActionParam.PrimitiveType<"double">} metricValue
 * @param {ActionParam.PrimitiveType<"string">} stageId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateFunnelMetric extends ActionDefinition<updateFunnelMetric.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateFunnelMetric';
    description: 'Record a new measurement value for a funnel stage metric.';
    displayName: 'Update Funnel Metric';
    modifiedEntities: {
      FunnelMetric: {
        created: true;
        modified: false;
      };
    };
    parameters: updateFunnelMetric.ParamsDefinition;
    rid: 'ri.action.update-funnel-metric';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-funnel-metric';

    signatures: updateFunnelMetric.Signatures;
  };
  apiName: 'updateFunnelMetric';
  type: 'action';
  unsanitizedApiName: 'update-funnel-metric';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateFunnelMetric: updateFunnelMetric = {
  apiName: 'updateFunnelMetric',
  type: 'action',
  unsanitizedApiName: 'update-funnel-metric',
  osdkMetadata: $osdkMetadata,
};
