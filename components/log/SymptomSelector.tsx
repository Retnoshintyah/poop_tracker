import { cn } from "@/components/ui/Button";

interface SymptomSelectorProps {
    value: string[];
    onChange: (value: string[]) => void;
}

const SYMPTOMS = [
    'Bloating',
    'Stomach Pain',
    'Blood',
    'Urgency',
    'Incomplete',
    'Nausea',
    'Gas',
    'Constipation'
];

export function SymptomSelector({ value, onChange }: SymptomSelectorProps) {
    const toggleSymptom = (symptom: string) => {
        if (value.includes(symptom)) {
            onChange(value.filter((s) => s !== symptom));
        } else {
            onChange([...value, symptom]);
        }
    };

    return (
        <div className="flex flex-wrap gap-2">
            {SYMPTOMS.map((symptom) => (
                <button
                    key={symptom}
                    type="button"
                    onClick={() => toggleSymptom(symptom)}
                    className={cn(
                        "rounded-full border px-4 py-2 text-sm font-medium transition-colors",
                        value.includes(symptom)
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background text-foreground hover:bg-muted"
                    )}
                >
                    {symptom}
                </button>
            ))}
        </div>
    );
}
