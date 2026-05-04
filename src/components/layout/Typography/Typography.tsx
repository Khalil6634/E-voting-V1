interface TypogrphyParams {
    Header: string,
    title:string
}

const Typography = ({Header, title}:TypogrphyParams) => {
  return (
    <div className="w-full p-2 items-baseline mb-3">
      <h1 className="text-3xl font-bold text-yellow-600">{Header}</h1>
      <p className="text-white">{title}</p>
    </div>
  );
};

export default Typography;
