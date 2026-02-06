import Dexie, { type EntityTable } from 'dexie';

export interface PoopLog {
    id?: number; // Auto-incremented primary key
    timestamp: number; // Event time (unix ms)
    type: 1 | 2 | 3 | 4 | 5 | 6 | 7; // Bristol Stool Scale
    amount: 'Small' | 'Medium' | 'Large';
    effort: 'Easy' | 'Normal' | 'Strained';
    symptoms: string[]; // e.g. ['Bloating', 'Pain']
    note: string;
    createdAt: number; // Creation time (unix ms)
}

const db = new Dexie('PoopTrackerDB') as Dexie & {
    logs: EntityTable<PoopLog, 'id'>;
};

db.version(1).stores({
    logs: '++id, timestamp, type, amount, effort, *symptoms, createdAt'
});

export { db };
