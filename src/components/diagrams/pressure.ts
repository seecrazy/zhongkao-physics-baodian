import { C, hatchHorizontal } from './helpers';
import type { DiagramDef } from './types';

export const pressureDiagrams: Record<string, DiagramDef> = {
  'pressure-cut-block': {
    title: '柱体切割：竖直切一半压强不变，水平切一半压强减半',
    viewBox: '0 0 720 290',
    body: `
      <rect x="16" y="12" width="334" height="270" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">沿竖直方向切去一半：压强不变</text>
      <line x1="52" y1="196" x2="332" y2="196" stroke="${C.ink}" stroke-width="3" />
      ${hatchHorizontal(60, 332, 196, 16, 11)}
      <rect x="70" y="96" width="90" height="100" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.4" />
      <line x1="54" y1="96" x2="64" y2="96" stroke="${C.muted}" stroke-width="1.6" />
      <line x1="54" y1="196" x2="64" y2="196" stroke="${C.muted}" stroke-width="1.6" />
      <line x1="59" y1="96" x2="59" y2="196" stroke="${C.muted}" stroke-width="1.6" />
      <text x="50" y="151" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">h</text>
      <text x="115" y="84" text-anchor="middle" font-size="13" fill="${C.muted}">切前</text>
      <line x1="170" y1="146" x2="206" y2="146" stroke="${C.ink2}" stroke-width="2.4" marker-end="url(#pressure-cut-block-arrow-arrow)" />
      <rect x="222" y="96" width="42" height="100" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.4" />
      <rect x="264" y="96" width="42" height="100" fill="none" stroke="${C.blue}" stroke-width="2" stroke-dasharray="6 5" opacity="0.55" />
      <text x="243" y="84" text-anchor="middle" font-size="13" fill="${C.muted}">切后</text>
      <text x="285" y="84" text-anchor="middle" font-size="13" fill="${C.muted}">去掉</text>
      <text x="183" y="230" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">切后：G/2、S/2，高度 h 不变</text>
      <rect x="34" y="246" width="298" height="34" rx="17" fill="${C.greenSoft}" />
      <text x="183" y="268" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.greenDeep}">p′ = (G/2) ÷ (S/2) = G/S = p</text>

      <rect x="370" y="12" width="334" height="270" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">沿水平方向切去一半：压强减半</text>
      <line x1="406" y1="196" x2="684" y2="196" stroke="${C.ink}" stroke-width="3" />
      ${hatchHorizontal(414, 684, 196, 16, 11)}
      <rect x="422" y="146" width="90" height="50" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.4" />
      <rect x="422" y="96" width="90" height="50" fill="none" stroke="${C.goldDeep}" stroke-width="2" stroke-dasharray="6 5" opacity="0.55" />
      <text x="467" y="84" text-anchor="middle" font-size="13" fill="${C.muted}">去掉上半</text>
      <line x1="408" y1="96" x2="418" y2="96" stroke="${C.muted}" stroke-width="1.6" />
      <line x1="408" y1="196" x2="418" y2="196" stroke="${C.muted}" stroke-width="1.6" />
      <line x1="413" y1="96" x2="413" y2="196" stroke="${C.muted}" stroke-width="1.6" />
      <text x="404" y="151" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">h</text>
      <line x1="524" y1="146" x2="534" y2="146" stroke="${C.muted}" stroke-width="1.6" />
      <line x1="524" y1="196" x2="534" y2="196" stroke="${C.muted}" stroke-width="1.6" />
      <line x1="529" y1="146" x2="529" y2="196" stroke="${C.muted}" stroke-width="1.6" />
      <text x="540" y="176" font-size="14" font-weight="700" fill="${C.goldDeep}">h/2</text>
      <text x="537" y="230" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">切后：G/2、S 不变，高度变为 h/2</text>
      <rect x="388" y="246" width="298" height="34" rx="17" fill="${C.blueSoft}" />
      <text x="537" y="268" text-anchor="middle" font-size="14" font-weight="700" fill="${C.blue}">p′ = ρg(h/2) = p/2 → 压强减半</text>
    `,
  },

  'pressure-liquid-depth': {
    title: '同种液体同一深度，容器形状不同但底部压强相同，底部压力与液体重力大小关系不同',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="688" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="36" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">同种液体、同一深度：容器形状不同，底部压强相同</text>
      <text x="360" y="60" text-anchor="middle" font-size="13.5" fill="${C.muted}">p = ρ液 g h，与容器形状、液体总重无关</text>

      <polygon points="50.1,120 225.9,120 186,220 86,220" fill="${C.water}" />
      <polyline points="40,92 86,220" fill="none" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />
      <polyline points="236,92 186,220" fill="none" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />
      <line x1="50.1" y1="120" x2="225.9" y2="120" stroke="${C.blue}" stroke-width="2.4" />
      <rect x="80" y="220" width="112" height="6" rx="3" fill="${C.ink2}" />
      <line x1="138" y1="120" x2="138" y2="220" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="4 4" />
      <line x1="132" y1="120" x2="144" y2="120" stroke="${C.ink}" stroke-width="1.5" />
      <line x1="132" y1="220" x2="144" y2="220" stroke="${C.ink}" stroke-width="1.5" />
      <text x="148" y="174" font-size="14" font-weight="700" fill="${C.ink}">h</text>
      <text x="138" y="246" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">口大底小</text>
      <text x="138" y="268" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.red}">F &lt; G液</text>

      <rect x="312" y="120" width="96" height="100" fill="${C.water}" />
      <line x1="310" y1="120" x2="410" y2="120" stroke="${C.blue}" stroke-width="2.4" />
      <polyline points="308,92 308,220" fill="none" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />
      <polyline points="412,92 412,220" fill="none" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />
      <rect x="302" y="220" width="112" height="6" rx="3" fill="${C.ink2}" />
      <line x1="360" y1="120" x2="360" y2="220" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="4 4" />
      <line x1="354" y1="120" x2="366" y2="120" stroke="${C.ink}" stroke-width="1.5" />
      <line x1="354" y1="220" x2="366" y2="220" stroke="${C.ink}" stroke-width="1.5" />
      <text x="370" y="174" font-size="14" font-weight="700" fill="${C.ink}">h</text>
      <text x="360" y="246" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">直筒</text>
      <text x="360" y="268" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.greenDeep}">F = G液</text>

      <polygon points="554,120 614.4,120 630,220 534,220" fill="${C.water}" />
      <line x1="554" y1="120" x2="616" y2="120" stroke="${C.blue}" stroke-width="2.4" />
      <polyline points="554,92 534,220" fill="none" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />
      <polyline points="616,92 630,220" fill="none" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />
      <rect x="528" y="220" width="112" height="6" rx="3" fill="${C.ink2}" />
      <line x1="582" y1="120" x2="582" y2="220" stroke="${C.ink}" stroke-width="1.5" stroke-dasharray="4 4" />
      <line x1="576" y1="120" x2="588" y2="120" stroke="${C.ink}" stroke-width="1.5" />
      <line x1="576" y1="220" x2="588" y2="220" stroke="${C.ink}" stroke-width="1.5" />
      <text x="592" y="174" font-size="14" font-weight="700" fill="${C.ink}">h</text>
      <text x="582" y="246" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">口小底大</text>
      <text x="582" y="268" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.blue}">F &gt; G液</text>
    `,
  },

  'pressure-fluid-lift': {
    title: '流体压强：流速大的位置压强小，机翼上方流速大压强小，下方压强大产生升力',
    viewBox: '0 0 720 280',
    body: `
      <rect x="16" y="12" width="374" height="256" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="203" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">机翼升力：流速大 → 压强小</text>
      <path d="M34 122 Q160 56 330 112" fill="none" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#pressure-fluid-lift-arrow-blue)" />
      <path d="M34 190 Q180 202 330 182" fill="none" stroke="${C.green}" stroke-width="2.4" marker-end="url(#pressure-fluid-lift-arrow-green)" />
      <path d="M62 140 C90 100 190 92 298 144 C240 138 170 146 96 154 C80 154 64 150 62 140 Z" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.5" />
      <line x1="180" y1="74" x2="180" y2="100" stroke="${C.blue}" stroke-width="2.4" marker-end="url(#pressure-fluid-lift-arrow-blue)" />
      <line x1="180" y1="190" x2="180" y2="152" stroke="${C.red}" stroke-width="2.6" marker-end="url(#pressure-fluid-lift-arrow-red)" />
      <text x="192" y="96" font-size="13.5" font-weight="700" fill="${C.blue}">压强小</text>
      <text x="192" y="180" font-size="13.5" font-weight="700" fill="${C.red}">压强大 → 升力</text>
      <text x="203" y="226" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.blue}">上方：流速大 → 压强小</text>
      <text x="203" y="250" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.red}">下方：流速小 → 压强大 → 升力</text>

      <rect x="406" y="12" width="298" height="256" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="555" y="38" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">流速大 → 压强小</text>
      <rect x="420" y="52" width="270" height="54" rx="11" fill="${C.blueSoft}" />
      <text x="432" y="76" font-size="13.5" font-weight="700" fill="${C.ink}">吹纸条：中间流速大</text>
      <text x="432" y="96" font-size="13" fill="${C.ink2}">压强小 → 两纸靠拢</text>
      <rect x="420" y="116" width="270" height="54" rx="11" fill="${C.goldSoft}" />
      <text x="432" y="140" font-size="13.5" font-weight="700" fill="${C.ink}">站台安全线：车过流速大</text>
      <text x="432" y="160" font-size="12.5" fill="${C.ink2}">压强小 → 人被压向列车</text>
      <rect x="420" y="180" width="270" height="50" rx="11" fill="${C.greenSoft}" />
      <text x="432" y="202" font-size="13.5" font-weight="700" fill="${C.ink}">香蕉球：一侧流速大</text>
      <text x="432" y="221" font-size="12.5" fill="${C.ink2}">压强小 → 飞行路线弯折</text>
      <text x="555" y="254" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.goldDeep}">流体：流速大的位置压强小</text>
    `,
  },

  'buoyancy-weighing': {
    title: '称重法测浮力：空气中 8 N，浸没水中 5 N，浮力 3 N；浸没酒精中浮力 2.6 N',
    viewBox: '0 0 720 290',
    body: `
      <rect x="16" y="12" width="404" height="270" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="218" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">称重法：F浮 = G − F示</text>

      <circle cx="118" cy="62" r="6" fill="none" stroke="${C.ink2}" stroke-width="2.2" />
      <rect x="101" y="68" width="34" height="106" rx="8" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.5" />
      <g stroke="${C.muted}" stroke-width="1.4">
        <line x1="135" y1="80" x2="127" y2="80" /><line x1="135" y1="97.6" x2="129" y2="97.6" /><line x1="135" y1="115.2" x2="127" y2="115.2" />
        <line x1="135" y1="132.8" x2="129" y2="132.8" /><line x1="135" y1="150.4" x2="127" y2="150.4" /><line x1="135" y1="168" x2="129" y2="168" />
      </g>
      <line x1="105" y1="150.4" x2="132" y2="150.4" stroke="${C.red}" stroke-width="2.6" />
      <line x1="118" y1="174" x2="118" y2="190" stroke="${C.ink2}" stroke-width="2.4" />
      <rect x="98" y="190" width="40" height="32" rx="4" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.2" />
      <text x="146" y="147" font-size="15" font-weight="700" fill="${C.red}">8 N</text>
      <text x="118" y="252" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">空气中：G = 8 N</text>

      <circle cx="296" cy="62" r="6" fill="none" stroke="${C.ink2}" stroke-width="2.2" />
      <rect x="279" y="68" width="34" height="106" rx="8" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.5" />
      <g stroke="${C.muted}" stroke-width="1.4">
        <line x1="313" y1="80" x2="305" y2="80" /><line x1="313" y1="97.6" x2="307" y2="97.6" /><line x1="313" y1="115.2" x2="305" y2="115.2" />
        <line x1="313" y1="132.8" x2="307" y2="132.8" /><line x1="313" y1="150.4" x2="305" y2="150.4" /><line x1="313" y1="168" x2="307" y2="168" />
      </g>
      <line x1="283" y1="124" x2="310" y2="124" stroke="${C.red}" stroke-width="2.6" />
      <text x="324" y="121" font-size="15" font-weight="700" fill="${C.red}">5 N</text>
      <line x1="296" y1="174" x2="296" y2="198" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M246 178 V250 Q246 258 254 258 H338 Q346 258 346 250 V178" fill="none" stroke="${C.ink2}" stroke-width="2.4" />
      <path d="M250 192 H342 V250 Q342 254 338 254 H254 Q250 254 250 250 Z" fill="${C.water}" />
      <line x1="250" y1="192" x2="342" y2="192" stroke="${C.blue}" stroke-width="2.2" />
      <rect x="278" y="198" width="36" height="32" rx="4" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.2" />
      <text x="296" y="274" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">浸没在水中：F示 = 5 N</text>

      <rect x="436" y="12" width="268" height="270" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="570" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">算浮力，比密度</text>
      <rect x="450" y="54" width="240" height="64" rx="11" fill="${C.blueSoft}" />
      <text x="464" y="80" font-size="14.5" font-weight="700" fill="${C.ink}">F浮 = G − F示</text>
      <text x="464" y="104" font-size="15" font-weight="700" fill="${C.red}">= 8 N − 5 N = 3 N</text>
      <rect x="450" y="128" width="240" height="64" rx="11" fill="${C.goldSoft}" />
      <text x="464" y="154" font-size="13.5" fill="${C.ink}">浸没酒精：F示′ = 5.4 N</text>
      <text x="464" y="178" font-size="14" font-weight="700" fill="${C.goldDeep}">F浮′ = 8 − 5.4 = 2.6 N</text>
      <rect x="450" y="202" width="240" height="66" rx="11" fill="${C.greenSoft}" />
      <text x="464" y="226" font-size="13.5" font-weight="700" fill="${C.ink}">V排 相同、液体密度不同</text>
      <text x="464" y="248" font-size="13" fill="${C.ink}">→ 浮力不同，与 ρ液 有关</text>
    `,
  },

  'buoyancy-states': {
    title: '浮沉三态：漂浮与悬浮时浮力等于重力，下沉时浮力小于重力，沉底还受支持力',
    viewBox: '0 0 720 292',
    body: `
      <rect x="16" y="12" width="222" height="268" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="127" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="${C.blue}">漂浮</text>
      <text x="127" y="60" text-anchor="middle" font-size="13" fill="${C.muted}">部分露出水面</text>
      <path d="M64 92 V164 Q64 176 76 176 H178 Q190 176 190 164 V92" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <path d="M69 112 H185 V164 Q185 170 179 170 H75 Q69 170 69 164 Z" fill="${C.water}" />
      <line x1="69" y1="112" x2="185" y2="112" stroke="${C.blue}" stroke-width="2.2" />
      <circle cx="127" cy="112" r="14" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.2" />
      <line x1="127" y1="106" x2="127" y2="72" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#buoyancy-states-arrow-blue)" />
      <line x1="127" y1="118" x2="127" y2="154" stroke="${C.red}" stroke-width="2.6" marker-end="url(#buoyancy-states-arrow-red)" />
      <text x="138" y="88" font-size="13.5" font-weight="700" fill="${C.blue}">F浮</text>
      <text x="138" y="150" font-size="13.5" font-weight="700" fill="${C.red}">G</text>
      <text x="127" y="230" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">F浮 = G物</text>
      <text x="127" y="250" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">ρ物 &lt; ρ液</text>
      <text x="127" y="267" text-anchor="middle" font-size="12.5" fill="${C.muted}">V排 &lt; V物（部分露出）</text>

      <rect x="249" y="12" width="222" height="268" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="${C.greenDeep}">悬浮</text>
      <text x="360" y="60" text-anchor="middle" font-size="13" fill="${C.muted}">全部浸没，任意位置</text>
      <path d="M297 92 V164 Q297 176 309 176 H411 Q423 176 423 164 V92" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <path d="M302 112 H418 V164 Q418 170 412 170 H308 Q302 170 302 164 Z" fill="${C.water}" />
      <line x1="302" y1="112" x2="418" y2="112" stroke="${C.blue}" stroke-width="2.2" />
      <circle cx="360" cy="144" r="13" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.2" />
      <line x1="360" y1="138" x2="360" y2="104" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#buoyancy-states-arrow-blue)" />
      <line x1="360" y1="150" x2="360" y2="184" stroke="${C.red}" stroke-width="2.6" marker-end="url(#buoyancy-states-arrow-red)" />
      <text x="372" y="118" font-size="13.5" font-weight="700" fill="${C.blue}">F浮</text>
      <text x="372" y="180" font-size="13.5" font-weight="700" fill="${C.red}">G</text>
      <text x="360" y="230" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">F浮 = G物</text>
      <text x="360" y="250" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">ρ物 = ρ液</text>
      <text x="360" y="267" text-anchor="middle" font-size="12.5" fill="${C.muted}">V排 = V物（全部浸没）</text>

      <rect x="482" y="12" width="222" height="268" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="593" y="38" text-anchor="middle" font-size="17" font-weight="700" fill="${C.red}">下沉</text>
      <text x="593" y="60" text-anchor="middle" font-size="13" fill="${C.muted}">沉在杯底</text>
      <path d="M530 92 V164 Q530 176 542 176 H644 Q656 176 656 164 V92" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <path d="M535 112 H651 V164 Q651 170 645 170 H541 Q535 170 535 164 Z" fill="${C.water}" />
      <line x1="535" y1="112" x2="651" y2="112" stroke="${C.blue}" stroke-width="2.2" />
      <circle cx="593" cy="160" r="14" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.2" />
      <line x1="584" y1="156" x2="584" y2="126" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#buoyancy-states-arrow-blue)" />
      <line x1="604" y1="166" x2="604" y2="136" stroke="${C.green}" stroke-width="2.6" marker-end="url(#buoyancy-states-arrow-green)" />
      <line x1="593" y1="172" x2="593" y2="214" stroke="${C.red}" stroke-width="2.6" marker-end="url(#buoyancy-states-arrow-red)" />
      <text x="576" y="138" text-anchor="end" font-size="13.5" font-weight="700" fill="${C.blue}">F浮</text>
      <text x="613" y="148" font-size="13.5" font-weight="700" fill="${C.greenDeep}">F支</text>
      <text x="605" y="210" font-size="13.5" font-weight="700" fill="${C.red}">G</text>
      <text x="593" y="230" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">F浮 + F支 = G物</text>
      <text x="593" y="250" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">ρ物 &gt; ρ液</text>
      <text x="593" y="268" text-anchor="middle" font-size="12.5" fill="${C.muted}">沉底后还受支持力</text>
    `,
  },

  'buoyancy-overflow': {
    title: '溢水杯实验：物体浸没排开的水流入小桶，浮力等于排开液体的重力',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="414" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="223" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">溢水杯实验：F浮 = G排</text>
      <text x="166" y="86" text-anchor="middle" font-size="13" fill="${C.muted}">水装到溢水口</text>
      <circle cx="170" cy="95" r="3.5" fill="none" stroke="${C.ink2}" stroke-width="1.8" />
      <line x1="170" y1="98" x2="170" y2="158" stroke="${C.muted}" stroke-width="1.8" />
      <path d="M94 130 H246 V208 Q246 220 234 220 H106 Q94 220 94 208 Z" fill="${C.water}" />
      <rect x="146" y="158" width="48" height="46" rx="5" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2.4" />
      <text x="170" y="186" text-anchor="middle" font-size="13" fill="${C.ink}">物块</text>
      <line x1="94" y1="130" x2="246" y2="130" stroke="${C.blue}" stroke-width="2.4" />
      <path d="M90 102 V210 Q90 224 104 224 H236 Q250 224 250 210 V102" fill="none" stroke="${C.ink2}" stroke-width="3" />
      <line x1="250" y1="122" x2="296" y2="146" stroke="${C.ink2}" stroke-width="2.8" stroke-linecap="round" />
      <line x1="250" y1="142" x2="288" y2="157" stroke="${C.ink2}" stroke-width="2.8" stroke-linecap="round" />
      <line x1="296" y1="146" x2="288" y2="157" stroke="${C.ink2}" stroke-width="2.8" stroke-linecap="round" />
      <line x1="246" y1="130" x2="290" y2="149" stroke="${C.blue}" stroke-width="2.4" opacity="0.8" />
      <circle cx="294" cy="168" r="3.5" fill="${C.blue}" /><circle cx="300" cy="184" r="3.2" fill="${C.blue}" /><circle cx="306" cy="199" r="3" fill="${C.blue}" />
      <text x="44" y="254" font-size="13.5" font-weight="700" fill="${C.ink}">物体浸没</text>
      <text x="44" y="272" font-size="12.5" fill="${C.muted}">不碰底、不碰壁</text>
      <path d="M290 226 H378 V250 Q378 258 370 258 H298 Q290 258 290 250 Z" fill="${C.water}" />
      <line x1="290" y1="226" x2="378" y2="226" stroke="${C.blue}" stroke-width="2.2" />
      <path d="M284 196 V252 Q284 264 296 264 H372 Q384 264 384 252 V196" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <line x1="280" y1="196" x2="388" y2="196" stroke="${C.ink2}" stroke-width="3" stroke-linecap="round" />
      <text x="334" y="282" text-anchor="middle" font-size="13" font-weight="700" fill="${C.ink}">小桶接住溢出的水</text>

      <rect x="446" y="12" width="258" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="575" y="38" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">阿基米德原理</text>
      <rect x="460" y="54" width="230" height="48" rx="11" fill="${C.blueSoft}" />
      <text x="575" y="84" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">F浮 = G排 = ρ液 g V排</text>
      <rect x="460" y="114" width="230" height="64" rx="11" fill="${C.goldSoft}" />
      <text x="575" y="138" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">G排 = G总 − G桶</text>
      <text x="575" y="160" text-anchor="middle" font-size="12.5" fill="${C.ink2}">（桶 + 溢出的水 − 空桶）</text>
      <rect x="460" y="190" width="230" height="64" rx="11" fill="${C.greenSoft}" />
      <text x="575" y="216" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">测出 G排，与 F浮 比较</text>
      <text x="575" y="238" text-anchor="middle" font-size="12.5" fill="${C.ink}">相等 → 阿基米德原理成立</text>
    `,
  },
};
