import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FunnelStage } from './FunnelStage.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace FunnelMetric {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'measuredAt'
    | 'metricId'
    | 'metricName'
    | 'metricValue'
    | 'stageId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly stage: $SingleLinkAccessor<FunnelStage>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MeasuredAt'
     */
    readonly measuredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MetricId'
     */
    readonly metricId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'MetricName'
     */
    readonly metricName: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MetricValue'
     */
    readonly metricValue: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StageId'
     */
    readonly stageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<FunnelMetric, FunnelMetric.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FunnelMetric.Props = keyof FunnelMetric.Props,
  > = $Osdk.Instance<FunnelMetric, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FunnelMetric.Props = keyof FunnelMetric.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FunnelMetric extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FunnelMetric';
  primaryKeyApiName: 'metricId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FunnelMetric.ObjectSet;
    props: FunnelMetric.Props;
    linksType: FunnelMetric.Links;
    strictProps: FunnelMetric.StrictProps;
    requiredProps: 'metricId';
    apiName: 'FunnelMetric';
    description: 'A measured metric for a funnel stage used to assess whether stage-to-stage moves worked.';
    displayName: 'Funnel Metric';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      stage: $ObjectMetadata.Link<FunnelStage, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'metricId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MeasuredAt'
       */
      measuredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MetricId'
       */
      metricId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MetricName'
       */
      metricName: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MetricValue'
       */
      metricValue: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageId'
       */
      stageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.FunnelMetric';
    status: 'ACTIVE';
    titleProperty: 'metricId';
    type: 'object';
    visibility: undefined;
  };
}

export const FunnelMetric = {
  type: 'object',
  apiName: 'FunnelMetric',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'metricId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FunnelMetric',
  },
} satisfies FunnelMetric & { internalDoNotUseMetadata: { rid: string } } as FunnelMetric;
