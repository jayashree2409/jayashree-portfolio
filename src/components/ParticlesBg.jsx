import Particles from "react-tsparticles";

const ParticlesBg = () => {
  return (
    <Particles
      options={{
        background: { color: "#0f172a" },
        particles: {
          number: { value: 50 },
          size: { value: 2 },
          move: { speed: 1 },
          color: { value: "#22d3ee" },
        },
      }}
    />
  );
};

export default ParticlesBg;