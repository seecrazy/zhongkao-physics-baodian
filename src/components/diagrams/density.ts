import { C } from './helpers';
import type { DiagramDef } from './types';

export const densityDiagrams: Record<string, DiagramDef> = {
  'density-cut-half': {
    title: '铁块切半密度不变，氧气瓶用掉一半质量密度减半',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="334" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">铁块切去一半：密度不变</text>
      <polygon points="52,100 72,80 152,80 132,100" fill="#d5dde5" stroke="${C.ink2}" stroke-width="2" stroke-linejoin="round" />
      <polygon points="132,100 152,80 152,160 132,180" fill="#b3c0cd" stroke="${C.ink2}" stroke-width="2" stroke-linejoin="round" />
      <rect x="52" y="100" width="80" height="80" fill="#c7d2dc" stroke="${C.ink2}" stroke-width="2" />
      <line x1="92" y1="100" x2="92" y2="180" stroke="${C.ink2}" stroke-width="1.6" stroke-dasharray="5 4" opacity="0.7" />
      <text x="92" y="206" text-anchor="middle" font-size="14" fill="${C.ink2}">整块：m、V</text>
      <text x="92" y="226" text-anchor="middle" font-size="14" fill="${C.ink2}">密度 ρ</text>
      <line x1="168" y1="140" x2="204" y2="140" stroke="${C.ink2}" stroke-width="2.6" marker-end="url(#density-cut-half-arrow-arrow)" />
      <polygon points="240,100 258,82 308,82 290,100" fill="#d5dde5" stroke="${C.ink2}" stroke-width="2" stroke-linejoin="round" />
      <polygon points="290,100 308,82 308,162 290,180" fill="#b3c0cd" stroke="${C.ink2}" stroke-width="2" stroke-linejoin="round" />
      <rect x="240" y="100" width="50" height="80" fill="#c7d2dc" stroke="${C.ink2}" stroke-width="2" />
      <text x="276" y="206" text-anchor="middle" font-size="14" fill="${C.ink2}">每一半：m/2、V/2</text>
      <text x="276" y="226" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.greenDeep}">密度 ρ 不变</text>
      <rect x="34" y="242" width="298" height="34" rx="17" fill="${C.goldSoft}" />
      <text x="183" y="264" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">ρ = (m/2) ÷ (V/2) = m/V</text>

      <rect x="370" y="12" width="334" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">氧气瓶用掉一半：密度减半</text>
      <rect x="426" y="68" width="16" height="18" rx="3" fill="${C.ink2}" />
      <rect x="414" y="84" width="40" height="104" rx="14" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.4" />
      <g fill="${C.blue}">
        <circle cx="426" cy="104" r="3.4" /><circle cx="442" cy="114" r="3.4" /><circle cx="428" cy="130" r="3.4" />
        <circle cx="440" cy="146" r="3.4" /><circle cx="426" cy="160" r="3.4" /><circle cx="442" cy="172" r="3.4" />
      </g>
      <text x="434" y="210" text-anchor="middle" font-size="13.5" fill="${C.ink2}">质量 m，体积 V</text>
      <text x="434" y="230" text-anchor="middle" font-size="14" fill="${C.ink2}">密度 ρ</text>
      <line x1="470" y1="136" x2="590" y2="136" stroke="${C.ink2}" stroke-width="2.6" marker-end="url(#density-cut-half-arrow-arrow)" />
      <text x="530" y="124" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.red}">质量用掉一半</text>
      <rect x="614" y="68" width="16" height="18" rx="3" fill="${C.ink2}" />
      <rect x="602" y="84" width="40" height="104" rx="14" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.4" />
      <g fill="${C.blue}">
        <circle cx="614" cy="112" r="3.4" /><circle cx="630" cy="128" r="3.4" />
        <circle cx="616" cy="152" r="3.4" /><circle cx="630" cy="170" r="3.4" />
      </g>
      <text x="622" y="210" text-anchor="middle" font-size="13.5" fill="${C.ink2}">质量 m/2，体积 V</text>
      <text x="622" y="230" text-anchor="middle" font-size="14" font-weight="700" fill="${C.red}">密度 ρ/2</text>
      <rect x="388" y="242" width="298" height="34" rx="17" fill="${C.goldSoft}" />
      <text x="537" y="264" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">ρ′ = (m/2) ÷ V = ρ/2</text>
    `,
  },

  'density-hollow': {
    title: '判断空心球：假设实心算质量 178 g，大于实际 158 g，所以是空心',
    viewBox: '0 0 720 290',
    body: `
      <rect x="16" y="12" width="300" height="264" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="166" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">是空心还是实心？</text>
      <circle cx="150" cy="140" r="62" fill="#e7c9a2" stroke="${C.goldDeep}" stroke-width="3" />
      <circle cx="164" cy="140" r="30" fill="${C.white}" stroke="${C.goldDeep}" stroke-width="2.4" stroke-dasharray="6 5" />
      <line x1="186" y1="162" x2="222" y2="196" stroke="${C.goldDeep}" stroke-width="1.8" />
      <text x="166" y="186" text-anchor="middle" font-size="13.5" fill="${C.muted}">剖面示意</text>
      <text x="226" y="214" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">空心部分</text>
      <text x="166" y="258" text-anchor="middle" font-size="14" fill="${C.ink2}">铜球：m=158 g，V=20 cm³</text>

      <rect x="332" y="12" width="372" height="264" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="518" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">假设实心，再比较质量</text>
      <rect x="348" y="58" width="340" height="60" rx="12" fill="${C.blueSoft}" />
      <text x="364" y="84" font-size="14.5" fill="${C.ink}">若实心：ρ铜 = 8.9 g/cm³</text>
      <text x="364" y="106" font-size="14.5" font-weight="700" fill="${C.blue}">m实 = ρV = 8.9 × 20 = 178 g</text>
      <rect x="348" y="130" width="340" height="60" rx="12" fill="${C.goldSoft}" />
      <text x="364" y="156" font-size="14.5" font-weight="700" fill="${C.ink}">实际质量 158 g ＜ 178 g</text>
      <text x="364" y="178" font-size="14" fill="${C.goldDeep}">少了 20 g → 这个球是空心的</text>
      <rect x="348" y="202" width="340" height="58" rx="12" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.2" />
      <text x="364" y="227" font-size="14" font-weight="700" fill="${C.greenDeep}">空心部分体积：</text>
      <text x="364" y="248" font-size="14" fill="${C.ink}">V空 = 20 − 158 ÷ 8.9 ≈ 2.25 cm³</text>
    `,
  },

  'density-balance': {
    title: '天平调平：指针偏右，平衡螺母向左调；称量时左物右码',
    viewBox: '0 0 720 280',
    body: `
      <rect x="16" y="12" width="334" height="256" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">调平：指针偏右，螺母向左调</text>
      <path d="M146 204 H234 L226 190 H154 Z" fill="${C.ink2}" />
      <rect x="186" y="102" width="9" height="90" fill="${C.ink2}" />
      <line x1="108" y1="92" x2="272" y2="112" stroke="${C.ink2}" stroke-width="5" stroke-linecap="round" />
      <line x1="190" y1="102" x2="199" y2="170" stroke="${C.red}" stroke-width="3" stroke-linecap="round" />
      <line x1="160" y1="172" x2="220" y2="172" stroke="${C.muted}" stroke-width="2" />
      <line x1="190" y1="166" x2="190" y2="178" stroke="${C.muted}" stroke-width="2" />
      <circle cx="99" cy="91" r="6" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="1.6" />
      <circle cx="281" cy="113" r="6" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="1.6" />
      <path d="M108 92 L86 126 M108 92 L128 126" stroke="${C.muted}" stroke-width="1.6" />
      <path d="M82 126 H132 Q128 140 107 140 Q86 140 82 126 Z" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2" />
      <path d="M272 112 L250 146 M272 112 L292 146" stroke="${C.muted}" stroke-width="1.6" />
      <path d="M246 146 H296 Q292 160 271 160 Q250 160 246 146 Z" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2" />
      <text x="224" y="186" font-size="14" font-weight="700" fill="${C.red}">指针偏右</text>
      <line x1="118" y1="58" x2="78" y2="58" stroke="${C.gold}" stroke-width="2.6" marker-end="url(#density-balance-arrow-gold)" />
      <text x="124" y="63" font-size="13.5" font-weight="700" fill="${C.goldDeep}">螺母向左调</text>
      <rect x="34" y="226" width="298" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="183" y="247" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">口诀：左偏右调，右偏左调</text>

      <rect x="370" y="12" width="334" height="256" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">称量：左物右码，指针居中</text>
      <path d="M494 206 H586 L578 194 H502 Z" fill="${C.ink2}" />
      <rect x="538" y="104" width="9" height="90" fill="${C.ink2}" />
      <line x1="420" y1="104" x2="664" y2="104" stroke="${C.ink2}" stroke-width="5" stroke-linecap="round" />
      <line x1="542" y1="104" x2="542" y2="174" stroke="${C.green}" stroke-width="3" stroke-linecap="round" />
      <line x1="512" y1="176" x2="572" y2="176" stroke="${C.muted}" stroke-width="2" />
      <line x1="542" y1="170" x2="542" y2="182" stroke="${C.muted}" stroke-width="2" />
      <text x="554" y="190" font-size="13.5" fill="${C.greenDeep}">指针居中</text>
      <path d="M420 104 L396 134 M420 104 L444 134" stroke="${C.muted}" stroke-width="1.6" />
      <path d="M392 134 H448 Q444 150 420 150 Q396 150 392 134 Z" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2" />
      <polygon points="404,134 410,117 430,112 438,127 434,134" fill="#b9c3cd" stroke="${C.ink2}" stroke-width="2" stroke-linejoin="round" />
      <path d="M664 104 L640 134 M664 104 L688 134" stroke="${C.muted}" stroke-width="1.6" />
      <path d="M636 134 H692 Q688 150 664 150 Q640 150 636 134 Z" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2" />
      <rect x="649" y="114" width="30" height="20" rx="3" fill="${C.goldSoft}" stroke="${C.goldDeep}" stroke-width="2" />
      <circle cx="664" cy="110" r="5" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="1.6" />
      <rect x="594" y="88" width="14" height="12" rx="3" fill="${C.blue}" />
      <text x="601" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="${C.blue}">游码 4 g</text>
      <text x="420" y="172" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">石块 54 g</text>
      <text x="664" y="172" text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">砝码 50 g</text>
      <rect x="390" y="216" width="294" height="36" rx="18" fill="${C.blueSoft}" />
      <text x="537" y="240" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">m = 50 g + 4 g = 54 g</text>
    `,
  },

  'density-displacement': {
    title: '排水法测体积：V1=30 mL，放入石块后 V2=50 mL，体积 20 cm³，密度 2.7 g/cm³',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="414" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="223" y="40" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">排水法：V = V₂ − V₁</text>
      <path d="M82 148 V232 Q82 240 90 240 H146 Q154 240 154 232 V148 Z" fill="${C.water}" />
      <line x1="82" y1="148" x2="154" y2="148" stroke="${C.blue}" stroke-width="2.5" />
      <path d="M78 70 V232 Q78 244 90 244 H146 Q158 244 158 232 V70" fill="none" stroke="${C.ink2}" stroke-width="3" />
      <g stroke="${C.muted}" stroke-width="1.6">
        <line x1="158" y1="212" x2="168" y2="212" /><line x1="158" y1="180" x2="168" y2="180" />
        <line x1="158" y1="148" x2="170" y2="148" stroke="${C.gold}" stroke-width="2.2" /><line x1="158" y1="116" x2="168" y2="116" /><line x1="158" y1="84" x2="168" y2="84" />
      </g>
      <g font-size="12.5" fill="${C.muted}">
        <text x="172" y="216">10</text><text x="172" y="184">20</text><text x="172" y="152">30</text><text x="172" y="120">40</text><text x="172" y="88">50</text>
      </g>
      <text x="118" y="270" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">V₁ = 30 mL</text>

      <path d="M270 84 V232 Q270 240 278 240 H334 Q342 240 342 232 V84 Z" fill="${C.water}" />
      <line x1="270" y1="84" x2="342" y2="84" stroke="${C.blue}" stroke-width="2.5" />
      <line x1="306" y1="72" x2="306" y2="204" stroke="${C.muted}" stroke-width="1.6" />
      <polygon points="284,232 290,210 310,202 326,212 328,230 308,236" fill="#a9b6c4" stroke="${C.ink2}" stroke-width="2" stroke-linejoin="round" />
      <path d="M266 70 V232 Q266 244 278 244 H334 Q346 244 346 232 V70" fill="none" stroke="${C.ink2}" stroke-width="3" />
      <g stroke="${C.muted}" stroke-width="1.6">
        <line x1="346" y1="212" x2="356" y2="212" /><line x1="346" y1="180" x2="356" y2="180" /><line x1="346" y1="148" x2="356" y2="148" /><line x1="346" y1="116" x2="356" y2="116" />
        <line x1="346" y1="84" x2="358" y2="84" stroke="${C.gold}" stroke-width="2.2" />
      </g>
      <g font-size="12.5" fill="${C.muted}">
        <text x="360" y="216">10</text><text x="360" y="184">20</text><text x="360" y="152">30</text><text x="360" y="120">40</text><text x="360" y="88" fill="${C.goldDeep}" font-weight="700">50</text>
      </g>
      <text x="306" y="270" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">V₂ = 50 mL</text>
      <text x="238" y="178" text-anchor="middle" font-size="13" fill="${C.muted}">放入</text>
      <text x="238" y="196" text-anchor="middle" font-size="13" fill="${C.muted}">石块</text>

      <rect x="446" y="12" width="258" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="575" y="42" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">读数与计算</text>
      <rect x="460" y="58" width="230" height="40" rx="11" fill="${C.blueSoft}" />
      <text x="575" y="84" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">m = 54 g</text>
      <rect x="460" y="110" width="230" height="64" rx="11" fill="${C.goldSoft}" />
      <text x="575" y="136" text-anchor="middle" font-size="14" fill="${C.ink}">V = V₂ − V₁ = 50 − 30</text>
      <text x="575" y="158" text-anchor="middle" font-size="14" fill="${C.ink}">= 20 mL = 20 cm³</text>
      <rect x="460" y="186" width="230" height="84" rx="11" fill="${C.greenSoft}" />
      <text x="575" y="212" text-anchor="middle" font-size="14.5" fill="${C.ink}">ρ = m ÷ V</text>
      <text x="575" y="236" text-anchor="middle" font-size="14.5" fill="${C.ink}">= 54 g ÷ 20 cm³</text>
      <text x="575" y="260" text-anchor="middle" font-size="17" font-weight="700" fill="${C.greenDeep}">= 2.7 g/cm³</text>
    `,
  },

  'density-cylinder-read': {
    title: '量筒读数：俯视读 70 mL 偏大，平视 60 mL 准确，仰视读 50 mL 偏小',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="424" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="228" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">量筒读数：视线与液面相平</text>
      <path d="M86 148 V238 Q86 250 98 250 H158 Q170 250 170 238 V148 Z" fill="${C.water}" />
      <line x1="86" y1="148" x2="170" y2="148" stroke="${C.blue}" stroke-width="2.5" />
      <path d="M84 66 V238 Q84 252 98 252 H158 Q172 252 172 238 V66" fill="none" stroke="${C.ink2}" stroke-width="3" />
      <g stroke="${C.muted}" stroke-width="1.5">
        <line x1="172" y1="228" x2="161" y2="228" /><line x1="172" y1="212" x2="161" y2="212" />
        <line x1="172" y1="196" x2="161" y2="196" /><line x1="172" y1="180" x2="161" y2="180" />
        <line x1="172" y1="164" x2="159" y2="164" /><line x1="172" y1="148" x2="159" y2="148" />
        <line x1="172" y1="132" x2="159" y2="132" /><line x1="172" y1="116" x2="161" y2="116" />
        <line x1="172" y1="100" x2="161" y2="100" /><line x1="172" y1="84" x2="161" y2="84" />
      </g>
      <g font-size="11.5" fill="${C.ink2}" text-anchor="end">
        <text x="157" y="232">10</text><text x="157" y="216">20</text><text x="157" y="200">30</text>
        <text x="157" y="184">40</text><text x="157" y="168">50</text>
        <text x="157" y="152" fill="${C.goldDeep}" font-weight="700">60</text>
        <text x="157" y="136">70</text><text x="157" y="120">80</text><text x="157" y="104">90</text><text x="157" y="88">100</text>
      </g>
      <line x1="368" y1="74" x2="118" y2="148" stroke="${C.red}" stroke-width="2" marker-end="url(#density-cylinder-read-arrow-red)" />
      <line x1="368" y1="148" x2="118" y2="148" stroke="${C.green}" stroke-width="2" marker-end="url(#density-cylinder-read-arrow-green)" />
      <line x1="368" y1="222" x2="118" y2="148" stroke="${C.blue}" stroke-width="2" marker-end="url(#density-cylinder-read-arrow-blue)" />
      <circle cx="172" cy="132" r="4" fill="${C.red}" /><circle cx="172" cy="148" r="4" fill="${C.green}" /><circle cx="172" cy="164" r="4" fill="${C.blue}" />
      <path d="M368 74 Q384 62 400 74 Q384 86 368 74 Z" fill="${C.white}" stroke="${C.red}" stroke-width="2" /><circle cx="384" cy="74" r="4.5" fill="${C.red}" />
      <path d="M368 148 Q384 136 400 148 Q384 160 368 148 Z" fill="${C.white}" stroke="${C.green}" stroke-width="2" /><circle cx="384" cy="148" r="4.5" fill="${C.green}" />
      <path d="M368 222 Q384 210 400 222 Q384 234 368 222 Z" fill="${C.white}" stroke="${C.blue}" stroke-width="2" /><circle cx="384" cy="222" r="4.5" fill="${C.blue}" />
      <text x="405" y="79" font-size="13.5" font-weight="700" fill="${C.red}">俯视</text>
      <text x="405" y="153" font-size="13.5" font-weight="700" fill="${C.greenDeep}">平视</text>
      <text x="405" y="227" font-size="13.5" font-weight="700" fill="${C.blue}">仰视</text>
      <text x="228" y="278" text-anchor="middle" font-size="13" fill="${C.muted}">液面真实刻度：60 mL</text>

      <rect x="456" y="12" width="248" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="580" y="42" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">三种视线读数</text>
      <rect x="470" y="60" width="220" height="60" rx="11" fill="${C.redSoft}" />
      <text x="482" y="84" font-size="15" font-weight="700" fill="${C.red}">俯视：读 70 mL</text>
      <text x="482" y="106" font-size="13.5" fill="${C.ink2}">读数比真实值偏大</text>
      <rect x="470" y="130" width="220" height="60" rx="11" fill="${C.greenSoft}" />
      <text x="482" y="154" font-size="15" font-weight="700" fill="${C.greenDeep}">平视：读 60 mL</text>
      <text x="482" y="176" font-size="13.5" fill="${C.ink2}">与液面相平，准确</text>
      <rect x="470" y="200" width="220" height="60" rx="11" fill="${C.blueSoft}" />
      <text x="482" y="224" font-size="15" font-weight="700" fill="${C.blue}">仰视：读 50 mL</text>
      <text x="482" y="246" font-size="13.5" fill="${C.ink2}">读数比真实值偏小</text>
    `,
  },

  'density-remaining-method': {
    title: '测液体密度用剩余法：总质量 m1、倒出体积 V、剩余质量 m2，密度等于 (m1−m2) 除以 V',
    viewBox: '0 0 720 300',
    body: `
      <rect x="16" y="12" width="452" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="242" y="40" text-anchor="middle" font-size="16.5" font-weight="700" fill="${C.ink}">剩余法：烧杯 + 牛奶 → 倒一部分进量筒</text>

      <path d="M62 128 V184 Q62 192 70 192 H128 Q136 192 136 184 V128 Z" fill="#f0e3c8" />
      <line x1="62" y1="128" x2="136" y2="128" stroke="${C.gold}" stroke-width="2" />
      <path d="M58 104 V184 Q58 196 70 196 H128 Q140 196 140 184 V104" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <text x="99" y="222" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">烧杯 + 牛奶</text>
      <text x="99" y="244" text-anchor="middle" font-size="14" fill="${C.blue}">总质量 m₁</text>
      <line x1="156" y1="150" x2="188" y2="150" stroke="${C.ink2}" stroke-width="2.4" marker-end="url(#density-remaining-method-arrow-arrow)" />

      <path d="M238 104 V180 Q238 188 246 188 H282 Q290 188 290 180 V104 Z" fill="#f0e3c8" />
      <line x1="238" y1="124" x2="290" y2="124" stroke="${C.gold}" stroke-width="2" />
      <path d="M234 82 V180 Q234 192 246 192 H282 Q294 192 294 180 V82" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <g stroke="${C.muted}" stroke-width="1.4">
        <line x1="294" y1="150" x2="302" y2="150" /><line x1="294" y1="128" x2="302" y2="128" /><line x1="294" y1="106" x2="302" y2="106" />
      </g>
      <text x="264" y="222" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">倒一部分进量筒</text>
      <text x="264" y="244" text-anchor="middle" font-size="14" fill="${C.blue}">读出体积 V</text>
      <line x1="316" y1="150" x2="348" y2="150" stroke="${C.ink2}" stroke-width="2.4" marker-end="url(#density-remaining-method-arrow-arrow)" />

      <path d="M400 150 V184 Q400 192 408 192 H466 Q474 192 474 184 V150 Z" fill="#f0e3c8" />
      <line x1="400" y1="150" x2="474" y2="150" stroke="${C.gold}" stroke-width="2" />
      <path d="M396 104 V184 Q396 196 408 196 H466 Q478 196 478 184 V104" fill="none" stroke="${C.ink2}" stroke-width="2.8" />
      <text x="437" y="222" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.ink}">烧杯 + 剩余牛奶</text>
      <text x="437" y="244" text-anchor="middle" font-size="14" fill="${C.blue}">质量 m₂</text>

      <rect x="36" y="258" width="412" height="22" rx="11" fill="${C.goldSoft}" />
      <text x="242" y="274" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">ρ = (m₁ − m₂) ÷ V</text>

      <rect x="486" y="12" width="218" height="276" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="595" y="40" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">为什么用剩余法？</text>
      <text x="500" y="72" font-size="13.5" fill="${C.ink2}">m₁ − m₂ 正好是倒进</text>
      <text x="500" y="94" font-size="13.5" fill="${C.ink2}">量筒的那部分牛奶质量，</text>
      <text x="500" y="116" font-size="13.5" fill="${C.ink2}">与量筒读出的 V 对应。</text>
      <rect x="498" y="134" width="194" height="82" rx="11" fill="${C.redSoft}" />
      <text x="510" y="158" font-size="14" font-weight="700" fill="${C.red}">✗ 先倒空再测空杯</text>
      <text x="510" y="180" font-size="13" fill="${C.ink2}">杯壁残留使质量偏小</text>
      <text x="510" y="200" font-size="13" fill="${C.ink2}">密度偏小</text>
      <rect x="498" y="230" width="194" height="40" rx="12" fill="${C.greenSoft}" />
      <text x="595" y="255" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.greenDeep}">剩余法：质量与体积对应</text>
    `,
  },
};
