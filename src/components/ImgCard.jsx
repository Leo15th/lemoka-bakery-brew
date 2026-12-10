import { motion } from "motion/react"
export default function ImgCard({item, index}){
    return(
        <motion.div initial={{opacity:0, y:20}} whileInView={{opacity:1, y:0}} viewport={{once:true}} transition={{duration:0.6, delay: index*0.02}} className="border/50 rounded-lg overflow-hidden shadow-md aspect-auto bg-background-secondary transition-all duration-300 hover:shadow-lg hover:shadow-black/60 group">
            <div className="overflow-hidden w-full">
                <img className="object-cover w-full h-auto aspect-square object-center transition-all du500 group-hover:scale-110" loading="lazy" src={item.imgUrl} alt={item.name} />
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
        </motion.div>
    )
}