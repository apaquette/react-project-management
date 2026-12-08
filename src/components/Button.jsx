export default function Button({children, danger, ...props}) {
    let classes = "px-4 py-2 text-xs md:text-base rounded-md bg-stone-700 text-stone-400 hover:bg-stone-600 hover:text-stone-100";
    
    if (danger){
        classes = "px-4 py-2 text-xs md:text-base rounded-md bg-red-700 text-stone-100 hover:bg-stone-600 hover:bg-red-300 hover:text-stone-700";
    }
    return <button {...props} 
                className={classes}
            >
                {children}
            </button>
}