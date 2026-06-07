// AI新增：独立环境声明文件，用于解决 TypeScript 无法识别 CSS 引入的编译阻断问题

declare module '*.css' {
  const content: { [className: string]: string };
  export default content;
}