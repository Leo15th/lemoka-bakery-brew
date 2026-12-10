export default function ImgCard({item}){
    return(
        <div className="border/50 rounded-lg overflow-hidden shadow-md aspect-auto bg-background-secondary transition-all duration-300 hover:shadow-lg hover:shadow-black/60 group">
            <div className="overflow-hidden w-full">
                <img className="object-cover w-full h-auto aspect-square object-center transition-all duration-300
                group-hover:scale-110" loading="lazy" src={item.imgUrl} alt={item.name} />
            </div>
            <div className="p-4">
                <h3 className="text-lg font-bold text-primary text-shadow-xs font-title md:text-xl">{item.name}</h3>
                <div className="mt-2 gap-4 capitalize font-bold tracking-wide text-text font-body items-center">
                    {item.options.map((option, index)=>(
                        <div key={`${item.id}-${index}`}>
                            <span>{option.type
                                ? `${option.type}  ฿ ${option.price}`
                                : `฿ ${option.price}`}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}