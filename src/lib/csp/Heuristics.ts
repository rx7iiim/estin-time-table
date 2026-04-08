
import { CSP, Assignment } from './CSP';

/**
 * Minimum Remaining Values heuristic.
 * Returns the variable with the fewest legal values.
 */
export function selectUnassignedVariable(csp: CSP, assignment: Assignment): string | null {
  const unassigned = csp.variables.filter(v => !assignment.has(v.id));
  if (unassigned.length === 0) return null;

  // MRV
  let bestVar = unassigned[0];
  let minRemaining = csp.domains.get(bestVar.id)!.length;

  for (let i = 1; i < unassigned.length; i++) {
    const v = unassigned[i];
    const remaining = csp.domains.get(v.id)!.length;
    if (remaining < minRemaining) {
      minRemaining = remaining;
      bestVar = v;
    } else if (remaining === minRemaining) {
      // Degree Heuristic as tie-breaker
      if (countConstraints(csp, v.id, assignment) > countConstraints(csp, bestVar.id, assignment)) {
        bestVar = v;
      }
    }
  }

  return bestVar.id;
}

function countConstraints(csp: CSP, varId: string, assignment: Assignment): number {
  return csp.constraints.filter(c => 
    c.variables.includes(varId) && c.variables.some(v => !assignment.has(v))
  ).length;
}

/**
 * Least Constraining Value heuristic.
 * Orders values by the number of values they rule out for neighboring variables.
 */
export function orderDomainValues(csp: CSP, varId: string, assignment: Assignment): string[] {
  const domain = csp.domains.get(varId)!;
  if (domain.length <= 1) return domain;

  const valueCounts = domain.map(val => {
    let count = 0;
    // Count how many values this choice rules out in neighbors
    for (const constraint of csp.constraints) {
      if (constraint.variables.includes(varId)) {
        const neighborId = constraint.variables.find(v => v !== varId && !assignment.has(v));
        if (neighborId) {
          const neighborDomain = csp.domains.get(neighborId)!;
          for (const nVal of neighborDomain) {
            const tempAss = new Map(assignment);
            tempAss.set(varId, val);
            tempAss.set(neighborId, nVal);
            if (!constraint.isValid(tempAss)) {
              count++;
            }
          }
        }
      }
    }
    return { val, count };
  });

  return valueCounts.sort((a, b) => a.count - b.count).map(vc => vc.val);
}
