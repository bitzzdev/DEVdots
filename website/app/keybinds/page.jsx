import { KEYBIND_GROUPS, SIM_KEYBINDS_NOTE } from '../../src/lib/keybinds';
import { IS_PUBLIC } from '../../src/lib/site';

export const metadata = {
  title: 'Keybinds · DEVdots',
  description:
    'The full Hyprland keybind table from hypr/keybinds.lua, mirrored on the DEVdots website.',
  robots: IS_PUBLIC ? { index: true, follow: true } : { index: false, follow: false },
};

export default function KeybindsPage() {
  return (
    <div className="container">
      <section>
        <div className="section-title">/KEYBINDS</div>
        <p>Transcribed from <code>hypr/keybinds.lua</code>. SUPER is the Super key.</p>
        <p className="dim">{SIM_KEYBINDS_NOTE}</p>
      </section>
      {KEYBIND_GROUPS.map((group) => (
        <section key={group.title}>
          <h2 className="section-title">{group.title}</h2>
          <table className="kb">
            <thead>
              <tr>
                <th>Bind</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {group.binds.map(([bind, action]) => (
                <tr key={bind}>
                  <td className="bind">{bind}</td>
                  <td>{action}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      ))}
    </div>
  );
}
