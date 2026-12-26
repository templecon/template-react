// expect oxlint: react-hooks(rules-of-hooks), react-hooks(exhaustive-deps), tailwindcss(no-conflicting-classes), tailwindcss(no-unknown-classes)
import { useEffect, useState } from "react";

export function Canary({ enabled, id }: { enabled: boolean; id: string }) {
    const [value, setValue] = useState(0);
    if (enabled) {
        useState(0);
    }
    useEffect(() => {
        setValue(id.length);
    }, []);
    return <p className="not-a-tailwind-class p-2 p-4">{value}</p>;
}
