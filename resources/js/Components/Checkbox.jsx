export default function Checkbox({ name, value, checked, onChange }) {
    return (
        <input
            type="checkbox"
            name={name}
            value={value}
            checked={checked}
            onChange={(e) => onChange(e)}
            className="rounded border-gray-300 text-indigo-600 shadow-sm focus:ring-indigo-500"
        />
    );
}
