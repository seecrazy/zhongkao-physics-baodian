export interface DiagramDef {
  /** 图示标题，也用作无障碍标题 */
  title: string;
  /** SVG viewBox，统一按 720 宽设计，高度按内容变化 */
  viewBox: string;
  /** SVG 主体（由可信的本地代码生成，经 set:html 注入） */
  body: string;
}
