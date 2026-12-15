import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { StageTransition } from './StageTransition.js';
import type { FunnelMetric } from './FunnelMetric.js';
import type { EmpowermentLoop } from './EmpowermentLoop.js';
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

export namespace FunnelStage {
  export type PropertyKeys =
    | 'createdAt'
    | 'domainName'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastUpdated'
    | 'loopId'
    | 'stageId'
    | 'stageOrder'
    | 'transitionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly loop: $SingleLinkAccessor<EmpowermentLoop>;
    readonly metrics: FunnelMetric.ObjectSet;
    readonly originStage: $SingleLinkAccessor<StageTransition>;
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
     *   display name: 'DomainName'
     */
    readonly domainName: $PropType['string'] | undefined;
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
     *   display name: 'IsActive'
     */
    readonly isActive: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoopId'
     */
    readonly loopId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StageId'
     */
    readonly stageId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'StageOrder'
     */
    readonly stageOrder: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransitionId'
     */
    readonly transitionId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FunnelStage, FunnelStage.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FunnelStage.Props = keyof FunnelStage.Props,
  > = $Osdk.Instance<FunnelStage, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FunnelStage.Props = keyof FunnelStage.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FunnelStage extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FunnelStage';
  primaryKeyApiName: 'stageId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FunnelStage.ObjectSet;
    props: FunnelStage.Props;
    linksType: FunnelStage.Links;
    strictProps: FunnelStage.StrictProps;
    requiredProps: 'stageId';
    apiName: 'FunnelStage';
    description: 'A single domain in the five-door participation funnel (murakumo.cloud, kotobase.net, isekai.network, kotoba.cloud, itonami.cloud).';
    displayName: 'Funnel Stage';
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
      loop: $ObjectMetadata.Link<EmpowermentLoop, false>;
      metrics: $ObjectMetadata.Link<FunnelMetric, true>;
      originStage: $ObjectMetadata.Link<StageTransition, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stageId';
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
       *   display name: 'DomainName'
       */
      domainName: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsActive'
       */
      isActive: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopId'
       */
      loopId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageId'
       */
      stageId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StageOrder'
       */
      stageOrder: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransitionId'
       */
      transitionId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FunnelStage';
    status: 'ACTIVE';
    titleProperty: 'stageId';
    type: 'object';
    visibility: undefined;
  };
}

export const FunnelStage = {
  type: 'object',
  apiName: 'FunnelStage',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stageId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FunnelStage',
  },
} satisfies FunnelStage & { internalDoNotUseMetadata: { rid: string } } as FunnelStage;
