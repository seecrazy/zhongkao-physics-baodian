import { C } from './helpers';
import type { DiagramDef } from './types';

export const powerHomeDiagrams: Record<string, DiagramDef> = {
  'power-heating-gears': {
    title: '加热挡与保温挡：开关与 R₂ 并联，S 闭合时 R₂ 被短路总电阻最小功率最大，S 断开时两电阻串联总电阻变大功率变小',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="334" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="${C.redDeep}">S 闭合：加热挡（1100 W）</text>
      <text x="183" y="56" text-anchor="middle" font-size="12.5" fill="${C.muted}">R₂ 被短路，只有 R₁ 工作，总电阻最小</text>
      <line x1="62" y1="102" x2="140" y2="102" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="220" y1="102" x2="302" y2="102" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="302" y1="102" x2="302" y2="210" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="62" y1="102" x2="62" y2="134" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="62" y1="178" x2="62" y2="210" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="62" cy="156" r="21" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <text x="62" y="161" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">220V</text>
      <text x="62" y="240" text-anchor="middle" font-size="12" fill="${C.muted}">U 不变</text>
      <rect x="140" y="90" width="80" height="24" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.2" />
      <text x="180" y="107" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">R₁</text>
      <text x="180" y="82" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">R₁ = 44 Ω</text>
      <line x1="62" y1="210" x2="140" y2="210" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="220" y1="210" x2="302" y2="210" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="140" y="198" width="80" height="24" fill="${C.paperStrong}" stroke="${C.muted}" stroke-width="2" stroke-dasharray="5 4" />
      <text x="180" y="215" text-anchor="middle" font-size="13" font-weight="700" fill="${C.muted}">R₂</text>
      <text x="180" y="192" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.red}">R₂ 被短路（无电流）</text>
      <line x1="124" y1="210" x2="124" y2="250" stroke="${C.ink2}" stroke-width="2.2" />
      <line x1="248" y1="210" x2="248" y2="250" stroke="${C.ink2}" stroke-width="2.2" />
      <line x1="124" y1="250" x2="162" y2="250" stroke="${C.ink2}" stroke-width="2.2" />
      <line x1="222" y1="250" x2="248" y2="250" stroke="${C.ink2}" stroke-width="2.2" />
      <circle cx="124" cy="210" r="3.6" fill="${C.ink}" /><circle cx="248" cy="210" r="3.6" fill="${C.ink}" />
      <circle cx="162" cy="250" r="3.6" fill="${C.ink2}" /><circle cx="222" cy="250" r="3.6" fill="${C.ink2}" />
      <line x1="162" y1="250" x2="222" y2="250" stroke="${C.blue}" stroke-width="3" stroke-linecap="round" />
      <text x="192" y="275" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">S 闭合</text>
      <line x1="98" y1="102" x2="128" y2="102" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#power-heating-gears-arrow-blue)" />
      <text x="180" y="142" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">P加 = U² / R₁ = 1100 W</text>
      <text x="180" y="165" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">I = P / U = 5 A</text>

      <rect x="370" y="12" width="334" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="${C.goldDeep}">S 断开：保温挡（220 W）</text>
      <text x="537" y="56" text-anchor="middle" font-size="12.5" fill="${C.muted}">R₁、R₂ 串联，总电阻变大，功率变小</text>
      <line x1="416" y1="102" x2="494" y2="102" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="574" y1="102" x2="656" y2="102" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="656" y1="102" x2="656" y2="210" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="416" y1="102" x2="416" y2="134" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="416" y1="178" x2="416" y2="210" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="416" cy="156" r="21" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <text x="416" y="161" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">220V</text>
      <text x="416" y="240" text-anchor="middle" font-size="12" fill="${C.muted}">U 不变</text>
      <rect x="494" y="90" width="80" height="24" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.2" />
      <text x="534" y="107" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">R₁</text>
      <text x="534" y="82" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">R₁ = 44 Ω</text>
      <line x1="416" y1="210" x2="494" y2="210" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="574" y1="210" x2="656" y2="210" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="494" y="198" width="80" height="24" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.2" />
      <text x="534" y="215" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">R₂</text>
      <text x="534" y="192" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">R₂ = 176 Ω</text>
      <line x1="478" y1="210" x2="478" y2="250" stroke="${C.ink2}" stroke-width="2.2" />
      <line x1="602" y1="210" x2="602" y2="250" stroke="${C.ink2}" stroke-width="2.2" />
      <line x1="478" y1="250" x2="516" y2="250" stroke="${C.ink2}" stroke-width="2.2" />
      <line x1="576" y1="250" x2="602" y2="250" stroke="${C.ink2}" stroke-width="2.2" />
      <circle cx="478" cy="210" r="3.6" fill="${C.ink}" /><circle cx="602" cy="210" r="3.6" fill="${C.ink}" />
      <circle cx="516" cy="250" r="3.6" fill="${C.ink2}" /><circle cx="576" cy="250" r="3.6" fill="${C.ink2}" />
      <line x1="516" y1="250" x2="560" y2="230" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />
      <text x="546" y="275" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">S 断开</text>
      <line x1="452" y1="102" x2="482" y2="102" stroke="${C.gold}" stroke-width="2.4" marker-end="url(#power-heating-gears-arrow-gold)" />
      <text x="534" y="134" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">R总 = R₁ + R₂ = 220 Ω</text>
      <text x="534" y="153" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">P保 = U² / R总 = 220 W</text>
      <text x="534" y="171" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">I = U / R总 = 1 A</text>
    `,
  },

  'home-circuit': {
    title: '家庭电路：火线进开关再进灯泡，零线直接进灯泡；三孔插座左零右火上接地，开关断开后灯泡不带电',
    viewBox: '0 0 720 330',
    body: `
      <rect x="16" y="12" width="688" height="306" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="36" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">家庭电路：开关接火线，灯泡接零线，三孔插座左零右火上接地</text>

      <text x="100" y="104" text-anchor="end" font-size="14" font-weight="700" fill="${C.red}">火线 L</text>
      <text x="100" y="136" text-anchor="end" font-size="14" font-weight="700" fill="${C.blue}">零线 N</text>
      <text x="100" y="168" text-anchor="end" font-size="14" font-weight="700" fill="${C.greenDeep}">地线 PE</text>

      <line x1="108" y1="100" x2="214" y2="100" stroke="${C.red}" stroke-width="2.6" />
      <line x1="254" y1="100" x2="676" y2="100" stroke="${C.red}" stroke-width="2.6" />
      <line x1="108" y1="132" x2="214" y2="132" stroke="${C.blue}" stroke-width="2.6" />
      <line x1="254" y1="132" x2="676" y2="132" stroke="${C.blue}" stroke-width="2.6" />
      <line x1="108" y1="164" x2="676" y2="164" stroke="${C.green}" stroke-width="2.6" />

      <rect x="128" y="82" width="64" height="68" rx="9" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="160" y="112" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">电能表</text>
      <text x="160" y="132" text-anchor="middle" font-size="11.5" fill="${C.muted}">kW·h</text>

      <circle cx="214" cy="100" r="3.8" fill="${C.ink}" /><circle cx="254" cy="100" r="3.8" fill="${C.ink}" />
      <circle cx="214" cy="132" r="3.8" fill="${C.ink}" /><circle cx="254" cy="132" r="3.8" fill="${C.ink}" />
      <line x1="214" y1="100" x2="248" y2="88" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <line x1="214" y1="132" x2="248" y2="120" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <line x1="231" y1="95" x2="231" y2="125" stroke="${C.muted}" stroke-width="1.6" stroke-dasharray="4 3" />
      <text x="234" y="74" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">总开关</text>

      <rect x="290" y="90" width="44" height="20" rx="4" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2" />
      <text x="312" y="74" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">保险丝</text>

      <path d="M392 100 V125 A7 7 0 0 1 392 139 V157 A7 7 0 0 1 392 171 V196" fill="none" stroke="${C.red}" stroke-width="2.4" />
      <circle cx="392" cy="100" r="3.8" fill="${C.ink}" />
      <circle cx="392" cy="196" r="3.8" fill="${C.ink}" /><circle cx="392" cy="232" r="3.8" fill="${C.ink}" />
      <line x1="392" y1="232" x2="404" y2="202" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <text x="412" y="210" font-size="12.5" font-weight="700" fill="${C.red}">S 接火线</text>
      <line x1="392" y1="232" x2="392" y2="254" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="392" cy="270" r="16" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M381 259 L403 281 M403 259 L381 281" stroke="${C.ink2}" stroke-width="2" />
      <text x="370" y="275" text-anchor="end" font-size="13" font-weight="700" fill="${C.ink}">灯泡</text>
      <path d="M392 286 V298 H474 V171 A7 7 0 0 0 474 157 V132" fill="none" stroke="${C.blue}" stroke-width="2.5" />
      <circle cx="474" cy="132" r="3.8" fill="${C.ink}" />

      <path d="M652 100 V125 A7 7 0 0 1 652 139 V157 A7 7 0 0 1 652 171 V262" fill="none" stroke="${C.red}" stroke-width="2.4" />
      <path d="M580 132 V157 A7 7 0 0 1 580 171 V262" fill="none" stroke="${C.blue}" stroke-width="2.4" />
      <path d="M616 164 V234" fill="none" stroke="${C.green}" stroke-width="2.4" />
      <circle cx="652" cy="100" r="3.8" fill="${C.ink}" /><circle cx="580" cy="132" r="3.8" fill="${C.ink}" /><circle cx="616" cy="164" r="3.8" fill="${C.ink}" />

      <rect x="556" y="210" width="120" height="88" rx="12" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <text x="552" y="204" text-anchor="end" font-size="13" font-weight="700" fill="${C.ink}">三孔插座</text>
      <line x1="616" y1="210" x2="616" y2="231" stroke="${C.green}" stroke-width="2.4" />
      <line x1="580" y1="210" x2="580" y2="256" stroke="${C.blue}" stroke-width="2.4" />
      <line x1="652" y1="210" x2="652" y2="256" stroke="${C.red}" stroke-width="2.4" />
      <circle cx="616" cy="236" r="6" fill="${C.ink}" />
      <circle cx="580" cy="262" r="6.5" fill="${C.ink}" />
      <circle cx="652" cy="262" r="6.5" fill="${C.ink}" />
      <text x="616" y="256" text-anchor="middle" font-size="11.5" font-weight="700" fill="${C.greenDeep}">上接地</text>
      <text x="580" y="286" text-anchor="middle" font-size="12" font-weight="700" fill="${C.blue}">左零 N</text>
      <text x="652" y="286" text-anchor="middle" font-size="12" font-weight="700" fill="${C.red}">右火 L</text>

      <text x="62" y="232" text-anchor="middle" font-size="12.5" fill="${C.muted}">火线与零线</text>
      <text x="62" y="250" text-anchor="middle" font-size="12.5" fill="${C.muted}">之间 220 V</text>
    `,
  },
};
