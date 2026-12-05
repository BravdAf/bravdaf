import { Compass, Globe2, Sparkles } from "lucide-react";
import productsImg from "@/assets/products-africa.jpg";

const pillars = [
  {
    icon: Compass,
    title: "Mission",
    text: "BravdAf Inc a pour mission de concevoir, développer, transformer, commercialiser et distribuer des produits et services à valeur ajoutée, tout en accompagnant les organisations dans leurs projets de gestion, de transformation et de développement d'affaires",
  },
  {
    icon: Globe2,
    title: "Vision",
    text: "Devenir un groupe international multisectoriel qui transforme les idées en entreprises, les innovations en solutions et les opportunités en richesses durables, en contribuant au développement économique des marchés et à son rayonnement à l'échelle mondiale. »",
  },
  {
    icon: Sparkles,
    title: "Valeurs",
    text: "Innovation, qualité et impact social. 
Nous transformons les talents et les idées en opportunités de croissance et de développement durable.",
  },
];

const About = () => {
  return (
    <section id="about" className="py-24 md:py-32 gradient-soft">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sm font-semibold tracking-widest uppercase text-primary">À propos</span>
            <h2 className="mt-3 text-4xl md:text-5xl font-display font-bold text-balance leading-tight">
              La technologie au service du <span className="text-primary">développement et de l'innovation</span>
            </h2>
            <p className="mt-6 text-lg text-muted-foreground leading-relaxed">
              BravdAf est une entreprise innovante spécialisée dans le numérique, la promotion
              commerciale et les services multisectoriels. Basée à Gatineau (Canada), elle déploie
              progressivement son écosystème à des marchés en forte croissance. 
            </p>

            <div className="mt-10 space-y-6">
              {pillars.map(({ icon: Icon, title, text }) => (
                <div key={title} className="flex gap-4">
                  <div className="shrink-0 w-12 h-12 rounded-xl gradient-warm grid place-items-center shadow-warm">
                    <Icon className="w-5 h-5 text-primary-foreground" />
                  </div>
                  <div>
                    <h3 className="font-display text-xl font-bold">{title}</h3>
                    <p className="mt-1 text-muted-foreground">{text}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-4 gradient-warm rounded-3xl blur-2xl opacity-20" />
            <img
              src={productsImg}
              alt="Marché africain coloré, artisanat et tissus"
              loading="lazy"
              width={1280}
              height={960}
              className="relative rounded-3xl shadow-warm w-full object-cover aspect-[4/3]"
            />
            {/* <div className="absolute -bottom-6 -left-6 bg-card border border-border rounded-2xl p-5 shadow-card max-w-[220px]">
              <div className="font-display text-2xl font-bold text-primary">+7 ans</div>
              <div className="text-sm text-muted-foreground mt-1">d'expérience en administration, marketing et service client</div>
              </div> */}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
