'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { db } from '@/lib/db';
import { Button, cn } from '@/components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Textarea } from '@/components/ui/Textarea';
import { BristolScaleSelector } from '@/components/log/BristolScaleSelector';
import { SymptomSelector } from '@/components/log/SymptomSelector';
import { ChevronLeft, Save } from 'lucide-react';
import { format } from 'date-fns';

export default function LogPage() {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);

    const [type, setType] = useState<1 | 2 | 3 | 4 | 5 | 6 | 7>(4);
    const [amount, setAmount] = useState<'Small' | 'Medium' | 'Large'>('Medium');
    const [effort, setEffort] = useState<'Easy' | 'Normal' | 'Strained'>('Normal');
    const [symptoms, setSymptoms] = useState<string[]>([]);
    const [note, setNote] = useState('');
    // Use timestamp for when the event occurred, default to now
    const [date, setDate] = useState(format(new Date(), "yyyy-MM-dd'T'HH:mm"));

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitting(true);

        try {
            await db.logs.add({
                timestamp: new Date(date).getTime(),
                type,
                amount,
                effort,
                symptoms,
                note,
                createdAt: Date.now(),
            });
            router.push('/');
        } catch (err) {
            console.error('Failed to save log:', err);
            // In a real app we'd show a toast here
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="container mx-auto max-w-lg p-4 pb-24 space-y-6">
            <div className="flex items-center gap-4">
                <Button variant="ghost" size="icon" onClick={() => router.back()}>
                    <ChevronLeft className="h-5 w-5" />
                </Button>
                <h1 className="text-2xl font-bold">Log Poop</h1>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
                {/* Date/Time */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">When?</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <input
                            type="datetime-local"
                            value={date}
                            onChange={(e) => setDate(e.target.value)}
                            className="w-full rounded-md border border-input bg-background px-3 py-2 text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                        />
                    </CardContent>
                </Card>

                {/* Bristol Scale */}
                <section className="space-y-3">
                    <h3 className="text-lg font-semibold ml-1">Type (Bristol Scale)</h3>
                    <BristolScaleSelector value={type} onChange={setType} />
                </section>

                {/* Amount & Effort */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Amount</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-2">
                                {(['Small', 'Medium', 'Large'] as const).map((opt) => (
                                    <button
                                        key={opt}
                                        type="button"
                                        onClick={() => setAmount(opt)}
                                        className={cn(
                                            "w-40 rounded-md py-2 border text-sm font-medium transition-colors",
                                            amount === opt ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
                                        )}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader className="pb-3">
                            <CardTitle className="text-base">Effort</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="flex flex-col gap-2">
                                {(['Easy', 'Normal', 'Strained'] as const).map((opt) => (
                                    <button
                                        key={opt}
                                        type="button"
                                        onClick={() => setEffort(opt)}
                                        className={cn(
                                            "w-40 rounded-md py-2 border text-sm font-medium transition-colors",
                                            effort === opt ? "bg-primary text-primary-foreground border-primary" : "hover:bg-muted"
                                        )}
                                    >
                                        {opt}
                                    </button>
                                ))}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                {/* Symptoms */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Symptoms</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <SymptomSelector value={symptoms} onChange={setSymptoms} />
                    </CardContent>
                </Card>

                {/* Notes */}
                <Card>
                    <CardHeader>
                        <CardTitle className="text-lg">Notes</CardTitle>
                    </CardHeader>
                    <CardContent>
                        <Textarea
                            placeholder="Any other details? Food triggers?"
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            rows={3}
                        />
                    </CardContent>
                </Card>

                {/* Submit */}
                <Button
                    type="submit"
                    disabled={isSubmitting}
                    size="lg"
                    className="w-full h-14 text-lg shadow-lg fixed bottom-6 left-4 right-4 max-w-[calc(32rem-2rem)] mx-auto z-40"
                >
                    <Save className="mr-2 h-5 w-5" />
                    {isSubmitting ? 'Saving...' : 'Save Log'}
                </Button>

                {/* Spacer for fixed button */}
                <div className="h-16" />
            </form>
        </div>
    );
}
