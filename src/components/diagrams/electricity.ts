import { C } from './helpers';
import type { DiagramDef } from './types';

export const electricityDiagrams: Record<string, DiagramDef> = {
  'circuit-series-parallel': {
    title: '串联一条路径电流处处相等，并联多条支路电压相等、干路电流等于支路电流之和',
    viewBox: '0 0 720 296',
    body: `
      <rect x="16" y="12" width="334" height="272" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">串联：一条路径</text>
      <line x1="64" y1="86" x2="127" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="153" y1="86" x2="219" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="245" y1="86" x2="300" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="64" y1="86" x2="64" y2="150" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="64" y1="160" x2="64" y2="220" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="48" y1="150" x2="80" y2="150" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="56" y1="160" x2="72" y2="160" stroke="${C.ink2}" stroke-width="5" />
      <text x="42" y="148" text-anchor="end" font-size="13" font-weight="700" fill="${C.red}">+</text>
      <text x="42" y="169" text-anchor="end" font-size="13" font-weight="700" fill="${C.muted}">−</text>
      <line x1="64" y1="220" x2="212" y2="220" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="252" y1="220" x2="300" y2="220" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="300" y1="86" x2="300" y2="220" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="140" cy="86" r="13" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M131 77 L149 95 M149 77 L131 95" stroke="${C.ink2}" stroke-width="2" />
      <circle cx="232" cy="86" r="13" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M223 77 L241 95 M241 77 L223 95" stroke="${C.ink2}" stroke-width="2" />
      <text x="140" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">L₁</text>
      <text x="232" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">L₂</text>
      <circle cx="212" cy="220" r="3.5" fill="${C.ink2}" /><circle cx="252" cy="220" r="3.5" fill="${C.ink2}" />
      <line x1="212" y1="220" x2="246" y2="204" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <text x="232" y="244" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">S</text>
      <line x1="164" y1="86" x2="202" y2="86" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-series-parallel-arrow-blue)" />
      <line x1="300" y1="112" x2="300" y2="148" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-series-parallel-arrow-blue)" />
      <line x1="176" y1="220" x2="132" y2="220" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-series-parallel-arrow-blue)" />
      <rect x="34" y="250" width="298" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="183" y="269" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">I = I₁ = I₂，U = U₁ + U₂</text>

      <rect x="370" y="12" width="334" height="272" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">并联：多条路径</text>
      <line x1="420" y1="86" x2="452" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="420" y1="86" x2="420" y2="146" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="420" y1="156" x2="420" y2="220" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="404" y1="146" x2="436" y2="146" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="410" y1="156" x2="430" y2="156" stroke="${C.ink2}" stroke-width="5" />
      <text x="396" y="144" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.red}">+</text>
      <text x="396" y="166" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.muted}">−</text>
      <line x1="452" y1="86" x2="452" y2="160" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="452" y1="86" x2="547" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="573" y1="86" x2="668" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="452" y1="160" x2="547" y2="160" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="573" y1="160" x2="668" y2="160" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="668" y1="86" x2="668" y2="220" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="420" y1="220" x2="524" y2="220" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="564" y1="220" x2="668" y2="220" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="560" cy="86" r="13" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M551 77 L569 95 M569 77 L551 95" stroke="${C.ink2}" stroke-width="2" />
      <circle cx="560" cy="160" r="13" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M551 151 L569 169 M569 151 L551 169" stroke="${C.ink2}" stroke-width="2" />
      <text x="560" y="62" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">L₁</text>
      <text x="560" y="136" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">L₂</text>
      <circle cx="524" cy="220" r="3.5" fill="${C.ink2}" /><circle cx="564" cy="220" r="3.5" fill="${C.ink2}" />
      <line x1="524" y1="220" x2="558" y2="204" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <text x="544" y="244" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">S</text>
      <line x1="480" y1="86" x2="506" y2="86" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-series-parallel-arrow-blue)" />
      <line x1="480" y1="160" x2="506" y2="160" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-series-parallel-arrow-blue)" />
      <line x1="668" y1="180" x2="668" y2="204" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-series-parallel-arrow-blue)" />
      <line x1="478" y1="220" x2="448" y2="220" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-series-parallel-arrow-blue)" />
      <rect x="386" y="250" width="302" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="537" y="269" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">U = U₁ = U₂，I = I₁ + I₂</text>
    `,
  },

  'circuit-dynamic-rheostat': {
    title: '动态电路：滑片右移使滑动变阻器阻值变大，总电流变小，变阻器分得电压变大，灯泡变暗',
    viewBox: '0 0 720 320',
    body: `
      <rect x="16" y="12" width="404" height="296" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="218" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">动态电路：滑片右移，R滑 变大</text>
      <line x1="64" y1="96" x2="126" y2="96" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="154" y1="96" x2="372" y2="96" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="64" y1="96" x2="64" y2="158" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="64" y1="168" x2="64" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="48" y1="158" x2="80" y2="158" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="56" y1="168" x2="72" y2="168" stroke="${C.ink2}" stroke-width="5" />
      <text x="42" y="156" text-anchor="end" font-size="13" font-weight="700" fill="${C.red}">+</text>
      <text x="42" y="177" text-anchor="end" font-size="13" font-weight="700" fill="${C.muted}">−</text>
      <circle cx="140" cy="96" r="14" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M130 86 L150 106 M150 86 L130 106" stroke="${C.ink2}" stroke-width="2" />
      <text x="140" y="72" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">L</text>
      <line x1="64" y1="236" x2="188" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="372" y1="96" x2="372" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="372" y1="236" x2="344" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="344" y1="236" x2="344" y2="196" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M344 196 H294 A6 6 0 0 0 282 196 H256" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="188" y="224" width="100" height="24" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="226" y="241" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">R滑</text>
      <line x1="256" y1="196" x2="256" y2="221" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-dynamic-rheostat-arrow-blue)" />
      <text x="248" y="208" text-anchor="end" font-size="13" font-weight="700" fill="${C.blue}">滑片 P</text>
      <line x1="188" y1="236" x2="188" y2="164" stroke="${C.ink2}" stroke-width="2" />
      <line x1="188" y1="164" x2="223" y2="164" stroke="${C.ink2}" stroke-width="2" />
      <line x1="288" y1="236" x2="288" y2="164" stroke="${C.ink2}" stroke-width="2" />
      <line x1="288" y1="164" x2="253" y2="164" stroke="${C.ink2}" stroke-width="2" />
      <circle cx="238" cy="164" r="15" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="238" y="169" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">V</text>
      <text x="238" y="134" text-anchor="middle" font-size="12.5" fill="${C.muted}">测 R滑 两端电压</text>
      <circle cx="188" cy="236" r="3.5" fill="${C.ink}" /><circle cx="288" cy="236" r="3.5" fill="${C.ink}" />
      <line x1="296" y1="168" x2="340" y2="168" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#circuit-dynamic-rheostat-arrow-blue)" />
      <text x="318" y="156" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">滑片右移</text>
      <rect x="34" y="262" width="368" height="34" rx="17" fill="${C.blueSoft}" />
      <text x="218" y="284" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">R滑↑ → I↓ → L 变暗，U滑↑</text>

      <rect x="436" y="12" width="268" height="296" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="570" y="38" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">局部 → 整体 → 局部</text>
      <rect x="450" y="54" width="240" height="54" rx="11" fill="${C.goldSoft}" />
      <text x="462" y="78" font-size="13.5" font-weight="700" fill="${C.ink}">① 局部：滑片右移</text>
      <text x="462" y="98" font-size="12.5" fill="${C.ink2}">接入电阻丝变长 → R滑↑</text>
      <line x1="570" y1="109" x2="570" y2="121" stroke="${C.muted}" stroke-width="2" marker-end="url(#circuit-dynamic-rheostat-arrow-muted)" />
      <rect x="450" y="124" width="240" height="58" rx="11" fill="${C.blueSoft}" />
      <text x="462" y="148" font-size="13.5" font-weight="700" fill="${C.ink}">② 整体：R总 = R灯 + R滑↑</text>
      <text x="462" y="169" font-size="12.5" fill="${C.ink2}">I = U ÷ R总 ↓（U 不变）</text>
      <line x1="570" y1="183" x2="570" y2="195" stroke="${C.muted}" stroke-width="2" marker-end="url(#circuit-dynamic-rheostat-arrow-muted)" />
      <rect x="450" y="198" width="240" height="72" rx="11" fill="${C.greenSoft}" />
      <text x="462" y="222" font-size="13.5" font-weight="700" fill="${C.ink}">③ 局部：U滑 = I R滑</text>
      <text x="462" y="243" font-size="12.5" fill="${C.ink2}">R滑 变大 → 分得电压 U滑↑</text>
      <text x="462" y="261" font-size="12.5" fill="${C.ink2}">U灯 = U − U滑 ↓ → 灯变暗</text>
      <text x="570" y="291" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">串联分压：电阻大，分压多</text>
    `,
  },

  'circuit-fault': {
    title: '电路故障判断：灯泡断路时电压表示数接近电源电压，灯泡短路时电压表示数为零',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="334" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.red}">故障一：L 断路</text>
      <line x1="62" y1="86" x2="126" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="154" y1="86" x2="226" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="254" y1="86" x2="302" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="62" y1="86" x2="62" y2="132" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="62" y1="142" x2="62" y2="188" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="46" y1="132" x2="78" y2="132" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="54" y1="142" x2="70" y2="142" stroke="${C.ink2}" stroke-width="5" />
      <text x="40" y="130" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.red}">+</text>
      <text x="40" y="151" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.muted}">−</text>
      <circle cx="140" cy="86" r="13" fill="${C.white}" stroke="${C.red}" stroke-width="2.8" />
      <path d="M131 77 L149 95 M149 77 L131 95" stroke="${C.red}" stroke-width="2.4" />
      <text x="140" y="58" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.red}">L 断路（灯丝断了）</text>
      <circle cx="240" cy="86" r="14" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <text x="240" y="91" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">A</text>
      <line x1="124" y1="86" x2="124" y2="148" stroke="${C.ink2}" stroke-width="2" />
      <line x1="176" y1="86" x2="176" y2="148" stroke="${C.ink2}" stroke-width="2" />
      <line x1="124" y1="148" x2="136" y2="148" stroke="${C.ink2}" stroke-width="2" />
      <line x1="176" y1="148" x2="164" y2="148" stroke="${C.ink2}" stroke-width="2" />
      <circle cx="150" cy="148" r="14" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="150" y="153" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">V</text>
      <circle cx="124" cy="86" r="3.5" fill="${C.ink}" /><circle cx="176" cy="86" r="3.5" fill="${C.ink}" />
      <line x1="62" y1="188" x2="196" y2="188" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="236" y1="188" x2="302" y2="188" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="196" cy="188" r="3.5" fill="${C.ink2}" /><circle cx="236" cy="188" r="3.5" fill="${C.ink2}" />
      <line x1="196" y1="188" x2="230" y2="172" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <text x="216" y="212" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">S</text>
      <line x1="302" y1="86" x2="302" y2="188" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="30" y="226" width="306" height="50" rx="11" fill="${C.redSoft}" />
      <text x="183" y="248" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.redDeep}">电压表示数 ≈ 电源电压</text>
      <text x="183" y="267" text-anchor="middle" font-size="13" fill="${C.ink2}">电流表示数为 0，灯不亮</text>

      <rect x="370" y="12" width="334" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.blue}">故障二：L 短路</text>
      <line x1="416" y1="86" x2="480" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="508" y1="86" x2="580" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="608" y1="86" x2="656" y2="86" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="416" y1="86" x2="416" y2="132" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="416" y1="142" x2="416" y2="188" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="400" y1="132" x2="432" y2="132" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="408" y1="142" x2="424" y2="142" stroke="${C.ink2}" stroke-width="5" />
      <text x="394" y="130" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.red}">+</text>
      <text x="394" y="151" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.muted}">−</text>
      <circle cx="494" cy="86" r="13" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M485 77 L503 95 M503 77 L485 95" stroke="${C.ink2}" stroke-width="2" />
      <path d="M478 86 Q478 62 494 62 Q510 62 510 86" fill="none" stroke="${C.red}" stroke-width="2.8" stroke-dasharray="5 4" />
      <text x="468" y="62" text-anchor="end" font-size="13.5" font-weight="700" fill="${C.red}">L 被短路</text>
      <circle cx="594" cy="86" r="14" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <text x="594" y="91" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">A</text>
      <line x1="478" y1="86" x2="478" y2="148" stroke="${C.ink2}" stroke-width="2" />
      <line x1="530" y1="86" x2="530" y2="148" stroke="${C.ink2}" stroke-width="2" />
      <line x1="478" y1="148" x2="490" y2="148" stroke="${C.ink2}" stroke-width="2" />
      <line x1="530" y1="148" x2="518" y2="148" stroke="${C.ink2}" stroke-width="2" />
      <circle cx="504" cy="148" r="14" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="504" y="153" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">V</text>
      <circle cx="478" cy="86" r="3.5" fill="${C.ink}" /><circle cx="530" cy="86" r="3.5" fill="${C.ink}" />
      <line x1="416" y1="188" x2="550" y2="188" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="590" y1="188" x2="656" y2="188" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="550" cy="188" r="3.5" fill="${C.ink2}" /><circle cx="590" cy="188" r="3.5" fill="${C.ink2}" />
      <line x1="550" y1="188" x2="584" y2="172" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <text x="570" y="212" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">S</text>
      <line x1="656" y1="86" x2="656" y2="188" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="384" y="226" width="306" height="50" rx="11" fill="${C.blueSoft}" />
      <text x="537" y="248" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">电压表示数为 0</text>
      <text x="537" y="267" text-anchor="middle" font-size="13" fill="${C.ink2}">电流表示数变大，灯不亮</text>
    `,
  },
};
