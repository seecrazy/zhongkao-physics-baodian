import { C } from './helpers';
import type { DiagramDef } from './types';

const xs = [144, 176, 208, 240, 272, 304];
const solenoidFront = xs
  .map((xb) => `M${xb} 186 C${xb + 2} 158 ${xb + 11} 130 ${xb + 14} 102`)
  .join(' ');
const solenoidBack = xs
  .map((xb, i) => {
    const next = i === xs.length - 1 ? 332 : xs[i + 1];
    return `M${xb + 14} 102 C${xb + 17} 130 ${next - 2} 158 ${next} 186`;
  })
  .join(' ');
const solenoidArrows = xs
  .map(
    (xb) =>
      `<line x1="${xb + 4}" y1="158" x2="${xb + 9}" y2="132" stroke="${C.blue}" stroke-width="2.2" marker-end="url(#ampere-rule-solenoid-arrow-blue)" />`,
  )
  .join('\n      ');

const coilATurns = [108, 126, 144, 162];
const coilBTurns = [298, 315, 332, 349, 366, 383, 400];
const coilATurnSvg = coilATurns
  .map((x) => `<ellipse cx="${x}" cy="98" rx="6" ry="21" fill="none" stroke="${C.goldDeep}" stroke-width="2.2" />`)
  .join('\n      ');
const coilBTurnSvg = coilBTurns
  .map((x) => `<ellipse cx="${x}" cy="98" rx="6" ry="21" fill="none" stroke="${C.goldDeep}" stroke-width="2.2" />`)
  .join('\n      ');
const pinsA = [126, 136, 146];
const pinsB = [333, 345, 357, 369, 381, 393];
const pinSvg = (x: number) =>
  `<line x1="${x}" y1="122" x2="${x}" y2="136" stroke="${C.ink2}" stroke-width="1.8" /><circle cx="${x}" cy="138" r="2.2" fill="${C.ink2}" />`;
const pinsSvg = [...pinsA, ...pinsB].map(pinSvg).join('\n      ');

