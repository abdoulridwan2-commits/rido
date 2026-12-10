// Champ.jsx : un champ de formulaire réutilisable (étiquette + zone de saisie + erreur).
// Entrées (props) : id, label, value, onChange, erreur (texte ou rien), et quelques réglages.
// Sortie : le champ affiché, avec son message d'erreur s'il y en a un.
export default function Champ({
  id,
  label,
  type = "text",
  value,
  onChange,
  placeholder,
  erreur,
  inputMode,
  autoComplete,
}) {
  return (
    <div>
      {/* htmlFor relie l'étiquette à la zone de saisie : cliquer sur le texte active le champ */}
      <label htmlFor={id} className="text-base font-semibold text-nuit">
        {label}
      </label>
      <input
        id={id}
        type={type}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        inputMode={inputMode}
        autoComplete={autoComplete}
        aria-invalid={erreur ? "true" : "false"}
        aria-describedby={erreur ? `${id}-erreur` : undefined}
        className={`mt-1 w-full min-h-12 rounded-xl border-2 bg-white px-3 text-lg focus:outline-none ${
          erreur ? "border-laterite" : "border-sable focus:border-feuille"
        }`}
      />
      {/* role="alert" : les lecteurs d'écran annoncent l'erreur dès qu'elle apparaît */}
      {erreur && (
        <p
          id={`${id}-erreur`}
          role="alert"
          className="mt-1 text-base font-semibold text-laterite"
        >
          {erreur}
        </p>
      )}
    </div>
  );
}
