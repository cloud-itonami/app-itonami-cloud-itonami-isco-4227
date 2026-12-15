import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateInterviewSession {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completedAt: {
      displayName: 'CompletedAt';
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
    isAborted: {
      displayName: 'IsAborted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    profileId: {
      displayName: 'ProfileId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    respondentRef: {
      displayName: 'RespondentRef';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    responseCount: {
      displayName: 'ResponseCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    sessionId: {
      displayName: 'SessionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    startedAt: {
      displayName: 'StartedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Opens a new interview session for a survey respondent.
   */
  export interface Params {
    readonly completedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isAborted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly profileId?: ActionParam.PrimitiveType<'string'> | null;

    readonly respondentRef: ActionParam.PrimitiveType<'string'>;

    readonly responseCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly sessionId: ActionParam.PrimitiveType<'string'>;

    readonly startedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Opens a new interview session for a survey respondent.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateInterviewSession.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateInterviewSession.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Opens a new interview session for a survey respondent.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} completedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isAborted]
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"string">} [profileId]
 * @param {ActionParam.PrimitiveType<"string">} respondentRef
 * @param {ActionParam.PrimitiveType<"integer">} [responseCount]
 * @param {ActionParam.PrimitiveType<"string">} sessionId
 * @param {ActionParam.PrimitiveType<"timestamp">} startedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateInterviewSession extends ActionDefinition<initiateInterviewSession.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateInterviewSession';
    description: 'Opens a new interview session for a survey respondent.';
    displayName: 'Initiate Interview Session';
    modifiedEntities: {
      InterviewSession: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateInterviewSession.ParamsDefinition;
    rid: 'ri.action.initiate-interview-session';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-interview-session';

    signatures: initiateInterviewSession.Signatures;
  };
  apiName: 'initiateInterviewSession';
  type: 'action';
  unsanitizedApiName: 'initiate-interview-session';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateInterviewSession: initiateInterviewSession = {
  apiName: 'initiateInterviewSession',
  type: 'action',
  unsanitizedApiName: 'initiate-interview-session',
  osdkMetadata: $osdkMetadata,
};
