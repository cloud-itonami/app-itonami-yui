import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { Contributor } from './Contributor.js';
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

export namespace StageTransition {
  export type PropertyKeys =
    | 'contributorId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'fromStageId'
    | 'governanceStatus'
    | 'isSuccessful'
    | 'occurredAt'
    | 'toStageId'
    | 'transitionId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly contributor: $SingleLinkAccessor<Contributor>;
    readonly outgoingTransitions: FunnelStage.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ContributorId'
     */
    readonly contributorId: $PropType['string'] | undefined;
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
     *   display name: 'FromStageId'
     */
    readonly fromStageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsSuccessful'
     */
    readonly isSuccessful: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OccurredAt'
     */
    readonly occurredAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ToStageId'
     */
    readonly toStageId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TransitionId'
     */
    readonly transitionId: $PropType['string'];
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

  export interface ObjectSet extends $ObjectSet<StageTransition, StageTransition.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StageTransition.Props = keyof StageTransition.Props,
  > = $Osdk.Instance<StageTransition, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof StageTransition.Props = keyof StageTransition.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface StageTransition extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'StageTransition';
  primaryKeyApiName: 'transitionId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: StageTransition.ObjectSet;
    props: StageTransition.Props;
    linksType: StageTransition.Links;
    strictProps: StageTransition.StrictProps;
    requiredProps: 'transitionId';
    apiName: 'StageTransition';
    description: 'An observed movement of a contributor from one funnel stage to another.';
    displayName: 'Stage Transition';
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
      contributor: $ObjectMetadata.Link<Contributor, false>;
      outgoingTransitions: $ObjectMetadata.Link<FunnelStage, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'transitionId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ContributorId'
       */
      contributorId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'FromStageId'
       */
      fromStageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsSuccessful'
       */
      isSuccessful: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OccurredAt'
       */
      occurredAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ToStageId'
       */
      toStageId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TransitionId'
       */
      transitionId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
    rid: 'ri.StageTransition';
    status: 'ACTIVE';
    titleProperty: 'transitionId';
    type: 'object';
    visibility: undefined;
  };
}

export const StageTransition = {
  type: 'object',
  apiName: 'StageTransition',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'transitionId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.StageTransition',
  },
} satisfies StageTransition & { internalDoNotUseMetadata: { rid: string } } as StageTransition;
