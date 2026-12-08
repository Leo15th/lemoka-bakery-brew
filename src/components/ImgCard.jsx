export default function ImgCard({item}){
    return(
        <div className="border/50 rounded-lg overflow-hidden shadow-md aspect-auto ">
            <img className="object-cover w-full h-auto aspect-square object-center" loading="lazy" src={item.imgUrl} alt={item.name} />
            <div className="p-4">
                <h3 className="text-lg font-semibold text-primary text-shadow-xs text-shadow-amber-950/80">{item.name}</h3>
                <div className="mt-2 space-y-1">
                    {item.options.map((option, index)=>(
                        <div key={`${item.id}-${index}`}>
                            <span className="capitalize text-sm text-gray-700 font-medium">{option.type
                                ? `${option.type} • ฿${option.price}`
                                : `฿${option.price}`}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}