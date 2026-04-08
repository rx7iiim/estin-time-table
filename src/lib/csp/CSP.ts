
import { Variable, Slot } from './data';

export type Assignment = Map<string, string>; // varId -> slotId

export interface Constraint {
  variables: string[];
  isValid: (assignment: Assignment) => boolean;
}

export type GlobalConstraint = (assignment: Assignment, variables: Variable[]) => boolean;

export class CSP { 
  variables: Variable[];
  domains: Map<string, string[]>; // varId -> slotIds
  constraints: Constraint[];
  globalConstraints: GlobalConstraint[];

  constructor(variables: Variable[], slots: Slot[]) {
    this.variables = variables;
    this.domains = new Map();
    for (const v of variables) {
      this.domains.set(v.id, slots.map(s => s.id));
    }
    this.constraints = [];
    this.globalConstraints = [];
  }

  addConstraint(constraint: Constraint) {
    this.constraints.push(constraint);
  }
 
  addGlobalConstraint(constraint: GlobalConstraint) {
    this.globalConstraints.push(constraint);
  }

  isConsistent(varId: string, slotId: string, assignment: Assignment): boolean {
    const newAssignment = new Map(assignment);
    newAssignment.set(varId, slotId);

    // Filter constraints that involve this variable and are fully assigned
    for (const constraint of this.constraints) {
      if (constraint.variables.includes(varId)) {
        if (constraint.variables.every(v => newAssignment.has(v))) {
          if (!constraint.isValid(newAssignment)) {
            return false;
          }
        }
      }
    }

    // Check global constraints
    for (const globalConstraint of this.globalConstraints) {
      if (!globalConstraint(newAssignment, this.variables)) {
        return false;
      }
    }

    return true;
  }
}
