import { Route, Routes } from 'react-router';
import Home from './pages/home';
import ArticleList from './pages/articleList';
import Article from './pages/article';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/articleList" element={<ArticleList />} />
      <Route path="/articleList/:articleId" element={<Article />} />
    </Routes>
  );
}
export default App;