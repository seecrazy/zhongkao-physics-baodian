import { C } from './helpers';
import type { DiagramDef } from './types';

export const electromagnetismDiagrams: Record<string, DiagramDef> = {
  'em-three-phenomena': {
    title: '电与磁三大现象：奥斯特实验是电流的磁效应，电动机有电源是磁场对电流的作用，发电机无电源是电磁感应',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="222" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="127" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">① 奥斯特实验</text>
      <text x="127" y="56" text-anchor="middle" font-size="12.5" fill="${C.muted}">通电导线旁小磁针偏转</text>
      <text x="127" y="88" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink2}">通电导线</text>
      <line x1="52" y1="104" x2="202" y2="104" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="52" y1="104" x2="52" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="202" y1="104" x2="202" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="84" y1="104" x2="114" y2="104" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#em-three-phenomena-arrow-blue)" />
      <circle cx="135" cy="166" r="30" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="108" y1="166" x2="162" y2="166" stroke="${C.muted}" stroke-width="2" stroke-dasharray="5 4" />
      <line x1="135" y1="166" x2="154" y2="155" stroke="${C.red}" stroke-width="3.2" stroke-linecap="round" />
      <line x1="135" y1="166" x2="116" y2="177" stroke="${C.blue}" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="135" cy="166" r="3.2" fill="${C.ink}" />
      <text x="160" y="151" font-size="13" font-weight="700" fill="${C.red}">N</text>
      <text x="109" y="186" text-anchor="end" font-size="13" font-weight="700" fill="${C.blue}">S</text>
      <text x="198" y="212" text-anchor="end" font-size="12" fill="${C.muted}">虚线：通电前</text>
      <line x1="52" y1="236" x2="92" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="92" y1="218" x2="92" y2="254" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="104" y1="226" x2="104" y2="246" stroke="${C.ink2}" stroke-width="5" />
      <text x="90" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="${C.red}">+</text>
      <text x="112" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="${C.muted}">−</text>
      <line x1="104" y1="236" x2="128" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="128" cy="236" r="3.5" fill="${C.ink2}" /><circle cx="168" cy="236" r="3.5" fill="${C.ink2}" />
      <line x1="128" y1="236" x2="160" y2="222" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <text x="148" y="257" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">S</text>
      <line x1="168" y1="236" x2="202" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="34" y="264" width="186" height="22" rx="11" fill="${C.redSoft}" />
      <text x="127" y="280" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.redDeep}">电流的磁效应（电生磁）</text>

      <rect x="249" y="12" width="222" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">② 电动机（有电源）</text>
      <text x="360" y="56" text-anchor="middle" font-size="12.5" fill="${C.muted}">磁场对电流的作用</text>
      <path d="M325.6 115.9 A38 38 0 0 1 394.4 115.9" fill="none" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#em-three-phenomena-arrow-blue)" />
      <text x="360" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">受力转动</text>
      <rect x="274" y="112" width="24" height="40" rx="4" fill="${C.redSoft}" stroke="${C.red}" stroke-width="2.2" />
      <text x="286" y="138" text-anchor="middle" font-size="15" font-weight="700" fill="${C.redDeep}">N</text>
      <rect x="422" y="112" width="24" height="40" rx="4" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.2" />
      <text x="434" y="138" text-anchor="middle" font-size="15" font-weight="700" fill="${C.blue}">S</text>
      <line x1="303" y1="132" x2="322" y2="132" stroke="${C.muted}" stroke-width="2" marker-end="url(#em-three-phenomena-arrow-muted)" />
      <line x1="395" y1="132" x2="414" y2="132" stroke="${C.muted}" stroke-width="2" marker-end="url(#em-three-phenomena-arrow-muted)" />
      <circle cx="360" cy="132" r="30" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.6" />
      <text x="360" y="141" text-anchor="middle" font-size="23" font-weight="700" fill="${C.ink}">M</text>
      <path d="M334 147 V200 H272 V236 H316" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M386 147 V200 H448 V236 H412" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="316" y1="218" x2="316" y2="254" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="328" y1="226" x2="328" y2="246" stroke="${C.ink2}" stroke-width="5" />
      <text x="312" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="${C.red}">+</text>
      <text x="336" y="212" text-anchor="middle" font-size="13" font-weight="700" fill="${C.muted}">−</text>
      <line x1="328" y1="236" x2="372" y2="236" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="372" cy="236" r="3.5" fill="${C.ink2}" /><circle cx="412" cy="236" r="3.5" fill="${C.ink2}" />
      <line x1="372" y1="236" x2="404" y2="222" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <text x="392" y="257" text-anchor="middle" font-size="12" font-weight="700" fill="${C.ink}">S</text>
      <line x1="360" y1="236" x2="342" y2="236" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#em-three-phenomena-arrow-blue)" />
      <rect x="267" y="264" width="186" height="22" rx="11" fill="${C.blueSoft}" />
      <text x="360" y="280" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">有电源：电能 → 机械能</text>

      <rect x="482" y="12" width="222" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="593" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">③ 发电机（无电源）</text>
      <text x="593" y="56" text-anchor="middle" font-size="12.5" fill="${C.muted}">电磁感应（磁生电）</text>
      <path d="M558.6 115.9 A38 38 0 0 1 627.4 115.9" fill="none" stroke="${C.gold}" stroke-width="2.6" marker-end="url(#em-three-phenomena-arrow-gold)" />
      <text x="593" y="82" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">外力带动转动</text>
      <circle cx="593" cy="132" r="30" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.6" />
      <text x="593" y="141" text-anchor="middle" font-size="23" font-weight="700" fill="${C.ink}">G</text>
      <path d="M567 147 V194 H508 V226 H577" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M619 147 V194 H678 V226 H609" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="593" cy="226" r="16" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <text x="593" y="231" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">A</text>
      <text x="571" y="214" text-anchor="end" font-size="12" font-weight="700" fill="${C.ink2}">电流表</text>
      <rect x="500" y="264" width="186" height="22" rx="11" fill="${C.greenSoft}" />
      <text x="593" y="280" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.greenDeep}">无电源：机械能 → 电能</text>
    `,
  },

  'em-wave': {
    title: '电磁波：波速等于波长乘频率，真空中 c 约为 3×10⁸ m/s，频率越高波长越短',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="414" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="223" y="34" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">电磁波：c = λ f</text>

      <line x1="52" y1="68" x2="52" y2="76" stroke="${C.blue}" stroke-width="2" />
      <line x1="202" y1="68" x2="202" y2="76" stroke="${C.blue}" stroke-width="2" />
      <line x1="52" y1="72" x2="202" y2="72" stroke="${C.blue}" stroke-width="2" marker-start="url(#em-wave-arrow-blue)" marker-end="url(#em-wave-arrow-blue)" />
      <text x="127" y="62" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">λ（一个波长）</text>

      <line x1="36" y1="150" x2="402" y2="150" stroke="${C.muted}" stroke-width="1.6" stroke-dasharray="5 5" marker-end="url(#em-wave-arrow-muted)" />
      <path d="M52 150 C68 76 111 76 127 150 C143 224 186 224 202 150 C218 76 261 76 277 150 C293 224 336 224 352 150" fill="none" stroke="${C.blue}" stroke-width="3.2" stroke-linecap="round" />
      <line x1="365" y1="150" x2="390" y2="150" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#em-wave-arrow-blue)" />
      <text x="396" y="140" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.blue}">传播方向</text>

      <text x="223" y="236" text-anchor="middle" font-size="13" font-weight="700" fill="${C.ink2}">电磁波可以在真空中传播，不需要介质</text>
      <rect x="52" y="256" width="342" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="223" y="275" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">c = λ f ≈ 3×10⁸ m/s（真空中）</text>

      <rect x="446" y="12" width="258" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="575" y="34" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">波速公式与要点</text>
      <rect x="458" y="48" width="234" height="58" rx="11" fill="${C.blueSoft}" />
      <text x="575" y="78" text-anchor="middle" font-size="19" font-weight="700" fill="${C.blue}">c = λ f</text>
      <text x="575" y="97" text-anchor="middle" font-size="12" fill="${C.ink2}">c 波速　λ 波长　f 频率</text>
      <rect x="458" y="116" width="234" height="72" rx="11" fill="${C.goldSoft}" />
      <text x="470" y="140" font-size="13.5" font-weight="700" fill="${C.goldDeep}">频率越高 → 波长越短</text>
      <text x="470" y="160" font-size="12.5" fill="${C.ink2}">真空中 c = 3×10⁸ m/s 相同</text>
      <text x="470" y="179" font-size="12.5" fill="${C.ink2}">不同电磁波，真空中速度相同</text>
      <rect x="458" y="198" width="234" height="68" rx="11" fill="${C.greenSoft}" />
      <text x="470" y="221" font-size="13" font-weight="700" fill="${C.greenDeep}">应用：手机、广播、电视、</text>
      <text x="470" y="240" font-size="12.5" fill="${C.ink2}">微波炉、北斗导航</text>
      <text x="470" y="258" font-size="12.5" fill="${C.ink2}">电磁波既能传递信息，也能传递能量</text>
      <text x="575" y="282" text-anchor="middle" font-size="12" fill="${C.muted}">能量守恒：转化时总量保持不变</text>
    `,
  },
};
