export default function ImgCard({item}){
    return(
        <div className="border rounded-lg overflow-hidden shadow-gray-700 shadow-md aspect-auto ">
            <img className="object-cover aspect-square object-center" src={item.imgUrl} alt={item.name} />
            <div className="px-4 pt-2 pb-4">
                <h3>{item.name}</h3>
                <div>
                    {item.options.map((option)=>(
                        <div key={option.type || option.price}>
                            <span className="capitalize font-medium">{option.type} - {option.price}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}