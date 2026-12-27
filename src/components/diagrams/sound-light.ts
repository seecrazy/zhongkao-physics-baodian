import { C, hatchHorizontal, hatchVertical, wave, triWave } from './helpers';
import type { DiagramDef } from './types';

export const soundLightDiagrams: Record<string, DiagramDef> = {
  'sound-bell-jar': {
    title: '真空罩实验：抽去空气后铃声几乎消失，说明真空不能传声',
    viewBox: '0 0 720 292',
    body: `
      <rect x="24" y="18" width="320" height="242" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <rect x="56" y="204" width="224" height="14" rx="5" fill="${C.ink2}" />
      <path d="M88 204 V104 Q88 56 168 56 Q248 56 248 104 V204 Z" fill="#e8f0f8" stroke="${C.blue}" stroke-width="3" />
      <path d="M108 192 V112 Q108 80 148 70" fill="none" stroke="#ffffff" stroke-width="6" stroke-linecap="round" opacity="0.9" />
      <line x1="168" y1="58" x2="168" y2="100" stroke="${C.ink2}" stroke-width="2.5" />
      <path d="M140 136 Q140 100 168 100 Q196 100 196 136 Z" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="2" />
      <circle cx="168" cy="141" r="5" fill="${C.goldDeep}" />
      <path d="M128 100 Q116 114 128 128" fill="none" stroke="${C.gold}" stroke-width="2.2" stroke-linecap="round" />
      <path d="M208 100 Q220 114 208 128" fill="none" stroke="${C.gold}" stroke-width="2.2" stroke-linecap="round" />
      <g fill="${C.blue}" opacity="0.75">
        <circle cx="112" cy="164" r="3.2" /><circle cx="130" cy="180" r="3.2" /><circle cx="148" cy="152" r="3.2" />
        <circle cx="196" cy="176" r="3.2" /><circle cx="214" cy="160" r="3.2" /><circle cx="180" cy="188" r="3.2" />
        <circle cx="158" cy="172" r="3.2" /><circle cx="228" cy="186" r="3.2" />
      </g>
      <line x1="252" y1="211" x2="292" y2="211" stroke="${C.gold}" stroke-width="3" marker-end="url(#sound-bell-jar-arrow-gold)" />
      <text x="306" y="216" text-anchor="middle" font-size="14" fill="${C.goldDeep}">抽气</text>
      <text x="168" y="246" text-anchor="middle" font-size="14" fill="${C.muted}">玻璃罩内的空气逐渐被抽出</text>
      <rect x="372" y="18" width="330" height="100" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.5" />
      <circle cx="400" cy="52" r="11" fill="${C.green}" />
      <path d="M395 52 L399 56 L406 47" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
      <text x="422" y="58" font-size="19" font-weight="700" fill="${C.greenDeep}">有空气：能听到铃声</text>
      <text x="392" y="90" font-size="15" fill="${C.ink2}">声波以空气为介质传到罩外</text>
      <rect x="372" y="132" width="330" height="100" rx="14" fill="${C.redSoft}" stroke="${C.red}" stroke-width="1.5" />
      <circle cx="400" cy="166" r="11" fill="${C.red}" />
      <path d="M395 161 L405 171 M405 161 L395 171" fill="none" stroke="#ffffff" stroke-width="2.6" stroke-linecap="round" />
      <text x="422" y="172" font-size="19" font-weight="700" fill="${C.redDeep}">抽成真空：几乎听不到</text>
      <text x="392" y="204" font-size="15" fill="${C.ink2}">结论：真空不能传声</text>
      <rect x="372" y="244" width="330" height="32" rx="16" fill="${C.goldSoft}" />
      <text x="537" y="265" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">介质：固体、液体、气体都能传声</text>
    `,
  },

  'sound-echo': {
    title: '回声测距走一个来回要除以 2，雷声测距只走单程',
    viewBox: '0 0 720 280',
    body: `
      <rect x="16" y="14" width="334" height="252" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="${C.ink}">回声测距：一个来回</text>
      <text x="183" y="70" text-anchor="middle" font-size="14" fill="${C.muted}">2 s 后听到回声</text>
      <line x1="40" y1="192" x2="326" y2="192" stroke="${C.ink2}" stroke-width="2.2" />
      <circle cx="82" cy="156" r="10" fill="${C.paper}" stroke="${C.ink2}" stroke-width="2.5" />
      <path d="M82 166 V180 M82 170 L70 178 M82 170 L94 178 M82 180 L74 192 M82 180 L90 192" fill="none" stroke="${C.ink2}" stroke-width="2.5" stroke-linecap="round" />
      <text x="82" y="214" text-anchor="middle" font-size="14" fill="${C.ink2}">小明</text>
      <path d="M282 100 L306 92 L330 104 L330 192 L282 192 Z" fill="${C.paperStrong}" stroke="${C.ink2}" stroke-width="2" stroke-linejoin="round" />
      <text x="306" y="84" text-anchor="middle" font-size="14" fill="${C.ink2}">山崖</text>
      <line x1="104" y1="108" x2="270" y2="108" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#sound-echo-arrow-blue)" />
      <text x="108" y="99" font-size="13" fill="${C.blue}">去</text>
      <line x1="274" y1="134" x2="112" y2="134" stroke="${C.gold}" stroke-width="2.6" marker-end="url(#sound-echo-arrow-gold)" />
      <text x="258" y="126" text-anchor="end" font-size="13" fill="${C.goldDeep}">回</text>
      <text x="188" y="162" text-anchor="middle" font-size="13.5" fill="${C.muted}">一去一回，总路程是单程的 2 倍</text>
      <rect x="40" y="220" width="286" height="40" rx="11" fill="${C.goldSoft}" />
      <text x="183" y="245" text-anchor="middle" font-size="15" font-weight="700" fill="${C.goldDeep}">s = vt ÷ 2 = 340×2÷2 = 340 m</text>
      <rect x="370" y="14" width="334" height="252" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="46" text-anchor="middle" font-size="18" font-weight="700" fill="${C.ink}">雷声测距：单程</text>
      <text x="537" y="70" text-anchor="middle" font-size="14" fill="${C.muted}">看到闪电后 3 s 听到雷声</text>
      <line x1="394" y1="192" x2="684" y2="192" stroke="${C.ink2}" stroke-width="2.2" />
      <g fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2">
        <circle cx="452" cy="94" r="14" /><circle cx="474" cy="84" r="18" /><circle cx="498" cy="94" r="15" />
        <rect x="438" y="92" width="74" height="16" rx="8" />
      </g>
      <polygon points="456,110 438,136 450,134 440,160 468,128 454,130 464,110" fill="${C.gold}" stroke="${C.goldDeep}" stroke-width="1.5" stroke-linejoin="round" />
      <circle cx="632" cy="164" r="10" fill="${C.paper}" stroke="${C.ink2}" stroke-width="2.5" />
      <path d="M632 174 V180 M632 180 L624 192 M632 180 L640 192" fill="none" stroke="${C.ink2}" stroke-width="2.5" stroke-linecap="round" />
      <text x="632" y="214" text-anchor="middle" font-size="14" fill="${C.ink2}">人</text>
      <line x1="510" y1="100" x2="606" y2="150" stroke="${C.blue}" stroke-width="2.6" marker-end="url(#sound-echo-arrow-blue)" />
      <text x="518" y="92" font-size="13" fill="${C.blue}">声音（单程）</text>
      <text x="556" y="172" text-anchor="middle" font-size="13.5" fill="${C.muted}">光速极快，传播时间忽略不计</text>
      <rect x="394" y="220" width="286" height="40" rx="11" fill="${C.goldSoft}" />
      <text x="537" y="245" text-anchor="middle" font-size="15" font-weight="700" fill="${C.goldDeep}">s = vt = 340×3 = 1020 m</text>
    `,
  },

  'sound-features': {
    title: '示波器波形看三特性：频率定音调、振幅定响度、波形定音色',
    viewBox: '0 0 720 296',
    body: `
      <rect x="16" y="8" width="218" height="280" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="125" y="44" text-anchor="middle" font-size="20" font-weight="700" fill="${C.blue}">音调</text>
      <text x="125" y="66" text-anchor="middle" font-size="13.5" fill="${C.muted}">由频率决定</text>
      <rect x="32" y="78" width="186" height="96" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <line x1="42" y1="104" x2="208" y2="104" stroke="${C.line}" stroke-width="1" stroke-dasharray="4 5" />
      <line x1="42" y1="146" x2="208" y2="146" stroke="${C.line}" stroke-width="1" stroke-dasharray="4 5" />
      <path d="${wave(46, 104, 158, 2, 15)}" fill="none" stroke="${C.blue}" stroke-width="2.8" stroke-linecap="round" />
      <path d="${wave(46, 146, 158, 5, 15)}" fill="none" stroke="${C.gold}" stroke-width="2.8" stroke-linecap="round" />
      <text x="125" y="198" text-anchor="middle" font-size="14" fill="${C.ink2}">波形疏 → 频率低</text>
      <text x="125" y="218" text-anchor="middle" font-size="14" fill="${C.ink2}">波形密 → 频率高</text>
      <rect x="30" y="230" width="190" height="44" rx="11" fill="${C.blueSoft}" />
      <text x="125" y="248" text-anchor="middle" font-size="13" fill="${C.ink}">例：女高音</text>
      <text x="125" y="265" text-anchor="middle" font-size="13" fill="${C.ink}">弦越紧音调越高</text>

      <rect x="251" y="8" width="218" height="280" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="360" y="44" text-anchor="middle" font-size="20" font-weight="700" fill="${C.goldDeep}">响度</text>
      <text x="360" y="66" text-anchor="middle" font-size="13.5" fill="${C.muted}">由振幅决定</text>
      <rect x="267" y="78" width="186" height="96" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <line x1="277" y1="104" x2="443" y2="104" stroke="${C.line}" stroke-width="1" stroke-dasharray="4 5" />
      <line x1="277" y1="150" x2="443" y2="150" stroke="${C.line}" stroke-width="1" stroke-dasharray="4 5" />
      <path d="${wave(281, 104, 158, 3, 8)}" fill="none" stroke="${C.blue}" stroke-width="2.8" stroke-linecap="round" />
      <path d="${wave(281, 150, 158, 3, 20)}" fill="none" stroke="${C.gold}" stroke-width="2.8" stroke-linecap="round" />
      <text x="360" y="198" text-anchor="middle" font-size="14" fill="${C.ink2}">振幅小 → 响度小</text>
      <text x="360" y="218" text-anchor="middle" font-size="14" fill="${C.ink2}">振幅大 → 响度大</text>
      <rect x="265" y="230" width="190" height="44" rx="11" fill="${C.goldSoft}" />
      <text x="360" y="248" text-anchor="middle" font-size="13" fill="${C.ink}">例：低声细语 / 大声喊</text>
      <text x="360" y="265" text-anchor="middle" font-size="13" fill="${C.ink}">比的是声音的大小</text>

      <rect x="486" y="8" width="218" height="280" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="595" y="44" text-anchor="middle" font-size="20" font-weight="700" fill="${C.greenDeep}">音色</text>
      <text x="595" y="66" text-anchor="middle" font-size="13.5" fill="${C.muted}">由发声体决定</text>
      <rect x="502" y="78" width="186" height="96" rx="10" fill="${C.white}" stroke="${C.line}" stroke-width="1.2" />
      <line x1="512" y1="104" x2="678" y2="104" stroke="${C.line}" stroke-width="1" stroke-dasharray="4 5" />
      <line x1="512" y1="148" x2="678" y2="148" stroke="${C.line}" stroke-width="1" stroke-dasharray="4 5" />
      <path d="${wave(516, 104, 158, 3, 16)}" fill="none" stroke="${C.blue}" stroke-width="2.8" stroke-linecap="round" />
      <path d="${triWave(516, 148, 158, 3, 18)}" fill="none" stroke="${C.gold}" stroke-width="2.6" stroke-linejoin="round" />
      <text x="595" y="198" text-anchor="middle" font-size="13.5" fill="${C.ink2}">波形不同 → 音色不同</text>
      <text x="595" y="218" text-anchor="middle" font-size="13.5" fill="${C.ink2}">由材料、结构决定</text>
      <rect x="500" y="230" width="190" height="44" rx="11" fill="${C.greenSoft}" />
      <text x="595" y="248" text-anchor="middle" font-size="13" fill="${C.ink}">例：闻其声而知其人</text>
      <text x="595" y="265" text-anchor="middle" font-size="13" fill="${C.ink}">闭眼听出是谁在说话</text>
    `,
  },

  'light-reflection': {
    title: '光的反射定律：反射光线、入射光线分居法线两侧，反射角等于入射角',
    viewBox: '0 0 720 300',
    body: `
      <line x1="120" y1="222" x2="600" y2="222" stroke="${C.ink}" stroke-width="3.5" />
      ${hatchHorizontal(132, 600, 222, 16, 12)}
      <text x="604" y="214" font-size="15" fill="${C.ink2}">平面镜</text>
      <line x1="360" y1="58" x2="360" y2="222" stroke="${C.muted}" stroke-width="2" stroke-dasharray="7 6" />
      <text x="372" y="72" font-size="15" fill="${C.muted}">法线（虚线）</text>
      <path d="M360 222 V209 H347" fill="none" stroke="${C.ink2}" stroke-width="1.8" />
      <polyline points="188,78 274,150 352,214" fill="none" stroke="${C.blue}" stroke-width="3" marker-mid="url(#light-reflection-arrow-blue)" />
      <polyline points="368,214 446,150 532,78" fill="none" stroke="${C.gold}" stroke-width="3" marker-mid="url(#light-reflection-arrow-gold)" />
      <circle cx="360" cy="222" r="4.5" fill="${C.ink}" />
      <text x="352" y="244" text-anchor="end" font-size="15" font-weight="700" fill="${C.ink}">O</text>
      <text x="196" y="68" font-size="16" font-weight="700" fill="${C.blue}">入射光线</text>
      <text x="524" y="68" text-anchor="end" font-size="16" font-weight="700" fill="${C.goldDeep}">反射光线</text>
      <path d="M360 150 A 72 72 0 0 0 304.5 176.2" fill="none" stroke="${C.blue}" stroke-width="2.4" />
      <path d="M360 150 A 72 72 0 0 1 415.5 176.2" fill="none" stroke="${C.gold}" stroke-width="2.4" />
      <text x="344" y="191" text-anchor="middle" font-size="17" font-weight="700" fill="${C.blue}">i</text>
      <text x="376" y="191" text-anchor="middle" font-size="17" font-weight="700" fill="${C.goldDeep}">r</text>
      <text x="290" y="153" text-anchor="end" font-size="14" fill="${C.blue}">入射角</text>
      <text x="430" y="153" font-size="14" fill="${C.goldDeep}">反射角</text>
      <rect x="176" y="258" width="368" height="34" rx="17" fill="${C.goldSoft}" />
      <text x="360" y="280" text-anchor="middle" font-size="15" font-weight="700" fill="${C.goldDeep}">反射角 r = 入射角 i（角都从法线量起）</text>
    `,
  },

  'light-refraction': {
    title: '光的折射：空气一侧的角总是较大的那个',
    viewBox: '0 0 720 314',
    body: `
      <rect x="16" y="12" width="334" height="290" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="183" y="42" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">空气 → 水：折射角 &lt; 入射角</text>
      <rect x="22" y="166" width="322" height="126" rx="10" fill="${C.water}" />
      <text x="38" y="80" font-size="14" fill="${C.muted}">空气</text>
      <text x="38" y="192" font-size="14" fill="${C.blue}">水</text>
      <line x1="22" y1="166" x2="344" y2="166" stroke="${C.blue}" stroke-width="1.8" opacity="0.65" />
      <line x1="183" y1="58" x2="183" y2="284" stroke="${C.muted}" stroke-width="1.8" stroke-dasharray="6 6" />
      <text x="192" y="72" font-size="13" fill="${C.muted}">法线</text>
      <polyline points="88,84 135.5,125 183,166" fill="none" stroke="${C.blue}" stroke-width="2.8" marker-mid="url(#light-refraction-arrow-blue)" />
      <polyline points="183,166 209.8,218.6 236.6,271.1" fill="none" stroke="${C.gold}" stroke-width="2.8" marker-mid="url(#light-refraction-arrow-gold)" />
      <circle cx="183" cy="166" r="4" fill="${C.ink}" />
      <path d="M183 120 A 46 46 0 0 0 148.2 135.9" fill="none" stroke="${C.blue}" stroke-width="2.2" />
      <path d="M183 218 A 52 52 0 0 0 206.6 212.3" fill="none" stroke="${C.gold}" stroke-width="2.2" />
      <text x="152" y="118" text-anchor="end" font-size="16" font-weight="700" fill="${C.blue}">i</text>
      <text x="212" y="204" font-size="16" font-weight="700" fill="${C.goldDeep}">r</text>
      <text x="183" y="286" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">r &lt; i：进入水中，靠近法线</text>

      <rect x="370" y="12" width="334" height="290" rx="16" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="537" y="42" text-anchor="middle" font-size="15.5" font-weight="700" fill="${C.ink}">水 → 空气：折射角 &gt; 入射角</text>
      <rect x="376" y="166" width="322" height="126" rx="10" fill="${C.water}" />
      <text x="392" y="80" font-size="14" fill="${C.muted}">空气</text>
      <text x="392" y="192" font-size="14" fill="${C.blue}">水</text>
      <line x1="376" y1="166" x2="698" y2="166" stroke="${C.blue}" stroke-width="1.8" opacity="0.65" />
      <line x1="537" y1="58" x2="537" y2="284" stroke="${C.muted}" stroke-width="1.8" stroke-dasharray="6 6" />
      <text x="546" y="72" font-size="13" fill="${C.muted}">法线</text>
      <polyline points="484.4,264.9 510.7,215.5 537,166" fill="none" stroke="${C.gold}" stroke-width="2.8" marker-mid="url(#light-refraction-arrow-gold)" />
      <polyline points="537,166 585.2,125.5 633.5,85" fill="none" stroke="${C.blue}" stroke-width="2.8" marker-mid="url(#light-refraction-arrow-blue)" />
      <circle cx="537" cy="166" r="4" fill="${C.ink}" />
      <path d="M537 214 A 48 48 0 0 0 514.5 208.4" fill="none" stroke="${C.gold}" stroke-width="2.2" />
      <path d="M537 110 A 56 56 0 0 1 579.9 130" fill="none" stroke="${C.blue}" stroke-width="2.2" />
      <text x="520" y="236" text-anchor="end" font-size="16" font-weight="700" fill="${C.goldDeep}">i</text>
      <text x="590" y="128" font-size="16" font-weight="700" fill="${C.blue}">r</text>
      <text x="537" y="286" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">r &gt; i：射出水面，远离法线</text>
    `,
  },

  'light-plane-mirror': {
    title: '平面镜成像：像与物关于镜面对称，等大、等距、虚像',
    viewBox: '0 0 720 294',
    body: `
      <line x1="360" y1="46" x2="360" y2="268" stroke="${C.ink}" stroke-width="3.5" />
      ${hatchVertical(360, 60, 262, 16, 12)}
      <text x="376" y="38" font-size="15" fill="${C.ink2}">平面镜</text>
      <line x1="180" y1="112" x2="540" y2="112" stroke="${C.muted}" stroke-width="1.8" stroke-dasharray="6 6" />
      <path d="M350 112 V122 H360" fill="none" stroke="${C.ink2}" stroke-width="1.6" />
      <line x1="180" y1="212" x2="180" y2="118" stroke="${C.gold}" stroke-width="3.4" marker-end="url(#light-plane-mirror-arrow-gold)" />
      <text x="164" y="116" text-anchor="end" font-size="16" font-weight="700" fill="${C.ink}">A</text>
      <text x="164" y="218" text-anchor="end" font-size="16" font-weight="700" fill="${C.ink}">B</text>
      <text x="194" y="168" font-size="14" fill="${C.muted}">物</text>
      <line x1="540" y1="212" x2="540" y2="118" stroke="${C.red}" stroke-width="3.2" stroke-dasharray="7 5" marker-end="url(#light-plane-mirror-arrow-red)" />
      <text x="552" y="116" font-size="16" font-weight="700" fill="${C.red}">A′</text>
      <text x="552" y="218" font-size="16" font-weight="700" fill="${C.redDeep}">B′</text>
      <text x="556" y="168" font-size="14" fill="${C.muted}">虚像</text>
      <polyline points="180,112 270,132.5 360,153" fill="none" stroke="${C.blue}" stroke-width="2.4" marker-mid="url(#light-plane-mirror-arrow-blue)" />
      <polyline points="360,153 230,182.5 100,212" fill="none" stroke="${C.gold}" stroke-width="2.4" marker-mid="url(#light-plane-mirror-arrow-gold)" />
      <line x1="540" y1="112" x2="360" y2="153" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 5" opacity="0.8" />
      <path d="M72 214 Q92 199 112 214 Q92 229 72 214 Z" fill="${C.white}" stroke="${C.ink2}" stroke-width="2.2" />
      <circle cx="93" cy="214" r="5.5" fill="${C.ink}" />
      <text x="92" y="246" text-anchor="middle" font-size="13.5" fill="${C.muted}">人眼</text>
      <line x1="180" y1="238" x2="360" y2="238" stroke="${C.muted}" stroke-width="1.8" />
      <line x1="180" y1="231" x2="180" y2="245" stroke="${C.muted}" stroke-width="1.8" />
      <line x1="360" y1="231" x2="360" y2="245" stroke="${C.muted}" stroke-width="1.8" />
      <rect x="234" y="226" width="72" height="24" rx="6" fill="${C.white}" />
      <text x="270" y="243" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">5 cm</text>
      <text x="270" y="262" text-anchor="middle" font-size="13" fill="${C.muted}">物距</text>
      <line x1="360" y1="238" x2="540" y2="238" stroke="${C.muted}" stroke-width="1.8" />
      <line x1="540" y1="231" x2="540" y2="245" stroke="${C.muted}" stroke-width="1.8" />
      <rect x="414" y="226" width="72" height="24" rx="6" fill="${C.white}" />
      <text x="450" y="243" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">5 cm</text>
      <text x="450" y="262" text-anchor="middle" font-size="13" fill="${C.muted}">像距</text>
      <text x="360" y="284" text-anchor="middle" font-size="14.5" font-weight="700" fill="${C.goldDeep}">等大 · 等距 · 虚像 · 物像连线垂直于镜面</text>
    `,
  },

  'lens-regions': {
    title: '凸透镜成像区间：一倍焦距分虚实，二倍焦距分大小',
    viewBox: '0 0 720 300',
    body: `
      <text x="692" y="34" text-anchor="end" font-size="15" font-weight="700" fill="${C.goldDeep}">一倍焦距分虚实，二倍焦距分大小</text>
      <line x1="36" y1="104" x2="692" y2="104" stroke="${C.ink2}" stroke-width="2" marker-end="url(#lens-regions-arrow-arrow)" />
      <text x="680" y="94" text-anchor="end" font-size="13" fill="${C.muted}">主光轴</text>
      <path d="M360 44 Q330 104 360 164 Q390 104 360 44 Z" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.5" />
      <text x="360" y="34" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">凸透镜</text>
      <g fill="${C.white}" stroke="${C.gold}" stroke-width="2.5">
        <circle cx="180" cy="104" r="4.5" /><circle cx="270" cy="104" r="4.5" /><circle cx="450" cy="104" r="4.5" /><circle cx="540" cy="104" r="4.5" />
      </g>
      <g text-anchor="middle" font-size="14" font-weight="700" fill="${C.goldDeep}">
        <text x="180" y="130">2F</text><text x="270" y="130">F</text><text x="450" y="130">F</text><text x="540" y="130">2F</text>
      </g>
      <text x="360" y="130" text-anchor="middle" font-size="14" font-weight="700" fill="${C.ink}">O</text>
      <g fill="none" stroke-width="3">
        <path d="M46 148 H172 M46 140 V156 M172 140 V156" stroke="${C.blue}" />
        <path d="M188 148 H264 M188 140 V156 M264 140 V156" stroke="${C.gold}" />
        <path d="M278 148 H352 M278 140 V156 M352 140 V156" stroke="${C.green}" />
      </g>
      <g text-anchor="middle" font-size="15" font-weight="700">
        <text x="109" y="176" fill="${C.blue}">u &gt; 2f</text>
        <text x="226" y="176" fill="${C.goldDeep}">f &lt; u &lt; 2f</text>
        <text x="315" y="176" fill="${C.greenDeep}">u &lt; f</text>
      </g>

      <rect x="16" y="186" width="218" height="104" rx="14" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.4" />
      <text x="125" y="213" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">u &gt; 2f · 照相机</text>
      <text x="125" y="238" text-anchor="middle" font-size="15" fill="${C.ink2}">倒立、缩小、实像</text>
      <text x="125" y="260" text-anchor="middle" font-size="14" fill="${C.blue}">像距：f &lt; v &lt; 2f</text>
      <text x="125" y="281" text-anchor="middle" font-size="13" fill="${C.muted}">物远像近像变小</text>

      <rect x="251" y="186" width="218" height="104" rx="14" fill="${C.goldSoft}" stroke="${C.gold}" stroke-width="1.4" />
      <text x="360" y="213" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">f &lt; u &lt; 2f · 投影仪</text>
      <text x="360" y="238" text-anchor="middle" font-size="15" fill="${C.ink2}">倒立、放大、实像</text>
      <text x="360" y="260" text-anchor="middle" font-size="14" fill="${C.goldDeep}">像距：v &gt; 2f</text>
      <text x="360" y="281" text-anchor="middle" font-size="13" fill="${C.muted}">物近像远像变大</text>

      <rect x="486" y="186" width="218" height="104" rx="14" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.4" />
      <text x="595" y="213" text-anchor="middle" font-size="16" font-weight="700" fill="${C.ink}">u &lt; f · 放大镜</text>
      <text x="595" y="238" text-anchor="middle" font-size="15" fill="${C.ink2}">正立、放大、虚像</text>
      <text x="595" y="260" text-anchor="middle" font-size="14" fill="${C.greenDeep}">像与物同侧</text>
      <text x="595" y="281" text-anchor="middle" font-size="13" fill="${C.muted}">不能用光屏承接</text>
    `,
  },

  'lens-rays': {
    title: '凸透镜光路作图：u > 2f 成倒立缩小实像，u < f 成正立放大虚像',
    viewBox: '0 0 720 446',
    body: `
      <rect x="16" y="8" width="688" height="210" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="32" y="36" font-size="16" font-weight="700" fill="${C.ink}">① u &gt; 2f（照相机）</text>
      <line x1="36" y1="104" x2="688" y2="104" stroke="${C.ink2}" stroke-width="1.8" />
      <path d="M360 48 Q336 104 360 160 Q384 104 360 48 Z" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.5" />
      <g stroke="${C.muted}" stroke-width="1.6">
        <line x1="240" y1="97" x2="240" y2="111" /><line x1="300" y1="97" x2="300" y2="111" />
        <line x1="420" y1="97" x2="420" y2="111" /><line x1="480" y1="97" x2="480" y2="111" />
      </g>
      <g text-anchor="middle" font-size="13.5" fill="${C.muted}">
        <text x="240" y="127">2F</text><text x="300" y="127">F</text><text x="420" y="127">F</text><text x="480" y="127">2F</text>
      </g>
      <text x="360" y="127" text-anchor="middle" font-size="13.5" font-weight="700" fill="${C.ink}">O</text>
      <line x1="160" y1="104" x2="160" y2="63" stroke="${C.gold}" stroke-width="3.4" marker-end="url(#lens-rays-arrow-gold)" />
      <text x="150" y="62" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">物</text>
      <polyline points="160,58 360,58 440,119.3 482,151.5" fill="none" stroke="${C.blue}" stroke-width="2.4" marker-mid="url(#lens-rays-arrow-blue)" />
      <polyline points="160,58 360,104 440,122.4 482,132.1" fill="none" stroke="${C.green}" stroke-width="2.4" marker-mid="url(#lens-rays-arrow-green)" />
      <polyline points="160,58 360,123.7 440,123.7 482,123.7" fill="none" stroke="${C.gold}" stroke-width="2.4" marker-mid="url(#lens-rays-arrow-gold)" />
      <line x1="445.7" y1="104" x2="445.7" y2="118.7" stroke="${C.red}" stroke-width="3.2" marker-end="url(#lens-rays-arrow-red)" />
      <text x="456" y="116" font-size="13.5" font-weight="700" fill="${C.red}">像</text>
      <rect x="436" y="168" width="252" height="34" rx="17" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="1.2" />
      <text x="562" y="190" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">倒立、缩小、实像 · 照相机</text>

      <rect x="16" y="228" width="688" height="210" rx="14" fill="${C.paper}" stroke="${C.line}" stroke-width="1.5" />
      <text x="32" y="256" font-size="16" font-weight="700" fill="${C.ink}">② u &lt; f（放大镜）</text>
      <line x1="36" y1="338" x2="688" y2="338" stroke="${C.ink2}" stroke-width="1.8" />
      <path d="M360 280 Q336 338 360 396 Q384 338 360 280 Z" fill="${C.blueSoft}" stroke="${C.blue}" stroke-width="2.5" />
      <g stroke="${C.muted}" stroke-width="1.6">
        <line x1="300" y1="331" x2="300" y2="345" /><line x1="420" y1="331" x2="420" y2="345" />
      </g>
      <g text-anchor="middle" font-size="13.5" fill="${C.muted}">
        <text x="300" y="361">F</text><text x="420" y="361">F</text>
      </g>
      <line x1="300" y1="338" x2="324" y2="310" stroke="${C.muted}" stroke-width="1.8" stroke-dasharray="5 5" />
      <line x1="324" y1="338" x2="324" y2="314" stroke="${C.gold}" stroke-width="3.2" marker-end="url(#lens-rays-arrow-gold)" />
      <text x="314" y="308" text-anchor="end" font-size="14" font-weight="700" fill="${C.ink}">物</text>
      <polyline points="324,310 360,310 400,328.7 430,342.7" fill="none" stroke="${C.blue}" stroke-width="2.4" marker-mid="url(#lens-rays-arrow-blue)" />
      <polyline points="324,310 360,338 395,365.2 430,392.4" fill="none" stroke="${C.green}" stroke-width="2.4" marker-mid="url(#lens-rays-arrow-green)" />
      <polyline points="324,310 360,268 395,268 430,268" fill="none" stroke="${C.gold}" stroke-width="2.4" marker-mid="url(#lens-rays-arrow-gold)" />
      <line x1="270" y1="268" x2="360" y2="310" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 5" />
      <line x1="270" y1="268" x2="360" y2="338" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 5" />
      <line x1="270" y1="268" x2="360" y2="268" stroke="${C.red}" stroke-width="2" stroke-dasharray="6 5" />
      <line x1="270" y1="338" x2="270" y2="275" stroke="${C.red}" stroke-width="3.2" stroke-dasharray="7 5" marker-end="url(#lens-rays-arrow-red)" />
      <text x="260" y="264" text-anchor="end" font-size="14" font-weight="700" fill="${C.red}">虚像</text>
      <rect x="440" y="388" width="248" height="32" rx="16" fill="${C.greenSoft}" stroke="${C.green}" stroke-width="1.2" />
      <text x="564" y="409" text-anchor="middle" font-size="15" font-weight="700" fill="${C.ink}">正立、放大、虚像 · 放大镜</text>
    `,
  },
};
