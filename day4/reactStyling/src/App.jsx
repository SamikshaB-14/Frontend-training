import InlineStyle from './components/InlineStyle';
// import CssClassExample from './components/CssClassEg.jsx';
import ConditionalStyle from './components/ConditionalStyle';
// import CSSModuleExample from './components/CssModule';
import './App.css';
import CssClassEg from './components/CssClassEg.jsx';
import CssModule from './components/CssModule';

function App() {
  return (
    <div className="app">
      <h1>React Styling Examples</h1>
      <InlineStyle />
      <CssClassEg />
      <ConditionalStyle />
      <CssModule />
    </div>
  );
}

export default App;