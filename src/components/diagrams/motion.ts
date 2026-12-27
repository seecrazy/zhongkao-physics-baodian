import { C, hatchHorizontal } from './helpers';
import type { DiagramDef } from './types';

export const motionDiagrams: Record<string, DiagramDef> = {
  'motion-tunnel': {
    title: '列车完全通过隧道：路程等于隧道长加车长，600 m 除以 60 m/s 得 10 s',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="8" width="688" height="284" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="34" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">完全通过隧道：路程 = 隧道长 + 车长</text>
      <text x="155" y="60" text-anchor="middle" font-size="13.5" fill="${C.muted}">车头刚进隧道</text>
      <text x="545" y="60" text-anchor="middle" font-size="13.5" fill="${C.muted}">车尾刚离隧道</text>
      <rect x="220" y="72" width="260" height="56" rx="10" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.4" />
      <text x="350" y="105" text-anchor="middle" font-size="15" font-weight="700" fill="${C.blue}">隧道 s隧 = 400 m</text>
      <line x1="40" y1="128" x2="686" y2="128" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="90" y="84" width="130" height="34" rx="7" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.4" />
      <g fill="${C.white}" stroke="${C.gold}" stroke-width="1.4">
        <rect x="100" y="92" width="20" height="13" rx="2" /><rect x="131" y="92" width="20" height="13" rx="2" />
        <rect x="162" y="92" width="20" height="13" rx="2" /><rect x="193" y="92" width="20" height="13" rx="2" />
      </g>
      <g fill="${C.ink2}"><circle cx="114" cy="121" r="6" /><circle cx="155" cy="121" r="6" /><circle cx="196" cy="121" r="6" /></g>
      <rect x="480" y="84" width="130" height="34" rx="7" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.4" />
      <g fill="${C.white}" stroke="${C.gold}" stroke-width="1.4">
        <rect x="490" y="92" width="20" height="13" rx="2" /><rect x="521" y="92" width="20" height="13" rx="2" />
        <rect x="552" y="92" width="20" height="13" rx="2" /><rect x="583" y="92" width="20" height="13" rx="2" />
      </g>
      <g fill="${C.ink2}"><circle cx="504" cy="121" r="6" /><circle cx="545" cy="121" r="6" /><circle cx="586" cy="121" r="6" /></g>
      <line x1="90" y1="142" x2="90" y2="156" stroke="${C.muted}" stroke-width="1.8" />
      <line x1="220" y1="142" x2="220" y2="156" stroke="${C.muted}" stroke-width="1.8" />
      <line x1="90" y1="148" x2="220" y2="148" stroke="${C.muted}" stroke-width="1.8" />
      <text x="155" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">车长 L = 200 m</text>
      <line x1="220" y1="178" x2="220" y2="192" stroke="${C.ink2}" stroke-width="1.8" />
      <line x1="610" y1="178" x2="610" y2="192" stroke="${C.ink2}" stroke-width="1.8" />
      <line x1="220" y1="184" x2="610" y2="184" stroke="${C.ink2}" stroke-width="1.8" />
      <text x="415" y="204" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">车头走过的总路程 s = 400 + 200 = 600 m</text>
      <rect x="170" y="218" width="380" height="36" rx="18" fill="${C.goldSoft}" />
      <text x="360" y="242" text-anchor="middle" font-size="15" font-weight="700" fill="${C.goldDeep}">t = s ÷ v = 600 m ÷ 60 m/s = 10 s</text>
      <text x="360" y="276" text-anchor="middle" font-size="13" fill="${C.muted}">易错：车头到车头只走 400 m；完全通过必须加车长</text>
    `,
  },

  'motion-graphs': {
    title: 's-t 图像与 v-t 图像：倾斜直线和水平线各表示什么',
    viewBox: '0 0 720 304',
    body: `
      <rect x="16" y="12" width="334" height="280" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">s-t 图像（路程—时间）</text>
      <line x1="64" y1="250" x2="332" y2="250" stroke="${C.ink2}" stroke-width="2" marker-end="url(#motion-graphs-arrow-arrow)" />
      <line x1="64" y1="250" x2="64" y2="68" stroke="${C.ink2}" stroke-width="2" marker-end="url(#motion-graphs-arrow-arrow)" />
      <text x="328" y="268" text-anchor="end" font-size="13" fill="${C.muted}">t</text>
      <text x="76" y="76" font-size="13" fill="${C.muted}">s</text>
      <line x1="64" y1="250" x2="316" y2="166" stroke="${C.gold}" stroke-width="2.8" />
      <polyline points="64,250 150,130 220,130 316,88" fill="none" stroke="${C.blue}" stroke-width="2.8" stroke-linejoin="round" stroke-linecap="round" />
      <text x="138" y="124" text-anchor="end" font-size="15" font-weight="700" fill="${C.blue}">甲</text>
      <text x="302" y="186" text-anchor="end" font-size="15" font-weight="700" fill="${C.goldDeep}">乙</text>
      <text x="185" y="117" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">静止</text>
      <text x="183" y="276" text-anchor="middle" font-size="12.5" fill="${C.muted}">倾斜直线=匀速（越陡越快），水平线=静止</text>

      <rect x="370" y="12" width="334" height="280" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">v-t 图像（速度—时间）</text>
      <rect x="418" y="116" width="242" height="134" fill="${C.blueSoft}" opacity="0.7" />
      <line x1="418" y1="250" x2="688" y2="250" stroke="${C.ink2}" stroke-width="2" marker-end="url(#motion-graphs-arrow-arrow)" />
      <line x1="418" y1="250" x2="418" y2="68" stroke="${C.ink2}" stroke-width="2" marker-end="url(#motion-graphs-arrow-arrow)" />
      <text x="684" y="268" text-anchor="end" font-size="13" fill="${C.muted}">t</text>
      <text x="430" y="76" font-size="13" fill="${C.muted}">v</text>
      <line x1="418" y1="180" x2="660" y2="180" stroke="${C.gold}" stroke-width="2.8" />
      <line x1="418" y1="116" x2="660" y2="116" stroke="${C.blue}" stroke-width="2.8" />
      <text x="412" y="120" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.blue}">v甲</text>
      <text x="412" y="184" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.goldDeep}">v乙</text>
      <text x="667" y="120" font-size="15" font-weight="700" fill="${C.blue}">甲</text>
      <text x="667" y="184" font-size="15" font-weight="700" fill="${C.goldDeep}">乙</text>
      <text x="539" y="162" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">围成的面积 = 路程</text>
      <text x="537" y="276" text-anchor="middle" font-size="12.5" fill="${C.muted}">水平线=匀速直线运动，面积表示路程</text>
    `,
  },

  'force-inertia-brake': {
    title: '刹车时脚随车减速，上身由于惯性保持原来的速度继续前倾',
    viewBox: '0 0 720 282',
    body: `
      <rect x="16" y="10" width="384" height="262" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="208" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">刹车时，上身为什么会前倾？</text>
      <line x1="288" y1="72" x2="356" y2="72" stroke="${C.red}" stroke-width="2.6" marker-end="url(#force-inertia-brake-arrow-red)" />
      <text x="322" y="60" text-anchor="middle" font-size="13" font-weight="700" fill="${C.red}">车向右行驶</text>
      <rect x="54" y="205" width="312" height="13" rx="6" fill="${C.ink2}" />
      <circle cx="100" cy="232" r="11" fill="${C.ink2}" /><circle cx="100" cy="232" r="4" fill="${C.paper}" />
      <circle cx="320" cy="232" r="11" fill="${C.ink2}" /><circle cx="320" cy="232" r="4" fill="${C.paper}" />
      <line x1="198" y1="98" x2="198" y2="205" stroke="${C.muted}" stroke-width="2" stroke-dasharray="6 5" />
      <circle cx="198" cy="110" r="13" fill="none" stroke="${C.muted}" stroke-width="2" stroke-dasharray="5 4" />
      <text x="176" y="98" text-anchor="end" font-size="12.5" fill="${C.muted}">原姿势</text>
      <line x1="198" y1="201" x2="230" y2="144" stroke="${C.ink2}" stroke-width="5" stroke-linecap="round" />
      <circle cx="240" cy="126" r="14" fill="${C.white}" stroke="${C.ink2}" stroke-width="4" />
      <line x1="198" y1="205" x2="180" y2="205" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round" />
      <line x1="198" y1="205" x2="214" y2="205" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round" />
      <line x1="228" y1="150" x2="254" y2="156" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round" />
      <line x1="228" y1="157" x2="244" y2="174" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round" />
      <line x1="260" y1="120" x2="300" y2="120" stroke="${C.red}" stroke-width="2.6" marker-end="url(#force-inertia-brake-arrow-red)" />
      <text x="278" y="98" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.red}">上身继续前倾</text>
      <text x="208" y="260" text-anchor="middle" font-size="13.5" fill="${C.muted}">脚随车减速，上身由于惯性保持原速度</text>

      <rect x="416" y="10" width="288" height="262" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="560" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">惯性三句话</text>
      <rect x="430" y="54" width="260" height="56" rx="11" fill="${C.blueSoft}" />
      <text x="444" y="78" font-size="14.5" font-weight="700" fill="${C.ink}">① 惯性不是力</text>
      <text x="444" y="99" font-size="13" fill="${C.ink2}">只能说“由于惯性”</text>
      <rect x="430" y="120" width="260" height="56" rx="11" fill="${C.goldSoft}" />
      <text x="444" y="144" font-size="14.5" font-weight="700" fill="${C.ink}">② 惯性只与质量有关</text>
      <text x="444" y="165" font-size="13" fill="${C.ink2}">与速度大小无关</text>
      <rect x="430" y="186" width="260" height="56" rx="11" fill="${C.greenSoft}" />
      <text x="444" y="210" font-size="14.5" font-weight="700" fill="${C.ink}">③ 力改变运动状态</text>
      <text x="444" y="231" font-size="13" fill="${C.ink2}">不是维持运动的原因</text>
      <text x="560" y="262" text-anchor="middle" font-size="13" fill="${C.muted}">刹车：脚随车停，上身继续前倾</text>
    `,
  },

  'force-analysis': {
    title: '受力分析：静止的书受重力与支持力平衡，匀速拉动的木块受两对平衡力',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="10" width="334" height="282" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">静止在桌面的书</text>
      <line x1="56" y1="196" x2="320" y2="196" stroke="${C.ink}" stroke-width="3" />
      ${hatchHorizontal(68, 320, 196, 16, 11)}
      <rect x="140" y="162" width="86" height="34" rx="5" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.5" />
      <text x="198" y="186" font-size="13" fill="${C.ink}">书</text>
      <line x1="183" y1="172" x2="183" y2="92" stroke="${C.blue}" stroke-width="2.8" marker-end="url(#force-analysis-arrow-blue)" />
      <line x1="183" y1="172" x2="183" y2="248" stroke="${C.red}" stroke-width="2.8" marker-end="url(#force-analysis-arrow-red)" />
      <text x="168" y="106" text-anchor="end" font-size="14" font-weight="700" fill="${C.blue}">F支 支持力</text>
      <rect x="116" y="224" width="56" height="22" rx="4" fill="${C.white}" opacity="0.88" />
      <text x="168" y="241" text-anchor="end" font-size="14" font-weight="700" fill="${C.red}">G 重力</text>
      <rect x="34" y="258" width="298" height="30" rx="15" fill="${C.goldSoft}" />
      <text x="183" y="279" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">F支 = G（二力平衡）</text>

      <rect x="370" y="10" width="334" height="282" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="36" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">匀速拉动的木块（水平面）</text>
      <line x1="398" y1="196" x2="678" y2="196" stroke="${C.ink}" stroke-width="3" />
      ${hatchHorizontal(410, 678, 196, 16, 11)}
      <rect x="474" y="160" width="86" height="36" rx="5" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.5" />
      <text x="517" y="188" text-anchor="middle" font-size="13" fill="${C.ink}">木块</text>
      <line x1="517" y1="172" x2="517" y2="94" stroke="${C.blue}" stroke-width="2.8" marker-end="url(#force-analysis-arrow-blue)" />
      <line x1="517" y1="172" x2="517" y2="250" stroke="${C.red}" stroke-width="2.8" marker-end="url(#force-analysis-arrow-red)" />
      <line x1="517" y1="172" x2="646" y2="172" stroke="${C.green}" stroke-width="2.8" marker-end="url(#force-analysis-arrow-green)" />
      <line x1="517" y1="172" x2="406" y2="172" stroke="${C.gold}" stroke-width="2.8" marker-end="url(#force-analysis-arrow-gold)" />
      <text x="532" y="110" font-size="14" font-weight="700" fill="${C.blue}">F支</text>
      <rect x="528" y="226" width="30" height="22" rx="4" fill="${C.white}" opacity="0.88" />
      <text x="532" y="243" font-size="14" font-weight="700" fill="${C.red}">G</text>
      <text x="594" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="${C.green}">拉力 F</text>
      <text x="440" y="156" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">摩擦力 f</text>
      <rect x="388" y="258" width="298" height="30" rx="15" fill="${C.goldSoft}" />
      <text x="537" y="279" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">F = f，F支 = G（平衡力）</text>
    `,
  },

  'force-balance-vs-reaction': {
    title: '二力平衡与相互作用力的区别：平衡力作用在同一物体上，相互作用力作用在两个物体上',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="334" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">二力平衡（同一物体）</text>
      <rect x="118" y="46" width="130" height="8" rx="2" fill="${C.ink2}" />
      <line x1="183" y1="54" x2="183" y2="128" stroke="${C.ink2}" stroke-width="2.4" />
      <polygon points="146,160 164,128 202,128 220,160" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.5" stroke-linejoin="round" />
      <circle cx="183" cy="168" r="10" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="1.6" />
      <rect x="122" y="120" width="122" height="66" rx="14" fill="none" stroke="${C.green}" stroke-width="1.6" stroke-dasharray="5 5" />
      <circle cx="183" cy="140" r="3.5" fill="${C.ink}" />
      <line x1="183" y1="140" x2="183" y2="90" stroke="${C.blue}" stroke-width="2.8" marker-end="url(#force-balance-vs-reaction-arrow-blue)" />
      <line x1="183" y1="140" x2="183" y2="222" stroke="${C.red}" stroke-width="2.8" marker-end="url(#force-balance-vs-reaction-arrow-red)" />
      <text x="196" y="104" font-size="14.5" font-weight="700" fill="${C.blue}">F拉</text>
      <text x="196" y="214" font-size="15" font-weight="700" fill="${C.red}">G</text>
      <text x="183" y="232" text-anchor="middle" font-size="12" fill="${C.muted}">虚线内为研究对象“灯”</text>
      <rect x="34" y="244" width="298" height="34" rx="17" fill="${C.blueSoft}" />
      <text x="183" y="266" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">同体 · 等大 · 反向 · 共线</text>

      <rect x="370" y="12" width="334" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">相互作用力（两个物体）</text>
      <rect x="404" y="104" width="92" height="62" rx="14" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.2" />
      <text x="450" y="142" text-anchor="middle" font-size="20" font-weight="700" fill="${C.ink}">灯</text>
      <rect x="578" y="104" width="92" height="62" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="2.2" />
      <text x="624" y="142" text-anchor="middle" font-size="20" font-weight="700" fill="${C.goldDeep}">绳</text>
      <line x1="500" y1="122" x2="572" y2="122" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#force-balance-vs-reaction-arrow-blue)" />
      <line x1="574" y1="148" x2="502" y2="148" stroke="${C.red}" stroke-width="2.6" marker-end="url(#force-balance-vs-reaction-arrow-red)" />
      <text x="536" y="110" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">灯拉绳</text>
      <text x="536" y="170" text-anchor="middle" font-size="14" font-weight="700" fill="${C.red}">绳拉灯</text>
      <text x="450" y="190" text-anchor="middle" font-size="12.5" fill="${C.muted}">受力物体：灯</text>
      <text x="624" y="190" text-anchor="middle" font-size="12.5" fill="${C.muted}">受力物体：绳</text>
      <rect x="388" y="224" width="298" height="36" rx="18" fill="${C.goldSoft}" />
      <text x="537" y="247" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">两个物体 · 等大反向 · 同时存在</text>
      <text x="537" y="276" text-anchor="middle" font-size="13" fill="${C.ink2}">平衡力：同体；相互作用力：异体</text>
    `,
  },
};
