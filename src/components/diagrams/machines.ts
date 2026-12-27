import { C, hatchHorizontal } from './helpers';
import type { DiagramDef } from './types';

export const machinesDiagrams: Record<string, DiagramDef> = {
  'work-three-cases': {
    title: '三种不做功的情形：推而不动、惯性飞行、提物水平行走',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="222" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="127" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">① 推而不动</text>
      <text x="127" y="60" text-anchor="middle" font-size="13" fill="${C.muted}">有力，无距离</text>
      <line x1="36" y1="196" x2="220" y2="196" stroke="${C.ink}" stroke-width="3" />
      ${hatchHorizontal(44, 220, 196, 16, 10)}
      <rect x="118" y="130" width="76" height="66" rx="5" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.4" />
      <text x="156" y="168" text-anchor="middle" font-size="13.5" fill="${C.ink}">箱子</text>
      <line x1="52" y1="162" x2="112" y2="162" stroke="${C.green}" stroke-width="2.8" marker-end="url(#work-three-cases-arrow-green)" />
      <text x="84" y="148" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">推力 F</text>
      <rect x="69" y="212" width="116" height="30" rx="15" fill="${C.redSoft}" />
      <text x="127" y="232" text-anchor="middle" font-size="14" font-weight="700" fill="${C.red}">不做功</text>
      <text x="127" y="264" text-anchor="middle" font-size="12.5" fill="${C.ink2}">劳而无功：有力无距离</text>

      <rect x="249" y="12" width="222" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">② 足球继续飞</text>
      <text x="360" y="60" text-anchor="middle" font-size="13" fill="${C.muted}">有距离，脚已不施力</text>
      <line x1="268" y1="182" x2="446" y2="112" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 6" opacity="0.75" />
      <circle cx="370" cy="118" r="18" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.4" />
      <polygon points="370,111 376.7,115.9 374.1,123.8 365.9,123.8 363.3,115.9" fill="${C.ink2}" />
      <line x1="394" y1="106" x2="438" y2="94" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#work-three-cases-arrow-blue)" />
      <text x="444" y="92" font-size="14" font-weight="700" fill="${C.blue}">v</text>
      <rect x="302" y="212" width="116" height="30" rx="15" fill="${C.redSoft}" />
      <text x="360" y="232" text-anchor="middle" font-size="14" font-weight="700" fill="${C.red}">不做功</text>
      <text x="360" y="264" text-anchor="middle" font-size="12.5" fill="${C.ink2}">不劳而功：有距离无力</text>

      <rect x="482" y="12" width="222" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="593" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">③ 提桶水平走</text>
      <text x="593" y="60" text-anchor="middle" font-size="13" fill="${C.muted}">力与距离垂直</text>
      <line x1="500" y1="196" x2="688" y2="196" stroke="${C.ink}" stroke-width="3" />
      ${hatchHorizontal(508, 688, 196, 16, 10)}
      <path d="M552 152 Q574 126 596 152" fill="none" stroke="${C.ink2}" stroke-width="2.2" />
      <polygon points="550,152 598,152 592,188 556,188" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.4" stroke-linejoin="round" />
      <line x1="574" y1="146" x2="574" y2="96" stroke="${C.blue}" stroke-width="2.8" marker-end="url(#work-three-cases-arrow-blue)" />
      <text x="584" y="110" font-size="14.5" font-weight="700" fill="${C.blue}">F</text>
      <line x1="606" y1="170" x2="664" y2="170" stroke="${C.gold}" stroke-width="2.6" marker-end="url(#work-three-cases-arrow-gold)" />
      <text x="634" y="160" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.goldDeep}">s（水平）</text>
      <rect x="535" y="212" width="116" height="30" rx="15" fill="${C.redSoft}" />
      <text x="593" y="232" text-anchor="middle" font-size="14" font-weight="700" fill="${C.red}">不做功</text>
      <text x="593" y="264" text-anchor="middle" font-size="12.5" fill="${C.ink2}">垂直无功：力向上、距离水平</text>
    `,
  },

  'work-energy-conversion': {
    title: '小球过山丘：最高点重力势能最大，最低点动能最大，上升时动能转化为重力势能',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="414" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="223" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">小球过山丘：动能与重力势能转化</text>
      <path d="M46 206 C86 206 78 104 122 104 C176 104 180 222 236 222 C288 222 292 128 344 128 C374 128 388 150 396 170" fill="none" stroke="${C.ink2}" stroke-width="5" stroke-linecap="round" />
      <circle cx="122" cy="91" r="13" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="2.2" />
      <text x="122" y="96" text-anchor="middle" font-size="13" font-weight="700" fill="${C.white}">A</text>
      <circle cx="236" cy="209" r="13" fill="${C.red}" stroke="${C.redDeep}" stroke-width="2.2" />
      <text x="236" y="214" text-anchor="middle" font-size="13" font-weight="700" fill="${C.white}">B</text>
      <circle cx="330" cy="116" r="13" fill="${C.blue}" stroke="${C.ink2}" stroke-width="2.2" />
      <text x="330" y="121" text-anchor="middle" font-size="13" font-weight="700" fill="${C.white}">C</text>
      <text x="128" y="68" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">起点：重力势能最大</text>
      <text x="330" y="94" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">上升：动能→势能</text>
      <text x="236" y="250" text-anchor="middle" font-size="13" font-weight="700" fill="${C.red}">最低点：动能最大</text>
      <text x="223" y="276" text-anchor="middle" font-size="12.5" fill="${C.muted}">忽略摩擦：机械能守恒（动能 + 势能）</text>

      <rect x="446" y="12" width="258" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="575" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">能量转化三句话</text>
      <rect x="460" y="54" width="230" height="56" rx="11" fill="${C.blueSoft}" />
      <text x="472" y="78" font-size="13.5" font-weight="700" fill="${C.ink}">动能：与 m、v 有关</text>
      <text x="472" y="99" font-size="12.5" fill="${C.ink2}">速度越大，动能越大</text>
      <rect x="460" y="120" width="230" height="56" rx="11" fill="${C.goldSoft}" />
      <text x="472" y="144" font-size="13.5" font-weight="700" fill="${C.ink}">重力势能：与 m、h 有关</text>
      <text x="472" y="165" font-size="12.5" fill="${C.ink2}">举得越高，重力势能越大</text>
      <rect x="460" y="186" width="230" height="56" rx="11" fill="${C.greenSoft}" />
      <text x="472" y="210" font-size="13.5" font-weight="700" fill="${C.ink}">弹性势能：与形变程度有关</text>
      <text x="472" y="231" font-size="12.5" fill="${C.ink2}">蹦极时机械能 → 弹性势能</text>
      <text x="575" y="268" text-anchor="middle" font-size="12.5" fill="${C.muted}">有摩擦时，部分机械能 → 内能</text>
    `,
  },

  'machines-lever-arm': {
    title: '杠杆五要素：力臂是支点到力的作用线的垂直距离，不是到力的作用点的距离',
    viewBox: '0 0 720 322',
    body: `
      <rect x="16" y="12" width="688" height="298" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="38" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">杠杆五要素：支点 O、动力 F₁、阻力 F₂、动力臂 L₁、阻力臂 L₂</text>
      <line x1="110" y1="216" x2="600" y2="120" stroke="${C.goldDeep}" stroke-width="5" stroke-linecap="round" />
      <polygon points="260,183 300,183 280,213" fill="${C.ink2}" />
      <circle cx="280" cy="183" r="5" fill="${C.ink}" />
      <circle cx="600" cy="120" r="4.5" fill="${C.ink}" />
      <circle cx="110" cy="216" r="4.5" fill="${C.ink}" />
      <line x1="600" y1="120" x2="600" y2="183" stroke="${C.muted}" stroke-width="1.8" stroke-dasharray="6 5" />
      <line x1="110" y1="150" x2="110" y2="216" stroke="${C.muted}" stroke-width="1.8" stroke-dasharray="6 5" />
      <line x1="600" y1="120" x2="600" y2="58" stroke="${C.blue}" stroke-width="2.8" marker-end="url(#machines-lever-arm-arrow-blue)" />
      <line x1="110" y1="216" x2="110" y2="262" stroke="${C.red}" stroke-width="2.8" marker-end="url(#machines-lever-arm-arrow-red)" />
      <text x="612" y="72" font-size="14.5" font-weight="700" fill="${C.blue}">F₁ 动力</text>
      <text x="98" y="248" text-anchor="end" font-size="14.5" font-weight="700" fill="${C.red}">F₂ 阻力</text>
      <line x1="280" y1="183" x2="600" y2="183" stroke="${C.green}" stroke-width="3.2" />
      <line x1="280" y1="183" x2="110" y2="183" stroke="${C.gold}" stroke-width="3.2" />
      <circle cx="600" cy="183" r="4" fill="${C.green}" />
      <circle cx="110" cy="183" r="4" fill="${C.gold}" />
      <path d="M588 183 V171 H600" fill="none" stroke="${C.ink2}" stroke-width="1.8" />
      <path d="M122 183 V171 H110" fill="none" stroke="${C.ink2}" stroke-width="1.8" />
      <text x="440" y="205" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.greenDeep}">动力臂 L₁</text>
      <text x="195" y="205" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">阻力臂 L₂</text>
      <text x="586" y="152" text-anchor="end" font-size="12.5" fill="${C.muted}">力的作用线（虚线）</text>
      <text x="280" y="234" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">支点 O</text>
      <rect x="80" y="270" width="560" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="360" y="291" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">力臂 = 支点到力的作用线的垂直距离（不是到作用点的距离）</text>
    `,
  },

  'machines-pulley-n3': {
    title: '滑轮组 n=3：与动滑轮相连的 3 段绳子承担物重，绳端距离 s=3h，拉力约等于总重除以 3',
    viewBox: '0 0 720 322',
    body: `
      <rect x="16" y="12" width="454" height="298" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="243" y="38" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">滑轮组：数清与动滑轮相连的绳段数 n</text>
      <line x1="246" y1="54" x2="410" y2="54" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round" />
      <line x1="304" y1="54" x2="304" y2="70" stroke="${C.ink2}" stroke-width="3" />
      <line x1="344" y1="54" x2="344" y2="70" stroke="${C.ink2}" stroke-width="3" />
      <path d="M318 184 V84 A 14 14 0 0 0 290 84 V206 A 20 20 0 0 0 330 206 V84 A 14 14 0 0 0 358 84 V160" fill="none" stroke="${C.ink2}" stroke-width="2.8" marker-end="url(#machines-pulley-n3-arrow-arrow)" />
      <path d="M318 184 V98" fill="none" stroke="${C.green}" stroke-width="3.8" stroke-linecap="round" opacity="0.9" />
      <path d="M290 98 V206 A 20 20 0 0 0 330 206 V98" fill="none" stroke="${C.green}" stroke-width="3.8" opacity="0.9" />
      <circle cx="304" cy="84" r="14" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2.6" />
      <circle cx="304" cy="84" r="3.5" fill="${C.ink2}" />
      <circle cx="344" cy="84" r="14" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2.6" />
      <circle cx="344" cy="84" r="3.5" fill="${C.ink2}" />
      <circle cx="310" cy="206" r="20" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2.6" />
      <circle cx="310" cy="206" r="4.5" fill="${C.ink2}" />
      <circle cx="318" cy="184" r="3.5" fill="${C.ink2}" />
      <line x1="310" y1="226" x2="310" y2="242" stroke="${C.ink2}" stroke-width="2.6" />
      <rect x="278" y="242" width="64" height="40" rx="6" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.4" />
      <text x="310" y="267" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">G物</text>
      <text x="368" y="158" font-size="14.5" font-weight="700" fill="${C.ink}">拉力 F</text>
      <text x="40" y="108" font-size="15" font-weight="700" fill="${C.greenDeep}">绿色 3 段</text>
      <text x="40" y="130" font-size="14.5" font-weight="700" fill="${C.greenDeep}">与动滑轮相连</text>
      <text x="40" y="174" font-size="26" font-weight="700" fill="${C.greenDeep}">n = 3</text>
      <text x="40" y="206" font-size="17" font-weight="700" fill="${C.ink}">s = 3h</text>
      <text x="40" y="232" font-size="14.5" font-weight="700" fill="${C.ink}">F = (G物 + G动) ÷ 3</text>
      <text x="40" y="254" font-size="12.5" fill="${C.muted}">不计绳重与摩擦</text>

      <rect x="486" y="12" width="218" height="298" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="595" y="38" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">滑轮组三句话</text>
      <rect x="500" y="54" width="190" height="58" rx="11" fill="${C.blueSoft}" />
      <text x="512" y="78" font-size="14.5" font-weight="700" fill="${C.ink}">① 数 n</text>
      <text x="512" y="99" font-size="12" fill="${C.ink2}">与动滑轮相连的段数</text>
      <rect x="500" y="122" width="190" height="58" rx="11" fill="${C.goldSoft}" />
      <text x="512" y="146" font-size="14.5" font-weight="700" fill="${C.ink}">② s = n h</text>
      <text x="512" y="167" font-size="12.5" fill="${C.ink2}">绳端距离是 n 倍</text>
      <rect x="500" y="190" width="190" height="58" rx="11" fill="${C.greenSoft}" />
      <text x="512" y="214" font-size="13" font-weight="700" fill="${C.ink}">③ F = (G物+G动) ÷ n</text>
      <text x="512" y="235" font-size="12.5" fill="${C.ink2}">不计摩擦和绳重</text>
      <text x="595" y="272" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">物越重，效率越高</text>
      <text x="595" y="292" text-anchor="middle" font-size="12.5" fill="${C.muted}">额外功基本不变</text>
    `,
  },

  'machines-efficiency-bar': {
    title: '机械效率能量条：总功 4800 J 中 4000 J 是有用功、800 J 是额外功，效率约 83.3%',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="416" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="224" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">滑轮组做功：总功 = 有用功 + 额外功</text>
      <rect x="52" y="50" width="280" height="40" rx="9" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.6" />
      <rect x="52" y="50" width="233.3" height="40" rx="9" fill="${C.green}" />
      <text x="168" y="76" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.white}">有用功 4000 J</text>
      <text x="308" y="75" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.redDeep}">W额</text>
      <text x="168" y="110" text-anchor="middle" font-size="13" font-weight="700" fill="${C.greenDeep}">占 83.3%</text>
      <text x="308" y="110" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.redDeep}">占 16.7%</text>
      <text x="224" y="134" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">W总 = Fs = 300 N × 16 m = 4800 J</text>
      <rect x="36" y="148" width="186" height="74" rx="11" fill="${C.greenSoft}" />
      <text x="50" y="168" font-size="13.5" font-weight="700" fill="${C.ink}">有用功 W有 = Gh</text>
      <text x="50" y="190" font-size="13" fill="${C.ink}">= 1000 N × 4 m</text>
      <text x="50" y="210" font-size="15" font-weight="700" fill="${C.greenDeep}">= 4000 J</text>
      <rect x="230" y="148" width="186" height="74" rx="11" fill="${C.redSoft}" />
      <text x="244" y="168" font-size="13.5" font-weight="700" fill="${C.red}">额外功 W额</text>
      <text x="244" y="190" font-size="13" fill="${C.ink}">= 4800 J − 4000 J</text>
      <text x="244" y="210" font-size="15" font-weight="700" fill="${C.goldDeep}">= 800 J</text>
      <rect x="60" y="234" width="328" height="40" rx="20" fill="${C.goldSoft}" />
      <text x="224" y="260" text-anchor="middle" font-size="15" font-weight="700" fill="${C.goldDeep}">η = W有 ÷ W总 = 4000 ÷ 4800 ≈ 83.3%</text>

      <rect x="448" y="12" width="256" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="576" y="36" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">机械效率三要点</text>
      <rect x="462" y="52" width="228" height="56" rx="11" fill="${C.blueSoft}" />
      <text x="474" y="76" font-size="14" font-weight="700" fill="${C.ink}">η 总小于 100%</text>
      <text x="474" y="97" font-size="12.5" fill="${C.ink2}">额外功不可避免</text>
      <rect x="462" y="118" width="228" height="56" rx="11" fill="${C.goldSoft}" />
      <text x="474" y="142" font-size="14" font-weight="700" fill="${C.ink}">W额 = W总 − W有</text>
      <text x="474" y="163" font-size="12.5" fill="${C.ink2}">来自动滑轮重与摩擦</text>
      <rect x="462" y="184" width="228" height="56" rx="11" fill="${C.greenSoft}" />
      <text x="474" y="208" font-size="13.5" font-weight="700" fill="${C.ink}">同一滑轮组</text>
      <text x="474" y="229" font-size="12.5" fill="${C.ink2}">物越重，效率越高</text>
      <text x="576" y="268" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">水平拉动：W有 = f s物</text>
    `,
  },
};
