import style from './styles.module.css';
import { useLocation, NavLink } from 'react-router';
import { articles } from '../../assets/articles';

function ArticleList() {

  const location = useLocation();
  console.log(location);

  return (<div className={style.article_list}>
    <NavLink to="/"
      className={style.back_btn}> ← Back</NavLink>
    <h2>Articles</h2>
    <div className={style.article_box}>
      {articles.map((article) => {
        return (
          <NavLink
            to={`/articleList/article_${article.articleId}`}
            key={article.articleId}
          >
            {article.title}
          </NavLink>
        );
      })}
    </div>
  </div>);
}
export default ArticleList;