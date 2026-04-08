
import { Variable, Slot, SLOTS, VARIABLES } from './data';
import { Assignment, Constraint } from './CSP';

/**
 * Creates overlap constraints for teachers and groups.
 */
export function createOverlapConstraints(): Constraint[] {
  const constraints: Constraint[] = [];

  for (let i = 0; i < VARIABLES.length; i++) {
    for (let j = i + 1; j < VARIABLES.length; j++) {
      const v1 = VARIABLES[i];
      const v2 = VARIABLES[j];

      const sameTeacher = v1.teacherId === v2.teacherId;
      const commonGroups = v1.groupIds.some(g => v2.groupIds.includes(g));

      if (sameTeacher || commonGroups) {
        constraints.push({
          variables: [v1.id, v2.id],
          isValid: (assignment: Assignment) => {
            const slot1 = assignment.get(v1.id);
            const slot2 = assignment.get(v2.id);
            if (!slot1 || !slot2) return true;
            return slot1 !== slot2;
          }
        });
      }
    }
  }

  return constraints;
}

/**
 * Creates consecutive session constraints for each group.
 * For any 4 consecutive slots in a day, a group can have at most 3 of them.
 */
export function createConsecutiveConstraints(): Constraint[] {
  const constraints: Constraint[] = [];
  
  // Actually, we check this per group per day.
  // We can't easily express this as a constant-size variable set if we don't know which vars go to which slots.
  // So we'll use a global validation during assignment in CSP.isConsistent or a special constraint.
  
  return constraints; 
} 

/**
 * Checks if the current assignment violates the consecutive sessions rule for any group.
 */
export function checkConsecutiveConstraint(assignment: Assignment, variables: Variable[]): boolean {
  const groupSchedules: Map<string, Map<string, number[]>> = new Map(); // groupId -> day -> periods

  for (const [varId, slotId] of assignment.entries()) {
    const v = variables.find(v => v.id === varId)!;
    const slot = SLOTS.find(s => s.id === slotId)!;

    for (const groupId of v.groupIds) {
      if (!groupSchedules.has(groupId)) groupSchedules.set(groupId, new Map());
      const daySchedule = groupSchedules.get(groupId)!;
      if (!daySchedule.has(slot.day)) daySchedule.set(slot.day, []);
      daySchedule.get(slot.day)!.push(slot.period);
    }
  }

  for (const daySchedules of groupSchedules.values()) {
    for (const periods of daySchedules.values()) {
      periods.sort((a, b) => a - b);
      let consecutiveCount = 1;
      for (let i = 1; i < periods.length; i++) {
        if (periods[i] === periods[i-1] + 1) {
          consecutiveCount++;
          if (consecutiveCount > 3) return false;
        } else {
          consecutiveCount = 1;
        }
      }
    }
  }

  return true;
}
