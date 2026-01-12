import { heroContent } from "../../utils/constant/Constant";
import { heroStyles } from "../../utils/styles/Styles";
import HeroBadge from "./hero/HeroBadge";
import HeroTitle from "./hero/HeroTitle";
import HeroDescription from "./hero/HeroDescription";
import HeroButton from "./hero/HeroButton";

const HeroSection = () => {
  const content = heroContent;
  const styles = heroStyles;
  return (
    <section className={styles.section}>
      <div className={styles.container}>
        <HeroBadge content={content} styles={styles} />
        <HeroTitle content={content} styles={styles} />
        <HeroDescription content={content} styles={styles} />
        <HeroButton content={content} styles={styles} />
      </div>
    </section>
  );
};

export default HeroSection;