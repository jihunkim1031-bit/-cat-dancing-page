export default function Layout({ children }) {
  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">춤추는 고양이</h1>
        <p className="app__subtitle">
          고양이를 클릭하거나 스페이스바를 눌러 춤을 시작하세요
        </p>
      </header>

      <main className="app__main">{children}</main>

      <footer className="app__footer">
        <p>동작 4가지 · 속도 조절 · 클릭/스페이스바로 재생과 정지</p>
      </footer>
    </div>
  )
}
