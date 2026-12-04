/**
 * 内页环境层：星尘缓慢漂移 + 星云明灭。
 *
 * 全部走 CSS 的 transform / opacity，只占合成层，不注册任何 rAF 或定时器，
 * 页面滚动与 React 重渲染都不会让它重新计算。动画在
 * `prefers-reduced-motion: reduce` 下整体关闭（见 index.css）。
 *
 * 必须放在 `.page-shell` 内部并以 z-index:-1 定位：
 * 这样才盖得住 page-shell 自己的不透明底衬，又不会压到正文。
 */
export function AmbientBackdrop() {
  return (
    <div className="ambient" aria-hidden="true">
      <div className="ambient-nebula" />
      <div className="ambient-stars ambient-stars--far" />
      <div className="ambient-stars ambient-stars--near" />
      <div className="ambient-twinkle" />
    </div>
  )
}
