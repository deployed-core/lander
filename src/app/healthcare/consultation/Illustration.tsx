import { Bell, Check, Clock3, Heart, Phone, Plus, Search, Users } from "lucide-react";
import s from "./consultation.module.css";

const blue = "var(--blue-500)";
const pale = "var(--blue-200)";

function Paper() {
  return (
    <>
      <rect x="43" y="19" width="85" height="64" rx="8" fill={pale} transform="rotate(-9 85 50)" />
      <rect x="48" y="16" width="88" height="63" rx="8" fill="white" />
    </>
  );
}

const scenes = [
  <g key="enquiries">
    <path d="M80 57V34q0-9 9-9h50q9 0 9 9v46l-15-11H89q-9 0-9-12Z" fill={pale} />
    <path d="M37 29q0-12 12-12h55q12 0 12 12v24q0 11-12 11H54L37 77Z" fill="white" />
    {[12,22,10,32,20,10,16,6].map((h,i) => (
      <path key={i} d={`M${52+i*7} ${40-h/2}v${h}`} stroke={blue} strokeWidth="3" />
    ))}
  </g>,
  <g key="follow-up">
    <Paper />
    <path d="M48 34h88M68 10v12m46-12v12" strokeWidth="3" />
    {[0,1,2,3,4,5,6,7].map(i=>(
      <rect key={i} x={61+(i%4)*17} y={43+Math.floor(i/4)*15} width="8" height="8" rx="2" stroke="none" fill={i===2 ? blue : pale} />
    ))}
  </g>,
  <g key="documentation">
    <rect x="43" y="15" width="72" height="65" rx="7" fill={pale} transform="rotate(-10 79 47)" />
    <rect x="54" y="10" width="75" height="74" rx="7" fill="white" />
    <Plus x="63" y="17" width="21" height="21" strokeWidth="4" stroke={blue} />
    <path d="M91 28h25M67 45h49M67 56h36M67 67h25" strokeWidth="3" stroke={pale} />
  </g>,
  <g key="monitoring">
    <Paper />
    <path d="M60 49h12l7-12 8 27 9-39 7 29 7-11 5 6h10" stroke={blue} strokeWidth="2.8" />
  </g>,
  <g key="capacity">
    {[0,1,2,3].map(i=>(
      <rect key={i} x={47+i*22} y={62-i*13} width="15" height={16+i*13} rx="3" fill={i===3 ? blue : "white"} />
    ))}
    <path d="M38 53l32-22 12 3 32-23m-15 1 15-1-3 14" stroke={blue} strokeWidth="2.5" />
  </g>,
  <g key="data">
    <Paper />
    <circle cx="78" cy="47" r="16" stroke={pale} strokeWidth="10" />
    <circle cx="78" cy="47" r="16" stroke={blue} strokeWidth="10" strokeDasharray="38 101" strokeLinecap="butt" transform="rotate(-90 78 47)" />
    <path d="M108 33h14m-14 10h14m-14 10h7" strokeWidth="3" stroke={pale} />
  </g>,
];
const badges = [Phone, Bell, Clock3, Heart, Users, Search];

export default function Illustration({ index }: { index: number }) {
  const Badge = badges[index];
  return (
    <svg className={s.scene} viewBox="0 0 180 100" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="91" cy="50" r="46" stroke={pale} strokeDasharray="2 5" />
      <path d="M20 32h8m-4-4v8m123-20h8m-4-4v8" stroke="var(--blue-300)" />
      {scenes[index]}
      <g className={s.badge}>
        <circle cx="130" cy="67" r="19" fill={blue} stroke="white" strokeWidth="2" />
        <Badge x="120" y="57" width="20" height="20" color="white" />
      </g>
    </svg>
  );
}
