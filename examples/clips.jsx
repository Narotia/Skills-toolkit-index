// Source for the Remotion example clips in this folder.
import React from "react";
import {registerRoot, Composition, AbsoluteFill, useCurrentFrame, interpolate, spring} from "remotion";
const font = {fontFamily: "Helvetica, Arial, sans-serif", fontWeight: 800};
const clamp = {extrapolateLeft: "clamp", extrapolateRight: "clamp"};
const pop = (frame, delay) => spring({frame: frame - delay, fps: 30, config: {damping: 13}});

const Captions = () => {
  const f = useCurrentFrame();
  const words = ["Start", "with", "one", "good", "idea"];
  const now = Math.min(words.length - 1, Math.floor(f / 20));
  return (
    <AbsoluteFill style={{background: "linear-gradient(#f6b26b,#d9653b)"}}>
      <svg viewBox="0 0 640 360">
        <path d="M170 360C170 270 240 245 320 245S470 270 470 360Z" fill="#1f5f5b" />
        <circle cx="320" cy="165" r="72" fill="#8d5133" />
        <path d="M246 165C240 80 400 80 394 165C375 120 300 118 246 165Z" fill="#2c1809" />
        <circle cx="296" cy="168" r="6" /><circle cx="344" cy="168" r="6" />
        <ellipse cx="320" cy="198" rx="17" ry={3 + 7 * Math.abs(Math.sin(f / 3))} fill="#4a1c10" />
      </svg>
      <div style={{...font, position: "absolute", bottom: 26, width: "100%", textAlign: "center", fontSize: 46}}>
        {words.map((w, i) => (
          <span key={w} style={{margin: "0 5px", padding: "2px 9px", borderRadius: 10, color: i === now ? "#2c1809" : "#fff", background: i === now ? "#ffd84d" : "rgba(44,24,9,.75)"}}>{w}</span>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const Route = () => {
  const f = useCurrentFrame();
  const t = interpolate(f, [8, 85], [0, 1], clamp);
  const d = "M95 265C190 110 270 330 360 200S480 90 550 100";
  return (
    <AbsoluteFill style={{background: "#a9d6d5"}}>
      <svg viewBox="0 0 640 360" style={{transform: `scale(${1 + t * 0.1})`}}>
        <path d="M-10 170C80 90 160 150 250 90S480 10 650 40V330C520 350 440 290 330 330S90 380 -10 330Z" fill="#fbf3dd" />
        <path d="M150 380C210 280 310 270 300 180S400 60 390 -10" stroke="#a9d6d5" strokeWidth="20" fill="none" />
        <path d={d} stroke="#dcc9a3" strokeWidth="7" strokeDasharray="4 14" strokeLinecap="round" fill="none" />
        <path d={d} pathLength="1" stroke="#a5360f" strokeWidth="9" strokeLinecap="round" strokeDasharray={`${t} 1`} fill="none" />
        <circle cx="95" cy="265" r="13" fill="#1f5f5b" /><circle cx="550" cy="100" r={13 + 6 * pop(f, 84)} fill="#a5360f" />
        <text x="60" y="312" fontSize="26" style={font}>Warehouse</text><text x="488" y="152" fontSize="26" style={font}>Your door</text>
      </svg>
    </AbsoluteFill>
  );
};

const Scene = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#1f5f5b"}}>
      <svg viewBox="0 0 640 360">
        <circle cx="500" cy={330 - 160 * pop(f, 0)} r="92" fill="#ffd84d" />
        <path d="M0 360L190 190L330 300L450 215L640 360Z" fill="#a5360f" />
        <path d="M0 360V310C160 260 320 350 640 290V360Z" fill="#2c1809" />
      </svg>
      <div style={{...font, position: "absolute", left: 44, top: 44, color: "#fffaf2", fontSize: 58, lineHeight: 1.05}}>
        {["Morning", "in the hills"].map((x, i) => <div key={x} style={{opacity: 0.25 + 0.75 * pop(f, 6 + i * 10), transform: `translateX(${(1 - pop(f, 6 + i * 10)) * 60}px)`}}>{x}</div>)}
      </div>
    </AbsoluteFill>
  );
};

const Chart = () => {
  const f = useCurrentFrame();
  return (
    <AbsoluteFill style={{background: "#fffaf2", padding: 34, color: "#2c1809", ...font}}>
      <div style={{fontSize: 34}}>Orders per day</div>
      <div style={{display: "flex", gap: 24, alignItems: "flex-end", flex: 1}}>
        {[["Mon", 40], ["Tue", 62], ["Wed", 55], ["Thu", 88], ["Fri", 120]].map(([day, n], i) => (
          <div key={day} style={{flex: 1, textAlign: "center", fontSize: 22}}>
            {Math.round(n * Math.min(1, pop(f, i * 7)))}
            <div style={{height: 10 + n * 1.35 * pop(f, i * 7), background: i === 4 ? "#a5360f" : "#f0b05f", borderRadius: "8px 8px 0 0"}} />
            {day}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

const clips = {captions: Captions, map: Route, scene: Scene, chart: Chart};
registerRoot(() => <>{Object.entries(clips).map(([id, C]) => <Composition key={id} id={id} component={C} durationInFrames={110} fps={30} width={640} height={360} />)}</>);
