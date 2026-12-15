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

export namespace EmpowermentLoop {
  export type PropertyKeys =
    | 'createdAt'
    | 'description'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isActive'
    | 'lastModeledAt'
    | 'loopId'
    | 'loopType'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly involvedStages: FunnelStage.ObjectSet;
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
     *   display name: 'Description'
     */
    readonly description: $PropType['string'] | undefined;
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
     *   display name: 'LastModeledAt'
     */
    readonly lastModeledAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LoopId'
     */
    readonly loopId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'LoopType'
     */
    readonly loopType: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<EmpowermentLoop, EmpowermentLoop.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmpowermentLoop.Props = keyof EmpowermentLoop.Props,
  > = $Osdk.Instance<EmpowermentLoop, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof EmpowermentLoop.Props = keyof EmpowermentLoop.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface EmpowermentLoop extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'EmpowermentLoop';
  primaryKeyApiName: 'loopId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: EmpowermentLoop.ObjectSet;
    props: EmpowermentLoop.Props;
    linksType: EmpowermentLoop.Links;
    strictProps: EmpowermentLoop.StrictProps;
    requiredProps: 'loopId';
    apiName: 'EmpowermentLoop';
    description: 'A system-dynamics feedback loop (R loop) connecting contributor reputation back to organic reach.';
    displayName: 'Empowerment Loop';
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
      involvedStages: $ObjectMetadata.Link<FunnelStage, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'loopId';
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
       *   display name: 'Description'
       */
      description: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'LastModeledAt'
       */
      lastModeledAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopId'
       */
      loopId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LoopType'
       */
      loopType: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.EmpowermentLoop';
    status: 'ACTIVE';
    titleProperty: 'loopId';
    type: 'object';
    visibility: undefined;
  };
}

export const EmpowermentLoop = {
  type: 'object',
  apiName: 'EmpowermentLoop',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'loopId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.EmpowermentLoop',
  },
} satisfies EmpowermentLoop & { internalDoNotUseMetadata: { rid: string } } as EmpowermentLoop;
