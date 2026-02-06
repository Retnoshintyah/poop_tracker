'use client';

import { useLiveQuery } from 'dexie-react-hooks';
import { db } from '@/lib/db';
import { Button } from '@/components/ui/Button';
import { Card, CardContent } from '@/components/ui/Card';
import { ChevronLeft, Download, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { useRouter } from 'next/navigation';

export default function HistoryPage() {
    const router = useRouter();
    const logs = useLiveQuery(() => db.logs.orderBy('timestamp').reverse().toArray());

    const handleExport = () => {
        if (!logs) return;

        const dataStr = JSON.stringify(logs, null, 2);
        const blob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(blob);

        const a = document.createElement('a');
        a.href = url;
        a.download = `poop-tracker-export-${format(new Date(), 'yyyy-MM-dd')}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
    };

    /* Optional: Delete capability */
    const handleDelete = async (id?: number) => {
        if (id && confirm('Are you sure you want to delete this log?')) {
            await db.logs.delete(id);
        }
    };

    return (
        <div className="container mx-auto max-w-lg min-h-screen p-4 pb-24 space-y-6">
            <header className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon" onClick={() => router.back()}>
                        <ChevronLeft className="h-5 w-5" />
                    </Button>
                    <h1 className="text-xl font-bold">History</h1>
                </div>
                <Button variant="outline" size="sm" onClick={handleExport} disabled={!logs?.length}>
                    <Download className="mr-2 h-4 w-4" />
                    Export JSON
                </Button>
            </header>

            {!logs ? (
                <div className="text-center py-10 text-muted-foreground">Loading...</div>
            ) : logs.length === 0 ? (
                <div className="text-center py-10 text-muted-foreground">No history found.</div>
            ) : (
                <div className="space-y-4">
                    {logs.map((log) => (
                        <Card key={log.id}>
                            <CardContent className="p-4 flex flex-col gap-2">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <div className="font-semibold">Type {log.type}</div>
                                        <div className="text-sm text-muted-foreground">
                                            {format(new Date(log.timestamp), 'MMM d, yyyy h:mm a')}
                                        </div>
                                    </div>
                                    <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-destructive" onClick={() => handleDelete(log.id)}>
                                        <Trash2 className="h-4 w-4" />
                                    </Button>
                                </div>

                                <div className="flex flex-wrap gap-2 text-xs">
                                    <span className="bg-secondary px-2 py-1 rounded-md">{log.amount}</span>
                                    <span className="bg-secondary px-2 py-1 rounded-md">{log.effort}</span>
                                    {log.symptoms.map(s => (
                                        <span key={s} className="bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-300 px-2 py-1 rounded-md">
                                            {s}
                                        </span>
                                    ))}
                                </div>

                                {log.note && (
                                    <div className="mt-2 text-sm bg-muted/50 p-2 rounded italic">
                                        "{log.note}"
                                    </div>
                                )}
                            </CardContent>
                        </Card>
                    ))}
                </div>
            )}
        </div>
    );
}
