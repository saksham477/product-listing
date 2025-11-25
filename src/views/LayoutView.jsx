import HeaderView from "./HeaderView.jsx";

function LayoutView({ children }) {
  return (
    <div className="app-root">
      <HeaderView />
      <main className="app-main">{children}</main>
    </div>
  );
}

export default LayoutView;
