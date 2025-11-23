import Image from "next/image";

import classes from "./hero.module.css";

function Hero() {
  return (
    <section className={classes.hero}>
      <div className={classes.image}>
        <Image
          src="/images/site/mohannad.jpeg"
          alt="An image showing Mohannad"
          width={300}
          height={300}
        />
      </div>
      <h1>Hi, I'm Mohannad</h1>
      <p>
        I blog about software development and AI- especially web frameworks like
        nextjs or nestjs.
      </p>
    </section>
  );
}

export default Hero;
