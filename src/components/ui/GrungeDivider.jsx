/**
 * Decorative Grunge Divider Component
 * Adds vintage-style wave divider between sections
 */
export default function GrungeDivider({ variant = 'wave' }) {
  const variants = {
    wave: (
      <svg className="w-full h-8 md:h-12 opacity-20" viewBox="0 0 1200 60" preserveAspectRatio="none">
        <path 
          d="M0,30 Q150,0 300,30 T600,30 T900,30 T1200,30 L1200,60 L0,60 Z" 
          fill="#2B2B2B"
        />
      </svg>
    ),
    jagged: (
      <svg className="w-full h-6 md:h-8 opacity-20" viewBox="0 0 1200 40" preserveAspectRatio="none">
        <path 
          d="M0,20 L50,0 L100,20 L150,0 L200,20 L250,0 L300,20 L350,0 L400,20 L450,0 L500,20 L550,0 L600,20 L650,0 L700,20 L750,0 L800,20 L850,0 L900,20 L950,0 L1000,20 L1050,0 L1100,20 L1150,0 L1200,20 L1200,40 L0,40 Z" 
          fill="#2B2B2B"
        />
      </svg>
    ),
    dots: (
      <svg className="w-full h-4 md:h-6 opacity-30" viewBox="0 0 1200 30">
        <circle cx="50" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="150" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="250" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="350" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="450" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="550" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="650" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="750" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="850" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="950" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="1050" cy="15" r="8" fill="#2B2B2B" />
        <circle cx="1150" cy="15" r="8" fill="#2B2B2B" />
      </svg>
    )
  };

  return (
    <div className="my-8 md:my-12">
      {variants[variant]}
    </div>
  );
}