export const electromagnetDiagrams: Record<string, DiagramDef> = {
  'ampere-rule-solenoid': {
    title: '安培定则：右手握螺线管，四指弯向电流方向，大拇指指向 N 极；图中左端流入、正面电流向上，所以左端为 N 极',
    viewBox: '0 0 720 324',
    body: `
      <rect x="16" y="12" width="454" height="300" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="243" y="34" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">安培定则：右手握螺线管，四指跟电流，大拇指指 N 极</text>
      <text x="259" y="62" text-anchor="middle" font-size="12" fill="${C.greenDeep}">磁感线（外部 N → S）</text>

      <path d="M112 134 C112 60 406 60 406 134" fill="none" stroke="${C.green}" stroke-width="2.2" marker-end="url(#ampere-rule-solenoid-arrow-green)" />
      <path d="M112 168 C112 258 406 258 406 168" fill="none" stroke="${C.green}" stroke-width="2.2" marker-end="url(#ampere-rule-solenoid-arrow-green)" />

      <rect x="126" y="112" width="266" height="64" rx="8" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2" />
      <path d="${solenoidBack}" fill="none" stroke="${C.muted}" stroke-width="2.2" stroke-dasharray="6 4" />
      <path d="${solenoidFront}" fill="none" stroke="${C.goldDeep}" stroke-width="3.4" stroke-linecap="round" />
      ${solenoidArrows}
      <line x1="52" y1="186" x2="144" y2="186" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="332" y1="186" x2="446" y2="186" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="64" y1="186" x2="98" y2="186" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#ampere-rule-solenoid-arrow-blue)" />
      <line x1="354" y1="186" x2="392" y2="186" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#ampere-rule-solenoid-arrow-blue)" />
      <text x="84" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">电流流入</text>
      <text x="428" y="208" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">流出</text>

      <text x="102" y="152" text-anchor="end" font-size="21" font-weight="700" fill="${C.red}">N 极</text>
      <text x="416" y="152" text-anchor="start" font-size="21" font-weight="700" fill="${C.blue}">S 极</text>

      <rect x="56" y="238" width="406" height="58" rx="12" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <text x="259" y="262" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">金色实线：正面导线（跨过铁芯前面），电流向上</text>
      <text x="259" y="284" text-anchor="middle" font-size="12.5" fill="${C.muted}">灰色虚线：背面导线（铁芯后面），电流向下</text>

      <rect x="486" y="12" width="218" height="300" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="595" y="34" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">右手螺旋定则</text>
      <rect x="498" y="50" width="194" height="76" rx="11" fill="${C.blueSoft}" />
      <text x="510" y="72" font-size="13.5" font-weight="700" fill="${C.blue}">右手握螺线管</text>
      <text x="510" y="93" font-size="12.5" fill="${C.ink2}">四指弯曲方向 = 电流方向</text>
      <text x="510" y="113" font-size="12.5" fill="${C.ink2}">大拇指所指的一端 = N 极</text>
      <rect x="498" y="136" width="194" height="82" rx="11" fill="${C.goldSoft}" />
      <text x="510" y="157" font-size="13" font-weight="700" fill="${C.goldDeep}">本图：左端流入</text>
      <text x="510" y="176" font-size="12.5" fill="${C.ink2}">正面电流向上 → 四指向上弯</text>
      <text x="510" y="195" font-size="12.5" fill="${C.ink2}">大拇指指向左端</text>
      <text x="510" y="212" font-size="12.5" font-weight="700" fill="${C.redDeep}">→ 左端 N 极，右端 S 极</text>
      <rect x="498" y="228" width="194" height="72" rx="11" fill="${C.redSoft}" />
      <text x="510" y="249" font-size="13" font-weight="700" fill="${C.redDeep}">左手右手别用混</text>
      <text x="510" y="268" font-size="12.5" fill="${C.ink2}">左手 → 电动机受力方向</text>
      <text x="510" y="286" font-size="12.5" fill="${C.ink2}">调换电源正负极 → 极性对调</text>
    `,
  },

  'electromagnet-experiment': {
    title: '探究电磁铁磁性强弱与匝数的关系：两个电磁铁串联使电流相同，匝数多的吸引大头针多，说明电流相同时匝数越多磁性越强',
    viewBox: '0 0 720 324',
    body: `
      <rect x="16" y="12" width="446" height="300" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="239" y="34" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">探究磁性强弱与匝数的关系：串联控制电流相同</text>
      <text x="137" y="61" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">A：匝数少</text>
      <text x="354" y="61" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.redDeep}">B：匝数多</text>

      <line x1="56" y1="98" x2="88" y2="98" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="186" y1="98" x2="280" y2="98" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="428" y1="98" x2="438" y2="98" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="56" y1="98" x2="56" y2="262" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="438" y1="98" x2="438" y2="262" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="214" y1="98" x2="246" y2="98" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#electromagnet-experiment-arrow-blue)" />

      <rect x="88" y="80" width="98" height="36" rx="5" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2" />
      <rect x="280" y="80" width="148" height="36" rx="5" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2" />
      ${coilATurnSvg}
      ${coilBTurnSvg}
      ${pinsSvg}
      <text x="136" y="162" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">吸引 3 枚大头针</text>
      <text x="363" y="162" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">吸引 6 枚大头针</text>

      <rect x="72" y="170" width="334" height="28" rx="14" fill="${C.blueSoft}" />
      <text x="239" y="189" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">A、B 串联：通过它们的电流相同</text>
      <text x="239" y="216" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">结论：电流相同时，匝数越多，磁性越强</text>

      <line x1="56" y1="262" x2="100" y2="262" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="100" y1="244" x2="100" y2="280" stroke="${C.ink2}" stroke-width="2.6" />
      <line x1="112" y1="250" x2="112" y2="274" stroke="${C.ink2}" stroke-width="5" />
      <text x="96" y="239" text-anchor="middle" font-size="13" font-weight="700" fill="${C.red}">+</text>
      <text x="118" y="239" text-anchor="middle" font-size="13" font-weight="700" fill="${C.muted}">−</text>
      <line x1="112" y1="262" x2="150" y2="262" stroke="${C.ink2}" stroke-width="2.4" />
      <circle cx="150" cy="262" r="3.5" fill="${C.ink2}" /><circle cx="190" cy="262" r="3.5" fill="${C.ink2}" />
      <line x1="150" y1="262" x2="182" y2="248" stroke="${C.ink2}" stroke-width="2.6" stroke-linecap="round" />
      <line x1="190" y1="262" x2="210" y2="262" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="210" y="250" width="80" height="24" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="242" y="267" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">R滑</text>
      <path d="M276 226 H330 V262 H438" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <line x1="276" y1="226" x2="276" y2="247" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#electromagnet-experiment-arrow-blue)" />
      <text x="284" y="243" font-size="12.5" font-weight="700" fill="${C.blue}">P</text>
      <text x="104" y="296" text-anchor="middle" font-size="12" fill="${C.muted}">电源</text>
      <text x="170" y="296" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.ink}">开关 S</text>
      <text x="212" y="296" font-size="12" fill="${C.muted}">滑动变阻器：保护电路</text>

      <rect x="478" y="12" width="226" height="300" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="591" y="34" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">三个因素与控制变量</text>
      <rect x="490" y="50" width="202" height="62" rx="11" fill="${C.blueSoft}" />
      <text x="502" y="71" font-size="13" font-weight="700" fill="${C.ink}">① 电流大小</text>
      <text x="502" y="89" font-size="12" fill="${C.ink2}">电流越大，磁性越强</text>
      <text x="502" y="105" font-size="12" fill="${C.ink2}">移动滑片可改变电流</text>
      <rect x="490" y="122" width="202" height="62" rx="11" fill="${C.goldSoft}" />
      <text x="502" y="143" font-size="13" font-weight="700" fill="${C.ink}">② 线圈匝数</text>
      <text x="502" y="161" font-size="12" fill="${C.ink2}">匝数越多，磁性越强</text>
      <text x="502" y="177" font-size="12" font-weight="700" fill="${C.redDeep}">前提：电流相同</text>
      <rect x="490" y="194" width="202" height="62" rx="11" fill="${C.greenSoft}" />
      <text x="502" y="215" font-size="13" font-weight="700" fill="${C.ink}">③ 有无铁芯</text>
      <text x="502" y="233" font-size="12" fill="${C.ink2}">插入铁芯，磁性显著增强</text>
      <text x="502" y="249" font-size="12" fill="${C.ink2}">没有铁芯时磁性很弱</text>
      <text x="591" y="278" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.greenDeep}">转换法：用吸引大头针的数目</text>
      <text x="591" y="296" text-anchor="middle" font-size="12.5" fill="${C.ink2}">来反映电磁铁磁性的强弱</text>
    `,
  },
};
