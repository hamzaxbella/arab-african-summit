
const SectionTitle = ({title} : {title : string}) => {
  return (
    <div className="flex justify-between items-center gap-6 my-12">
        <p className="text-4xl font-medium whitespace-nowrap">{title}</p>
        <div className="w-full h-[1px] bg-black/70" />
    </div>
  )
}

export default SectionTitle