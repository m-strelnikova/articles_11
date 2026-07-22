import style from './styles.module.css';
import { useLocation, useParams, NavLink } from 'react-router';
import { articles } from "../../assets/articles";

function Article() {
  const location = useLocation();
  console.log(location);

  const { articleId } = useParams();


  const numericId = Number(articleId?.replace('article_', ''));
  const article = articles.find((item) => item.articleId === numericId);

  if (!article) {
    return <p>Article havent't been found</p>;
  }

  return (
    <article className={style.article}>
      <div className={style.article_header}>
        <NavLink to="/articleList"
          className={style.back_btn}> ← Back to Articles</NavLink>
        <h2>{article.title}</h2></div>
      <div className={style.info}>
        <span>Author: {article.author}</span>
        <p>{article.date}</p>
      </div>
      <div>
        <p className={style.art_text}>
          {article.text}</p></div>
    </article>
  );
}

export default Article;