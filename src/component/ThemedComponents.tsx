import { useTheme } from './ThemeContext';

export const Header = () => {
  const { toggleTheme } = useTheme();
  return (
    <header style={{ marginBottom: 24 }}>
      <button onClick={toggleTheme} style={{ padding: '8px 16px', borderRadius: 6 }}>
        Toggle Theme
      </button>
    </header>
  );
};

export const Content = () => {
  const { theme } = useTheme();
  return (
    <main>
      <h1>My Themed App</h1>
      <p>Đây là phần nội dung chính của ứng dụng.</p>
      <p>
        Theme hiện tại: <b>{theme.toUpperCase()}</b>
      </p>
    </main>
  );
};
