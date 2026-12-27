import { C } from './helpers';
import type { DiagramDef } from './types';

export const experimentDiagrams: Record<string, DiagramDef> = {
  'ohm-voltmeter-circuit': {
    title: '伏安法测电阻电路：电流表与待测电阻串联，电压表并联在电阻两端，滑动变阻器串联保护电路',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="454" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="243" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">伏安法测电阻：R = U / I</text>
      <text x="243" y="54" text-anchor="middle" font-size="12.5" fill="${C.muted}">电流表串联、电压表并联在 R 两端</text>

      <line x1="76" y1="114" x2="152" y2="114" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="182" y1="114" x2="224" y2="114" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="304" y1="114" x2="384" y2="114" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="76" y1="114" x2="76" y2="232" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="384" y1="114" x2="384" y2="232" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="167" cy="114" r="15" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <text x="167" y="119" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">A</text>
      <text x="167" y="90" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink2}">电流表</text>
      <rect x="224" y="102" width="80" height="24" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="264" y="120" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">R</text>
      <text x="264" y="148" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">待测电阻</text>

      <path d="M212 114 V76 H249" fill="none" stroke="${C.ink2}" stroke-width="2" />
      <path d="M316 114 V76 H279" fill="none" stroke="${C.ink2}" stroke-width="2" />
      <circle cx="212" cy="114" r="3.6" fill="${C.ink}" /><circle cx="316" cy="114" r="3.6" fill="${C.ink}" />
      <circle cx="264" cy="76" r="14" fill="${C.white}" stroke="${C.blue}" stroke-width="2.4" />
      <text x="264" y="81" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">V</text>

      <line x1="76" y1="232" x2="112" y2="232" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="112" y1="212" x2="112" y2="252" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="124" y1="222" x2="124" y2="242" stroke="${C.ink2}" stroke-width="5" />
      <text x="106" y="206" text-anchor="middle" font-size="13" font-weight="700" fill="${C.red}">+</text>
      <text x="130" y="206" text-anchor="middle" font-size="13" font-weight="700" fill="${C.muted}">−</text>
      <line x1="124" y1="232" x2="180" y2="232" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="180" cy="232" r="3.6" fill="${C.ink2}" /><circle cx="220" cy="232" r="3.6" fill="${C.ink2}" />
      <line x1="180" y1="232" x2="214" y2="218" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <text x="200" y="252" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">S</text>
      <line x1="220" y1="232" x2="244" y2="232" stroke="${C.ink2}" stroke-width="2.4" />

      <rect x="244" y="220" width="80" height="24" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="272" y="237" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">R滑</text>
      <circle cx="244" cy="232" r="3.4" fill="${C.ink}" />
      <path d="M384 232 H356 V196 H314" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="314" y1="196" x2="314" y2="217" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#ohm-voltmeter-circuit-arrow-blue)" />
      <text x="326" y="188" font-size="12.5" font-weight="700" fill="${C.blue}">滑片 P</text>

      <rect x="32" y="260" width="422" height="24" rx="12" fill="${C.greenSoft}" />
      <text x="243" y="277" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.greenDeep}">闭合开关前：滑片 P 置于最右端，接入电阻最大，起保护作用</text>

      <rect x="486" y="12" width="218" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="595" y="32" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">实验要点</text>
      <rect x="498" y="44" width="194" height="80" rx="11" fill="${C.blueSoft}" />
      <text x="510" y="62" font-size="12.5" font-weight="700" fill="${C.ink}">连接：电流表串联</text>
      <text x="510" y="80" font-size="12.5" fill="${C.ink2}">电压表并联在 R 两端</text>
      <text x="510" y="98" font-size="12.5" fill="${C.ink2}">滑动变阻器串联在干路</text>
      <text x="510" y="116" font-size="12.5" fill="${C.ink2}">多次测量求平均值减小误差</text>
      <rect x="498" y="132" width="194" height="78" rx="11" fill="${C.goldSoft}" />
      <text x="510" y="150" font-size="12.5" font-weight="700" fill="${C.ink}">量程先估算</text>
      <text x="510" y="168" font-size="12.5" fill="${C.ink2}">I 在 0.2～0.6 A 之间</text>
      <text x="510" y="186" font-size="12.5" fill="${C.ink2}">电流表选 0～0.6 A</text>
      <text x="510" y="204" font-size="12.5" fill="${C.ink2}">电压表选 0～3 V</text>
      <rect x="498" y="218" width="194" height="66" rx="11" fill="${C.greenSoft}" />
      <text x="510" y="236" font-size="12.5" font-weight="700" fill="${C.ink}">滑片：闭合开关前</text>
      <text x="510" y="254" font-size="12.5" fill="${C.ink2}">置于阻值最大端</text>
      <text x="510" y="272" font-size="12.5" fill="${C.ink2}">作用：保护电路 + 调电压</text>
    `,
  },

  'ohm-iu-curves': {
    title: 'I-U 图像：定值电阻的图线是过原点的直线，小灯泡因电阻随温度升高而增大，图线向下弯曲',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="454" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="243" y="34" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">I-U 图像：定值电阻是直线，小灯泡向下弯</text>

      <g stroke="${C.line}" stroke-width="1.2" stroke-dasharray="4 4">
        <line x1="192" y1="232" x2="192" y2="64" /><line x1="292" y1="232" x2="292" y2="64" /><line x1="392" y1="232" x2="392" y2="64" />
        <line x1="92" y1="184" x2="392" y2="184" /><line x1="92" y1="136" x2="392" y2="136" /><line x1="92" y1="88" x2="392" y2="88" />
      </g>
      <line x1="82" y1="232" x2="414" y2="232" stroke="${C.ink}" stroke-width="2.2" marker-end="url(#ohm-iu-curves-arrow-arrow)" />
      <line x1="92" y1="242" x2="92" y2="58" stroke="${C.ink}" stroke-width="2.2" marker-end="url(#ohm-iu-curves-arrow-arrow)" />
      <text x="436" y="252" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">U/V</text>
      <text x="74" y="66" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">I/A</text>
      <text x="84" y="252" text-anchor="end" font-size="12" fill="${C.muted}">0</text>
      <text x="192" y="252" text-anchor="middle" font-size="12.5" fill="${C.muted}">1.0</text>
      <text x="292" y="252" text-anchor="middle" font-size="12.5" fill="${C.muted}">2.0</text>
      <text x="392" y="252" text-anchor="middle" font-size="12.5" fill="${C.muted}">3.0</text>
      <text x="84" y="188" text-anchor="end" font-size="12.5" fill="${C.muted}">0.1</text>
      <text x="84" y="140" text-anchor="end" font-size="12.5" fill="${C.muted}">0.2</text>
      <text x="84" y="92" text-anchor="end" font-size="12.5" fill="${C.muted}">0.3</text>

      <line x1="92" y1="232" x2="392" y2="136" stroke="${C.blue}" stroke-width="3.2" stroke-linecap="round" />
      <path d="M92 232 C112 205 126 184 142 164.8 C158 146 175 140 192 131.2 C208 123 225 117 242 109.6 C258 102.5 275 99.5 292 95.2 C308 91 325 89.5 342 88 C358 86.5 375 83.5 392 80.8" fill="none" stroke="${C.red}" stroke-width="3.2" stroke-linecap="round" />
      <circle cx="342" cy="88" r="5" fill="${C.red}" stroke="${C.white}" stroke-width="1.6" />
      <line x1="342" y1="88" x2="342" y2="232" stroke="${C.red}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.7" />
      <line x1="342" y1="88" x2="92" y2="88" stroke="${C.red}" stroke-width="1.4" stroke-dasharray="4 4" opacity="0.7" />

      <text x="404" y="62" text-anchor="end" font-size="13" font-weight="700" fill="${C.red}">小灯泡：图线向下弯，R 变大</text>
      <text x="298" y="190" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">定值电阻：直线，R = 15 Ω</text>
      <text x="334" y="112" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.redDeep}">额定：2.5 V，0.3 A</text>
      <rect x="44" y="262" width="402" height="22" rx="11" fill="${C.blueSoft}" />
      <text x="245" y="278" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">横轴 U、纵轴 I：图线越陡，电阻越小</text>

      <rect x="486" y="12" width="218" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="595" y="36" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">两种图像要分清</text>
      <rect x="498" y="52" width="194" height="82" rx="11" fill="${C.blueSoft}" />
      <text x="510" y="72" font-size="13" font-weight="700" fill="${C.blue}">定值电阻（R 不变）</text>
      <text x="510" y="91" font-size="12.5" fill="${C.ink2}">I 与 U 成正比</text>
      <text x="510" y="109" font-size="12.5" fill="${C.ink2}">图像是过原点的直线</text>
      <text x="510" y="127" font-size="12.5" fill="${C.ink2}">多次测量求平均：减小误差</text>
      <rect x="498" y="144" width="194" height="82" rx="11" fill="${C.redSoft}" />
      <text x="510" y="164" font-size="13" font-weight="700" fill="${C.redDeep}">小灯泡（R 随温度变）</text>
      <text x="510" y="183" font-size="12.5" fill="${C.ink2}">温度升高 → 电阻变大</text>
      <text x="510" y="201" font-size="12.5" fill="${C.ink2}">图像向下弯（变平缓）</text>
      <text x="510" y="219" font-size="12.5" fill="${C.ink2}">多次测量找规律，不求平均</text>
      <rect x="498" y="236" width="194" height="46" rx="11" fill="${C.goldSoft}" />
      <text x="595" y="256" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">U、I 必须同一状态</text>
      <text x="595" y="274" text-anchor="middle" font-size="12.5" fill="${C.ink2}">才能代入 R = U / I</text>
    `,
  },
};
