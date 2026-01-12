import { useBlog } from "../../context/BlogContext";
import { blogContent } from "../../utils/constant/Constant";
import { blogStyles } from "../../utils/styles/Styles";
import BlogHeader from "./blog/BlogHeader";
import MasonryGrid from "./blog/MasonryGrid";

const BlogSection = () => {
  const { recipes } = useBlog();
  const content = blogContent;
  const styles = blogStyles;

  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <BlogHeader content={content} styles={styles} />
        <MasonryGrid recipes={recipes} />
      </div>
    </section>
  );
};


export default BlogSection;