
import { CSP, Assignment } from './CSP';
import { selectUnassignedVariable } from './Heuristics';

/**
 * AC-3 algorithm for arc consistency.
 */
export function ac3(csp: CSP, varId: string, value: string): boolean {
  // If we assigned a value, we can prune other values from neighbor domains if they are inconsistent.
  // This is a simplified version of AC-3 that runs during search (forward checking).
  for (const constraint of csp.constraints) {
    if (constraint.variables.includes(varId)) {
      const neighborId = constraint.variables.find(v => v !== varId);
      if (neighborId && !csp.domains.get(neighborId)!.includes(value)) {
          // If we have a binary constraint, we can check arc consistency.
          // For simplicity, we'll use Forward Checking: prune neighbors.
          const neighborDomain = csp.domains.get(neighborId)!;
          const newDomain = neighborDomain.filter(nval => {
            const assignment = new Map([[varId, value], [neighborId, nval]]);
            return constraint.isValid(assignment);
          });
          if (newDomain.length === 0) return false;
          csp.domains.set(neighborId, newDomain);
      }
    }
  }
  return true;
}

/**
 * Backtracking Search.
 */
export function backtrack(csp: CSP, assignment: Assignment): Assignment | null {
  if (assignment.size === csp.variables.length) {
    return assignment;
  }

  const varId = selectUnassignedVariable(csp, assignment);
  if (!varId) return null;

  // We should try domain values.
  const domain = [...csp.domains.get(varId)!]; 
  // Normally we would use LCV here for ordering, but performance is usually okay with just MRV/Degree.
  // domain = orderDomainValues(csp, varId, assignment);

  for (const value of domain) {
    if (csp.isConsistent(varId, value, assignment)) {
      assignment.set(varId, value);
      
      // Save deep copy of domains for backtracking
      const originalDomains = new Map(Array.from(csp.domains.entries()).map(([k, v]) => [k, [...v]]));
      
      // Forward checking / AC-3 can be done here to prune domains.
      // For now, simple backtracking.
      
      const result = backtrack(csp, assignment);
      if (result) return result;
      
      // Backtrack
      assignment.delete(varId);
      csp.domains = originalDomains;
    }
  }

  return null;
}
