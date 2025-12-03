export default function ValidationErrors({ errors = {} }) {
    return Object.keys(errors).length > 0 ? (
        <div className="mb-4">
            <div className="font-medium text-red-600">Ada kesalahan input:</div>
            <ul className="mt-2 list-disc list-inside text-sm text-red-600">
                {Object.keys(errors).map((key) => (
                    <li key={key}>{errors[key]}</li>
                ))}
            </ul>
        </div>
    ) : null;
}
