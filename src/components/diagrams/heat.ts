import { C } from './helpers';
import type { DiagramDef } from './types';

export const heatDiagrams: Record<string, DiagramDef> = {
  'phase-change-cycle': {
    title: '六种物态变化关系图：吸热用红色、放热用蓝色',
    viewBox: '0 0 720 320',
    body: `
      <path d="M296 112 Q150 120 146 220" fill="none" stroke="${C.red}" stroke-width="3" marker-end="url(#phase-change-cycle-arrow-red)" />
      <path d="M178 224 Q256 148 300 112" fill="none" stroke="${C.blue}" stroke-width="3" marker-end="url(#phase-change-cycle-arrow-blue)" />
      <path d="M424 112 Q570 120 578 220" fill="none" stroke="${C.red}" stroke-width="3" marker-end="url(#phase-change-cycle-arrow-red)" />
      <path d="M546 224 Q470 148 420 112" fill="none" stroke="${C.blue}" stroke-width="3" marker-end="url(#phase-change-cycle-arrow-blue)" />
      <line x1="236" y1="250" x2="488" y2="250" stroke="${C.red}" stroke-width="3" marker-end="url(#phase-change-cycle-arrow-red)" />
      <line x1="488" y1="270" x2="236" y2="270" stroke="${C.blue}" stroke-width="3" marker-end="url(#phase-change-cycle-arrow-blue)" />

      <rect x="285" y="42" width="150" height="66" rx="16" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.8" />
      <text x="360" y="74" text-anchor="middle" font-size="22" font-weight="700" fill="${C.ink}">固态</text>
      <text x="360" y="94" text-anchor="middle" font-size="12.5" fill="${C.muted}">冰、霜、铁</text>
      <rect x="70" y="224" width="150" height="66" rx="16" fill="${C.water}" stroke="${C.blue}" stroke-width="1.8" />
      <text x="145" y="256" text-anchor="middle" font-size="22" font-weight="700" fill="${C.ink}">液态</text>
      <text x="145" y="276" text-anchor="middle" font-size="12.5" fill="${C.muted}">水、露</text>
      <rect x="500" y="224" width="150" height="66" rx="16" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.8" />
      <text x="575" y="256" text-anchor="middle" font-size="22" font-weight="700" fill="${C.ink}">气态</text>
      <text x="575" y="276" text-anchor="middle" font-size="12.5" fill="${C.muted}">水蒸气、空气</text>

      <text x="124" y="150" text-anchor="end" font-size="15" font-weight="700" fill="${C.red}">熔化</text>
      <text x="124" y="170" text-anchor="end" font-size="13" fill="${C.red}">吸热</text>
      <text x="270" y="174" font-size="14.5" font-weight="700" fill="${C.blue}">凝固 · 放热</text>
      <text x="596" y="150" font-size="15" font-weight="700" fill="${C.red}">升华</text>
      <text x="596" y="170" font-size="13" fill="${C.red}">吸热</text>
      <text x="450" y="174" text-anchor="end" font-size="14.5" font-weight="700" fill="${C.blue}">凝华 · 放热</text>
      <text x="360" y="242" text-anchor="middle" font-size="14" font-weight="700" fill="${C.red}">汽化（吸热）</text>
      <text x="360" y="292" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">液化（放热）</text>
      <text x="360" y="28" text-anchor="middle" font-size="13" fill="${C.muted}">箭头方向即变化方向</text>
    `,
  },

  'phase-change-curve': {
    title: '晶体有固定熔点、熔化时温度不变；非晶体边吸热边升温、没有水平段',
    viewBox: '0 0 720 320',
    body: `
      <rect x="16" y="12" width="334" height="296" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">晶体熔化：有固定熔点</text>
      <line x1="56" y1="268" x2="332" y2="268" stroke="${C.ink2}" stroke-width="2" marker-end="url(#phase-change-curve-arrow-arrow)" />
      <line x1="56" y1="268" x2="56" y2="60" stroke="${C.ink2}" stroke-width="2" marker-end="url(#phase-change-curve-arrow-arrow)" />
      <text x="328" y="290" text-anchor="end" font-size="13.5" fill="${C.muted}">时间 t</text>
      <text x="66" y="72" font-size="13.5" fill="${C.muted}">温度 T</text>
      <line x1="56" y1="148" x2="190" y2="148" stroke="${C.gold}" stroke-width="1.8" stroke-dasharray="5 4" />
      <line x1="190" y1="148" x2="190" y2="266" stroke="${C.line}" stroke-width="1.4" stroke-dasharray="4 4" />
      <line x1="250" y1="148" x2="250" y2="266" stroke="${C.line}" stroke-width="1.4" stroke-dasharray="4 4" />
      <text x="50" y="152" text-anchor="end" font-size="14" font-weight="700" fill="${C.goldDeep}">熔点</text>
      <polyline points="76,240 190,148 250,148 310,92" fill="none" stroke="${C.blue}" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round" />
      <g fill="${C.white}" stroke="${C.blue}" stroke-width="2.4">
        <circle cx="76" cy="240" r="4.5" /><circle cx="190" cy="148" r="4.5" /><circle cx="250" cy="148" r="4.5" /><circle cx="310" cy="92" r="4.5" />
      </g>
      <text x="76" y="226" text-anchor="middle" font-size="12.5" font-weight="700" fill="${C.blue}">A</text>
      <text x="176" y="140" text-anchor="end" font-size="12.5" font-weight="700" fill="${C.blue}">B</text>
      <text x="264" y="140" font-size="12.5" font-weight="700" fill="${C.blue}">C</text>
      <text x="318" y="103" text-anchor="start" font-size="12.5" font-weight="700" fill="${C.blue}">D</text>
      <text x="80" y="158" font-size="13" font-weight="700" fill="${C.blue}">AB 固态升温</text>
      <text x="220" y="116" text-anchor="middle" font-size="13" font-weight="700" fill="${C.goldDeep}">BC 熔化吸热，温度不变</text>
      <text x="328" y="82" text-anchor="end" font-size="13" font-weight="700" fill="${C.blue}">CD 液态升温</text>

      <rect x="370" y="12" width="334" height="296" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">非晶体熔化：没有固定熔点</text>
      <line x1="410" y1="268" x2="686" y2="268" stroke="${C.ink2}" stroke-width="2" marker-end="url(#phase-change-curve-arrow-arrow)" />
      <line x1="410" y1="268" x2="410" y2="60" stroke="${C.ink2}" stroke-width="2" marker-end="url(#phase-change-curve-arrow-arrow)" />
      <text x="682" y="290" text-anchor="end" font-size="13.5" fill="${C.muted}">时间 t</text>
      <text x="420" y="72" font-size="13.5" fill="${C.muted}">温度 T</text>
      <path d="M430 248 C480 240 500 205 540 176 C580 147 606 118 650 88" fill="none" stroke="${C.gold}" stroke-width="3.2" stroke-linecap="round" />
      <text x="444" y="118" font-size="14" font-weight="700" fill="${C.goldDeep}">边吸热、边升温</text>
      <text x="444" y="140" font-size="14" font-weight="700" fill="${C.goldDeep}">边变软、边变稀</text>
      <rect x="512" y="212" width="158" height="30" rx="15" fill="${C.goldSoft}" />
      <text x="591" y="232" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">全程没有水平段</text>
    `,
  },

  'phase-change-thermometer': {
    title: '温度计读数视线与液柱上表面相平，水沸腾实验玻璃泡不碰底不碰壁',
    viewBox: '0 0 720 314',
    body: `
      <rect x="16" y="12" width="334" height="290" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="40" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">读数：视线与液柱上表面相平</text>
      <rect x="138" y="70" width="24" height="150" rx="12" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.5" />
      <rect x="144" y="140" width="12" height="86" rx="6" fill="${C.red}" />
      <circle cx="150" cy="230" r="14" fill="${C.red}" stroke="${C.redDeep}" stroke-width="1.8" />
      <g stroke="${C.ink2}" stroke-width="1.5">
        <line x1="162" y1="86" x2="172" y2="86" /><line x1="162" y1="102" x2="170" y2="102" /><line x1="162" y1="118" x2="172" y2="118" />
        <line x1="162" y1="134" x2="170" y2="134" /><line x1="162" y1="150" x2="172" y2="150" /><line x1="162" y1="166" x2="170" y2="166" />
        <line x1="162" y1="182" x2="172" y2="182" /><line x1="162" y1="198" x2="170" y2="198" />
      </g>
      <line x1="128" y1="140" x2="246" y2="140" stroke="${C.gold}" stroke-width="1.8" stroke-dasharray="5 4" />
      <line x1="253" y1="105" x2="173" y2="140" stroke="${C.red}" stroke-width="2" opacity="0.85" />
      <line x1="253" y1="140" x2="173" y2="140" stroke="${C.green}" stroke-width="2" opacity="0.9" />
      <line x1="253" y1="175" x2="173" y2="140" stroke="${C.blue}" stroke-width="2" opacity="0.85" />
      <ellipse cx="264" cy="104" rx="11" ry="7" fill="${C.white}" stroke="${C.red}" stroke-width="2" /><circle cx="264" cy="104" r="3.5" fill="${C.red}" />
      <ellipse cx="264" cy="140" rx="11" ry="7" fill="${C.white}" stroke="${C.green}" stroke-width="2" /><circle cx="264" cy="140" r="3.5" fill="${C.green}" />
      <ellipse cx="264" cy="176" rx="11" ry="7" fill="${C.white}" stroke="${C.blue}" stroke-width="2" /><circle cx="264" cy="176" r="3.5" fill="${C.blue}" />
      <text x="280" y="108" font-size="13.5" font-weight="700" fill="${C.red}">俯视 偏大</text>
      <text x="280" y="144" font-size="13.5" font-weight="700" fill="${C.greenDeep}">平视 准确</text>
      <text x="280" y="180" font-size="13.5" font-weight="700" fill="${C.blue}">仰视 偏小</text>
      <text x="183" y="282" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">俯视偏大 · 平视准确 · 仰视偏小</text>

      <rect x="370" y="12" width="334" height="290" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="40" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">沸腾实验：玻璃泡不碰底、不碰壁</text>
      <rect x="402" y="262" width="70" height="10" rx="4" fill="${C.ink2}" />
      <line x1="418" y1="84" x2="418" y2="262" stroke="${C.ink2}" stroke-width="5" stroke-linecap="round" />
      <line x1="418" y1="108" x2="524" y2="108" stroke="${C.ink2}" stroke-width="4" stroke-linecap="round" />
      <rect x="516" y="100" width="34" height="16" rx="5" fill="${C.ink2}" />
      <path d="M452 154 V240 Q452 250 462 250 H618 Q628 250 628 240 V154 Z" fill="${C.water}" />
      <line x1="452" y1="154" x2="628" y2="154" stroke="${C.blue}" stroke-width="2" />
      <path d="M448 114 V240 Q448 252 460 252 H620 Q632 252 632 240 V114" fill="none" stroke="${C.ink2}" stroke-width="3" />
      <rect x="532" y="78" width="16" height="144" rx="8" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.5" />
      <rect x="536" y="150" width="8" height="76" rx="4" fill="${C.red}" />
      <circle cx="540" cy="228" r="10" fill="${C.red}" stroke="${C.redDeep}" stroke-width="1.8" />
      <g fill="none" stroke="${C.blue}" stroke-width="1.5" opacity="0.85">
        <circle cx="478" cy="222" r="5" /><circle cx="500" cy="198" r="4" /><circle cx="594" cy="218" r="5" />
        <circle cx="612" cy="182" r="3.5" /><circle cx="566" cy="176" r="3" />
      </g>
      <text x="537" y="286" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">玻璃泡不碰底不碰壁 · 水沸腾吸热温度不变</text>
    `,
  },

  'thermal-specific-heat': {
    title: '相同质量的水和食用油吸收相同热量，水升温少、食用油升温多',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="432" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="232" y="40" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">相同质量、吸收相同热量</text>
      <text x="232" y="62" text-anchor="middle" font-size="13.5" fill="${C.muted}">水升温慢，食用油升温快</text>

      <path d="M74 162 V216 Q74 228 86 228 H166 Q178 228 178 216 V162 Z" fill="${C.water}" />
      <line x1="74" y1="162" x2="178" y2="162" stroke="${C.blue}" stroke-width="2" />
      <path d="M70 136 V216 Q70 232 86 232 H166 Q182 232 182 216 V136" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <text x="126" y="204" text-anchor="middle" font-size="20" font-weight="700" fill="${C.blue}">水</text>
      <rect x="114" y="96" width="14" height="120" rx="7" fill="${C.white}" stroke="${C.ink2}" stroke-width="2" />
      <rect x="117" y="146" width="8" height="66" rx="4" fill="${C.red}" />
      <circle cx="121" cy="210" r="8" fill="${C.red}" stroke="${C.redDeep}" stroke-width="1.5" />
      <text x="126" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">升高 10℃</text>
      <rect x="94" y="238" width="64" height="10" rx="5" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.6" />

      <path d="M278 162 V216 Q278 228 290 228 H370 Q382 228 382 216 V162 Z" fill="#f3e2c4" />
      <line x1="278" y1="162" x2="382" y2="162" stroke="${C.gold}" stroke-width="2" />
      <path d="M274 136 V216 Q274 232 290 232 H370 Q386 232 386 216 V136" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <text x="330" y="204" text-anchor="middle" font-size="18" font-weight="700" fill="${C.goldDeep}">食用油</text>
      <rect x="318" y="96" width="14" height="120" rx="7" fill="${C.white}" stroke="${C.ink2}" stroke-width="2" />
      <rect x="321" y="114" width="8" height="98" rx="4" fill="${C.red}" />
      <circle cx="325" cy="210" r="8" fill="${C.red}" stroke="${C.redDeep}" stroke-width="1.5" />
      <text x="330" y="84" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">升高约 20℃</text>
      <rect x="298" y="238" width="64" height="10" rx="5" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.6" />
      <text x="232" y="272" text-anchor="middle" font-size="13.5" fill="${C.muted}">同一热源加热相同时间 → 吸收的热量相同</text>

      <rect x="464" y="12" width="240" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="584" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">比热容 c</text>
      <text x="584" y="64" text-anchor="middle" font-size="13" fill="${C.muted}">水的比热容更大</text>
      <text x="584" y="90" text-anchor="middle" font-size="12" fill="${C.muted}">×10³ J/(kg·℃)</text>
      <text x="516" y="128" text-anchor="end" font-size="14" font-weight="700" fill="${C.blue}">水</text>
      <rect x="524" y="106" width="128" height="28" rx="6" fill="${C.blue}" />
      <text x="660" y="126" font-size="14" font-weight="700" fill="${C.ink}">4.2</text>
      <text x="516" y="176" text-anchor="end" font-size="14" font-weight="700" fill="${C.goldDeep}">食用油</text>
      <rect x="524" y="154" width="61" height="28" rx="6" fill="${C.gold}" />
      <text x="593" y="174" font-size="13.5" font-weight="700" fill="${C.goldDeep}">约 2.0</text>
      <text x="584" y="226" text-anchor="middle" font-size="12.5" fill="${C.muted}">质量相等、吸热相同时</text>
      <text x="584" y="252" text-anchor="middle" font-size="15" font-weight="700" fill="${C.goldDeep}">Δt 与 c 成反比</text>
    `,
  },

  'thermal-engine-efficiency': {
    title: '热机能量流向：有用功占 40%，损失占 60%，效率总小于 100%',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="432" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="232" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">燃料完全燃烧释放的总热量 Q放（100%）</text>
      <rect x="42" y="58" width="380" height="40" rx="9" fill="${C.greenSoft}" />
      <rect x="42" y="58" width="152" height="40" rx="9" fill="${C.green}" />
      <rect x="194" y="58" width="228" height="40" rx="0" fill="${C.redSoft}" />
      <rect x="408" y="58" width="14" height="40" rx="0" fill="${C.redSoft}" />
      <text x="118" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="${C.white}">有用功 40%</text>
      <text x="308" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="${C.redDeep}">损失 60%</text>
      <line x1="118" y1="102" x2="118" y2="122" stroke="${C.green}" stroke-width="2.5" marker-end="url(#thermal-engine-efficiency-arrow-green)" />
      <line x1="308" y1="102" x2="308" y2="122" stroke="${C.red}" stroke-width="2.5" marker-end="url(#thermal-engine-efficiency-arrow-red)" />

      <rect x="42" y="128" width="188" height="108" rx="12" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.4" />
      <text x="56" y="154" font-size="15" font-weight="700" fill="${C.greenDeep}">有用功 W有</text>
      <text x="56" y="180" font-size="15" font-weight="700" fill="${C.ink}">1.84×10⁷ J</text>
      <text x="56" y="204" font-size="13.5" fill="${C.ink2}">用来做有用功</text>
      <text x="56" y="224" font-size="13.5" fill="${C.ink2}">如：驱动汽车前进</text>

      <rect x="248" y="128" width="174" height="108" rx="12" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.4" />
      <text x="262" y="154" font-size="15" font-weight="700" fill="${C.redDeep}">损失的能量</text>
      <text x="262" y="180" font-size="13.5" fill="${C.ink2}">散热损失</text>
      <text x="262" y="202" font-size="13.5" fill="${C.ink2}">克服摩擦</text>
      <text x="262" y="224" font-size="13.5" fill="${C.ink2}">废气带走</text>

      <rect x="62" y="246" width="340" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="232" y="267" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">η = W有 ÷ Q放 × 100% = 40%</text>

      <rect x="464" y="12" width="240" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="584" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">热机效率三句话</text>
      <rect x="478" y="60" width="212" height="60" rx="11" fill="${C.goldSoft}" />
      <text x="490" y="86" font-size="14.5" font-weight="700" fill="${C.ink}">分母：Q放</text>
      <text x="490" y="107" font-size="12.5" fill="${C.ink2}">燃料完全燃烧放出的热量</text>
      <rect x="478" y="132" width="212" height="60" rx="11" fill="${C.greenSoft}" />
      <text x="490" y="158" font-size="14.5" font-weight="700" fill="${C.ink}">分子：W有</text>
      <text x="490" y="179" font-size="12.5" fill="${C.ink2}">真正用来做有用功的能量</text>
      <rect x="478" y="204" width="212" height="60" rx="11" fill="${C.blueSoft}" />
      <text x="490" y="230" font-size="14.5" font-weight="700" fill="${C.ink}">效率总小于 100%</text>
      <text x="490" y="251" font-size="12.5" fill="${C.ink2}">总有散热、摩擦与废气损失</text>
    `,
  },
};
