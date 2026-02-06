import { cn } from "@/components/ui/Button";

interface BristolScaleSelectorProps {
    value: number;
    onChange: (value: 1 | 2 | 3 | 4 | 5 | 6 | 7) => void;
}

const BRISTOL_TYPES = [
    { value: 1, label: 'Type 1', desc: 'Separate hard lumps', emoji: '🪨' },
    { value: 2, label: 'Type 2', desc: 'Lumpy sausage', emoji: '🥜' },
    { value: 3, label: 'Type 3', desc: 'Sausage with cracks', emoji: '🌭' },
    { value: 4, label: 'Type 4', desc: 'Smooth sausage', emoji: '🐍' },
    { value: 5, label: 'Type 5', desc: 'Soft blobs', emoji: '☁️' },
    { value: 6, label: 'Type 6', desc: 'Mushy consistency', emoji: '🍦' },
    { value: 7, label: 'Type 7', desc: 'Liquid consistency', emoji: '🌊' },
] as const;

export function BristolScaleSelector({ value, onChange }: BristolScaleSelectorProps) {
    return (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
            {BRISTOL_TYPES.map((type) => (
                <button
                    key={type.value}
                    type="button"
                    onClick={() => onChange(type.value as any)}
                    className={cn(
                        "flex flex-col items-center justify-center rounded-xl border p-4 transition-all hover:bg-muted/50",
                        value === type.value
                            ? "border-primary bg-primary/5 ring-2 ring-primary"
                            : "bg-card"
                    )}
                >
                    <span className="text-4xl mb-2" role="img" aria-label={type.label}>
                        {type.emoji}
                    </span>
                    <span className="font-semibold text-sm">{type.label}</span>
                    <span className="text-xs text-muted-foreground text-center line-clamp-2">
                        {type.desc}
                    </span>
                </button>
            ))}
        </div>
    );
}
