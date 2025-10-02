import Hero from "@/components/Hero";
import Description from "@/components/Description";
import Objectives from "@/components/Objectives";
import Axes from "@/components/Axes";
import Outcomes from "@/components/Outcomes";
import Cta from "@/components/Cta";

export default function Home() {
  return (
    <div className="px-2 lg:px-4">
      <section>
        <Hero />
      </section>

      <section>
        <Description />
      </section>

      <section>
        <Objectives />
      </section>

      <section>
        <Axes />
      </section>

      <section>
        <Outcomes />
      </section>

      <section>
        <Cta />
      </section>
    </div>
  );
}
