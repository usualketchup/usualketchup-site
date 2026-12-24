// First-visit intro. Pure CSS, server-rendered on top of the real page, so the
// content underneath is already loaded and indexable. Skipped on repeat visits in
// the same session and for people who prefer reduced motion.
const lines = [
  { cmd: "asking who uses it", tag: "PEOPLE" },
  { cmd: "mapping the workflow", tag: "PROCESS" },
  { cmd: "checking the system", tag: "TECHNOLOGY" },
];

export default function BootScreen() {
  return (
    <div className="boot" aria-hidden="true">
      <div className="boot-inner">
        <div className="boot-head">
          <span>Ujwal Kashyap</span>
          <span className="boot-dim">// boot sequence</span>
        </div>
        <div className="boot-lines">
          {lines.map((l, i) => (
            <div className="boot-line" key={l.tag} style={{ animationDelay: `${0.12 + i * 0.22}s` }}>
              <span className="boot-dim">&gt;</span> {l.cmd}
              <span className="boot-dots" />
              <span className="boot-tag">{l.tag}</span>
              <span className="boot-ok" style={{ animationDelay: `${0.32 + i * 0.22}s` }}>ready</span>
            </div>
          ))}
        </div>
        <div className="boot-venn">
          <span className="bc b1" />
          <span className="bc b2" />
          <span className="bc b3" />
          <span className="bdot" />
        </div>
        <div className="boot-bar"><span /></div>
      </div>
    </div>
  );
}
