// A2 — Du HTML au JSX
//
// HTML de départ :
//   <label for="email" class="label">Email</label>
//   <input id="email" type="email" tabindex="0" onclick="track()">
//   <!-- TODO : message d'aide -->
//   <p style="color: red; font-weight: bold">Champ requis</p>
//
// 7 changements :
// 1. for          → htmlFor
// 2. class        → className
// 3. tabindex="0" → tabIndex={0} (camelCase, et un nombre)
// 4. onclick="track()" → onClick={onTrack} : on passe une fonction, on ne l'appelle pas
// 5. <input>      → <input /> : toute balise se ferme
// 6. <!-- -->     → {/* */}
// 7. style="…"    → style={{ … }} : un objet JS, propriétés en camelCase (fontWeight)
// + 8e, gratuit : trois éléments frères → un parent unique, ici un Fragment <>…</>

interface EmailFieldProps {
  onTrack: () => void;
}

export function EmailField({ onTrack }: EmailFieldProps) {
  return (
    <>
      <label htmlFor="email" className="label">
        Email
      </label>
      <input id="email" type="email" tabIndex={0} onClick={onTrack} />
      {/* TODO : message d'aide */}
      <p style={{ color: "red", fontWeight: "bold" }}>Champ requis</p>
    </>
  );
}
