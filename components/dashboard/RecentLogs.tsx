'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { Card, CardContent } from '@/components/ui/Card';
import { format } from 'date-fns';
import { Activity } from 'lucide-react';

export function RecentLogs() {
    const logs = useLiveQuery(() =>
        db.logs.orderBy('timestamp').reverse().limit(5).toArray()
    );

    if (!logs) return <div className="text-muted-foreground text-sm">Loading logs...</div>;

    if (logs.length === 0) {
        return (
            <Card className="bg-muted/40 border-dashed">
                <CardContent className="flex flex-col items-center justify-center py-8 text-center text-muted-foreground space-y-2">
                    <Activity className="h-8 w-8 opacity-50" />
                    <p>No logs yet. Track your first poop!</p>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="space-y-3">
            {logs.map((log) => (
                <Card key={log.id} className="overflow-hidden">
                    <CardContent className="p-4 flex items-center justify-between">
                        <div className="flex flex-col">
                            <span className="font-semibold">Type {log.type}</span>
                            <span className="text-xs text-muted-foreground">
                                {format(new Date(log.timestamp), 'MMM d, h:mm a')}
                            </span>
                        </div>
                        <div className="flex gap-2 text-xs">
                            <span className="px-2 py-1 bg-secondary rounded-full">
                                {log.effort}
                            </span>
                            {log.symptoms.length > 0 && (
                                <span className="px-2 py-1 bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400 rounded-full">
                                    {log.symptoms.length} symptoms
                                </span>
                            )}
                        </div>
                    </CardContent>
                </Card>
            ))}
        </div>
    );
}
