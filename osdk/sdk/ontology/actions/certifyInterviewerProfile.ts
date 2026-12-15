import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyInterviewerProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    certifiedAt: {
      displayName: 'CertifiedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    displayName: {
      displayName: 'DisplayName';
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
    iscoCode: {
      displayName: 'IscoCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    totalSessions: {
      displayName: 'TotalSessions';
      multiplicity: false;
      nullable: true;
      type: 'integer';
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
   * Certifies an interviewer profile under ISCO-08 4227 classification.
   */
  export interface Params {
    readonly certifiedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly displayName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly iscoCode: ActionParam.PrimitiveType<'string'>;

    readonly profileId: ActionParam.PrimitiveType<'string'>;

    readonly totalSessions?: ActionParam.PrimitiveType<'integer'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Certifies an interviewer profile under ISCO-08 4227 classification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyInterviewerProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyInterviewerProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Certifies an interviewer profile under ISCO-08 4227 classification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} certifiedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} displayName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} iscoCode
 * @param {ActionParam.PrimitiveType<"string">} profileId
 * @param {ActionParam.PrimitiveType<"integer">} [totalSessions]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyInterviewerProfile extends ActionDefinition<certifyInterviewerProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyInterviewerProfile';
    description: 'Certifies an interviewer profile under ISCO-08 4227 classification.';
    displayName: 'Certify Interviewer Profile';
    modifiedEntities: {
      InterviewerProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyInterviewerProfile.ParamsDefinition;
    rid: 'ri.action.certify-interviewer-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-interviewer-profile';

    signatures: certifyInterviewerProfile.Signatures;
  };
  apiName: 'certifyInterviewerProfile';
  type: 'action';
  unsanitizedApiName: 'certify-interviewer-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyInterviewerProfile: certifyInterviewerProfile = {
  apiName: 'certifyInterviewerProfile',
  type: 'action',
  unsanitizedApiName: 'certify-interviewer-profile',
  osdkMetadata: $osdkMetadata,
};
