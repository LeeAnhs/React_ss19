import ShoppingCart from './component/Ex1_ShoppingCart';
import RenderCounter from './component/Ex3_RenderCounter';
import RegisterForm from './component/Ex4_Form';
import RandomWordGenerator from './component/Ex5_RandomQuote';
import Ex6_KeyTracker from './component/Ex6_KeyTracker';
import Ex7_ScrollToSection from './component/Ex7_ScrollToSection';
import Ex8_LoginForm from './component/Ex8_LoginForm';
import { ThemeProvider } from './component/ThemeContext';
import { Header, Content } from './component/ThemedComponents';
import './style/theme.css';


function App() {
  return (
    <>
      <ShoppingCart />
      <hr style={{ margin: '20px 0' }} />
       <ThemeProvider>
        <ThemedApp />
      </ThemeProvider>
      <hr style={{ margin: '20px 0' }} />
      <RenderCounter />
      <hr style={{ margin: '20px 0' }} />
      <RegisterForm />
      <hr style={{ margin: '20px 0' }} />
  <RandomWordGenerator />
  <hr style={{ margin: '20px 0' }} />
  <Ex6_KeyTracker />
  <hr style={{ margin: '20px 0' }} />
  <Ex7_ScrollToSection />
  <hr style={{ margin: '20px 0' }} />
  <Ex8_LoginForm />
    </>
  );
}


import { useTheme } from './component/ThemeContext';

function ThemedApp() {
  const { theme } = useTheme();
  return (
    <div className={`themed-app ${theme}`}>
      <Header />
      <Content />
    </div>
  );
}

export default App;
