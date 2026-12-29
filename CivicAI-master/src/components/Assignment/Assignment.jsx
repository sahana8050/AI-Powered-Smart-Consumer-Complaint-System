import { useState } from 'react';

// DEMO officers: replace these names and numbers with your own.
export const LEADERS = {
    'Roads (PWD)': [
        { name: 'Demo Officer Ravi', phone: '00000 00001' },
        { name: 'Demo Officer Meena', phone: '00000 00002' },
    ],
    Sanitation: [
        { name: 'Demo Officer Suresh', phone: '00000 00003' },
        { name: 'Demo Officer Lakshmi', phone: '00000 00004' },
    ],
    Electrical: [
        { name: 'Demo Officer Imran', phone: '00000 00005' },
        { name: 'Demo Officer Kavya', phone: '00000 00006' },
    ],
    'Water Supply': [
        { name: 'Demo Officer Manoj', phone: '00000 00007' },
        { name: 'Demo Officer Divya', phone: '00000 00008' },
    ],
};

const KEY = 'civicai_assignments';

function readAll() {
    try {
        return JSON.parse(localStorage.getItem(KEY) || '{}');
    } catch {
        return {};
    }
}

export const getAssignment = (id) => readAll()[id] || null;

function guessDepartment(department = '') {
    const d = department.toLowerCase();
    if (d.includes('sanit')) return 'Sanitation';
    if (d.includes('electr')) return 'Electrical';
    if (d.includes('water')) return 'Water Supply';
    return 'Roads (PWD)';
}

const fieldStyle = { width: '100%', padding: '8px', margin: '6px 0', borderRadius: '8px', border: '1px solid var(--border-color)' };

export default function AssignmentCard({ complaint, isAdmin, onAssigned }) {
    const id = complaint.incident_id || complaint.id;
    const [assigned, setAssigned] = useState(() => getAssignment(id));
    const [department, setDepartment] = useState(() => assigned?.department || guessDepartment(complaint.department));
    const [choosing, setChoosing] = useState(false);
    const citizenPhone = complaint.user_phone || complaint.userPhone;

    const assign = (leader) => {
        const record = { ...leader, department };
        localStorage.setItem(KEY, JSON.stringify({ ...readAll(), [id]: record }));
        setAssigned(record);
        setChoosing(false);
        onAssigned();
    };

    return (
        <div className="card" style={{ marginBottom: 'var(--space-md)' }}>
            {isAdmin && (
                <p className="text-sm">Citizen: <strong>{complaint.user_name || 'Unknown'}</strong><br />Phone: <strong>{citizenPhone || 'Not available'}</strong></p>
            )}
            <h3 className="sidebar-title" style={{ marginTop: '8px' }}>Assigned to</h3>
            {assigned ? (
                <p className="text-sm"><strong>{assigned.name}</strong><br />{assigned.phone}<br />{assigned.department}</p>
            ) : (
                <p className="text-sm text-muted">Not assigned yet</p>
            )}
            {isAdmin && !choosing && (
                <button className="btn btn-primary btn-sm" onClick={() => setChoosing(true)}>{assigned ? 'Change' : 'Assign'}</button>
            )}
            {isAdmin && choosing && (
                <div>
                    <select style={fieldStyle} value={department} onChange={(e) => setDepartment(e.target.value)}>
                        {Object.keys(LEADERS).map((d) => <option key={d}>{d}</option>)}
                    </select>
                    {LEADERS[department].map((leader) => (
                        <button key={leader.name} className="btn btn-secondary" style={fieldStyle} onClick={() => assign(leader)}>
                            {leader.name} · {leader.phone}
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
