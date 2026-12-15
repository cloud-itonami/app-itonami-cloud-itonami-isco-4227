import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerSurveyOperation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complexityScore: {
      displayName: 'ComplexityScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    operationCode: {
      displayName: 'OperationCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registeredAt: {
      displayName: 'RegisteredAt';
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
   * Registers a new legal survey operation in the closed registry.
   */
  export interface Params {
    readonly complexityScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive: ActionParam.PrimitiveType<'boolean'>;

    readonly operationCode: ActionParam.PrimitiveType<'string'>;

    readonly operationId: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registeredAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new legal survey operation in the closed registry.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerSurveyOperation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerSurveyOperation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new legal survey operation in the closed registry.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [complexityScore]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} isActive
 * @param {ActionParam.PrimitiveType<"string">} operationCode
 * @param {ActionParam.PrimitiveType<"string">} operationId
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} registeredAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerSurveyOperation extends ActionDefinition<registerSurveyOperation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerSurveyOperation';
    description: 'Registers a new legal survey operation in the closed registry.';
    displayName: 'Register Survey Operation';
    modifiedEntities: {
      SurveyOperation: {
        created: true;
        modified: false;
      };
    };
    parameters: registerSurveyOperation.ParamsDefinition;
    rid: 'ri.action.register-survey-operation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-survey-operation';

    signatures: registerSurveyOperation.Signatures;
  };
  apiName: 'registerSurveyOperation';
  type: 'action';
  unsanitizedApiName: 'register-survey-operation';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerSurveyOperation: registerSurveyOperation = {
  apiName: 'registerSurveyOperation',
  type: 'action',
  unsanitizedApiName: 'register-survey-operation',
  osdkMetadata: $osdkMetadata,
};
