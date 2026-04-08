
"use client";

import { useState } from 'react';
import { CSP, Assignment } from '@/lib/csp/CSP';
import { VARIABLES, SLOTS, DAYS, GROUPS, Variable, Slot } from '@/lib/csp/data';
import { createOverlapConstraints, checkConsecutiveConstraint } from '@/lib/csp/Constraints';
import { backtrack ,ac3 } from '@/lib/csp/Algorithms';

export default function Home() {
  const [assignment, setAssignment] = useState<Assignment | null>(null);
  const [status, setStatus] = useState<'idle' | 'solving' | 'success' | 'failed'>('idle');
  const [selectedGroup, setSelectedGroup] = useState<string>('G1');
  const [generationTime, setGenerationTime] = useState<number | null>(null);

  const solve = () => {
    setStatus('solving');
    const start = performance.now();
    
    setTimeout(() => {
      const csp = new CSP(VARIABLES, SLOTS);
      const overlapConstraints = createOverlapConstraints();
      overlapConstraints.forEach(c => csp.addConstraint(c));
      csp.addGlobalConstraint(checkConsecutiveConstraint);

      const result = backtrack(csp, new Map());
      const end = performance.now();
  
      if (result) {
        setAssignment(result);
        setStatus('success');
        setGenerationTime(Math.round(end - start));
      } else {
        setStatus('failed');
      }
    }, 100);
  };

  const getSessionAt = (day: string, period: number, groupId: string) => {
    if (!assignment) return null;
    
    for (const [varId, slotId] of assignment.entries()) {
      const variable = VARIABLES.find(v => v.id === varId);
      const slot = SLOTS.find(s => s.id === slotId);
      
      if (slot?.day === day && slot?.period === period && variable?.groupIds.includes(groupId)) {
        return variable;
      }
    }
    return null;
  };

  return (
    <div className="container">
      <header>
        <div className="logo-area">
          <div className="logo-wrapper">
            <img src="/logo-estin.svg" alt="ESTIN Logo" className="logo-img" />
          </div>
          <div className="brand-name">ESTIN TIMETABLE</div>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          {status === 'success' && generationTime && (
            <span style={{ color: 'var(--success)', fontSize: '0.85rem', fontWeight: 600 }}>
              ✓ Generated in {generationTime}ms
            </span>
          )}
          <button className="accent" onClick={solve} disabled={status === 'solving'}>
            {status === 'solving' ? 'Solvant...' : 'Generate New Timetable'}
          </button>
        </div>
      </header>

      <div className="controls">
        <label style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--text-muted)' }}>VIEW FOR:</label>
        <div style={{ display: 'flex', gap: '0.5rem' }}>
          {GROUPS.map(g => (
            <button 
              key={g.id} 
              className={`outline ${selectedGroup === g.id ? 'active' : ''}`}
              onClick={() => setSelectedGroup(g.id)}
            >
              Section {g.id}
            </button>
          ))}
        </div>
      </div>

      <div className="timetable-wrapper">
        <div className="timetable-grid">
          {/* Header Row */}
          <div className="cell header-cell" style={{ height: '50px' }}>Day \ Slot</div>
          {DAYS.map(day => (
            <div key={day} className="cell header-cell">{day}</div>
          ))}

          {/* Slots Rows */}
          {[1, 2, 3, 4, 5].map(period => (
            <div key={`row-${period}`} style={{ display: 'contents' }}>
              <div className="cell side-cell">
                <span style={{ fontSize: '0.8rem' }}>Slot {period}</span>
              </div>
              {DAYS.map(day => {
                const session = getSessionAt(day, period, selectedGroup);
                const isTueAfternoon = day === 'Tuesday' && period > 3;
                
                return (
                  <div key={`${day}-${period}`} className={`cell ${isTueAfternoon ? 'tuesday-off' : ''}`}>
                    {session ? (
                      <div className={`session session-${session.type.toLowerCase()}`}>
                        <div className="session-title">{session.courseName}</div>
                        <div className="session-info">{session.type}</div>
                        <div className="session-info" style={{ fontWeight: 600, marginTop: 'auto' }}>
                          <span style={{ opacity: 0.6 }}>Teacher:</span> {session.teacherId}
                        </div>
                      </div>
                    ) : (
                      <div className="free-slot">
                        {isTueAfternoon ? 'Reserved' : 'Available'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>

      <footer style={{ marginTop: '2rem', display: 'flex', gap: '1.5rem', justifyContent: 'flex-start', padding: '1rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            <div style={{ width: '12px', height: '12px', background: 'var(--primary)', borderLeft: '3px solid var(--primary)' }}></div>
            <span>Lecture (Amphi)</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            <div style={{ width: '12px', height: '12px', background: '#FEF2F2', borderLeft: '3px solid var(--accent)' }}></div>
            <span>TD Session</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
            <div style={{ width: '12px', height: '12px', background: '#ECFDF5', borderLeft: '3px solid var(--success)' }}></div>
            <span>TP Session</span>
          </div>
      </footer>
    </div>
  );
}
