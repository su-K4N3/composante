const Heading = () => {
  return (
    // <div className="h-auto w-auto">
    //   <label className="uppercase font-bold leading-[0.8] text-[270px] tracking-[-0.08em]">
    //     my
    //     <br />
    //     portfolio
    //   </label>
    // </div>
    <article className="text-wrap">
      <label className="text-[clamp(10rem, 15vw, 20rem)] uppercase font-bold leading-[0.8] tracking-[-0.08em]">
        my portfolio
      </label>
    </article>
  );
};

export default Heading;
