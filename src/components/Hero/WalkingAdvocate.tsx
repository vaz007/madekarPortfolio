/** An original miniature: a woman advocate in coat, bands and saree. Decorative; CSS drives the walk. */
/** Closing line of the sequence. */
const VERDICT = 'Justice served.';

function Leg({ side }: { side: 'near' | 'far' }) {
  return (
    <g className={`wk-leg wk-${side}`}>
      <path d="M52 150h18l-2 52h-14z" fill={side === 'near' ? '#2A3D58' : '#1D2C43'} />
      <path d="M52 200h17c9 1 16 5 16 11H52z" fill="#0A1220" />
    </g>
  );
}

function Arm({ side }: { side: 'near' | 'far' }) {
  const coat = side === 'near' ? '#1B2638' : '#0E1727';
  return (
    <g className={`wk-arm wk-${side}`}>
      <path d="M53 90c8-5 17-1 17 8l2 42c0 8-14 9-15 1l-5-38z" fill={coat} />
      <circle cx="65" cy="146" r="7.5" fill="#B9825F" />
    </g>
  );
}

const SKIN = '#C8926C';

/** Seen from behind, walking away towards the lit doorway. */
function BackView() {
  return (
    <g className="wk-view wk-back">
      <path className="wk-step wk-near" d="M46 190h13v22c0 5-13 5-13 0z" fill="#0A1220" />
      <path className="wk-step wk-far" d="M66 190h13v22c0 5-13 5-13 0z" fill="#0A1220" />
      <g className="wk-body">
        <path d="M42 126h40l9 68c-18 7-40 7-58 0z" fill="#E9E2D2" />
        <path d="M34 193c18 7 38 7 56 0" stroke="#A58B61" strokeWidth="4" fill="none" />
        <path d="M40 88c14-10 30-10 44 0l8 66c-20 8-40 8-60 0z" fill="#16202F" />
        <path d="M40 94l-8 46c0 8 11 9 13 1l5-40zM84 94l8 46c0 8-11 9-13 1l-5-40z" fill="#1B2638" />
        <path d="M62 92v62" stroke="#0E1727" strokeWidth="2" />
        <circle cx="62" cy="54" r="31" fill="#1F1614" />
        <circle cx="62" cy="70" r="14" fill="#171110" />
        <path d="M42 34c10-11 28-13 40-2" stroke="#4A3830" strokeWidth="3" fill="none" strokeLinecap="round" />
      </g>
    </g>
  );
}

/** Facing the visitor in the light, file held high. */
function WinView() {
  return (
    <g className="wk-view wk-win">
      <path d="M46 190h13v22H43c0-6 3-9 3-9zM66 190h13v13s3 3 3 9H66z" fill="#0A1220" />
      <path d="M42 126h40l9 68c-18 7-40 7-58 0z" fill="#E9E2D2" />
      <path d="M62 130v66M76 132l4 60" stroke="#A58B61" strokeWidth="1.6" fill="none" />
      <path d="M40 88c14-10 30-10 44 0l8 66c-20 8-40 8-60 0z" fill="#16202F" />
      <path d="M55 82h14l-4 26h-6z" fill="#FFFFFF" />
      <path d="M40 94l-10 44c0 8 11 10 13 2l7-38z" fill="#1B2638" />
      <circle cx="36" cy="144" r="7.5" fill="#B9825F" />
      <path d="M80 92l26-46c5-7 15-2 11 6L92 108z" fill="#1B2638" />
      <circle cx="113" cy="44" r="8" fill="#B9825F" />
      <g transform="rotate(14 116 22)">
        <rect x="102" y="4" width="28" height="36" rx="2" fill="#8C3B32" />
        <path d="M108 16h16M108 23h12" stroke="#E9E2D2" strokeWidth="2.5" />
      </g>
      <circle cx="62" cy="52" r="31" fill={SKIN} />
      <path d="M31 56C28 24 50 16 62 18c22 0 34 16 31 40-10-4-20-12-28-24-8 14-20 20-34 22z" fill="#1F1614" />
      <path d="M45 56q5-6 10 0M69 56q5-6 10 0" stroke="#171110" strokeWidth="3" fill="none" strokeLinecap="round" />
      <path d="M51 67q11 13 22 0z" fill="#7A3F33" />
    </g>
  );
}

export function WalkingAdvocate() {
  return (
    <div className="walk" aria-hidden="true">
      <p className="wk-verdict">{VERDICT}</p>
      <div className="wk-glow" />
      <div className="wk-track">
        <svg viewBox="0 0 130 230" focusable="false">
          <g className="wk-view wk-side">
          <ellipse cx="62" cy="214" rx="40" ry="6" fill="#050C18" opacity=".55" />
        <path d="M46 212L-58 228h62l66-15z" fill="#050C18" opacity=".32" />
        <g className="wk-body">
          <Arm side="far" />
          <Leg side="far" />
          <Leg side="near" />
          <path d="M42 126h38l9 66c-16 7-38 8-55 1z" fill="#E9E2D2" />
          <path d="M62 128l-6 66M74 130l4 63" stroke="#A58B61" strokeWidth="1.6" fill="none" />
          <path d="M34 193c17 7 39 6 55-1" stroke="#A58B61" strokeWidth="4" fill="none" />
          <path d="M42 86c12-9 27-9 37 0l8 62c-18 9-37 9-52 0z" fill="#16202F" />
          <path d="M66 84l12 5-7 22z" fill="#F9F8F5" />
          <path d="M71 96l-4 24h6l2-23 3 22h6l-7-24z" fill="#FFFFFF" />
          <g className="wk-head">
            <circle cx="36" cy="55" r="15" fill="#171110" />
            <circle cx="62" cy="52" r="31" fill="#C8926C" />
            <path d="M31 57C27 24 51 14 70 18c17 4 26 17 24 31-12-1-24-7-31-17-4 13-14 21-25 24l-1 17z" fill="#1F1614" />
            <path d="M40 30c8-9 22-12 33-8" stroke="#4A3830" strokeWidth="3" fill="none" strokeLinecap="round" />
            <ellipse cx="75" cy="55" rx="3.2" ry="4.2" fill="#171110" />
            <ellipse cx="89" cy="54" rx="2.4" ry="3.8" fill="#171110" />
            <circle cx="76" cy="53.5" r="1.1" fill="#FFF" />
            <path d="M78 68c4 3 8 2 11-1" stroke="#7A3F33" strokeWidth="2" fill="none" strokeLinecap="round" />
            <circle cx="46" cy="64" r="2.6" fill="#D9C6A3" />
          </g>
          <path d="M44 112l30-6 6 30-30 7z" fill="#8C3B32" />
          <path d="M49 116l27-5" stroke="#E9E2D2" strokeWidth="2.5" />
          <Arm side="near" />
        </g>
</g>
          <BackView />
          <WinView />
        </svg>
      </div>
    </div>
  );
}
