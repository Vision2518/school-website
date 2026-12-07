const PagePlaceholder = ({ title, subtitle }) => {
  return (
    <section className="min-h-[65vh] bg-[#F7F5EF] flex items-center justify-center text-center px-6">
      <div>
        <p className="uppercase tracking-[4px] text-[#A78956] text-sm">
          Evergreen Academy
        </p>

        <h1 className="text-5xl font-bold text-[#142C45] mt-5">
          {title}
        </h1>

        <p className="text-gray-500 mt-5 max-w-xl mx-auto">
          {subtitle}
        </p>
      </div>
    </section>
  );
};

export default PagePlaceholder;